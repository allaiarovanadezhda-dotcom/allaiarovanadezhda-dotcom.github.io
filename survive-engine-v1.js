/* =====================================================================
   survive-engine-v1.js — движок игры-выживания для ДЗ
   Подключение в файле ученика:
     <script src="survive-engine-v1.js"></script>
     <script> SURVIVE({ ...настройки и сцены... }); </script>
   ===================================================================== */
(function () {
  var THEMES = {
    gamer:    { bg:"#0f1330", card:"#1a2150", line:"#2c3a85", main:"#c6ff3d", acc:"#ff5fa2", acc2:"#4fd8ff", txt:"#eef1ff", mut:"#9aa6dd", deep:"#0b0f28", ink:"#14183a" },
    football: { bg:"#0d2a1a", card:"#14402a", line:"#2b6b45", main:"#ffffff", acc:"#ffd400", acc2:"#4fd8ff", txt:"#f1fff6", mut:"#a6d4b8", deep:"#0a2014", ink:"#0d2a1a" },
    hockey:   { bg:"#0c1d3a", card:"#13305e", line:"#2d5aa0", main:"#7fd6ff", acc:"#ffffff", acc2:"#ff5f6d", txt:"#eef6ff", mut:"#9fbde6", deep:"#081630", ink:"#0c1d3a" },
    pink:     { bg:"#fff0f6", card:"#ffffff", line:"#ffc2dc", main:"#ff5fa2", acc:"#ffb3d1", acc2:"#9b7bff", txt:"#3a1630", mut:"#a26c8b", deep:"#fff7fb", ink:"#ffffff" },
    purple:   { bg:"#1c1233", card:"#2a1b4d", line:"#4b3487", main:"#c9a7ff", acc:"#ffcf5f", acc2:"#ff8fd1", txt:"#f4eeff", mut:"#b3a2d9", deep:"#150d28", ink:"#1c1233" },
    beige:    { bg:"#f7f1e8", card:"#fffdf9", line:"#e3d3bb", main:"#c9a46a", acc:"#e8cfa6", acc2:"#9c7b4c", txt:"#3b2f22", mut:"#8f7b62", deep:"#fbf6ee", ink:"#ffffff" },
    lilac:    { bg:"#eeeaff", card:"#ffffff", line:"#cfc6ff", main:"#c6ff3d", acc:"#5b4bff", acc2:"#ff7ab8", txt:"#221a5c", mut:"#7a72b0", deep:"#f6f4ff", ink:"#221a5c" }
  };

  var G, S, scene, choice, gaps, firstTry, active, P = [], cv, cx;

  function $(id) { return document.getElementById(id); }
  function esc(s) { return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;"); }
  function pickOne(a) { return a[Math.floor(Math.random() * a.length)]; }
  function shuffle(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function norm(s) { return String(s).toLowerCase().replace(/[’']/g, "'").replace(/\s+/g, " ").trim(); }
  function f(m, w) { return G.gender === "f" ? w : m; }   // окончания по полу

  function css(t) {
    return ":root{--bg:"+t.bg+";--card:"+t.card+";--line:"+t.line+";--main:"+t.main+";--acc:"+t.acc+";--acc2:"+t.acc2+";--txt:"+t.txt+";--mut:"+t.mut+";--deep:"+t.deep+";--ink:"+t.ink+";--ok:#2fbf71;--bad:#ff5f6d}" +
    "*{box-sizing:border-box;-webkit-tap-highlight-color:transparent}" +
    "html,body{margin:0;background:var(--bg);color:var(--txt);font-family:-apple-system,'Segoe UI',Roboto,sans-serif}" +
    "body{min-height:100vh;background:radial-gradient(circle at 15% 0,color-mix(in srgb,var(--acc2) 22%,transparent) 0,transparent 50%),radial-gradient(circle at 100% 100%,color-mix(in srgb,var(--acc) 22%,transparent) 0,transparent 45%),var(--bg)}" +
    ".sv-wrap{max-width:900px;margin:0 auto;padding:12px}" +
    ".sv-head{display:flex;align-items:center;gap:8px;flex-wrap:wrap;justify-content:space-between;margin-bottom:12px}" +
    ".sv-logo{font-weight:900;font-size:24px;background:var(--main);color:var(--ink);padding:2px 10px;border-radius:8px;transform:rotate(-2deg);box-shadow:3px 3px 0 var(--acc)}" +
    ".sv-sub{color:var(--main);font-style:italic;font-size:15px;font-weight:700}" +
    ".sv-days{display:flex;gap:4px;flex-wrap:wrap}" +
    ".sv-day{border:2px solid var(--line);border-radius:20px;padding:3px 9px;font-size:12px;color:var(--mut)}" +
    ".sv-day.on{background:var(--main);color:var(--ink);border-color:var(--main);font-weight:800}.sv-day.done{color:var(--main);border-color:var(--main)}" +
    ".sv-btns{display:flex;gap:6px;align-items:center}.sv-star{font-weight:800;color:var(--main)}" +
    ".sv-wrap button,.sv-modal button{font:inherit;cursor:pointer}" +
    ".sv-pill{border:2px solid var(--main);background:transparent;color:var(--main);border-radius:20px;padding:5px 12px;font-weight:700;font-size:13px}.sv-pill.fill{background:var(--main);color:var(--ink)}" +
    ".sv-grid{display:grid;grid-template-columns:260px 1fr;gap:14px}@media(max-width:700px){.sv-grid{grid-template-columns:1fr}}" +
    ".sv-hero,.sv-panel{background:var(--card);border:2px solid var(--line);border-radius:18px;padding:12px}" +
    ".sv-panel{padding:16px;min-height:300px}" +
    ".sv-htop{display:flex;align-items:center;gap:12px;margin-bottom:8px}" +
    ".sv-face{width:78px;height:78px;flex:none;border-radius:50%;background:var(--main);display:flex;align-items:center;justify-content:center;font-size:46px;box-shadow:0 0 18px color-mix(in srgb,var(--main) 50%,transparent)}" +
    ".sv-face.shake{animation:svshake .4s}@keyframes svshake{25%{transform:rotate(-12deg)}75%{transform:rotate(12deg)}}" +
    ".sv-tag{font-size:12px;border:2px solid var(--txt);border-radius:8px;padding:2px 7px;font-style:italic;display:inline-block;transform:rotate(-2deg)}" +
    ".sv-name{font-weight:900;font-size:20px;margin-top:6px}" +
    ".sv-stat{margin:8px 0}.sv-srow{display:flex;justify-content:space-between;align-items:center;font-weight:700;font-size:14px}" +
    ".sv-d{font-size:11px;border-radius:10px;padding:0 6px;margin-right:4px;color:#fff}.sv-d.up{background:var(--ok)}.sv-d.down{background:var(--bad)}" +
    ".sv-bar{height:9px;border-radius:6px;background:var(--deep);border:1px solid var(--line);overflow:hidden;margin-top:3px}" +
    ".sv-bar i{display:block;height:100%;background:var(--main);transition:width .5s}.sv-bar.bad i{background:var(--acc)}.sv-bar.low i{background:var(--bad)}" +
    "@media(max-width:700px){.sv-hero{display:grid;grid-template-columns:1fr 1fr;gap:0 12px}.sv-htop{grid-column:1/-1}.sv-stat{margin:4px 0}}" +
    ".sv-time{display:inline-block;background:var(--main);color:var(--ink);font-weight:800;font-size:13px;padding:3px 10px;border-radius:6px;transform:rotate(-1.5deg)}" +
    ".sv-big{font-size:44px;margin:10px 0 4px}.sv-situ{font-size:22px;font-weight:800;line-height:1.3;margin:6px 0 16px}" +
    ".sv-choices{display:grid;gap:10px}" +
    ".sv-choice{background:transparent;border:2px solid var(--acc2);color:var(--txt);border-radius:14px;padding:13px;font-weight:800;font-size:17px;text-align:left;box-shadow:3px 3px 0 var(--acc2)}" +
    ".sv-choice:first-child{border-color:var(--main);box-shadow:3px 3px 0 var(--main)}.sv-choice:active{transform:translate(2px,2px);box-shadow:none}" +
    ".sv-result{background:var(--deep);border-left:4px solid var(--main);border-radius:8px;padding:10px 12px;font-size:15px;margin-bottom:12px}.sv-result b{color:var(--main)}" +
    ".sv-ask{font-style:italic;color:var(--mut);margin:4px 0 8px}" +
    ".sv-sent{background:var(--deep);border:2px solid var(--line);border-radius:14px;padding:14px;font-size:19px;line-height:2.1}" +
    ".sv-gap{display:inline-block;min-width:80px;border-bottom:3px dashed var(--main);text-align:center;padding:0 6px;margin:0 2px;cursor:pointer;color:var(--main);font-weight:800;line-height:1.5}" +
    ".sv-gap.empty::after{content:'?';color:var(--mut)}.sv-gap.active{background:color-mix(in srgb,var(--main) 18%,transparent);border-radius:6px}" +
    ".sv-gap.ok{color:var(--ok);border-color:var(--ok)}.sv-gap.no{color:var(--bad);border-color:var(--bad)}" +
    ".sv-bank{display:flex;flex-wrap:wrap;gap:8px;margin:12px 0}" +
    ".sv-opt{border:2px solid var(--txt);background:transparent;color:var(--txt);border-radius:20px;padding:7px 13px;font-weight:700;font-size:15px}.sv-opt:active{background:var(--main);color:var(--ink)}" +
    ".sv-foot{display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap}" +
    ".sv-msg{font-size:14px;flex:1;min-width:180px}.sv-msg .t{font-weight:800;font-size:16px}.sv-msg.good .t{color:var(--ok)}.sv-msg.bad .t{color:var(--bad)}" +
    ".sv-go{background:var(--main);color:var(--ink);border:none;border-radius:14px;padding:11px 22px;font-weight:900;font-size:16px;box-shadow:3px 3px 0 var(--acc)}.sv-go:disabled{opacity:.35;box-shadow:none}" +
    ".sv-modal{position:fixed;inset:0;background:rgba(8,10,30,.78);display:flex;align-items:center;justify-content:center;padding:16px;z-index:20}" +
    ".sv-mbox{background:var(--card);color:var(--txt);border:3px solid var(--main);border-radius:20px;padding:20px;max-width:480px;width:100%;max-height:90vh;overflow:auto;box-shadow:0 0 40px color-mix(in srgb,var(--main) 35%,transparent)}" +
    ".sv-mbox h2{margin:6px 0 10px;font-size:26px;line-height:1.2}.sv-mbox p,.sv-mbox li{font-size:15px;line-height:1.45}.sv-mbox li{margin-bottom:6px}" +
    ".sv-mtag{display:inline-block;background:var(--acc);color:var(--ink);font-weight:800;padding:2px 10px;border-radius:6px;font-size:13px}.sv-mtag.win{background:var(--main)}" +
    ".sv-mrow{display:flex;gap:8px;flex-wrap:wrap;margin-top:14px}" +
    ".sv-legend{display:grid;grid-template-columns:1fr 1fr;gap:4px 10px;background:var(--deep);border-radius:10px;padding:8px 10px;font-size:13px;margin:8px 0}" +
    "#sv-fx{position:fixed;inset:0;pointer-events:none;z-index:30}" +
    ".sv-toast{position:fixed;left:50%;bottom:20px;transform:translateX(-50%);background:var(--main);color:var(--ink);padding:10px 16px;border-radius:12px;font-weight:700;z-index:40;max-width:90%}";
  }

  /* ---------- построение ---------- */
  function build() {
    var st = document.createElement("style"); st.textContent = css(THEMES[G.theme] || THEMES.gamer); document.head.appendChild(st);
    document.title = G.title + " " + G.subtitle;
    var root = document.createElement("div");
    root.innerHTML =
      '<canvas id="sv-fx"></canvas><div class="sv-wrap"><div class="sv-head">' +
      '<div style="display:flex;align-items:center;gap:8px"><span class="sv-logo">' + esc(G.title) + '</span><span class="sv-sub">' + esc(G.subtitle) + '</span></div>' +
      '<div class="sv-days" id="sv-days"></div>' +
      '<div class="sv-btns"><span class="sv-star" id="sv-stars">★ 0</span>' +
      '<button class="sv-pill" onclick="SURVIVE.rules()">❓ Rules</button>' +
      '<button class="sv-pill fill" onclick="SURVIVE.hints()">💡 Hints</button>' +
      '<button class="sv-pill" onclick="SURVIVE.restart()">↻</button></div></div>' +
      '<div class="sv-grid"><div class="sv-hero" id="sv-hero"></div><div class="sv-panel" id="sv-panel"></div></div></div><div id="sv-modal"></div>';
    document.body.appendChild(root);
    cv = $("sv-fx"); cx = cv.getContext("2d");
    var size = function () { cv.width = innerWidth; cv.height = innerHeight; }; size(); addEventListener("resize", size);
  }

  function restart() {
    S = { stats: {}, idx: 0, stars: 0, wrong: 0, log: [] };
    G.stats.forEach(function (s) { S.stats[s.id] = s.start == null ? 5 : s.start; });
    $("sv-modal").innerHTML = "";
    renderHero(); renderScene();
  }

  function renderTop() {
    $("sv-stars").textContent = "★ " + S.stars;
    var d = G.scenes[Math.min(S.idx, G.scenes.length - 1)].day || 0;
    $("sv-days").innerHTML = (G.days || []).map(function (n, i) {
      return '<span class="sv-day ' + (i === d ? "on" : i < d ? "done" : "") + '">' + esc(n) + '</span>';
    }).join("");
  }

  function mood() {
    var worst = 10;
    G.stats.forEach(function (s) { var v = S.stats[s.id]; worst = Math.min(worst, s.bad ? 10 - v : v); });
    var m = G.moods || ["😄", "🙂", "😐", "😰"];
    return worst >= 5 ? m[0] : worst >= 3 ? m[1] : worst >= 2 ? m[2] : m[3];
  }

  function renderHero(deltas) {
    deltas = deltas || {};
    var h = '<div class="sv-htop"><div class="sv-face" id="sv-face">' + mood() + '</div><div><span class="sv-tag">' + esc(G.heroLabel) + '</span><div class="sv-name">' + esc(G.student) + '</div></div></div>';
    G.stats.forEach(function (s) {
      var v = S.stats[s.id], d = deltas[s.id], low = s.bad ? v >= 8 : v <= 2;
      h += '<div class="sv-stat"><div class="sv-srow"><span>' + s.icon + ' ' + esc(s.name) + '</span><span>' +
        (d ? '<span class="sv-d ' + ((d > 0) !== !!s.bad ? "up" : "down") + '">' + (d > 0 ? "+" : "") + d + '</span>' : '') + v + '/10</span></div>' +
        '<div class="sv-bar ' + (s.bad ? "bad " : "") + (low ? "low" : "") + '"><i style="width:' + v * 10 + '%"></i></div></div>';
    });
    $("sv-hero").innerHTML = h; renderTop();
  }

  function renderScene() {
    scene = G.scenes[S.idx]; renderTop();
    $("sv-panel").innerHTML = '<span class="sv-time">' + esc(scene.time || "") + '</span><div class="sv-big">' + (scene.emoji || "") + '</div>' +
      '<div class="sv-situ">' + scene.text + '</div><div class="sv-choices">' +
      scene.choices.map(function (c, i) { return '<button class="sv-choice" onclick="SURVIVE.pick(' + i + ')">' + (i + 1) + '. ' + c.t + '</button>'; }).join("") + '</div>';
  }

  function applyFx(fx) {
    var real = {};
    for (var k in fx) {
      if (!(k in S.stats)) continue;
      var old = S.stats[k]; S.stats[k] = Math.max(0, Math.min(10, old + fx[k]));
      if (S.stats[k] !== old) real[k] = S.stats[k] - old;
    }
    return real;
  }

  function pick(i) {
    choice = scene.choices[i]; firstTry = true;
    renderHero(applyFx(choice.fx || {}));
    $("sv-face").classList.add("shake");
    var parts = choice.task.text.split(/\{([^}]*)\}/), html = ""; gaps = [];
    parts.forEach(function (p, j) {
      if (j % 2) {
        var alts = p.split("|");
        gaps.push({ ans: alts, val: "" });
        html += '<span class="sv-gap empty" data-g="' + (gaps.length - 1) + '" onclick="SURVIVE.clear(' + (gaps.length - 1) + ')"></span>';
      } else html += esc(p);
    });
    $("sv-panel").innerHTML = '<div class="sv-result"><b>' + choice.t + '</b> ' + (choice.result || "") + '</div>' +
      '<div class="sv-ask">' + esc(choice.task.ask || G.task) + '</div><div class="sv-sent">' + html + '</div>' +
      '<div class="sv-bank">' + shuffle(choice.task.bank.slice()).map(function (o) { return '<button class="sv-opt">' + esc(o) + '</button>'; }).join("") + '</div>' +
      '<div class="sv-foot"><div class="sv-msg" id="sv-msg"></div><button class="sv-go" id="sv-go" onclick="SURVIVE.check()" disabled>Check</button></div>';
    Array.prototype.forEach.call(document.querySelectorAll(".sv-opt"), function (b) { b.onclick = function () { fill(b.textContent); }; });
    active = 0; markActive();
  }

  function gapEl(i) { return document.querySelector('.sv-gap[data-g="' + i + '"]'); }
  function locked() { return !!$("sv-go").dataset.next; }
  function markActive() {
    gaps.forEach(function (g, i) { gapEl(i).classList.toggle("active", i === active); });
    $("sv-go").disabled = gaps.some(function (g) { return !g.val; });
  }
  function fill(t) {
    if (locked()) return;
    var i = active; if (i < 0 || gaps[i].val) i = gaps.findIndex(function (g) { return !g.val; });
    if (i < 0) return;
    gaps[i].val = t; var e = gapEl(i); e.textContent = t; e.className = "sv-gap";
    active = gaps.findIndex(function (g) { return !g.val; }); markActive();
  }
  function clearGap(i) {
    if (locked()) return;
    gaps[i].val = ""; var e = gapEl(i); e.textContent = ""; e.className = "sv-gap empty"; active = i; markActive();
  }
  function good(g) { return g.ans.some(function (a) { return norm(a) === norm(g.val); }); }
  function plain(t) { return t.replace(/\{([^}|]*)[^}]*\}/g, "$1"); }

  function check() {
    var go = $("sv-go");
    if (locked()) { next(); return; }
    var ok = true;
    gaps.forEach(function (g, i) { var r = good(g); ok = ok && r; gapEl(i).className = "sv-gap " + (r ? "ok" : "no"); });
    var m = $("sv-msg");
    if (ok) {
      if (firstTry) S.stars++;
      S.log.push((firstTry ? "✅ " : "🔁 ") + plain(choice.task.text));
      m.className = "sv-msg good";
      m.innerHTML = '<div class="t">' + (firstTry ? pickOne(G.praise) : pickOne(G.praiseRetry)) + '</div>';
      go.textContent = "Next"; go.dataset.next = "1"; renderTop(); burst(firstTry ? 60 : 30);
    } else {
      if (firstTry) {
        firstTry = false; S.wrong++;
        renderHero(applyFx(G.wrongPenalty || {}));
        S.log.push("❌ " + plain(choice.task.text) + "  (ответ: " + gaps.map(function (g) { return g.val; }).join(" / ") + ")");
      }
      m.className = "sv-msg bad";
      m.innerHTML = '<div class="t">' + pickOne(G.tryAgain) + '</div>' + (choice.task.explain || "");
      go.disabled = true;
      gaps.forEach(function (g, i) { if (!good(g)) setTimeout(function () { clearGap(i); }, 900); });
    }
  }

  function deadStat() {
    for (var i = 0; i < G.stats.length; i++) {
      var s = G.stats[i], v = S.stats[s.id];
      if (s.bad ? v >= 10 : v <= 0) return s.id;
    }
    return null;
  }
  function next() {
    var dead = deadStat();
    if (dead) { over(dead); return; }
    S.idx++;
    if (S.idx >= G.scenes.length) { win(); return; }
    renderHero(); renderScene();
  }

  function best() {
    var key = "survive_best_" + G.student + "_" + G.title + G.subtitle, b = 0;
    try { b = +localStorage.getItem(key) || 0; if (S.stars > b) localStorage.setItem(key, S.stars); } catch (e) {}
    return Math.max(b, S.stars);
  }
  function report(result) {
    return G.student + " — " + G.title + " " + G.subtitle + "\n" + result + "\n★ " + S.stars + " / " + G.scenes.length +
      " (ошибок: " + S.wrong + ")\n\n" + S.log.join("\n");
  }
  function modal(h) { $("sv-modal").innerHTML = '<div class="sv-modal"><div class="sv-mbox">' + h + '</div></div>'; }
  function closeModal() { $("sv-modal").innerHTML = ""; }

  function over(id) {
    var sc = G.scenes[S.idx], st = G.stats.filter(function (s) { return s.id === id; })[0];
    var txt = (G.gameOver && G.gameOver[id]) || (st.bad ? "Too many " + st.name + "!" : "Your " + st.name + " is zero!");
    SURVIVE._last = "Game over: " + (sc.time || "") ;
    modal('<span class="sv-mtag">Game over</span><h2>' + txt + '</h2><p>You survived until ' + esc(sc.time || "") + '.</p>' +
      '<p class="sv-star" style="font-size:22px">★ ' + S.stars + '</p><p>Best score: ' + best() + '</p><p>Не сдавайся! Попробуй выбрать по-другому 💪</p>' +
      '<div class="sv-mrow"><button class="sv-go" onclick="SURVIVE.restart()">Try again</button>' +
      '<button class="sv-pill" onclick="SURVIVE.send()">📨 Отправить учителю</button></div>');
  }
  function win() {
    SURVIVE._last = f("Дожил", "Дожила") + " до конца! 🎉";
    var all = S.stars === G.scenes.length;
    modal('<span class="sv-mtag win">You win!</span><h2>' + G.win + '</h2><p class="sv-star" style="font-size:24px">★ ' + S.stars + ' / ' + G.scenes.length + '</p>' +
      '<p>Best score: ' + best() + '</p><p>' + (all ? "Ни одной ошибки — ты легенда! 🏆" : "Молодец! Сыграй ещё раз и собери все звёзды! 💪") + '</p>' +
      '<div class="sv-mrow"><button class="sv-go" onclick="SURVIVE.send()">📨 Отправить учителю</button>' +
      '<button class="sv-pill" onclick="SURVIVE.restart()">Play again</button></div>');
    bigFireworks();
  }
  function toast(t) { var d = document.createElement("div"); d.className = "sv-toast"; d.textContent = t; document.body.appendChild(d); setTimeout(function () { d.remove(); }, 3000); }
  function send() {
    var t = report(SURVIVE._last || "");
    try { navigator.clipboard.writeText(t); } catch (e) {}
    toast("Результат скопирован! Вставь его в чат учителю в Telegram (@" + G.telegram + ").");
    setTimeout(function () { location.href = "https://t.me/" + G.telegram; }, 1500);
  }

  function rules(first) {
    var pen = []; for (var k in (G.wrongPenalty || {})) { var s = G.stats.filter(function (x) { return x.id === k; })[0]; if (s) pen.push((G.wrongPenalty[k] > 0 ? "+" : "") + G.wrongPenalty[k] + " " + s.name); }
    var legend = G.stats.map(function (s) { return '<span>' + s.icon + ' <b>' + esc(s.name) + '</b>' + (s.bad ? ' — не дай вырасти до 10' : '') + (s.note ? ' — ' + s.note : '') + '</span>'; }).join("");
    var list = G.rules || [
      "Ты — главный герой. Цель — дожить до конца игры" + (G.goal ? ": <b>" + G.goal + "</b>" : "") + ".",
      "Каждый ход выбери, что делать. От выбора меняются шкалы.",
      "Потом опиши, что случилось: нажимай на слова-кнопки, они встают в пропуски. Нажми на пропуск, чтобы стереть слово. Затем <b>Check</b>.",
      "Верно с первой попытки — ★ звезда." + (pen.length ? " Ошибка — штраф: " + pen.join(", ") + ". Но можно исправить и идти дальше!" : ""),
      "Если шкала упадёт до <b>0</b> (а плохая шкала дойдёт до <b>10</b>) — <b>Game over</b>. Выбирай с умом!",
      "Застрял" + f("", "а") + "? Жми <b>💡 Hints</b> — там правила грамматики."
    ];
    modal('<span class="sv-mtag win">Как играть 🎮</span><h2>' + esc(G.title + " " + G.subtitle) + '</h2>' +
      '<ul>' + list.map(function (r) { return '<li>' + r + '</li>'; }).join("") + '</ul>' +
      '<div class="sv-legend">' + legend + '</div>' +
      '<div class="sv-mrow"><button class="sv-go" onclick="SURVIVE.close()">' + (first ? "Поехали! 🚀" : "Понятно 👍") + '</button></div>');
  }
  function hints() {
    modal('<span class="sv-mtag win">Hints 💡</span><ul>' + (G.hints || []).map(function (h) { return '<li>' + h + '</li>'; }).join("") + '</ul>' +
      '<div class="sv-mrow"><button class="sv-go" onclick="SURVIVE.close()">Back to game</button></div>');
  }

  /* ---------- салют ---------- */
  var COLORS = ["#c6ff3d", "#ff5fa2", "#4fd8ff", "#ffd84f", "#ffffff", "#a77bff"];
  var running = false;
  function boom(x, y, n) {
    for (var i = 0; i < n; i++) { var a = Math.random() * 6.283, v = 2 + Math.random() * 5; P.push({ x: x, y: y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 1, l: 60 + Math.random() * 40, c: COLORS[i % COLORS.length], r: 2 + Math.random() * 2 }); }
    if (!running) { running = true; loop(); }
  }
  function burst(n) { boom(innerWidth / 2, innerHeight * 0.4, n); }
  function bigFireworks() { var k = 0, t = setInterval(function () { boom(innerWidth * (0.15 + Math.random() * 0.7), innerHeight * (0.15 + Math.random() * 0.4), 70); if (++k > 14) clearInterval(t); }, 280); }
  function loop() {
    cx.clearRect(0, 0, cv.width, cv.height);
    P = P.filter(function (p) { p.x += p.vx; p.y += p.vy; p.vy += 0.08; p.vx *= 0.985; p.l--; cx.globalAlpha = Math.max(0, p.l / 100); cx.fillStyle = p.c; cx.beginPath(); cx.arc(p.x, p.y, p.r, 0, 6.283); cx.fill(); return p.l > 0; });
    cx.globalAlpha = 1;
    if (P.length) requestAnimationFrame(loop); else { running = false; cx.clearRect(0, 0, cv.width, cv.height); }
  }

  /* ---------- запуск ---------- */
  window.SURVIVE = function (cfg) {
    G = cfg;
    G.title = G.title || "Survive"; G.subtitle = G.subtitle || "";
    G.heroLabel = G.heroLabel || "me, trying to survive";
    G.task = G.task || "Describe what happened:";
    G.telegram = G.telegram || "Nady_Allayarova";
    G.wrongPenalty = G.wrongPenalty || { problems: 1 };
    G.praise = G.praise || ["Perfect! ★", "Great job! ★", "Level up! ★", "You're a pro! ★"];
    G.praiseRetry = G.praiseRetry || ["Got it! Не сдавайся! 💪", "Yes! Так держать! 💪"];
    G.tryAgain = G.tryAgain || ["Not quite — try again! Не сдавайся! 💪", "Almost! Попробуй ещё раз! 💪"];
    G.win = G.win || "You survived! 🎉";
    var go = function () { build(); restart(); if (G.showRules !== false) rules(true); };
    if (document.body) go(); else document.addEventListener("DOMContentLoaded", go);
  };
  SURVIVE.restart = function () { restart(); };
  SURVIVE.pick = pick; SURVIVE.check = check; SURVIVE.clear = clearGap;
  SURVIVE.rules = function () { rules(false); }; SURVIVE.hints = hints; SURVIVE.close = closeModal; SURVIVE.send = send;
})();
