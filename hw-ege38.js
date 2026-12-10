/* hw-ege38.js — дополнение к hw-engine-v1.js: задание 38 ЕГЭ с диаграммами.
   Движок не меняет. Подключать ПОСЛЕ скрипта с HW({...}).
   В ДЗ достаточно: <script>window.EGE38 = {}</script> — покажет все задания банка и образец.
   Выбрать задания: { pick:["social","books"] }; без образца: { sample:false };
   блок встаёт перед заданием, в названии которого есть before (по умолчанию «Финал»).
   Задания в банке: social, music, books, phones. Образцы: electronics.
   Обращение на «вы»: { formal:true } — все служебные фразы блока станут на «вы». */
(function () {
  "use strict";
  /* ===== БАНК ЗАДАНИЙ 38 (добавлять новые сюда) ===== */
  var V = [
    { short: "Social networks (таблица)",
      text: "Imagine that you are doing a project on **what social networks are used by teenagers in Zetland for communication.** You have found some data on the subject — the results of the opinion polls (see the table below).\n**Comment on the data in the table and give your personal opinion on the subject of the project.**",
      chart: { type: "table", head: ["Social networks", "Number of teenage users (%)"], rows: [["Instagram*", "33"], ["Snapchat", "32"], ["TikTok", "27"], ["Facebook*", "5"], ["Twitter", "3"]], foot: "*Деятельность запрещена в России." },
      plan: ["— make an opening statement on the subject of the project;", "— select and report 2–3 facts;", "— make 1–2 comparisons where relevant and give your comments;", "— outline a problem that can arise with social media and suggest a way of solving it;", "— conclude by giving and explaining your opinion on the importance of social media for modern teenagers."] },
    { short: "Classical music (круговая диаграмма)",
      text: "Imagine that you are doing a project on **what pieces of classical music people in Zetland can recognize when they hear them.** You have found some data on the subject — the results of the opinion polls (see the pie chart below).\n**Comment on the data in the diagram and give your personal opinion on the subject of the project.**",
      chart: { type: "pie", title: "Classical Music People Can Recognize", rows: [["Für Elise", 36], ["Ode to Joy", 30], ["Wedding March", 28], ["Clair de Lune", 15], ["Flight of the Bumblebee", 4]] },
      plan: ["— make an opening statement on the subject of the project;", "— select and report 2–3 facts;", "— make 1–2 comparisons where relevant and give your comments;", "— outline a problem that can arise with classical music and suggest a way of solving it;", "— conclude by giving and explaining your opinion on the role of classical music in our life."] },
    { short: "Book genres (таблица)",
      text: "Imagine that you are doing a project on **what book genres are popular among teenagers in Zetland.** You have found some data on the subject — the results of the opinion polls (see the table below).\n**Comment on the data in the table and give your personal opinion on the subject of the project.**",
      chart: { type: "table", head: ["Book genre", "Number of readers (%)"], rows: [["Adventure", "55.4"], ["Detective/war/spy stories", "55.3"], ["Sports stories", "49.2"], ["Animal stories", "27.2"], ["Romance", "17.6"]] },
      plan: ["— make an opening statement on the subject of the project;", "— select and report 2–3 facts;", "— make 1–2 comparisons where relevant and give your comments;", "— outline a problem that can arise with reading and suggest a way of solving it;", "— conclude by giving and explaining your opinion on the importance of reading for teenagers."] },
    { short: "Smartphones (столбчатая диаграмма)",
      text: "Imagine that you are doing a project on **what people use their smartphones for in Zetland.** You have found some data on the subject — the results of the opinion polls (see the diagram below).\n**Comment on the data in the diagram and give your personal opinion on the subject of the project.**",
      chart: { type: "bar", title: "What people use their smartphones for", rows: [["Email", 79], ["Making phone calls", 78], ["Surfing the Internet", 58], ["Playing games", 48], ["Paying for purchases", 15]] },
      plan: ["— make an opening statement on the subject of the project;", "— select and report 2–3 facts;", "— make 1–2 comparisons where relevant and give your comments;", "— outline a problem that one can face using smartphones and suggest a way of solving it;", "— conclude by giving and explaining your opinion on the role of smartphones in our life."] }
  ];
  var BANK = { social: V[0], music: V[1], books: V[2], phones: V[3] };
  var SAMPLES = { electronics: {
    summary: "📄 Образец эссе с урока (как писать по плану)",
    note: "Задание с урока: проект **what electronic and electrical goods people consider the most essential in Zetland** (диаграмма: Smartphone 29%, Computer 28%, Washing machine 22%, Dishwasher 18%, Television 3%). Смотри, как каждый абзац закрывает один пункт плана.",
    paragraphs: [
      { tag: "1 · Вступление (opening statement)", text: "I am doing a project on what electronic and electrical goods people consider the most essential in Zetland. I have found a pie chart with some results of a survey. In this essay I will analyse the data and express my opinion on the subject of the project." },
      { tag: "2 · Факты (2–3 facts)", text: "According to the pie chart, answering the question \"What is the most essential electronic or electrical device?\" the surveyed have chosen \"Smartphone\" (29%), followed by \"Computer\" (28%). By contrast, the least chosen device is \"Television\" with 3%." },
      { tag: "3 · Сравнение + комментарий", text: "Moreover, it is worth mentioning that the percentage of those people who think that a washing machine is the most essential device is higher than the percentage of those who have chosen a dishwasher (22% and 18% respectively), the difference is 4%. I think it is because people tend to use these devices regularly to reduce the time spent on household chores and duties." },
      { tag: "4 · Проблема и решение", text: "Analysing the topic, I have outlined one problem that can arise with using electronic or electrical goods. People may become addicted to some devices, for instance, smartphones. The best way of solving this problem is to set a daily time limit on how long one uses their gadget." },
      { tag: "5 · Вывод + своё мнение", text: "In conclusion, I believe that electronic devices play an important role in our lives because they make one's daily routine easier. Anyone can keep in touch with their family and friends through smartphones or computers and do household chores faster with the help of washing machines and dishwashers." }
    ],
    phrases: [
      "**I am doing a project on** … **I have found** a table / a pie chart / a bar chart **with some results of a survey.**",
      "**In this essay I will analyse the data and express my opinion on the subject of the project.**",
      "**According to the** table / chart, … (33%), **followed by** … (32%).",
      "**By contrast, the least** popular / chosen … **is** … **with** 3%.",
      "**Moreover, it is worth mentioning that** … **is higher / lower than** … (22% and 18% **respectively**).",
      "**I think it is because** people tend to …",
      "**Analysing the topic, I have outlined one problem that can arise with** …",
      "**The best way of solving this problem is to** …",
      "**In conclusion, I believe that** … **because** …"
    ]
  } };
  var DEF = {
    before: "Финал",
    title: "ЕГЭ 38: выбери задание и напиши эссе",
    instruction: "1) Открой **образец** с урока и посмотри, как устроен каждый абзац.\n2) Нажми на одно из заданий ниже — появятся текст, таблица/диаграмма и план.\n3) Пиши эссе **от руки на листе**, не в телефоне: Т9 исправляет слова, а на экзамене спеллинг твой собственный.",
    send: "📝 **Как сдать:** вверху листа напиши **номер задания**. Пиши 200–250 слов строго по плану, каждый пункт — новый абзац, цифры бери точно из таблицы/диаграммы. Потом **сфотографируй лист** и отправь фото мне в Telegram — проверю и пришлю разбор 💗",
    pick: ["social", "music", "books", "phones"],
    sample: "electronics"
  };
  var U = window.EGE38;
  if (!U) return;
  if (U.formal) {
    DEF.title = "ЕГЭ 38: выберите задание и напишите эссе";
    DEF.instruction = "1) Откройте **образец** с урока и посмотрите, как устроен каждый абзац.\n2) Нажмите на одно из заданий ниже — появятся текст, таблица/диаграмма и план.\n3) Пишите эссе **от руки на листе**, не в телефоне: Т9 исправляет слова, а на экзамене спеллинг ваш собственный.";
    DEF.send = "📝 **Как сдать:** вверху листа напишите **номер задания**. 200–250 слов строго по плану, каждый пункт — новый абзац, цифры берите точно из таблицы/диаграммы. Потом **сфотографируйте лист** и отправьте фото мне в Telegram — проверю и пришлю разбор 💗";
    DEF.pickText = "👇 Выберите одно задание:";
    DEF.sampleNote = "Задание с урока: проект **what electronic and electrical goods people consider the most essential in Zetland** (диаграмма: Smartphone 29%, Computer 28%, Washing machine 22%, Dishwasher 18%, Television 3%). Посмотрите, как каждый абзац закрывает один пункт плана.";
  }
  var C = {};
  for (var k in DEF) C[k] = DEF[k];
  for (var k2 in U) C[k2] = U[k2];
  if (!U.variants) C.variants = C.pick.map(function (id) { return BANK[id]; }).filter(Boolean);
  C.sample = C.sample === false ? null : (typeof C.sample === "string" ? SAMPLES[C.sample] : C.sample);
  if (C.sample && C.sampleNote) { var sc = {}; for (var k3 in C.sample) sc[k3] = C.sample[k3]; sc.note = C.sampleNote; C.sample = sc; }
  var PAL = ["#ff6fa8", "#6fb6ff", "#ffb3d1", "#9fd0ff", "#c58bff", "#ffd27a"];

  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }
  function md(s) { return esc(s).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>").replace(/\*(.+?)\*/g, "<i>$1</i>").replace(/\n/g, "<br>"); }

  function css() {
    if (document.getElementById("e38css")) return;
    var st = document.createElement("style");
    st.id = "e38css";
    st.textContent =
      ".e38{margin:12px 0 16px;font-size:15px;line-height:1.45;color:#2b2140}" +
      ".e38 *{box-sizing:border-box}" +
      ".e38-pick{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:8px 0 12px}" +
      ".e38-pick button{border:2px solid #ffc2da;background:linear-gradient(135deg,#fff 0%,#fff0f6 60%,#eef6ff 100%);border-radius:14px;padding:10px 8px;font:inherit;font-size:14px;text-align:left;cursor:pointer;color:#2b2140;min-height:64px}" +
      ".e38-pick button b{display:block;font-size:20px;color:#ff4f93}" +
      ".e38-pick button.on{border-color:#ff4f93;box-shadow:0 0 0 3px #ffd3e5;background:linear-gradient(135deg,#ffe3ef,#dcedff)}" +
      ".e38-box{background:#fff;border:1.5px solid #e6dcff;border-radius:16px;padding:14px;margin:10px 0}" +
      ".e38-num{display:inline-block;background:#ff4f93;color:#fff;border-radius:8px;padding:1px 8px;font-size:13px;font-weight:700;margin-bottom:6px}" +
      ".e38-ch{margin:14px auto;max-width:520px}" +
      ".e38-ct{font-weight:700;text-align:center;margin-bottom:8px}" +
      ".e38 table{border-collapse:collapse;margin:0 auto;width:100%;max-width:460px;font-size:14px}" +
      ".e38 th,.e38 td{border:1px solid #b9a9d9;padding:6px 8px}" +
      ".e38 th{background:#f3ecff}.e38 td.n{text-align:center}" +
      ".e38-bar{display:flex;align-items:center;gap:6px;margin:6px 0;font-size:13px}" +
      ".e38-bar span.l{flex:0 0 38%;text-align:right}" +
      ".e38-bar span.t{flex:1;background:#f4f0fb;border-radius:6px;height:22px;position:relative}" +
      ".e38-bar span.f{position:absolute;left:0;top:0;bottom:0;border-radius:6px;background:linear-gradient(90deg,#ff8fbc,#7fbfff)}" +
      ".e38-bar span.v{flex:0 0 42px;font-weight:700}" +
      ".e38-pie{display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:14px}" +
      ".e38-pie svg{width:180px;height:180px}" +
      ".e38-leg div{display:flex;align-items:center;gap:6px;margin:4px 0;font-size:14px}" +
      ".e38-leg i{width:14px;height:14px;border-radius:4px;display:inline-block;flex:0 0 14px}" +
      ".e38 ul.plan{margin:6px 0 0;padding-left:4px;list-style:none}.e38 ul.plan li{margin:3px 0}" +
      ".e38-foot{font-size:12px;color:#7a6b93;margin-top:6px}" +
      ".e38 details{border:2px dashed #9fd0ff;border-radius:16px;padding:10px 12px;margin:10px 0;background:#f7fbff}" +
      ".e38 summary{font-weight:700;cursor:pointer;color:#2f7fd1}" +
      ".e38-par{margin:10px 0;padding:8px 10px;border-left:4px solid #ff8fbc;background:#fff;border-radius:8px}" +
      ".e38-tag{display:inline-block;font-size:12px;font-weight:700;color:#fff;background:#6fb6ff;border-radius:6px;padding:1px 7px;margin-bottom:4px}" +
      ".e38-ph li{margin:3px 0}.e38-hint{background:#fff7d6;border-radius:10px;padding:8px 10px;font-size:14px;margin:8px 0}";
    document.head.appendChild(st);
  }

  function chart(c) {
    var h = "<div class='e38-ch'>" + (c.title ? "<div class='e38-ct'>" + esc(c.title) + "</div>" : "");
    if (c.type === "table") {
      h += "<table><tr><th>" + esc(c.head[0]) + "</th><th>" + esc(c.head[1]) + "</th></tr>";
      c.rows.forEach(function (r) { h += "<tr><td>" + esc(r[0]) + "</td><td class='n'>" + esc(r[1]) + "</td></tr>"; });
      h += "</table>";
    } else if (c.type === "bar") {
      var mx = Math.max.apply(null, c.rows.map(function (r) { return r[1]; }));
      c.rows.forEach(function (r) {
        h += "<div class='e38-bar'><span class='l'>" + esc(r[0]) + "</span><span class='t'><span class='f' style='width:" +
          (r[1] / mx * 100) + "%'></span></span><span class='v'>" + r[1] + "%</span></div>";
      });
    } else if (c.type === "pie") {
      var sum = c.rows.reduce(function (s, r) { return s + r[1]; }, 0), a = -Math.PI / 2, svg = "";
      c.rows.forEach(function (r, i) {
        var ang = r[1] / sum * Math.PI * 2, x1 = 50 + 48 * Math.cos(a), y1 = 50 + 48 * Math.sin(a);
        a += ang;
        var x2 = 50 + 48 * Math.cos(a), y2 = 50 + 48 * Math.sin(a);
        svg += "<path d='M50 50 L" + x1.toFixed(2) + " " + y1.toFixed(2) + " A48 48 0 " + (ang > Math.PI ? 1 : 0) +
          " 1 " + x2.toFixed(2) + " " + y2.toFixed(2) + " Z' fill='" + PAL[i % PAL.length] + "' stroke='#fff' stroke-width='1'/>";
      });
      h += "<div class='e38-pie'><svg viewBox='0 0 100 100'>" + svg + "</svg><div class='e38-leg'>";
      c.rows.forEach(function (r, i) { h += "<div><i style='background:" + PAL[i % PAL.length] + "'></i>" + esc(r[0]) + " — <b>" + r[1] + "%</b></div>"; });
      h += "</div></div>";
    }
    return h + (c.foot ? "<div class='e38-foot'>" + esc(c.foot) + "</div>" : "") + "</div>";
  }

  function taskHTML(v, n) {
    var h = (n ? "<span class='e38-num'>Вариант " + n + "</span>" : "") + "<div>" + md(v.text) + "</div>" + chart(v.chart);
    h += "<div>Write <b>200–250 words</b>.<br>Use the following plan:</div><ul class='plan'>";
    v.plan.forEach(function (p) { h += "<li>" + esc(p) + "</li>"; });
    return h + "</ul>";
  }

  function sampleHTML(s) {
    var h = "<details><summary>" + esc(s.summary || "📄 Образец эссе (разбирали на уроке)") + "</summary>";
    if (s.task) h += "<div class='e38-box'>" + taskHTML(s.task, 0) + "</div>";
    if (s.note) h += "<div class='e38-hint'>" + md(s.note) + "</div>";
    s.paragraphs.forEach(function (p) {
      h += "<div class='e38-par'><span class='e38-tag'>" + esc(p.tag) + "</span><div>" + md(p.text) + "</div></div>";
    });
    if (s.phrases) {
      h += "<div class='e38-box'><b>🧩 Фразы, которые можно брать в своё эссе</b><ul class='e38-ph'>";
      s.phrases.forEach(function (p) { h += "<li>" + md(p) + "</li>"; });
      h += "</ul></div>";
    }
    return h + "</details>";
  }

  function mount(before) {
    if (document.querySelector(".e38card")) return;
    var card = document.createElement("section");
    card.className = "e38card";
    card.style.cssText = "background:#fff;border-radius:24px;padding:18px 16px;margin:16px 0;box-shadow:0 6px 24px rgba(111,182,255,.18)";
    card.innerHTML = "<h2 style='margin:0 0 8px;font-size:22px;color:#2b2140'>✍️ " + esc(C.title || "ЕГЭ 38: эссе") + "</h2>" +
      (C.instruction ? "<div style='font-size:15px;line-height:1.5;color:#4a3f60'>" + md(C.instruction) + "</div>" : "");
    if (before) before.parentNode.insertBefore(card, before); else (document.querySelector("section") || document.body).parentNode.appendChild(card);
    var box = document.createElement("div");
    box.className = "e38";
    card.appendChild(box);
    var h = (C.sample ? sampleHTML(C.sample) : "") +
      "<div><b>" + esc(C.pickText || ("👇 Выбери одно задание" + (C.variants.length === 4 ? " из четырёх" : "") + ":")) + "</b></div><div class='e38-pick'>";
    C.variants.forEach(function (v, i) { h += "<button type='button' data-i='" + i + "'><b>" + (i + 1) + "</b>" + esc(v.short) + "</button>"; });
    h += "</div><div class='e38-box e38-cur' style='display:none'></div>";
    if (C.send) h += "<div class='e38-hint'>" + md(C.send) + "</div>" +
      "<a href='https://t.me/" + esc(C.tg || "Nady_Allayarova") + "' target='_blank' style='display:block;text-align:center;background:linear-gradient(90deg,#ff6fa8,#6fb6ff);color:#fff;font-weight:700;border-radius:16px;padding:12px;text-decoration:none;margin-top:8px'>📸 Отправить фото эссе в Telegram</a>";
    box.innerHTML = h;

    var cur = box.querySelector(".e38-cur"), btns = box.querySelectorAll(".e38-pick button");
    function show(i) {
      for (var k = 0; k < btns.length; k++) btns[k].classList.toggle("on", k === i);
      cur.style.display = "";
      cur.innerHTML = taskHTML(C.variants[i], i + 1);
    }
    for (var k = 0; k < btns.length; k++) btns[k].addEventListener("click", function () { show(+this.getAttribute("data-i")); });
  }

  function scan() {
    css();
    if (document.querySelector(".e38card")) return;
    var hs = document.querySelectorAll("h2");
    for (var i = 0; i < hs.length; i++) {
      if (hs[i].textContent.indexOf(C.before || "Финал") > -1) { mount(hs[i].closest("section") || hs[i].parentNode); return; }
    }
  }
  scan();
  new MutationObserver(function () { scan(); }).observe(document.body, { childList: true, subtree: true });
})();
