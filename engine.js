/* 神的四十张卡 · 引擎（只管规则） */
(function (root) {
  "use strict";

  function str(v) { return v === undefined || v === null ? "" : String(v).trim(); }
  function num(v, d) { var n = parseFloat(str(v)); return isNaN(n) ? d : n; }
  function fw(s) {
    return str(s).replace(/[（]/g, "(").replace(/[）]/g, ")").replace(/[＆]/g, "&").replace(/[｜]/g, "|")
      .replace(/[＜]/g, "<").replace(/[＞]/g, ">").replace(/[＝]/g, "=").replace(/[［【]/g, "[").replace(/[］】]/g, "]")
      .replace(/[，、]/g, ",").replace(/[：]/g, ":").replace(/[＋]/g, "+").replace(/[－—]/g, "-");
  }
  function bi(r, k) { return { zh: str(r[k]), en: str(r[k + " EN"]) }; }
  function tr(t, lang) { if (!t) return ""; return (lang === "en" && t.en) ? t.en : t.zh; }
  // 一格里用 / 分开的多个版本
  function variants(s) { return str(s).split(/\s*[\/／]\s*/).filter(function (x) { return x; }); }
  // 随机挑一个版本；同一格不会连着两次挑到同一句
  function pickVar(st, key, t) {
    var list = variants(st.lang === "en" && t.en ? t.en : t.zh);
    if (list.length < 2) return list[0] || "";
    var last = st.varLast[key], i;
    do { i = Math.floor(st.rng() * list.length); } while (i === last);
    st.varLast[key] = i;
    return list[i];
  }
  function pick(list, rng) { return list[Math.floor(rng() * list.length)]; }

  function parseEffects(s, warn, where, varIds) {
    var out = {};
    fw(s).split(",").forEach(function (p) {
      p = p.trim(); if (!p) return;
      var m = p.match(/^([A-Za-z_]+)\s*:\s*([+-]?\d+(?:\.\d+)?)$/);
      if (!m) { warn.push(where + "：看不懂影响「" + p + "」"); return; }
      var k = m[1].toUpperCase();
      if (!varIds[k]) warn.push(where + "：没有叫 " + k + " 的属性");
      out[k] = parseFloat(m[2]);
    });
    return out;
  }

  // ---------- 条件 ----------
  function tokenize(s) {
    var t = [], buf = "";
    function flush() { if (buf.trim()) t.push({ k: "atom", v: buf.trim() }); buf = ""; }
    for (var i = 0; i < s.length; i++) { var ch = s[i]; if ("()&|".indexOf(ch) >= 0) { flush(); t.push({ k: ch }); } else buf += ch; }
    flush(); return t;
  }
  function parseCond(s) {
    var toks = tokenize(s), p = 0;
    function expr() { var n = term(); while (toks[p] && toks[p].k === "|") { p++; n = { op: "|", a: n, b: term() }; } return n; }
    function term() { var n = fac(); while (toks[p] && toks[p].k === "&") { p++; n = { op: "&", a: n, b: fac() }; } return n; }
    function fac() {
      var tk = toks[p]; if (!tk) throw new Error("条件不完整");
      if (tk.k === "(") { p++; var n = expr(); if (!toks[p] || toks[p].k !== ")") throw new Error("缺少右括号"); p++; return n; }
      if (tk.k === "atom") { p++; return { atom: tk.v }; }
      throw new Error("多了一个 " + tk.k);
    }
    var tree = expr(); if (p < toks.length) throw new Error("条件里有多余的符号"); return tree;
  }
  var RE_CMP = /^([A-Za-z_]+)\s*(>=|<=|!=|==|=|>|<)\s*(-?\d+(?:\.\d+)?)$/;
  // 选过[C24-右]+8：选过，并且已经过去至少 8 张卡
  var RE_SET = /^(选过|没选过|发生过|没发生过)\s*\[(.+)\]\s*(?:\+\s*(\d+))?$/;
  function evalAtom(a, st) {
    var m = a.match(RE_CMP);
    if (m) {
      var v = st.vars[m[1].toUpperCase()], n = parseFloat(m[3]); if (v === undefined) return false;
      switch (m[2]) { case ">=": return v >= n; case "<=": return v <= n; case ">": return v > n; case "<": return v < n; case "!=": return v !== n; default: return v === n; }
    }
    m = a.match(RE_SET);
    if (m) {
      var ids = m[2].split(",").map(function (x) { return x.trim().toUpperCase().replace("左", "L").replace("右", "R"); });
      var at = m[1].indexOf("选") >= 0 ? st.chosenAt : st.seenAt, gap = m[3] ? parseInt(m[3], 10) : 0;
      var any = ids.some(function (x) { return at[x] !== undefined && st.n - at[x] >= gap; });
      return m[1].indexOf("没") === 0 ? !any : any;
    }
    return false;
  }
  function evalNode(n, st) { if (n.atom) return evalAtom(n.atom, st); return n.op === "&" ? evalNode(n.a, st) && evalNode(n.b, st) : evalNode(n.a, st) || evalNode(n.b, st); }
  var cache = {};
  function test(cond, st) {
    if (!cond) return true;
    var t = cache[cond]; if (t === undefined) { try { t = parseCond(cond); } catch (e) { t = null; } cache[cond] = t; }
    return t ? evalNode(t, st) : false;
  }
  function checkCond(cond, warn, where) {
    if (!cond) return;
    try {
      (function walk(n) { if (n.atom) { if (!RE_CMP.test(n.atom) && !RE_SET.test(n.atom)) warn.push(where + "：看不懂条件「" + n.atom + "」"); } else { walk(n.a); walk(n.b); } })(parseCond(cond));
    } catch (e) { warn.push(where + "：条件写错了（" + e.message + "）"); }
  }

  // ---------- 读表 ----------
  function normalize(raw) {
    var warn = [];
    function rows(n) { var r = raw && raw[n]; if (!r || !r.length) warn.push("缺少工作表或内容为空：" + n); return r || []; }
    var c = { settings: {}, vars: [], varIds: {}, types: {}, cards: [], endings: {}, warnings: warn };
    var S = {};
    rows("设置").forEach(function (r) { var k = str(r["项目"]); if (k) S[k] = { zh: str(r["值"]), en: str(r["值 EN"]), n: num(r["值"], NaN) }; });
    function sn(k, d) { return S[k] && !isNaN(S[k].n) ? S[k].n : d; }
    function st(k, d) { return S[k] && S[k].zh ? { zh: S[k].zh, en: S[k].en } : d; }
    c.settings = {
      title: st("标题", { zh: "神的四十张卡", en: "Forty Cards of a God" }),
      tagline: st("副标题", { zh: "", en: "" }),
      startYear: sn("起始年份", 2026), perYear: Math.max(1, sn("每年张数", 4)), cap: Math.max(1, sn("每局上限", 40)),
      cooldown: Math.max(0, sn("重复冷却", 8)), comboDist: Math.max(0, sn("组合判定距离", 10)), unlock: Math.max(1, sn("解锁沉默", 3)),
      question: st("反思问题", { zh: "", en: "" }),
      accel: { from: str(S["加速触发属性"] && S["加速触发属性"].zh).toUpperCase(), at: sn("加速触发值", NaN),
        to: str(S["加速属性"] && S["加速属性"].zh).toUpperCase(), by: sn("加速量", 0), news: st("加速播报", { zh: "", en: "" }) }
    };
    rows("属性").forEach(function (r) {
      var id = str(r["代号"]).toUpperCase(); if (!id) return;
      c.vars.push({ id: id, name: bi(r, "名称"), desc: bi(r, "说明"), init: num(r["初始值"], 50), drift: num(r["每年自动变化"], 0), driftNews: bi(r, "年度播报"),
        topDeath: !/^(否|n|no|false|0)$/i.test(str(r["满格会结束"])) });
      c.varIds[id] = true;
    });
    rows("卡片类型").forEach(function (r) {
      var t = str(r["类型"]); if (!t) return;
      c.types[t] = { name: bi(r, "类型"), L: bi(r, "默认左"), R: bi(r, "默认右") };
    });
    rows("卡片").forEach(function (r) {
      var id = str(r["编号"]).toUpperCase(); if (!id) return;
      var type = str(r["类型"]) || "祈祷";
      if (!c.types[type]) warn.push(id + "：没有「" + type + "」这个类型");
      var k = {
        id: id, type: type, who: bi(r, "发起者"), text: bi(r, "内容"), image: str(r["图片"]),
        L: { label: bi(r, "左选项"), eff: parseEffects(r["左影响"], warn, id + " 左", c.varIds), out: bi(r, "左后果") },
        R: { label: bi(r, "右选项"), eff: parseEffects(r["右影响"], warn, id + " 右", c.varIds), out: bi(r, "右后果") },
        year: num(r["最早年份"], 0), repeat: /^(是|y|yes|true|1)$/i.test(str(r["可重复"])), cond: fw(r["出现条件"]),
        debate: bi(r, "现实争论"), source: bi(r, "来源"),
        links: str(r["来源链接"]).split(/[\s;；,，]+/).filter(function (x) { return /^https?:\/\//.test(x); })
      };
      if (!k.text.zh) warn.push(id + "：内容是空的");
      checkCond(k.cond, warn, id);
      c.cards.push(k);
    });
    rows("结局").forEach(function (r) {
      var id = str(r["编号"]).toUpperCase(); if (!id) return;
      var title = bi(r, "标题"); if (!title.zh) return; // 没写的结局不生效
      c.endings[id] = { id: id, kind: str(r["种类"]), title: title, text: bi(r, "文案") };
    });
    var A = c.settings.accel;
    if (A.from && !c.varIds[A.from]) warn.push("设置：加速触发属性 " + A.from + " 不存在");
    if (A.to && !c.varIds[A.to]) warn.push("设置：加速属性 " + A.to + " 不存在");
    if (!c.vars.length) warn.push("属性表是空的");
    if (!c.cards.length) warn.push("卡片表是空的");
    return c;
  }

  // ---------- 一局 ----------
  function newRun(c, o) {
    o = o || {};
    var st = { lang: o.lang || "zh", rng: o.rng || Math.random, silence: !!o.silence, vars: {}, n: 0,
      chosen: {}, chosenAt: {}, varLast: {}, cardText: "", seen: {}, seenAt: {}, last: {}, used: {}, log: [], history: [], debates: {}, ending: null, card: null };
    c.vars.forEach(function (v) { st.vars[v.id] = v.init; });
    st.history.push(snap(c, st));
    return st;
  }
  function snap(c, st) { var s = { n: st.n }; c.vars.forEach(function (v) { s[v.id] = st.vars[v.id]; }); return s; }
  function when(c, n) { return { year: c.settings.startYear + Math.floor(n / c.settings.perYear), q: (n % c.settings.perYear) + 1 }; }

  function draw(c, st) {
    var y = when(c, st.n).year, cd = c.settings.cooldown;
    var ok = c.cards.filter(function (k) {
      if (k.year && y < k.year) return false;
      if (!test(k.cond, st)) return false;
      if (!k.repeat) return !st.used[k.id];
      return st.last[k.id] === undefined || st.n - st.last[k.id] >= cd;
    });
    if (!ok.length) { // 卡不够：放宽冷却，挑最久没出现的可重复卡
      var rep = c.cards.filter(function (k) { return k.repeat && (!k.year || y >= k.year) && test(k.cond, st) && st.last[k.id] !== st.n - 1; });
      rep.sort(function (a, b) { return (st.last[a.id] || -1) - (st.last[b.id] || -1); });
      ok = rep.slice(0, 2);
    }
    if (!ok.length) return null;
    // 一次性卡稍微优先，保证剧情卡能被看到
    var weighted = [];
    ok.forEach(function (k) { weighted.push(k); if (!k.repeat) weighted.push(k); });
    var k = pick(weighted, st.rng);
    st.card = k;
    st.cardText = pickVar(st, k.id + ":T", k.text);
    return k;
  }

  function label(c, k, side, lang) {
    var t = k[side].label; if (t.zh) return tr(t, lang);
    var ty = c.types[k.type]; return ty ? tr(ty[side], lang) : (side === "L" ? "No" : "Yes");
  }

  // side: "L" | "R" | "S"（沉默：神不表态，人们自己随机选了一边）
  function choose(c, st, side) {
    var k = st.card, when0 = when(c, st.n), changes = {};
    var silent = side === "S", act = silent ? (st.rng() < 0.5 ? "L" : "R") : side;
    st.seen[k.id] = true; st.seenAt[k.id] = st.n; st.last[k.id] = st.n; if (!k.repeat) st.used[k.id] = true;
    var e = k[act].eff;
    Object.keys(e).forEach(function (v) { if (st.vars[v] !== undefined) { st.vars[v] += e[v]; changes[v] = (changes[v] || 0) + e[v]; } });
    st.chosen[k.id + "-" + act] = true; st.chosenAt[k.id + "-" + act] = st.n;
    if (k.debate.zh) st.debates[k.id] = k;
    var out = pickVar(st, k.id + ":" + act, k[act].out);
    st.log.push({ card: k.id, side: act, silent: silent, year: when0.year, q: when0.q, text: st.cardText, out: out });
    st.n++;
    var res = { side: act, silent: silent, changes: changes, out: out, tick: null };
    var dead = check(c, st);
    if (!dead && st.n % c.settings.perYear === 0) { // 新的一年：自动变化
      var drift = {}, news = [];
      c.vars.forEach(function (v) {
        if (v.drift) { st.vars[v.id] += v.drift; drift[v.id] = v.drift; var t = tr(v.driftNews, st.lang); if (t) news.push(t); }
      });
      var A = c.settings.accel; // 人类太聪明时，AI 额外加速
      if (A.from && A.to && A.by && !isNaN(A.at) && st.vars[A.from] >= A.at) {
        st.vars[A.to] += A.by; drift[A.to] = (drift[A.to] || 0) + A.by;
        var an = tr(A.news, st.lang); if (an) news.push(an);
      }
      res.tick = { year: when(c, st.n).year, drift: drift, news: news };
      dead = check(c, st);
    }
    st.history.push(snap(c, st));
    if (dead) finish(c, st, dead);
    else if (st.n >= c.settings.cap) finish(c, st, survive(c, st));
    st.card = null;
    return res;
  }

  function check(c, st) {
    var d = c.settings.comboDist, edge = [];
    c.vars.forEach(function (v) {
      var x = st.vars[v.id];
      if (x <= 0 || (x >= 100 && v.topDeath)) edge.push({ id: v.id, at: x <= 0 ? 0 : 100, over: x <= 0 ? -x : x - 100 });
    });
    c.vars.forEach(function (v) { st.vars[v.id] = Math.max(0, Math.min(100, st.vars[v.id])); });
    if (!edge.length) return null;
    edge.sort(function (a, b) { return b.over - a.over; });
    var main = edge[0];
    var near = c.vars.filter(function (v) { return v.id !== main.id && (st.vars[v.id] <= d || st.vars[v.id] >= 100 - d); })
      .map(function (v) { return { id: v.id, at: st.vars[v.id] <= d ? 0 : 100, dist: Math.min(st.vars[v.id], 100 - st.vars[v.id]) }; });
    near.sort(function (a, b) { return a.dist - b.dist; });
    var order = c.vars.map(function (v) { return v.id; });
    var ids = [];
    if (near.length >= 2 && c.endings["END-ALL"]) ids.push("END-ALL");
    if (near.length) {
      var pair = [main, near[0]].sort(function (a, b) { return order.indexOf(a.id) - order.indexOf(b.id); });
      ids.push("END-" + pair[0].id + "-" + pair[0].at + "+" + pair[1].id + "-" + pair[1].at);
    }
    ids.push("END-" + main.id + "-" + main.at);
    for (var i = 0; i < ids.length; i++) if (c.endings[ids[i]]) return ids[i];
    return ids[ids.length - 1];
  }
  function survive(c, st) {
    var stable = c.vars.every(function (v) { return st.vars[v.id] >= 25 && st.vars[v.id] <= 75; });
    return stable ? "END-SURVIVE-STABLE" : "END-SURVIVE-EDGE";
  }
  function finish(c, st, id) {
    var e = c.endings[id] || { id: id, kind: "", title: { zh: id, en: id }, text: { zh: "", en: "" } };
    var w = when(c, Math.max(0, st.n - 1));
    st.ending = { id: id, kind: e.kind, title: tr(e.title, st.lang), text: tr(e.text, st.lang), cards: st.n, year: w.year, q: w.q,
      survived: id.indexOf("END-SURVIVE") === 0 };
  }

  function magnitude(x) { var a = Math.abs(x); return a === 0 ? 0 : a <= 5 ? 1 : a <= 10 ? 2 : 3; }

  var api = { variants: variants, normalize: normalize, newRun: newRun, draw: draw, choose: choose, label: label, when: when, tr: tr, test: test, magnitude: magnitude };
  if (typeof module !== "undefined" && module.exports) module.exports = api; else root.Engine = api;
})(this);
