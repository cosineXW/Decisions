/* 神的四十张卡 · 界面 */
(function () {
  "use strict";
  var E = window.Engine;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  // ================= 文案 =================
  var T = {
    zh: {
      winStart: "开局", lang: "语言", titleLabel: "你的神名", titlePh: "比如：全知全能的xx", idLabel: "你的 ID", idPh: "存档用的名字",
      start: "创造世界", needBoth: "神名和 ID 都要填。",
      achWin: "成就", achWho: "{id} 的成就：{a}/{b}", achNobody: "输入 ID 或点下面的玩家，看看解锁了哪些结局。",
      playersWin: "玩家", noPlayers: "还没有神来过。", playerMeta: "毁灭 {d} 次 · 成就 {a}/{b}",
      saveWin: "存档", saveBrowser: "存档会自动存在这个浏览器里。",
      bindFolder: "绑定存档文件夹", reconnect: "重新连接文件夹", folderBound: "同时写入文件夹：{name}/players.json",
      folderWaiting: "上次绑定的文件夹：{name}。点按钮重新连接。", folderNone: "Chrome 或 Edge 里可以绑定一个文件夹，存档会同步写进 players.json。",
      folderUnsupported: "这个浏览器不能写文件夹（Chrome 或 Edge 可以）。可以用导出和导入代替。",
      folderErr: "写入文件夹失败：{msg}", exportJson: "导出 JSON", importJson: "导入 JSON",
      imported: "已导入 {n} 位玩家的存档。", importErr: "这个文件不是存档：{msg}",
      contentWin: "内容", contentDefault: "正在用：游戏自带的内容", contentFrom: "正在用：{name}（{date} 载入）",
      dropHint: "把改好的 content.xlsx 拖进窗口，或点这里选择", dropNow: "松手，载入这张表",
      restore: "重新读取仓库表格", restored: "已重新读取仓库表格。",
      loadedOk: "载入成功：{cards} 张卡，{endings} 个结局。", warnTitle: "下面几处看不懂，游戏会跳过它们：",
      loadFail: "这张表没法用：{msg}", noLib: "表格读取库没有加载，确认 lib 文件夹还在。", fatal: "缺少属性或卡片",
      silence: "沉默", silenceOut: "你没有回应。他们自己做了决定。", theyChose: "他们选了：{x}",
      next: "继续 ▶", time: "{y} 年 · 第 {q} 季度", count: "第 {n} / {cap} 张", yearHead: "{y} 年",
      endWin: "世界的结局", kindSingle: "结局", kindCombo: "组合结局", kindAll: "极稀有结局", kindSurvive: "存活",
      sLasted: "这个世界存续了", sLastedV: "{y} 年 {q} 个季度", sSpan: "时间", sSpanV: "{a} – {b}", sCards: "你做出的决定", sCardsV: "{n} 个", sSilent: "你沉默了", sSilentV: "{n} 次",
      ruleBoth: "归零或满格，世界都会结束。", ruleBottom: "归零时世界结束；满格不会。", ruleAccel: "到 {n} 以上时，{t} 每年多长 {b} 点。", ruleDrift: "每年自己变化 {n}。",
      chartTitle: "这个世界的四根柱子", choicesTitle: "你做过的决定", debatesTitle: "你碰到的现实问题",
      noDebates: "这一局没有碰到。", question: "想一想：", src: "来源：",
      newCount: "这一局解锁了 {n} 个新结局。", noNew: "这一局没有新成就。",
      deaths: "{title} {id}，你已经毁灭过 {n} 个世界。", unlockMsg: "解锁：第三个选项「沉默」。以后你可以不回应他们。",
      again: "再创造一个世界", switchP: "换一个神", locked: "???", unlockAch: "神也会累", unlockAchDesc: "毁灭足够多的世界，解锁「沉默」。",
      lockedHint: { "单项": "某种单项结局", "组合": "某种组合结局", "全面崩溃": "一种极稀有的结局", "存活": "让世界撑到最后" }
    },
    en: {
      winStart: "New Game", lang: "Language", titleLabel: "Your divine name", titlePh: "e.g. The All-Knowing", idLabel: "Your ID", idPh: "Name for your save",
      start: "Create a world", needBoth: "Fill in both your divine name and your ID.",
      achWin: "Achievements", achWho: "{id}: {a}/{b} unlocked", achNobody: "Type an ID or pick a player to see which endings they've found.",
      playersWin: "Players", noPlayers: "No gods yet.", playerMeta: "{d} worlds ended · {a}/{b}",
      saveWin: "Save", saveBrowser: "Saves are kept in this browser automatically.",
      bindFolder: "Link a save folder", reconnect: "Reconnect folder", folderBound: "Also writing to: {name}/players.json",
      folderWaiting: "Last linked folder: {name}. Click to reconnect.", folderNone: "In Chrome or Edge you can link a folder and saves will sync to players.json.",
      folderUnsupported: "This browser can't write to folders (Chrome or Edge can). Use export and import instead.",
      folderErr: "Couldn't write to the folder: {msg}", exportJson: "Export JSON", importJson: "Import JSON",
      imported: "Imported saves for {n} players.", importErr: "That file isn't a save: {msg}",
      contentWin: "Content", contentDefault: "Using: built-in content", contentFrom: "Using: {name} (loaded {date})",
      dropHint: "Drop your edited content.xlsx here, or click to choose it", dropNow: "Drop to load this table",
      restore: "Reload repository spreadsheet", restored: "Repository spreadsheet reloaded.",
      loadedOk: "Loaded: {cards} cards, {endings} endings.", warnTitle: "These parts couldn't be read and will be skipped:",
      loadFail: "This table can't be used: {msg}", noLib: "The spreadsheet reader didn't load. Check that the lib folder is still there.", fatal: "Attributes or cards are missing",
      silence: "Stay silent", silenceOut: "You did not answer. They decided for themselves.", theyChose: "They chose: {x}",
      next: "Continue ▶", time: "{y} · Q{q}", count: "Card {n} / {cap}", yearHead: "{y}",
      endWin: "The World's Fate", kindSingle: "Ending", kindCombo: "Combined ending", kindAll: "Ultra-rare ending", kindSurvive: "Survived",
      sLasted: "This world lasted", sLastedV: "{y} yr {q} qtr", sSpan: "Time", sSpanV: "{a} – {b}", sCards: "Decisions you made", sCardsV: "{n}", sSilent: "Times you stayed silent", sSilentV: "{n}",
      ruleBoth: "At 0 or at full, the world ends.", ruleBottom: "At 0 the world ends. At full, it doesn't.", ruleAccel: "At {n} or above, {t} grows {b} extra each year.", ruleDrift: "Changes by {n} on its own each year.",
      chartTitle: "The four pillars of this world", choicesTitle: "Your decisions", debatesTitle: "Real-world questions you ran into",
      noDebates: "None this time.", question: "Think about it:", src: "Source: ",
      newCount: "{n} new ending(s) unlocked.", noNew: "No new achievements this time.",
      deaths: "{title} {id}, you have ended {n} world(s).", unlockMsg: "Unlocked: a third option, Stay silent. You may now choose not to answer.",
      again: "Create another world", switchP: "Switch god", locked: "???", unlockAch: "Even Gods Get Tired", unlockAchDesc: "End enough worlds to unlock Stay silent.",
      lockedHint: { "单项": "A single ending", "组合": "A combined ending", "全面崩溃": "An ultra-rare ending", "存活": "Keep the world alive to the end" }
    }
  };
  var uiLang = "zh";
  function t(key, vars, lang) {
    var d = T[lang || uiLang] || T.zh, s = d[key]; if (s === undefined) s = T.zh[key] || key;
    if (vars && typeof s === "string") s = s.replace(/\{(\w+)\}/g, function (a, k) { return vars[k] !== undefined ? vars[k] : a; });
    return s;
  }
  function applyLang(lang) {
    uiLang = lang;
    document.documentElement.lang = lang === "en" ? "en" : "zh-CN";
    document.title = E.tr(content.settings.title, lang);
    $("#hero-title").textContent = E.tr(content.settings.title, lang);
    $("#hero-sub").textContent = E.tr(content.settings.tagline, lang);
    $$("[data-t]").forEach(function (el) { el.textContent = t(el.getAttribute("data-t")); });
    $$("[data-ph]").forEach(function (el) { el.placeholder = t(el.getAttribute("data-ph")); });
    $$(".seg-btn").forEach(function (b) { b.setAttribute("aria-checked", String(b.dataset.lang === lang)); });
    try { localStorage.setItem("gods.lang", lang); } catch (e) {}
  }

  // ================= 像素图标 =================
  var ICONS = {
    MIND: ["................", "......####......", "....##....##....", "...#........#...", "..#..........#..", "..#....##....#..", "..#...#..#...#..", "..#...#..#...#..", "...#...##...#...", "....#..##..#....", ".....#.##.#.....", ".....######.....", ".....#....#.....", ".....######.....", "......####......", "................"],
    AI: [".......##.......", ".......##.......", "..############..", "..#..........#..", "..#.###..###.#..", "..#.###..###.#..", "..#..........#..", "..#...####...#..", "..#..........#..", "..############..", "....#......#....", "..############..", ".##..........##.", ".##..#....#..##.", "..############..", "................"],
    DOPA: [".....######.....", "...##......##...", "..#..........#..", ".#............#.", ".#...##..##...#.", "#....##..##....#", "#..............#", "#..............#", "#..#........#..#", "#...#......#...#", ".#...######...#.", ".#............#.", "..#..........#..", "...##......##...", ".....######.....", "................"],
    HEALTH: ["......####......", "......#..#......", "....###..###....", "....#......#....", "....###..###....", "......#..#......", "......####......", "################", "#..............#", "#.##.##..##.##.#", "#.##.##..##.##.#", "#..............#", "#.##.##..##.##.#", "#.##.##..##.##.#", "#......##......#", "################"],
    "新闻": ["................", ".#############..", ".#...........##.", ".#.#####.###.#.#", ".#.#...#.....#.#", ".#.#####.###.#.#", ".#...........#.#", ".#.#########.#.#", ".#...........#.#", ".#.#########.#.#", ".#...........#.#", ".#.#########.#.#", ".#...........###", ".##############.", "................", "................"],
    "政策": ["..###########...", "..#.........#...", "..#.#######.#...", "..#.........#...", "..#.#######.#...", "..#.........#...", "..#.#####...#...", "..#.........#...", "..#......####...", "..#.....#....#..", "..#.....#.##.#..", "..#.....#.##.#..", "..#######....#..", ".........####...", ".........#..#...", ".........#..#..."],
    "祈祷": [".......#........", "......###.......", "......###.......", ".......#........", "................", ".....######.....", ".....#....#.....", ".....#....#.....", ".....#....#.....", ".....#....#.....", ".....#....#.....", ".....#....#.....", "...##########...", "..#..........#..", "...##########...", "................"],
    "日常": ["................", ".....####.......", "...###..........", "..###.....#####.", ".###.........#..", ".###........#...", "###........#####", "###.............", "###.............", "###.............", ".###...........#", ".####.........##", "..#####.....###.", "...###########..", ".....#######....", "................"],
    skull: ["...######...", "..########..", ".##########.", ".##..##..##.", ".##..##..##.", ".##########.", "..###..###..", "...######...", "...#.##.#...", "...######...", "............", "............"],
    key: ["............", "............", ".####.......", "#....#......", "#....#######", "#....#..#.#.", ".####...#.#.", "............", "............", "............", "............", "............"],
    box: ["............", ".##########.", ".#........#.", ".#.######.#.", ".#.#....#.#.", ".#.#....#.#.", ".#.#....#.#.", ".#.#....#.#.", ".#.######.#.", ".#........#.", ".##########.", "............"],
    crown: ["................", "................", "..#....##....#..", ".###..####..###.", "..#....##....#..", "..##..####..##..", "..###.####.###..", "..############..", "..############..", "..##.##..##.##..", "..############..", "..############..", "................", "..############..", "................", "................"]
  };
  function drawIcon(cv, name, scale) {
    var bmp = ICONS[name] || ICONS.box, h = bmp.length, w = bmp[0].length;
    var dpr = Math.max(1, Math.round(window.devicePixelRatio || 1));
    cv.width = w * scale * dpr; cv.height = h * scale * dpr;
    cv.style.width = w * scale + "px"; cv.style.height = h * scale + "px";
    var g = cv.getContext("2d"), s = scale * dpr; g.clearRect(0, 0, cv.width, cv.height); g.fillStyle = "#000";
    for (var y = 0; y < h; y++) for (var x = 0; x < w; x++) if (bmp[y][x] === "#") g.fillRect(x * s, y * s, s, s);
  }
  function icon(name, scale) { var cv = document.createElement("canvas"); cv.className = "px"; drawIcon(cv, name, scale || 2); return cv; }

  // ================= 存档 =================
  var DB_KEY = "gods.db.v1", db = { version: 1, players: {} };
  var folder = { supported: "showDirectoryPicker" in window, handle: null, granted: false, msg: "" };
  function loadLocal() { try { var s = localStorage.getItem(DB_KEY); if (s) { var d = JSON.parse(s); if (d && d.players) db = d; } } catch (e) {} }
  function getProfile(id) {
    var k = id.trim();
    if (!db.players[k]) db.players[k] = { id: k, title: "", created: new Date().toISOString(), lastPlayed: null, deaths: 0, silence: false, achievements: {}, runs: [] };
    return db.players[k];
  }
  function mergeDB(o) {
    var n = 0;
    Object.keys((o && o.players) || {}).forEach(function (k) {
      var x = o.players[k]; if (!x || !x.id) return; n++;
      var p = db.players[k]; if (!p) { db.players[k] = x; return; }
      p.deaths = Math.max(p.deaths || 0, x.deaths || 0); p.silence = !!(p.silence || x.silence);
      if ((x.lastPlayed || "") > (p.lastPlayed || "")) { p.lastPlayed = x.lastPlayed; p.title = x.title || p.title; }
      Object.keys(x.achievements || {}).forEach(function (a) { if (!p.achievements[a] || x.achievements[a] < p.achievements[a]) p.achievements[a] = x.achievements[a]; });
      var seen = {}; (p.runs || []).forEach(function (r) { seen[r.date] = 1; });
      (x.runs || []).forEach(function (r) { if (!seen[r.date]) p.runs.push(r); });
      p.runs.sort(function (a, b) { return a.date < b.date ? -1 : 1; }); if (p.runs.length > 200) p.runs = p.runs.slice(-200);
    });
    return n;
  }
  function saveDB() { try { localStorage.setItem(DB_KEY, JSON.stringify(db)); } catch (e) {} return writeFolder(); }
  function idb(mode, fn) {
    return new Promise(function (res, rej) {
      if (!window.indexedDB) return rej(new Error("no indexedDB"));
      var rq = indexedDB.open("gods", 1);
      rq.onupgradeneeded = function () { rq.result.createObjectStore("kv"); };
      rq.onerror = function () { rej(rq.error); };
      rq.onsuccess = function () { var tx = rq.result.transaction("kv", mode), r = fn(tx.objectStore("kv")); tx.oncomplete = function () { res(r && r.result); }; tx.onerror = function () { rej(tx.error); }; };
    });
  }
  function writeFolder() {
    if (!folder.handle || !folder.granted) return Promise.resolve();
    return folder.handle.getFileHandle("players.json", { create: true }).then(function (fh) { return fh.createWritable(); })
      .then(function (w) { return w.write(JSON.stringify(db, null, 2)).then(function () { return w.close(); }); })
      .then(function () { folder.msg = ""; renderFolder(); })
      .catch(function (e) { folder.msg = t("folderErr", { msg: e.message }); renderFolder(); });
  }
  function readFolder() {
    return folder.handle.getFileHandle("players.json").then(function (fh) { return fh.getFile(); }).then(function (f) { return f.text(); })
      .then(function (txt) { try { mergeDB(JSON.parse(txt)); } catch (e) {} }).catch(function () {})
      .then(function () { return saveDB(); }).then(function () { renderTitle(); });
  }
  function initFolder() {
    if (!folder.supported) { renderFolder(); return; }
    idb("readonly", function (s) { return s.get("folder"); }).then(function (h) {
      if (!h) { renderFolder(); return; }
      folder.handle = h;
      return h.queryPermission({ mode: "readwrite" }).then(function (p) { folder.granted = p === "granted"; renderFolder(); if (folder.granted) return readFolder(); });
    }).catch(function () { renderFolder(); });
  }
  function bindFolder() {
    if (!folder.supported) return;
    var p = (folder.handle && !folder.granted)
      ? folder.handle.requestPermission({ mode: "readwrite" }).then(function (r) { folder.granted = r === "granted"; })
      : window.showDirectoryPicker({ mode: "readwrite", id: "gods-save" }).then(function (h) { folder.handle = h; folder.granted = true; return idb("readwrite", function (s) { s.put(h, "folder"); }).catch(function () {}); });
    p.then(function () { renderFolder(); if (folder.granted) return readFolder(); }).catch(function () {});
  }
  function renderFolder() {
    var el = $("#folder-status"), b = $("#btn-folder");
    if (!folder.supported) { el.textContent = t("folderUnsupported"); b.disabled = true; return; }
    b.disabled = false;
    if (folder.handle && folder.granted) { el.textContent = t("folderBound", { name: folder.handle.name }); b.textContent = t("bindFolder"); }
    else if (folder.handle) { el.textContent = t("folderWaiting", { name: folder.handle.name }); b.textContent = t("reconnect"); }
    else { el.textContent = t("folderNone"); b.textContent = t("bindFolder"); }
    if (folder.msg) el.textContent += " " + folder.msg;
  }
  function exportDB() {
    var a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([JSON.stringify(db, null, 2)], { type: "application/json" })); a.download = "players.json";
    document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
  }
  function importDB(file) {
    file.text().then(function (txt) {
      var d = JSON.parse(txt); if (!d || typeof d.players !== "object") throw new Error("players");
      var n = mergeDB(d); return saveDB().then(function () { renderTitle(); folder.msg = t("imported", { n: n }); renderFolder(); });
    }).catch(function (e) { folder.msg = t("importErr", { msg: e.message }); renderFolder(); });
  }

  // ================= 内容 =================
  var CONTENT_KEY = "gods.content.v1", content = null, contentInfo = null, contentReady = false;
  function isFatal(c) { return !c.vars.length || !c.cards.length; }
  function loadContent() {
    contentInfo = null;
    try {
      var s = localStorage.getItem(CONTENT_KEY);
      if (s) { var o = JSON.parse(s), c = E.normalize(o.raw); if (!isFatal(c)) { content = c; contentInfo = o; return; } }
    } catch (e) {}
    content = E.normalize(window.DEFAULT_CONTENT);
  }
  function stamp() { var d = new Date(), p = function (n) { return String(n).padStart(2, "0"); }; return d.getFullYear() + "-" + p(d.getMonth() + 1) + "-" + p(d.getDate()) + " " + p(d.getHours()) + ":" + p(d.getMinutes()); }
  function readXlsx(file) {
    if (!window.XLSX) { contentReady = false; $("#start-form button[type=submit]").disabled = true; renderContent(t("noLib")); return; }
    file.arrayBuffer().then(function (buf) {
      var wb = XLSX.read(buf, { type: "array" }), raw = {};
      wb.SheetNames.forEach(function (n) { if (n !== "说明") raw[n] = XLSX.utils.sheet_to_json(wb.Sheets[n], { defval: "" }); });
      var c = E.normalize(raw);
      if (isFatal(c)) throw new Error(t("fatal") + (c.warnings.length ? "（" + c.warnings.slice(0, 3).join("；") + "）" : ""));
      content = c; contentInfo = { name: file.name, date: stamp(), raw: raw };
      try { localStorage.setItem(CONTENT_KEY, JSON.stringify(contentInfo)); } catch (e) {}
      contentReady = true; $("#start-form button[type=submit]").disabled = false;
      renderTitle();
      renderContent(t("loadedOk", { cards: c.cards.length, endings: Object.keys(c.endings).length }), c.warnings);
    }).catch(function (e) { contentReady = false; $("#start-form button[type=submit]").disabled = true; renderContent(t("loadFail", { msg: e.message }), []); });
  }
  function renderContent(note, warnings) {
    $("#content-status").textContent = contentInfo ? t("contentFrom", { name: contentInfo.name, date: contentInfo.date }) : t("contentDefault");
    $("#btn-restore").hidden = !contentInfo;
    var box = $("#content-msg"); box.innerHTML = "";
    if (note) { var p = document.createElement("p"); p.textContent = note; box.appendChild(p); }
    if (warnings && warnings.length) {
      var h = document.createElement("p"); h.textContent = t("warnTitle"); box.appendChild(h);
      var ul = document.createElement("ul");
      warnings.slice(0, 40).forEach(function (w) { var li = document.createElement("li"); li.textContent = w; ul.appendChild(li); });
      box.appendChild(ul);
    }
  }

  // ================= 成就 =================
  function achList(c) {
    var list = Object.keys(c.endings).map(function (id) { return { id: id, ending: c.endings[id] }; });
    list.push({ id: "A-SILENCE" });
    return list;
  }
  function achIcon(a) {
    if (a.id === "A-SILENCE") return "key";
    if (a.id.indexOf("END-SURVIVE") === 0) return "crown";
    if (a.id === "END-ALL") return "skull";
    var m = a.id.match(/^END-([A-Z_]+)-/); return m && ICONS[m[1]] ? m[1] : "skull";
  }
  function countAch(p) { return achList(content).filter(function (a) { return p.achievements && p.achievements[a.id]; }).length; }
  function renderAchGrid(grid, detail, p, fresh, lang) {
    grid.innerHTML = "";
    achList(content).forEach(function (a) {
      var on = !!(p && p.achievements && p.achievements[a.id]);
      var b = document.createElement("button");
      b.type = "button"; b.className = "ach" + (on ? " on" : "") + (fresh && fresh.indexOf(a.id) >= 0 ? " new" : "");
      b.setAttribute("aria-pressed", "false");
      var name = a.ending ? E.tr(a.ending.title, lang) : t("unlockAch", null, lang);
      b.setAttribute("aria-label", on ? name : t("locked", null, lang));
      if (on) b.appendChild(icon(achIcon(a), 2)); else { var q = document.createElement("span"); q.className = "q"; q.textContent = "?"; b.appendChild(q); }
      b.addEventListener("click", function () {
        $$(".ach", grid).forEach(function (x) { x.setAttribute("aria-pressed", "false"); });
        b.setAttribute("aria-pressed", "true");
        detail.innerHTML = "";
        var nm = document.createElement("b"); nm.textContent = on ? name : t("locked", null, lang); detail.appendChild(nm);
        var desc = a.ending ? (on ? E.tr(a.ending.text, lang) : (t("lockedHint", null, lang)[a.ending.kind] || "")) : t("unlockAchDesc", null, lang);
        detail.appendChild(document.createTextNode(" " + desc));
      });
      grid.appendChild(b);
    });
  }

  // ================= 开局画面 =================
  function renderTitle() {
    applyLang(uiLang); renderFolder(); renderContent();
    var ul = $("#player-list"); ul.innerHTML = "";
    var list = Object.keys(db.players).map(function (k) { return db.players[k]; }).sort(function (a, b) { return (b.lastPlayed || "") < (a.lastPlayed || "") ? -1 : 1; });
    if (!list.length) { var li0 = document.createElement("li"); li0.className = "muted"; li0.textContent = t("noPlayers"); ul.appendChild(li0); }
    var total = achList(content).length;
    list.forEach(function (p) {
      var li = document.createElement("li"), b = document.createElement("button"); b.type = "button"; b.className = "player-btn";
      var nm = document.createElement("span"); nm.textContent = (p.title ? p.title + " · " : "") + p.id;
      var meta = document.createElement("small"); meta.textContent = t("playerMeta", { d: p.deaths || 0, a: countAch(p), b: total });
      b.appendChild(nm); b.appendChild(meta);
      b.addEventListener("click", function () { $("#in-id").value = p.id; $("#in-title").value = p.title || ""; renderAch(); });
      li.appendChild(b); ul.appendChild(li);
    });
    renderAch();
  }
  function renderAch() {
    var id = $("#in-id").value.trim(), p = id ? db.players[id] : null;
    $("#ach-who").textContent = p ? t("achWho", { id: p.id, a: countAch(p), b: achList(content).length }) : t("achNobody");
    $("#ach-detail").textContent = "";
    renderAchGrid($("#ach-grid"), $("#ach-detail"), p, null, uiLang);
  }

  // ================= 一局 =================
  var G = { st: null, c: null, lang: "zh", p: null, phase: "card", last: null };
  function L(k, v) { return t(k, v, G.lang); }

  function startGame(e) {
    if (e) e.preventDefault();
    if (!contentReady) { $("#content-msg").textContent = t("loadFail", { msg: "contentNEW.xlsx 尚未成功载入" }); return; }
    var title = $("#in-title").value.trim(), id = $("#in-id").value.trim();
    if (!title || !id) { $("#start-error").textContent = t("needBoth"); return; }
    $("#start-error").textContent = "";
    var p = getProfile(id); p.title = title; p.lastPlayed = new Date().toISOString(); saveDB();
    G.p = p; G.lang = uiLang; G.c = content;
    $("#screen-title").hidden = true; $("#screen-game").hidden = false;
    newRun();
  }
  function newRun() {
    G.st = E.newRun(G.c, { lang: G.lang, silence: !!G.p.silence });
    $("#end-layer").hidden = true;
    $("#foot-who").textContent = G.p.title + " · " + G.p.id;
    buildStats(); renderStats();
    window.scrollTo(0, 0);
    nextCard();
  }

  function buildStats() {
    var box = $("#stats"); box.innerHTML = "";
    G.c.vars.forEach(function (v) {
      var d = document.createElement("div"); d.className = "stat"; d.id = "stat-" + v.id;
      var slot = document.createElement("div"); slot.className = "dot-slot";
      var g = document.createElement("div"); g.className = "gauge"; g.appendChild(document.createElement("i"));
      // 游戏中不显示名字和说明：结束后在结算页的图例里才揭晓
      d.appendChild(slot); d.appendChild(icon(ICONS[v.id] ? v.id : "box", 3)); d.appendChild(g);
      box.appendChild(d);
    });
  }
  function renderStats() {
    G.c.vars.forEach(function (v) {
      var d = $("#stat-" + v.id); if (!d) return;
      var x = G.st.vars[v.id];
      $(".gauge i", d).style.width = x + "%";
      d.classList.toggle("danger", x <= 15 || (x >= 85 && v.topDeath !== false));
    });
  }
  function preview(side) {
    G.c.vars.forEach(function (v) { var s = $("#stat-" + v.id + " .dot-slot"); if (s) s.innerHTML = ""; });
    var k = G.st && G.st.card; if (!k || !side || side === "S") return;
    Object.keys(k[side].eff).forEach(function (id) {
      var s = $("#stat-" + id + " .dot-slot"), m = E.magnitude(k[side].eff[id]); if (!s || !m) return;
      var dot = document.createElement("span"); dot.className = "dot m" + m; s.appendChild(dot);
    });
  }
  function renderFoot() {
    var w = E.when(G.c, G.st.n);
    $("#foot-time").textContent = L("time", { y: w.year, q: w.q });
    $("#foot-count").textContent = L("count", { n: Math.min(G.st.n + 1, G.c.settings.cap), cap: G.c.settings.cap });
  }

  function cardTypeName(k) { var ty = G.c.types[k.type]; return ty ? E.tr(ty.name, G.lang) : k.type; }
  function nextCard() {
    var k = E.draw(G.c, G.st);
    if (!k) { G.st.n = G.c.settings.cap; return; }
    G.phase = "card";
    $("#card-front").hidden = false; $("#card-back").hidden = true;
    $("#choices").hidden = false; $("#next-wrap").hidden = true;
    $("#card-type").textContent = cardTypeName(k);
    $("#card-who").textContent = E.tr(k.who, G.lang);
    $("#card-text").textContent = G.st.cardText;
    var art = $("#card-art"); art.innerHTML = ""; art.classList.remove("empty");
    function placeholder() {
      art.innerHTML = ""; art.classList.add("empty");
      var ph = document.createElement("div"); ph.className = "ph";
      ph.appendChild(icon(ICONS[k.type] ? k.type : "box", 4));
      var s = document.createElement("span"); s.textContent = cardTypeName(k); ph.appendChild(s); art.appendChild(ph);
    }
    if (k.image) { var img = new Image(); img.alt = ""; img.onerror = placeholder; img.src = "images/" + k.image; art.appendChild(img); } else placeholder();
    $("#btn-L .lab").textContent = E.label(G.c, k, "L", G.lang);
    $("#btn-R .lab").textContent = E.label(G.c, k, "R", G.lang);
    $("#btn-S").hidden = !G.st.silence;
    $$("#choices .btn").forEach(function (b) { b.disabled = false; });
    resetCardPos(); preview(null); renderFoot();
  }

  function choose(side) {
    if (G.phase !== "card" || !G.st.card) return;
    G.phase = "out";
    var k = G.st.card;
    preview(null);
    var res = E.choose(G.c, G.st, side);
    var labelText = choiceText(k, res.side, res.silent);
    G.last = res;
    // 后果
    $("#card-front").hidden = true; $("#card-back").hidden = false;
    $("#out-choice").textContent = labelText;
    $("#out-text").textContent = res.out || "";
    var ul = $("#out-changes"); ul.innerHTML = "";
    function chips(changes) {
      Object.keys(changes).forEach(function (id) {
        var v = changes[id]; if (!v) return;
        var li = document.createElement("li"); li.appendChild(icon(ICONS[id] ? id : "box", 2));
        var m = E.magnitude(v), s = document.createElement("span");
        s.textContent = new Array(m + 1).join(v > 0 ? "▲" : "▼"); li.appendChild(s); ul.appendChild(li);
        var st = $("#stat-" + id); if (st) { st.classList.remove("flash-up", "flash-down"); void st.offsetWidth; st.classList.add(v > 0 ? "flash-up" : "flash-down"); }
      });
    }
    chips(res.changes);
    var tick = $("#out-tick"); tick.hidden = true; tick.innerHTML = "";
    if (res.tick && Object.keys(res.tick.drift).length) {
      tick.hidden = false;
      var y = document.createElement("div"); y.className = "y"; y.textContent = L("yearHead", { y: res.tick.year }); tick.appendChild(y);
      res.tick.news.forEach(function (n) { var p = document.createElement("div"); p.textContent = n; tick.appendChild(p); });
      var row = document.createElement("ul"); row.className = "out-changes";
      Object.keys(res.tick.drift).forEach(function (id) {
        var li = document.createElement("li"); li.appendChild(icon(ICONS[id] ? id : "box", 2));
        var s = document.createElement("span"); s.textContent = res.tick.drift[id] > 0 ? "▲" : "▼"; li.appendChild(s); row.appendChild(li);
      });
      tick.appendChild(row);
    }
    renderStats();
    $("#choices").hidden = true; $("#next-wrap").hidden = false;
    $("#btn-next").textContent = L("next");
    setTimeout(function () { $("#btn-next").focus(); }, 30);
  }
  // 沉默时显示「沉默 · 他们选了：X」
  function choiceText(k, side, silent) {
    var lab = E.label(G.c, k, side, G.lang);
    return silent ? L("silence") + " · " + L("theyChose", { x: lab }) : lab;
  }
  function proceed() {
    if (G.phase !== "out") return;
    $$(".stat").forEach(function (s) { s.classList.remove("flash-up", "flash-down"); });
    if (G.st.ending) endRun(); else nextCard();
  }

  // ---------- 拖动卡片 ----------
  var drag = null;
  function resetCardPos() { var c = $("#card"); c.style.transform = ""; c.classList.remove("dragging"); $("#swipe-hint").className = "swipe-hint"; }
  function initDrag() {
    var card = $("#card");
    card.addEventListener("pointerdown", function (e) {
      if (G.phase !== "card" || e.button > 0) return;
      drag = { x: e.clientX, dx: 0, id: e.pointerId }; card.setPointerCapture(e.pointerId); card.classList.add("dragging");
    });
    card.addEventListener("pointermove", function (e) {
      if (!drag || e.pointerId !== drag.id) return;
      drag.dx = e.clientX - drag.x;
      card.style.transform = "translateX(" + drag.dx + "px) rotate(" + (drag.dx / 25) + "deg)";
      var side = drag.dx > 40 ? "R" : drag.dx < -40 ? "L" : null;
      var hint = $("#swipe-hint");
      if (side) { hint.className = "swipe-hint " + (side === "R" ? "L" : "R"); hint.textContent = E.label(G.c, G.st.card, side, G.lang); }
      else hint.className = "swipe-hint";
      preview(side);
    });
    function end(e) {
      if (!drag || e.pointerId !== drag.id) return;
      var dx = drag.dx; drag = null; resetCardPos();
      if (Math.abs(dx) > 110) choose(dx > 0 ? "R" : "L"); else preview(null);
    }
    card.addEventListener("pointerup", end); card.addEventListener("pointercancel", end);
  }

  // ---------- 结局 ----------
  function endRun() {
    var st = G.st, e = st.ending, p = G.p, unlocked = false;
    if (!e.survived) {
      p.deaths = (p.deaths || 0) + 1;
      if (p.deaths >= G.c.settings.unlock && !p.silence) { p.silence = true; unlocked = true; }
    }
    var now = new Date().toISOString(), fresh = [];
    function grant(id) { if (!p.achievements[id]) { p.achievements[id] = now; fresh.push(id); } }
    if (G.c.endings[e.id]) grant(e.id);
    if (unlocked) grant("A-SILENCE");
    p.lastPlayed = now;
    p.runs.push({ date: now, lang: G.lang, title: p.title, ending: e.id, endingTitle: e.title, cards: e.cards, endYear: e.year, endQuarter: e.q,
      choices: st.log.map(function (x) { return x.card + "-" + (x.silent ? "S" : "") + x.side; }), achievements: fresh });
    if (p.runs.length > 200) p.runs = p.runs.slice(-200);
    saveDB();
    showEnd(fresh, unlocked);
  }
  function showEnd(fresh, unlocked) {
    var st = G.st, e = st.ending, c = G.c, p = G.p;
    drawIcon($("#end-icon"), e.survived ? "crown" : "skull", 4);
    var kindKey = e.survived ? "kindSurvive" : e.id === "END-ALL" ? "kindAll" : e.id.indexOf("+") > 0 ? "kindCombo" : "kindSingle";
    $("#end-kind").textContent = L(kindKey);
    $("#end-title").textContent = e.title;
    $("#end-text").textContent = e.text;
    var years = Math.floor(e.cards / c.settings.perYear), qs = e.cards % c.settings.perYear;
    var start = c.settings.startYear + " Q1", endW = e.year + " Q" + e.q;
    var silent = st.log.filter(function (x) { return x.silent; }).length;
    var stats = [[L("sLasted"), L("sLastedV", { y: years, q: qs })], [L("sSpan"), L("sSpanV", { a: start, b: endW })], [L("sCards"), L("sCardsV", { n: st.log.length - silent })]];
    if (silent) stats.push([L("sSilent"), L("sSilentV", { n: silent })]);
    var dl = $("#end-stats"); dl.innerHTML = "";
    stats.forEach(function (s) { var d = document.createElement("div"), dt = document.createElement("dt"), dd = document.createElement("dd"); dt.textContent = s[0]; dd.textContent = s[1]; d.appendChild(dt); d.appendChild(dd); dl.appendChild(d); });

    // 回顾：每个决定
    var ol = $("#review"); ol.innerHTML = "";
    var byId = {}; c.cards.forEach(function (k) { byId[k.id] = k; });
    st.log.forEach(function (x) {
      var k = byId[x.card]; if (!k) return;
      var li = document.createElement("li");
      var tm = document.createElement("span"); tm.className = "t"; tm.textContent = x.year + " Q" + x.q;
      var q = document.createElement("span"); q.className = "q"; q.textContent = (k.who.zh ? E.tr(k.who, G.lang) + "：" : "") + x.text;
      var a = document.createElement("span"); a.className = "a";
      var b = document.createElement("b"); b.textContent = choiceText(k, x.side, x.silent);
      a.appendChild(b); a.appendChild(document.createTextNode(x.out));
      li.appendChild(tm); li.appendChild(q); li.appendChild(a); ol.appendChild(li);
    });

    // 现实中的问题
    var du = $("#debates"); du.innerHTML = "";
    var seen = {};
    Object.keys(st.debates).forEach(function (id) {
      var k = st.debates[id], key = E.tr(k.debate, G.lang); if (seen[key]) return; seen[key] = 1;
      var li = document.createElement("li"), b = document.createElement("b"); b.textContent = key; li.appendChild(b);
      if (k.source.zh) { var s = document.createElement("div"); s.textContent = L("src") + E.tr(k.source, G.lang); li.appendChild(s); }
      k.links.forEach(function (u) { var d = document.createElement("div"), a = document.createElement("a"); a.href = u; a.target = "_blank"; a.rel = "noopener"; a.textContent = u; d.appendChild(a); li.appendChild(d); });
      du.appendChild(li);
    });
    if (!du.children.length) { var li0 = document.createElement("li"); li0.textContent = L("noDebates"); du.appendChild(li0); }

    var qv = E.tr(c.settings.question, G.lang);
    $("#question").hidden = !qv; $("#question").textContent = L("question") + " " + qv;

    renderAchGrid($("#end-ach"), $("#end-ach-detail"), p, fresh, G.lang);
    $("#end-ach-detail").textContent = fresh.length ? L("newCount", { n: fresh.length }) : L("noNew");
    var dd = $("#end-deaths"); dd.innerHTML = "";
    dd.appendChild(document.createTextNode(L("deaths", { title: p.title, id: p.id, n: p.deaths || 0 })));
    if (unlocked) { var u = document.createElement("span"); u.className = "unlock"; u.textContent = L("unlockMsg"); dd.appendChild(u); }

    $("#end-layer").hidden = false; $("#end-layer").scrollTop = 0;
    drawChart();
    setTimeout(function () { $("#btn-again").focus({ preventScroll: true }); }, 30);
  }

  // 折线图：四种线型区分四个属性
  var DASH = [[], [10, 6], [3, 5], [14, 5, 3, 5]];
  function drawChart() {
    var cv = $("#chart"), wrap = cv.parentNode, W = Math.max(320, wrap.clientWidth - 20), H = 240;
    var dpr = Math.max(1, Math.round(window.devicePixelRatio || 1));
    cv.width = W * dpr; cv.height = H * dpr; cv.style.width = W + "px"; cv.style.height = H + "px";
    var g = cv.getContext("2d"); g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, W, H);
    var h = G.st.history, padL = 34, padR = 40, padT = 12, padB = 28, iw = W - padL - padR, ih = H - padT - padB;
    var maxN = Math.max(1, h[h.length - 1].n);
    function X(n) { return padL + iw * n / maxN; } function Y(v) { return padT + ih * (1 - v / 100); }
    g.font = "12px FusionPixel, monospace"; g.fillStyle = "#000"; g.strokeStyle = "#000"; g.lineWidth = 1;
    [0, 50, 100].forEach(function (v) { g.setLineDash([2, 4]); g.beginPath(); g.moveTo(padL, Y(v) + .5); g.lineTo(padL + iw, Y(v) + .5); g.stroke(); g.setLineDash([]); g.fillText(String(v), 2, Y(v) + 4); });
    var per = G.c.settings.perYear;
    for (var n = 0; n <= maxN; n += per) { var yr = G.c.settings.startYear + n / per; g.fillText(String(yr), X(n) - 14, H - 8); }
    G.c.vars.forEach(function (v, i) {
      g.setLineDash(DASH[i % DASH.length]); g.lineWidth = 3; g.beginPath();
      h.forEach(function (s, j) { var x = X(s.n), y = Y(s[v.id]); if (j) g.lineTo(x, y); else g.moveTo(x, y); });
      g.stroke(); g.setLineDash([]);
      var lastS = h[h.length - 1], ic = document.createElement("canvas"); drawIcon(ic, ICONS[v.id] ? v.id : "box", 1);
      g.drawImage(ic, X(lastS.n) + 6, Y(lastS[v.id]) - 8, 16, 16);
    });
    var lg = $("#legend"); lg.innerHTML = "";
    G.c.vars.forEach(function (v, i) {
      var s = document.createElement("span"), line = document.createElement("i");
      var d = DASH[i % DASH.length]; line.style.borderTopStyle = !d.length ? "solid" : d[0] <= 3 ? "dotted" : "dashed";
      var b = document.createElement("button"); b.type = "button"; b.className = "lg-ico";
      b.setAttribute("aria-label", E.tr(v.name, G.lang)); b.appendChild(icon(ICONS[v.id] ? v.id : "box", 1));
      bindReveal(b, v);
      s.appendChild(b); s.appendChild(line); s.appendChild(document.createTextNode(E.tr(v.name, G.lang)));
      lg.appendChild(s);
    });
  }

  // ---------- 结算页：图标的含义（悬停或点一下才出现，盖在页面上，不改排版） ----------
  var tipFor = null;
  function revealText(v) {
    var A = G.c.settings.accel, rule = [];
    rule.push(v.topDeath === false ? L("ruleBottom") : L("ruleBoth"));
    if (A.from === v.id && A.to && A.by && !isNaN(A.at)) {
      var to = G.c.vars.filter(function (x) { return x.id === A.to; })[0];
      rule.push(L("ruleAccel", { n: A.at, t: to ? E.tr(to.name, G.lang) : A.to, b: A.by }));
    }
    if (v.drift) rule.push(L("ruleDrift", { n: (v.drift > 0 ? "+" : "") + v.drift }));
    return rule;
  }
  function showTip(btn, v) {
    var tip = $("#tip");
    if (!tip) { tip = document.createElement("div"); tip.id = "tip"; tip.className = "tip win"; tip.setAttribute("role", "tooltip"); document.body.appendChild(tip); }
    tip.innerHTML = "";
    var bar = document.createElement("header"); bar.className = "win-bar";
    var ttl = document.createElement("span"); ttl.className = "win-title"; ttl.textContent = E.tr(v.name, G.lang); bar.appendChild(ttl); tip.appendChild(bar);
    var body = document.createElement("div"); body.className = "win-body";
    var head = document.createElement("div"); head.className = "tip-head"; head.appendChild(icon(ICONS[v.id] ? v.id : "box", 3));
    var p = document.createElement("p"); p.textContent = E.tr(v.desc, G.lang); head.appendChild(p); body.appendChild(head);
    var ul = document.createElement("ul"); ul.className = "tip-rules";
    revealText(v).forEach(function (t) { var li = document.createElement("li"); li.textContent = t; ul.appendChild(li); });
    body.appendChild(ul); tip.appendChild(body);
    tip.hidden = false; tipFor = btn;
    var r = btn.getBoundingClientRect(), w = Math.min(320, window.innerWidth - 32);
    tip.style.width = w + "px";
    var x = Math.max(16, Math.min(r.left + r.width / 2 - w / 2, window.innerWidth - w - 16));
    var h = tip.offsetHeight, y = r.top - h - 10;
    if (y < 8) y = r.bottom + 10;
    tip.style.left = x + "px"; tip.style.top = y + "px";
  }
  function hideTip() { var tip = $("#tip"); if (tip) tip.hidden = true; tipFor = null; }
  function bindReveal(b, v) {
    b.addEventListener("pointerenter", function (e) { if (e.pointerType === "mouse") showTip(b, v); });
    b.addEventListener("pointerleave", function (e) { if (e.pointerType === "mouse") hideTip(); });
    b.addEventListener("focus", function () { showTip(b, v); });
    b.addEventListener("blur", hideTip);
    b.addEventListener("click", function (e) { e.stopPropagation(); if (tipFor === b && !b.matches(":hover")) hideTip(); else showTip(b, v); });
  }
  document.addEventListener("click", function () { if (tipFor) hideTip(); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && tipFor) hideTip(); });
  window.addEventListener("resize", hideTip);
  document.addEventListener("scroll", hideTip, true);

  // ================= 启动 =================
  function init() {
    loadLocal(); loadContent();
    $("#start-form button[type=submit]").disabled = true;
    var saved = null; try { saved = localStorage.getItem("gods.lang"); } catch (e) {}
    uiLang = saved === "en" ? "en" : "zh";
    $$("canvas[data-icon]").forEach(function (cv) { drawIcon(cv, cv.dataset.icon, Number(cv.dataset.scale) || 2); });
    renderTitle(); initFolder();
    if (contentInfo && content.warnings.length) renderContent(null, content.warnings);

    $$(".seg-btn").forEach(function (b) { b.addEventListener("click", function () { applyLang(b.dataset.lang); renderTitle(); }); });
    $("#start-form").addEventListener("submit", startGame);
    $("#in-id").addEventListener("input", renderAch);
    $("#btn-folder").addEventListener("click", bindFolder);
    $("#btn-export").addEventListener("click", exportDB);
    $("#btn-import").addEventListener("click", function () { $("#file-import").click(); });
    $("#file-import").addEventListener("change", function (e) { if (e.target.files[0]) importDB(e.target.files[0]); e.target.value = ""; });
    $("#drop-zone").addEventListener("click", function () { $("#file-xlsx").click(); });
    $("#file-xlsx").addEventListener("change", function (e) { if (e.target.files[0]) readXlsx(e.target.files[0]); e.target.value = ""; });
    $("#btn-restore").addEventListener("click", function () { if (window.reloadBundledContent) window.reloadBundledContent(); });

    $$("#choices .choice").forEach(function (b) {
      b.addEventListener("click", function () { choose(b.dataset.side); });
      b.addEventListener("mouseenter", function () { if (G.phase === "card") preview(b.dataset.side); });
      b.addEventListener("focus", function () { if (G.phase === "card") preview(b.dataset.side); });
      b.addEventListener("mouseleave", function () { if (G.phase === "card") preview(null); });
      b.addEventListener("blur", function () { if (G.phase === "card") preview(null); });
    });
    $("#btn-next").addEventListener("click", proceed);
    initDrag();
    $("#btn-again").addEventListener("click", newRun);
    $("#btn-switch").addEventListener("click", function () {
      $("#end-layer").hidden = true; $("#screen-game").hidden = true; $("#screen-title").hidden = false;
      applyLang(uiLang); renderTitle(); window.scrollTo(0, 0);
    });
    window.addEventListener("resize", function () { if (!$("#end-layer").hidden) drawChart(); });

    var veil = $("#drag-veil"), depth = 0;
    function onTitle() { return !$("#screen-title").hidden; }
    document.addEventListener("dragenter", function (e) { if (!onTitle()) return; e.preventDefault(); depth++; veil.hidden = false; });
    document.addEventListener("dragleave", function () { if (!onTitle()) return; depth = Math.max(0, depth - 1); if (!depth) veil.hidden = true; });
    document.addEventListener("dragover", function (e) { e.preventDefault(); });
    document.addEventListener("drop", function (e) {
      e.preventDefault(); depth = 0; veil.hidden = true; if (!onTitle()) return;
      var f = e.dataTransfer && e.dataTransfer.files[0]; if (f && /\.xlsx?$/i.test(f.name)) readXlsx(f);
    });

    document.addEventListener("keydown", function (e) {
      if ($("#screen-game").hidden || !$("#end-layer").hidden || e.target.tagName === "INPUT") return;
      if (G.phase === "card") {
        if (e.key === "ArrowLeft" || e.key === "1") { e.preventDefault(); choose("L"); }
        else if (e.key === "ArrowRight" || e.key === "2") { e.preventDefault(); choose("R"); }
        else if ((e.key === "3" || e.key === "s") && G.st.silence) { e.preventDefault(); choose("S"); }
      } else if (G.phase === "out" && (e.key === "Enter" || e.key === " " || e.key === "ArrowRight")) { e.preventDefault(); proceed(); }
    });
  }
  init();
})();
