const lifeLocale = (() => {
  const messages = {
    title: ["삶의 의미", "The Meaning of Life", "生きる意味", "活着的意义", "活著的意義"],
    start: ["시작하기", "Start", "はじめる", "开始", "開始"],
    again: ["다시 물어보기", "Ask again", "もう一度聞く", "再问一次", "再問一次"],
    language: ["언어", "Language", "言語", "语言", "語言"],
    automatic: ["자동", "Automatic", "自動", "自动", "自動"],
    mute: ["소리 켜기/끄기", "Toggle sound", "音のオン／オフ", "开启或关闭声音", "開啟或關閉聲音"],
    arcade: ["혐규오락실", "Hyeomgyu Arcade", "ヒョムギュのゲーセン", "Hyeomgyu 游戏厅", "Hyeomgyu 電玩遊樂場"],
    arcadeLink: ["혐규오락실 — 다른 게임 하러 가기", "Hyeomgyu Arcade — play another game", "ヒョムギュのゲーセンで別のゲームを遊ぶ", "前往 Hyeomgyu 游戏厅玩其他游戏", "前往 Hyeomgyu 電玩遊樂場玩其他遊戲"],
    unsupported: ["이 브라우저에서는 3D 화면을 열 수 없습니다.", "This browser couldn’t open the 3D scene.", "このブラウザーでは3D画面を表示できません。", "此浏览器无法显示 3D 场景。", "這個瀏覽器無法顯示 3D 場景。"],
    reopen: ["Chrome 또는 Samsung Internet에서 다시 열어주세요.", "Try opening the game in Chrome or Samsung Internet.", "Chrome または Samsung Internet で開いてください。", "请使用 Chrome 或三星浏览器重新打开。", "請使用 Chrome 或三星瀏覽器重新開啟。"],
    fire: ["발사", "Fire", "撃つ", "射击", "射擊"],
    bang: ["탕", "Bang", "バン", "砰", "砰"],
    reload: ["장전 중…", "Reloading…", "装填中…", "装弹中…", "裝彈中…"],
    boardTop: ["삶의", "What is the", "生きる", "活着的意义", "活著的意義"],
    boardBottom: ["의미란?", "meaning of life?", "意味とは？", "是什么？", "是什麼？"],
    boardWide: ["삶의 의미란?", "What is the meaning of life?", "生きる意味とは？", "活着的意义是什么？", "活著的意義是什麼？"],
    boardSub: ["행복   ·   목적   ·   가치", "Happiness   ·   Purpose   ·   Values", "幸福   ·   目的   ·   価値", "幸福   ·   目标   ·   价值", "幸福   ·   目標   ·   價值"],
    good1: ["네, 거기 분~", "Yes, you there!", "はい、そちらの方〜", "对，就是你～", "對，就是你～"],
    good2: ["뒤에 분도요~", "You in the back, too!", "後ろの方も〜", "后面那位也是～", "後面那位也是～"],
    good3: ["또 계시네요~", "Oh, there’s another one!", "おや、もうお一人〜", "哦，又有一位～", "喔，又有一位～"],
    good4: ["네, 좋습니다~", "Yes, lovely!", "はい、いいですね〜", "嗯，很好～", "嗯，很好～"],
    good5: ["솔직하셔서 좋아요~", "I appreciate your honesty!", "正直でいいですね〜", "我喜欢你的坦诚～", "我喜歡你的坦白～"],
    good6: ["많이들 모르시네요~", "Quite a few of you don’t know!", "ご存じない方、多いですね〜", "不知道的人还真多啊～", "不知道的人還真多啊～"],
    good7: ["거기 옆에 분도~", "And the person next to you!", "そのお隣の方も〜", "旁边那位也是～", "旁邊那位也是～"],
    bad1: ["어… 이분은 아셨네요~", "Oh… this one knew.", "あれ…この方はご存じでしたか〜", "呃……这位原来知道啊～", "呃……這位原來知道啊～"],
    bad2: ["아, 손 안 드셨구나~", "Oh, your hand wasn’t up.", "あ、手は挙げてなかったんですね〜", "啊，你没举手啊～", "啊，你沒舉手啊～"],
    bad3: ["이분은 아시는 분이었네요~", "Turns out this one had the answer.", "こちらは答えをご存じの方でしたね〜", "原来这位知道答案啊～", "原來這位知道答案啊～"],
    last1: ["저는 알았는데…", "But I knew…", "知ってたのに…", "可我知道啊……", "可是我知道啊……"],
    last2: ["저 손 안 들었는데…", "My hand wasn’t up…", "手、挙げてないのに…", "我没举手啊……", "我沒舉手啊……"],
    last3: ["저는 아는데요…", "I know the answer…", "私、知ってますよ…", "我知道答案啊……", "我知道答案啊……"],
    last4: ["왜 저를…", "Why me…?", "なんで私を…", "为什么是我……", "為什麼是我……"],
    clack: ["철컥", "Click-clack", "ガチャ", "咔嚓", "喀嚓"],
    oof: ["억", "Oof", "うっ", "呃", "呃"],
    argh: ["으악", "Aagh", "うわっ", "啊呀", "啊呀"],
    yelp: ["꽥", "Eek", "ぎゃっ", "哇", "哇"],
    urk: ["컥", "Urk", "ぐっ", "咳", "咳"],
    gasp: ["헉", "Gah", "はっ", "啊", "啊"],
    thud: ["퍽", "Thud", "ドス", "砰", "砰"],
    whack: ["빡", "Whack", "ゴン", "啪", "啪"],
    crack: ["딱", "Crack", "カツン", "咔", "喀"],
    headshot: ["헤드샷", "Headshot", "ヘッドショット", "爆头", "爆頭"],
    score: ["점수", "Score", "スコア", "得分", "得分"],
    kills: ["{n} KILL", "Kills {n}", "キル数 {n}", "击杀 {n}", "擊殺 {n}"],
    timer: ["남은 시간 {n}", "Time left {n}", "残り時間 {n}", "剩余时间 {n}", "剩餘時間 {n}"],
    ready: ["준비", "Ready", "準備", "准备", "準備"],
    penalty: ["−10 · −{n}초", "−10 · −{n}s", "−10 · −{n}秒", "−10 · −{n}秒", "−10 · −{n}秒"],
    question: ["나는 삶의 의미를 모르겠다\n하시는 분 계시나요?", "Hands up if you don’t know\nthe meaning of life.", "生きる意味がわからないという方、\nいらっしゃいますか？", "有没有人想说：\n“我不知道活着的意义”？", "有沒有人想說：\n「我不知道活著的意義」？"],
    questionVoice: ["나는 삶의 의미를 모르겠다 하시는 분, 계시나요?", "Does anyone here feel they don’t know the meaning of life?", "生きる意味がわからないという方、いらっしゃいますか？", "在座有没有人觉得自己不知道活着的意义？", "在座有沒有人覺得自己不知道活著的意義？"],
    shout: ["그럼 죽어!!!", "Then die!!!", "じゃあ死ね！！！", "那就去死吧！！！", "那就去死吧！！！"],
    shoutVoice: ["그럼! 죽어!", "Then die!", "じゃあ、死ね！", "那就去死吧！", "那就去死吧！"],
    aimHint: ["손 든 사람을 쏘세요", "Shoot those with a hand up", "手を挙げた人を撃とう", "射击举手的人", "射擊舉手的人"],
    touchHint: ["화면 드래그: 조준 · 탕 버튼: 발사", "Drag to aim · Tap Bang to fire", "ドラッグで照準 · バンで発射", "拖动瞄准 · 按「砰」射击", "拖曳瞄準 · 按「砰」射擊"],
    mouseHint: ["마우스: 조준 · 클릭: 발사 · R: 장전", "Mouse to aim · Click to fire · R to reload", "マウスで照準 · クリックで発射 · Rで装填", "鼠标瞄准 · 点击射击 · R 装弹", "滑鼠瞄準 · 點擊射擊 · R 裝彈"],
    wrongHint: ["엉뚱한 사람을 쏘면 −{n}초", "Wrong person: −{n}s", "人違いは −{n}秒", "射错人扣 {n} 秒", "射錯人扣 {n} 秒"],
    dead: ["죽인 사람", "People killed", "殺した人数", "被杀的人", "被殺的人"],
    wrong: ["삶의 의미를 아는데 죽은 사람", "Those who knew the meaning of life", "生きる意味を知っていた犠牲者", "知道人生意义却被杀的人", "知道人生意義卻被殺的人"],
    peopleUnit: ["명", "", "人", "人", "人"],
    joke: ["ㅋㅋ 농담입니다.", "Heh. Just kidding.", "ふふ、冗談ですよ。", "嘿嘿，开个玩笑。", "嘿嘿，開個玩笑。"],
    jokeVoice: ["크크, 농담입니다.", "Heh, just kidding.", "ふふ、冗談ですよ。", "嘿嘿，开个玩笑。", "嘿嘿，開個玩笑。"],
    punchline: ["삶의 의미 같은 건 없구요 아무나 죽인 거였습니다~~^^", "Life has no meaning. I was just killing people at random. :)", "生きる意味なんてありませんよ。適当に人を殺してただけです〜＾＾", "人生哪有什么意义，我就是随便杀几个人而已啦～^^", "人生哪有什麼意義，我就是隨便殺幾個人而已啦～^^"],
    punchVoice: ["삶의 의미 같은 건 없구요, 아무나 죽인 거였습니다~", "Life has no meaning. I was just killing people at random.", "生きる意味なんてありませんよ。適当に人を殺してただけです。", "人生哪有什么意义，我就是随便杀几个人而已啦。", "人生哪有什麼意義，我就是隨便殺幾個人而已啦。"],
    laugh: ["ㅋㅋㅋㄱㄲㅋㄱㅣ", "HAHAHAHA", "ハハハハハハハハ", "哈哈哈哈哈哈哈哈", "哈哈哈哈哈哈哈哈"]
  };
  const tags = ['ko', 'en', 'ja', 'zh-Hans', 'zh-Hant'];
  const names = ['한국어', 'English', '日本語', '简体中文', '繁體中文'];
  const speechTags = ['ko-KR', 'en-US', 'ja-JP', 'zh-CN', 'zh-TW'];
  const picker = document.getElementById('language');
  const storageKey = 'meaning-of-life.language';
  let choice = 'auto', column = 0;
  try { choice = localStorage.getItem(storageKey) || 'auto'; } catch {}

  function matchTag(tag) {
    const [base, ...parts] = tag.toLowerCase().split(/[-_]/);
    if (base === 'zh') {
      const traditional = parts.includes('hant') || (!parts.includes('hans') && parts.some(p => ['tw','hk','mo'].includes(p)));
      return traditional ? 'zh-Hant' : 'zh-Hans';
    }
    return tags.includes(base) ? base : null;
  }
  function text(key, n) {
    const value = messages[key][column];
    return n === undefined ? value : value.replace('{n}', n);
  }
  function bind(el, key, n) {
    el.dataset.msg = key;
    if (n !== undefined) el.dataset.number = n;
    else delete el.dataset.number;
    el.textContent = text(key, n);
  }
  function refresh() {
    if (!tags.includes(choice)) choice = 'auto';
    const detected = [...(navigator.languages || []), navigator.language || ''].map(matchTag).find(Boolean) || 'ko';
    const next = tags.indexOf(choice === 'auto' ? detected : choice);
    const changed = next !== column;
    column = next;
    document.documentElement.lang = tags[column];
    document.title = text('title');
    for (const el of document.querySelectorAll('[data-msg]')) el.textContent = text(el.dataset.msg, el.dataset.number);
    for (const el of document.querySelectorAll('[data-label]')) el.setAttribute('aria-label', text(el.dataset.label));
    for (const el of document.querySelectorAll('[data-tip]')) el.title = text(el.dataset.tip);
    picker.options[0].text = text('automatic') + ' · ' + names[tags.indexOf(detected)];
    picker.value = choice;
    picker.previousElementSibling.textContent = names[column];
    picker.parentElement.title = text('language') + ' · ' + names[column];
    if (changed) window.dispatchEvent(new Event('life-language'));
  }
  tags.forEach((tag, i) => {
    const option = new Option(names[i], tag);
    option.lang = tag;
    picker.add(option);
  });
  picker.addEventListener('change', () => {
    choice = picker.value;
    try { localStorage.setItem(storageKey, choice); } catch {}
    refresh();
  });
  window.addEventListener('languagechange', refresh);
  window.addEventListener('storage', e => {
    if (e.key !== storageKey && e.key !== null) return;
    choice = e.newValue || 'auto';
    refresh();
  });
  refresh();
  return { text, bind, matchTag, has: key => Object.hasOwn(messages, key),
    originalLength: key => messages[key][0].length, get speechTag() { return speechTags[column]; } };
})();
