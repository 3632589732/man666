/* Run with node --test tests/adaptive-resolution.cjs. The clock and renderer are simulated. */
const test = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const vm = require('node:vm');

const html = readFileSync(join(__dirname, '..', 'index.html'), 'utf8');
function section(start, end) {
  const from = html.indexOf(start);
  const to = html.indexOf(end, from);
  assert.ok(from >= 0 && to > from, 'Game source section: ' + start);
  return html.slice(from, to);
}

// Exercise the shipped frame limiter, resize handler, lifecycle handlers and controller together.
const gameLoop = new vm.Script([
  section('function renderStation()', 'function pivotAroundHead'),
  section('const resolutionStep', 'renderer.toneMapping ='),
  section('window.addEventListener("resize", () => {\n', 'var pageHidden = document.hidden'),
  section('function pausePage()', 'document.addEventListener("visibilitychange"'),
  section('var frameId = 0, lastFrameT', 'function step(i)'),
].join('\n'));

function simulate({ touch = true, debug = false, lite = false, width = 400, height = 800 } = {}) {
  let now = 0, callback, size, resizeCallback, renders = 0;
  const changes = [];
  const noop = () => {};
  const env = {
    touchGraphics: touch, DEBUG: debug, LITE: lite, innerWidth: width, innerHeight: height,
    window: { devicePixelRatio: 3, addEventListener: (event, handler) => { resizeCallback = handler; } },
    renderer: {
      shadowMap: {}, setDrawingBufferSize(w, h, ratio) {
        size = { w, h, ratio };
        changes.push({ seconds: +(now / 1000).toFixed(2), ratio });
      },
      render() { renders++; },
    },
    camera: { updateProjectionMatrix: noop }, scene: {}, operatorShot: null, updateCamera: noop,
    performance: { now: () => now },
    requestAnimationFrame(handler) { assert.equal(callback, undefined); callback = handler; return 1; },
    cancelAnimationFrame() { callback = undefined; },
    game: { state: 'hair', idle: 0, flyers: [], sprays: [] },
    document: { hidden: false }, pageHidden: false, contextLost: false, muted: true,
    sound: { suspend: noop }, dropInputs: noop, pointer: {}, viewDrag: false,
    jobs: [], runJobs: noop, step: noop,
  };
  gameLoop.runInNewContext(env);
  env.scheduleFrame();
  function tick(ms) {
    now += ms;
    const fn = callback;
    callback = undefined;
    if (fn) fn(now);
  }
  return {
    env, changes, tick, get ratio() { return size.ratio; }, get renders() { return renders; },
    run(fps, seconds) { for (let i = 0; i < Math.round(fps * seconds); i++) tick(1000 / fps); },
    resize(w, h) { env.innerWidth = w; env.innerHeight = h; resizeCallback(); },
  };
}

test('one slow burst, a long stall and borderline performance do not change quality', () => {
  const s = simulate();
  s.run(20, 2.5);
  s.run(60, 10);
  s.tick(3000);
  s.run(50, 65);
  assert.deepEqual(s.changes.map(c => c.ratio), [1.25]);
});

test('five seconds at 20 FPS followed by ten at 60 FPS avoids a second drop', () => {
  const s = simulate();
  s.run(20, 2.5);
  assert.equal(s.ratio, 1.25);
  s.run(20, 2.5);
  s.run(60, 10);
  assert.deepEqual(s.changes.map(c => c.ratio), [1.25, 1]);
  s.run(60, 22);
  assert.equal(s.ratio, 1.25);
});

test('sustained overload reaches the floor, ten stable seconds hold, gradual recovery reaches the cap', t => {
  const s = simulate();
  s.run(20, 15);
  assert.deepEqual(s.changes.map(c => c.ratio), [1.25, 1, 0.8]);
  s.run(60, 10);
  assert.equal(s.ratio, 0.8);
  s.run(60, 57);
  assert.deepEqual(s.changes.map(c => c.ratio), [1.25, 1, 0.8, 1, 1.25]);
  assert.ok(s.changes[3].seconds >= 45);
  assert.ok(s.changes[4].seconds - s.changes[3].seconds >= 29.99);
  t.diagnostic(JSON.stringify(s.changes));
});

test('insufficient headroom, recurring stalls and idle frames cannot earn a promotion', () => {
  const s = simulate();
  s.run(20, 11);
  s.run(50, 120);
  for (let n = 0; n < 50; n++) { s.run(60, 1.5); s.tick(70); }
  s.env.game.idle = 2;
  const before = s.renders;
  s.run(120, 120);
  assert.ok(Math.abs((s.renders - before) / 120 - 30) < 0.1);
  assert.deepEqual(s.changes.map(c => c.ratio), [1.25, 1, 0.8]);
  s.env.game.idle = 0;
  s.run(60, 10);
  assert.equal(s.ratio, 0.8);
});

test('a device that slows down only at top quality backs off at that boundary', t => {
  const s = simulate();
  // Feedback: at 1.25 the device can render at 20 Hz, at 1.0 it can sustain 60 Hz.
  let ms = 0;
  while (ms < 600000) {
    const dt = 1000 / (s.ratio > 1 ? 20 : 60);
    s.tick(dt);
    ms += dt;
  }
  assert.deepEqual(s.changes.map(c => c.ratio), [1.25, 1, 1.25, 1, 1.25, 1]);
  assert.ok(s.changes[2].seconds - s.changes[1].seconds >= 29.99);
  assert.ok(s.changes[4].seconds - s.changes[3].seconds >= 119.99);
  s.run(60, 90);
  assert.equal(s.ratio, 1.25);
  assert.ok(s.changes[6].seconds - s.changes[5].seconds >= 479.99);
  t.diagnostic(JSON.stringify(s.changes));
});

test('background and resize discard partial recovery without clearing retry history', () => {
  const s = simulate();
  s.run(20, 6);
  s.run(60, 35);
  s.run(20, 6);  // Failed promotion now needs 120 seconds.
  assert.equal(s.ratio, 1);
  s.run(60, 100);
  s.env.pausePage();
  const before = s.renders;
  s.tick(600000);
  assert.equal(s.renders, before);
  s.env.resumePage();
  s.run(60, 100);
  s.resize(400, 800);
  s.run(60, 25);
  assert.equal(s.ratio, 1);
  s.run(60, 100);
  assert.equal(s.ratio, 1.25);
});

test('folding back preserves the existing reduction and the pixel budget', () => {
  const s = simulate();
  s.run(20, 11);
  s.resize(1600, 1200);
  assert.ok(1600 * 1200 * s.ratio ** 2 <= 1000000.001);
  s.run(60, 90);
  s.resize(400, 800);
  assert.equal(s.ratio, 0.8);
  s.run(60, 32);
  assert.equal(s.ratio, 1);
});

test('90 Hz and 120 Hz mobile displays still earn recovery at the capped active cadence', () => {
  for (const fps of [90, 120]) {
    const s = simulate();
    s.run(20, 11);
    const before = s.renders;
    s.run(fps, 65);
    assert.ok(Math.abs((s.renders - before) / 65 - 60) < 0.1);
    assert.deepEqual(s.changes.map(c => c.ratio), [1.25, 1, 0.8, 1, 1.25]);
  }
});

test('short idle breaks do not earn active time or strand players at low quality', () => {
  const s = simulate();
  s.run(20, 11);
  for (let n = 0; n < 30; n++) {
    s.env.game.idle = 0;
    s.run(60, 1);
    s.env.game.idle = 2;
    s.run(60, 1);
  }
  assert.equal(s.ratio, 0.8);
  s.env.game.idle = 0;
  s.run(60, 8);
  assert.equal(s.ratio, 1);
});

test('desktop limits, debug and lite scales are preserved', () => {
  const s = simulate({ touch: false });
  s.run(20, 30);
  s.run(60, 130);
  assert.deepEqual(s.changes.map(c => c.ratio), [2, 1.75, 1.5, 1.25, 1, 1.25, 1.5, 1.75, 2]);
  for (const lite of [false, true]) {
    const d = simulate({ debug: true, lite });
    d.run(10, 60);
    d.run(60, 60);
    assert.deepEqual(d.changes.map(c => c.ratio), [lite ? 0.5 : 1]);
  }
});
