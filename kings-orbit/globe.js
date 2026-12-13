/* FIRST CONTACTS · local spherical surfaces. All distances are metres.
 * Saved settlements and the shared actor simulation use two overlapping stereographic
 * maps. Only their addresses change at a chart handoff. Rendering and flight use
 * the same planet-centred XYZ directions on both sides, including at the poles. */
(function (K) {
  'use strict';
  const { M } = K;
  const TERRAIN = 40;
  const TILES = 4,
    CELLS = 32,
    STEPS = TILES * CELLS;
  // For each cube face, give the fixed coordinate, then the two grid coordinates.
  const AXES = [
    [0, 1, 2],
    [1, 2, 0],
    [2, 0, 1],
  ];

  class SurfaceGlobe {
    constructor(surface, radius, elevation) {
      this.radius = radius;
      this.elevation = elevation;
      this.matrix = M.id();
      this.skyYaw = 0;
      this.depths = [];
      this.buildMesh(surface);
    }
    signAt(x) {
      return x > 4 * this.radius ? -1 : 1;
    }
    static normal(radius, x, z) {
      const sign = x > 4 * radius ? -1 : 1;
      const u = (x - (sign < 0 ? 8 * radius : 0)) / (2 * radius),
        v = z / (2 * radius);
      const k = 2 / (1 + u * u + v * v);
      return [k * u, sign * (k - 1), sign * k * v];
    }
    // The reflected Z axis keeps both charts right-handed.
    frame(x, z) {
      const s = this.signAt(x),
        u = (x - (s < 0 ? 8 * this.radius : 0)) / (2 * this.radius),
        v = z / (2 * this.radius),
        k = 2 / (1 + u * u + v * v);
      return {
        right: [1 - k * u * u, -s * k * u, -s * k * u * v],
        up: [k * u, s * (k - 1), s * k * v],
        back: [-k * u * v, -s * k * v, s * (1 - k * v * v)],
      };
    }
    address(n, sign) {
      const k = (2 * this.radius) / (1 + sign * n[1]);
      return [k * n[0] + (sign < 0 ? 8 * this.radius : 0), sign * k * n[2]];
    }
    move(ship, dt) {
      const v = ship.velocity,
        old = this.frame(ship.p[0], ship.p[2]);
      const speed = Math.hypot(v[0], v[2]);
      ship.p[1] += v[1] * dt;
      if (!speed) return;
      const travel = M.add(M.mul(old.right, v[0] / speed), M.mul(old.back, v[2] / speed));
      const angle = (speed * dt) / this.radius,
        c = Math.cos(angle),
        s = Math.sin(angle);
      const up = M.add(M.mul(old.up, c), M.mul(travel, s));
      // The Talon holds its pilot-selected clearance over the changing ground or sea.
      // Vertical thrust still changes that clearance; both floors use the rendered facets.
      ship.p[1] += this.floor(up) - this.floor(old.up);
      let sign = this.signAt(ship.p[0]);
      const handoff = sign * up[1] < -0.18; // overlap keeps a stationary craft from switching back and forth
      if (handoff) sign = -sign;
      const [x, z] = this.address(up, sign),
        next = this.frame(x, z);
      // Parallel-transport the map's right vector along this exact great-circle step.
      const turn = M.add(M.mul(travel, c - 1), M.mul(old.up, -s));
      const transported = M.add(old.right, M.mul(turn, M.dot(old.right, travel)));
      const cos = M.dot(transported, next.right),
        sin = M.dot(transported, next.back);
      const rotate = (a) => [cos * a[0] - sin * a[2], a[1], sin * a[0] + cos * a[2]];
      ship.velocity = rotate(v);
      const dyaw = Math.atan2(sin, cos);
      this.skyYaw += dyaw;
      ship.yaw -= dyaw;
      ship.lastYaw -= dyaw;
      if (handoff && ship.grab && !ship.anchored(ship.grab) && ship.grab.kind !== 'ruler') {
        const e = ship.grab,
          at = this.address(this.frame(e.p[0], e.p[2]).up, sign);
        e.p = [at[0], e.p[1], at[1]];
        e.node.p = e.p.slice();
        ship.hv = rotate(ship.hv);
      }
      ship.p[0] = x;
      ship.p[2] = z;
    }
    // Transform planet-centred vertices into the same local axes as the cockpit and HUD.
    setView(p) {
      const { right, up, back } = this.frame(p[0], p[2]),
        m = this.matrix;
      for (let i = 0; i < 3; i++) {
        m[4 * i] = right[i];
        m[4 * i + 1] = up[i];
        m[4 * i + 2] = back[i];
      }
      m[12] = p[0];
      m[13] = -this.radius;
      m[14] = p[2];
    }
    viewPoint(x, y, z, terrain = false) {
      let p = [x, y, z];
      if (!terrain) p = M.mul(SurfaceGlobe.normal(this.radius, x, z), this.radius + y);
      return M.transform(this.matrix, p);
    }
    distance(a, b) {
      return this.radius * Math.atan2(M.len(M.cross(a, b)), M.dot(a, b));
    }
    buildMesh(surface) {
      const R = this.radius;
      for (let face = 0; face < 6; face++) {
        const [w, u, v] = AXES[face >> 1],
          sign = face % 2 ? -1 : 1;
        const table = new Float64Array((STEPS + 1) ** 2);
        this.depths.push(table);
        for (let j = 0; j <= STEPS; j++)
          for (let i = 0; i <= STEPS; i++) {
            const d = [];
            d[w] = sign;
            d[u] = (2 * i) / STEPS - 1;
            d[v] = (2 * j) / STEPS - 1;
            const n = M.norm(d),
              bed = this.elevation(n);
            table[j * (STEPS + 1) + i] = (R + Math.max(this.seaLevel, bed)) * Math.abs(n[w]);
          }
        // Tile-local origins permit ordinary frustum culling. Edge vertices sample
        // identical directions on both faces. All tiles share the same diagonal.
        for (let row = 0; row < TILES; row++)
          for (let col = 0; col < TILES; col++) {
            const p = [],
              normals = [],
              idx = [],
              center = [];
            center[w] = sign * R;
            center[u] = R * (((col + 0.5) * 2) / TILES - 1);
            center[v] = R * (((row + 0.5) * 2) / TILES - 1);
            for (let j = 0; j <= CELLS; j++)
              for (let i = 0; i <= CELLS; i++) {
                const ix = col * CELLS + i,
                  iz = row * CELLS + j,
                  depth = table[iz * (STEPS + 1) + ix];
                const d = [];
                d[w] = sign;
                d[u] = (2 * ix) / STEPS - 1;
                d[v] = (2 * iz) / STEPS - 1;
                const n = M.norm(d),
                  bed = this.elevation(n);
                p.push(...M.sub(M.mul(d, depth), center));
                let normal = n;
                if (bed > this.seaLevel) {
                  const a = M.norm(M.cross(Math.abs(n[1]) < 0.9 ? [0, 1, 0] : [1, 0, 0], n)),
                    b = M.cross(n, a);
                  const slope = (t) =>
                    (this.elevation(M.norm(M.add(n, M.mul(t, 1 / R)))) -
                      this.elevation(M.norm(M.sub(n, M.mul(t, 1 / R))))) /
                    2;
                  normal = M.norm(M.sub(n, M.add(M.mul(a, slope(a)), M.mul(b, slope(b)))));
                }
                // Preserve the continuous seabed value in the existing normal-length attribute.
                normals.push(...M.mul(normal, 2 + bed / 512));
                if (i < CELLS && j < CELLS) {
                  const a = j * (CELLS + 1) + i,
                    b = a + CELLS + 1;
                  idx.push(a, a + 1, b, a + 1, b + 1, b);
                }
              }
            const key = `${surface.id}-globe-${face}-${row}-${col}`;
            surface.game.engine.addGeometry(key, { p, n: normals, idx });
            surface.ownedGeometries.add(key);
            K.mesh(surface.root, key, center, [1, 1, 1], '#547e60', { type: TERRAIN, detail: this.seaLevel });
          }
      }
    }
    get seaLevel() {
      return -24;
    }
    // Intersect the radial ray with the exact rendered triangle. Reciprocal depth is
    // affine on the cube face, so flight and footings follow even coarse mountain facets.
    floor(n) {
      let w = 0;
      if (Math.abs(n[1]) > Math.abs(n[w])) w = 1;
      if (Math.abs(n[2]) > Math.abs(n[w])) w = 2;
      const [, u, v] = AXES[w],
        k = Math.abs(n[w]),
        data = this.depths[2 * w + (n[w] < 0 ? 1 : 0)];
      const gx = M.clamp(((n[u] / k + 1) * STEPS) / 2, 0, STEPS),
        gz = M.clamp(((n[v] / k + 1) * STEPS) / 2, 0, STEPS);
      const i = Math.min(STEPS - 1, Math.floor(gx)),
        j = Math.min(STEPS - 1, Math.floor(gz));
      const x = gx - i,
        z = gz - j,
        a = j * (STEPS + 1) + i,
        b = a + STEPS + 1;
      const inv =
        x + z <= 1
          ? (1 - x - z) / data[a] + x / data[a + 1] + z / data[b]
          : (x + z - 1) / data[b + 1] + (1 - z) / data[a + 1] + (1 - x) / data[b];
      return 1 / (inv * k) - this.radius;
    }
  }
  K.SurfaceGlobe = SurfaceGlobe;
})((window.KO ||= {}));
