/* 회화 문제은행: 배운 문장으로 무작위 시험을 만든다. 낙낙회화와 심쿵회화가 같은 파일을 쓴다.
   문장은 여기에 없고, 앱이 로그인한 사람에게 받은 것을 넘겨준다.
   문장 하나 = {id, fam(같은 틀 묶음), u(단원 번호), en, ko, sit(상황), ask(앞사람 말)} */
const TB = (() => {
const LV = {lo:"하", mid:"중", hi:"상"}, KD = {mc:"객관식", sa:"주관식", wr:"서술형"}, NO = "①②③④";
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c])).replace(/\n/g, "<br>");
const shuf = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
/* 채점: 대소문자·문장부호·줄임말 차이는 봐준다 */
const norm = s => String(s || "").toLowerCase().replace(/[’‘`]/g, "'").replace(/\bwon't\b/g, "will not").replace(/\bcan't\b|\bcannot\b/g, "can not").replace(/n't\b/g, " not").replace(/\bi'm\b/g, "i am")
  .replace(/'re\b/g, " are").replace(/'ll\b/g, " will").replace(/'ve\b/g, " have").replace(/'d\b/g, " would").replace(/\blet's\b/g, "let us").replace(/\bwanna\b/g, "want to").replace(/\bgonna\b/g, "going to").replace(/'s\b/g, " is").replace(/[^a-z0-9가-힣 ]/g, " ").replace(/\s+/g, " ").trim();
const right = (x, v) => x.a.some(a => norm(a) === norm(v));

/* ---------- 헷갈리지 않는 보기: 뜻이 비슷한 문장은 보기로 쓰지 않는다 ---------- */
const NEAR = [/괜찮|좋아|좋네|좋다|좋습|좋은|좋으|완벽|잘했|잘 했/, /멋지|멋져|대박|최고|굉장/, /재밌|재미|신나|흥미|즐거/, /안녕|잘 가|잘 자|나중에 봐|또 봐|이따|안부|수고/, /고마|고맙|감사/, /미안|죄송|실수|실례/, /지냈|지내|어때|어떠|어땠|안녕하|일은/, /날씨|비가|눈이|더운|덥|춥|추워|추우/,
  /며칠|몇 일|요일|날짜/, /드실|드릴|드시|드세|마실|마셔|먹을|먹겠|먹고|먹자|먹어|주문|식사/, /감기|코가|아파|아프|몸이|몸 상태|컨디션|열이|열 나|소화|통증/, /어울|입었|입어|유행/, /버스|내려|정거장|데려다|태워/, /넣어/, /다시|한 번 더|한번|또 /, /기다려|잠깐|잠시|금방|곧/, /모르|몰라|이해/, /도와|도움/, /끝|다 했|마쳤|마치|다 됐/, /비켜|지나/,
  /선물/, /할게|처리/, /싫|안 돼|안돼|말도/, /어디/, /얼마/, /언제|몇 시/, /같이|만나|모임|파티/, /술|취|건배|맥주/, /살이|몸무게|체중/, /머리/, /정말|진짜/, /가자|갈까|갈게|가야/, /주세요|주실|주시/];
const sig = s => s.sig || (s.sig = NEAR.map((r, i) => r.test(s.ko) ? i : -1).filter(i => i >= 0));
const grams = (t, k) => { const z = t.toLowerCase().replace(/[^가-힣a-z0-9]/g, ""); return new Set(Array.from({length:Math.max(0, z.length - 1)}, (_, i) => z.slice(i, i + 2))); };
const over = (a, b) => { let n = 0; a.forEach(x => b.has(x) && n++); return n / Math.max(1, Math.min(a.size, b.size)); };
function near(a, b) {
  if (norm(a.ko) === norm(b.ko) || norm(a.en) === norm(b.en) || sig(a).some(i => sig(b).includes(i))) return true;
  a.gk = a.gk || grams(a.ko); b.gk = b.gk || grams(b.ko); a.ge = a.ge || grams(a.en); b.ge = b.ge || grams(b.en);
  return over(a.gk, b.gk) >= .4 || over(a.ge, b.ge) >= .6;
}
/* 뜻이 거의 같은 감탄사·인사 틀(낙낙회화): 대화·상황 문제로는 답이 여럿이라 내지 않는다 */
const LOOSE = new Set("3-6 7-0 9-1 10-2 10-3 16-3 17-4 18-4 19-4 20-2 21-0 22-5 24-4 30-2".split(" "));
const flat = t => norm(t).replace(/조금/g, "좀").replace(/ /g, ""), within = (a, b) => flat(a).includes(flat(b)) || flat(b).includes(flat(a));
/* 같은 틀에서 낱말 하나만 바꾼 문장(I have a cold / headache)은 뜻이 분명히 달라 보기로 좋다 */
const three = (x, pool, kin) => { const ok = [], P = shuf(pool).sort((a, b) => kin ? (b.fam === x.fam) - (a.fam === x.fam) : 0);
  for (const y of P) { if (ok.length === 3) break; if (y.id === x.id || (y.fam === x.fam && LOOSE.has(x.fam)) || (y.fam === x.fam ? within(y.ko, x.ko) || norm(y.en) === norm(x.en) : near(x, y)) || ok.some(z => norm(z.ko) === norm(y.ko) || norm(z.en) === norm(y.en))) continue; ok.push(y); }
  return ok.length === 3 ? ok : null; };

/* 듣고 고르기의 보기는 소리가 비슷한(첫 낱말이 같은) 문장부터 */
const ears = (x, pool) => { const a = norm(x.en).split(" ")[0], rank = y => (y.fam === x.fam ? 0 : norm(y.en).split(" ")[0] === a ? 1 : 2), ok = []; for (const y of shuf(pool).sort((p, q) => rank(p) - rank(q))) { if (ok.length === 3) break; if (y.id !== x.id && ![x, ...ok].some(z => norm(z.en) === norm(y.en))) ok.push(y); } return ok.length === 3 ? ok : null; };

/* ---------- 문제 만들기 ---------- */
const SKIP = new Set("the and you are for was were this that these those your his her him she they them our have has had can could will would shall should may must does did not with from here there what when where which who whom why how some any its it's than then too very been being into".split(" "));
const words = en => en.split(" ").map((w, i) => ({w:w.replace(/^[^A-Za-z]+|[^A-Za-z]+$/g, ""), i, raw:w}));
const canBlank = en => words(en).filter(t => /^[A-Za-z]{3,}$/.test(t.w) && !SKIP.has(t.w.toLowerCase()) && (t.i === 0 || t.w === t.w.toLowerCase()));
const hint = w => w.replace(/[A-Za-z]/g, (c, i, t) => t.slice(0, i).search(/[A-Za-z]/) < 0 ? c : "\u00a0_");   /* 낱말마다 첫 글자와 글자 수 */
const lines = en => en.split(/(?<=[.?!])\s+(?=[A-Z])/).filter((t, i, L) => !/^Ms\.$/.test(L[i - 1] || "")).length;
/* 첫 글자와 글자 수가 같고 뜻도 맞는 다른 낱말은 함께 정답으로 받는다 */
const alts = (x, a) => [a, ...[[/\btour\b/i, "trip"], ...(/좋아/.test(x.ko) ? [[/\blove\b/i, "like"]] : [])].filter(([r]) => r.test(a)).map(([r, w]) => a.replace(r, w))];
const FREE = /most convenient|in the morning tomorrow|just now|sometimes/;   /* 때를 나타내는 말의 자리가 자유로워 배열의 답이 여럿인 문장 */
const MAKE = {
  /* 하 */
  ko: (x, P) => { const o = three(x, P); return o && {k:"mc", q:"다음 문장의 뜻으로 알맞은 것은?", t:x.en, a:[x.ko], c:o.map(y => y.ko)}; },
  en: (x, P) => { const o = three(x, P); return o && {k:"mc", q:"다음 뜻에 맞는 문장은?", t:x.ko, a:[x.en], c:o.map(y => y.en)}; },
  listen: (x, P) => { const o = three(x, P); return o && {k:"mc", q:"소리를 듣고 알맞은 뜻을 고르세요.", t:"", say:x.id, a:[x.ko], c:o.map(y => y.ko), n:x.en}; },
  /* 중 */
  talk: (x, P) => { const o = x.ask && !LOOSE.has(x.fam) && three(x, P, true); return o && {k:"mc", q:"빈칸에 알맞은 말은?", t:`A: ${x.ask}\nB: ____ (${x.ko})`, a:[x.en], c:o.map(y => y.en)}; },
  sit: (x, P) => { const o = x.sit && !LOOSE.has(x.fam) && three(x, P, true); return o && {k:"mc", q:"상황에 맞게 할 말을 고르세요.", t:`${x.sit}\n“${x.ko}”`, a:[x.en], c:o.map(y => y.en)}; },
  hear: (x, P) => { const o = ears(x, P); return o && {k:"mc", q:"소리를 듣고 들은 문장을 고르세요.", t:"", say:x.id, a:[x.en], c:o.map(y => y.en), n:x.ko}; },
  blank: x => { const L = canBlank(x.en); if (!L.length) return null; const t = shuf(L)[0], T = x.en.split(" "); T[t.i] = t.raw.replace(t.w, "____"); return {k:"ty", q:"우리말에 맞게 빈칸에 알맞은 낱말을 쓰세요.", t:`${T.join(" ")}\n${x.ko}`, a:alts(x, t.w), h:hint(t.w), n:x.en}; },
  order: x => { const T = x.en.split(" "); if (T.length < 3 || T.length > 12 || lines(x.en) > 1 || FREE.test(x.en)) return null; let m, g = 0; do m = shuf(T.map((_, i) => i)); while (m.map(i => T[i]).join(" ") === x.en && g++ < 9); return {k:"or", q:"우리말에 맞게 순서대로 배열하세요.", t:x.ko, a:[x.en], w:m.map(i => T[i])}; },
  /* 상 */
  pair: (x, P, busy, wrongs) => { const L = shuf(P).filter(y => y.fam !== x.fam && !near(x, y)), wrong = L.find(y => !busy.has(y.fam)); if (!wrong) return null; const o = []; for (const y of L) { if (o.length === 3) break; if (y === wrong || busy.has(y.fam) || wrongs.has(y.fam) || near(y, wrong) || o.some(z => z.fam === y.fam || near(z, y))) continue; o.push(y); }
    return o.length === 3 ? {k:"mc", q:"뜻이 잘못 짝지어진 것은?", t:"", a:[`${x.en} – ${wrong.ko}`], c:o.map(y => `${y.en} – ${y.ko}`), n:`${x.en} – ${x.ko}`, also:o.map(y => y.fam).concat(wrong.fam), bad:wrong.fam} : null; },
  two: x => { const T = words(x.en), L = canBlank(x.en).flatMap(t => [t.i - 1, t.i]).filter(i => i > 0 && T[i + 1] && /^[a-z]{2,}$/.test(T[i].raw) && /^[a-z]{2,}$/.test(T[i + 1].w)); if (!L.length) return null; const i = shuf(L)[0], R = x.en.split(" "), a = `${T[i].w} ${T[i + 1].w}`; R.splice(i, 2, T[i + 1].raw.replace(T[i + 1].w, "____ ____")); return {k:"ty", q:"우리말에 맞게 빈칸에 알맞은 두 낱말을 쓰세요.", t:`${R.join(" ")}\n${x.ko}`, a:alts(x, a), h:`${hint(T[i].w)}  /  ${hint(T[i + 1].w)}`, n:x.en}; },
  write: (x, P) => { const T = x.en.split(" "); return T.length > 1 && {k:"ty", q:"배운 문장을 영어로 쓰세요.", t:x.ko, a:[...alts(x, x.en), ...P.filter(y => norm(y.ko) === norm(x.ko) && norm(y.en) !== norm(x.en)).map(y => y.en)], h:T.map(hint).join("\u2003")}; },
};
const USE = {mc:{lo:["ko","en","listen"], mid:["talk","sit","hear","en"], hi:["pair","talk","en"]}, sa:{mid:["blank"], hi:["two","blank"]}, wr:{mid:["order"], hi:["write"]}};
/* 쓰기 문제 a 의 완성 문장이 문제 b 에 그대로 보이면 답을 알려 주는 셈이다 */
const seen = q => ` ${norm([q.t, ...(q.c || []), q.c ? q.a[0] : "", (q.w || []).join(" ")].join(" "))} `;
const tells = (a, b) => { if (a.k === "mc") return false; const s = norm(a.k === "ty" && a.n ? a.n : a.a[0]); return s.includes(" ") && seen(b).includes(` ${s} `); };
/* items: 시험 낼 문장, all: 보기로 쓸 문장, f: {lv:[…], c:{mc,sa,wr}, audio, used} */
function make(items, all, f) {
  const G = {mc:[], sa:[], wr:[]}, busy = new Set(), pen = new Set(), shown = new Set(), wrongs = new Set(), used = f.used || new Map(), was = x => used.get(x.id) || 0;
  /* 쓰기 문제의 답이 객관식에 보이지 않게 틀을 나눠 쓴다. 범위가 좁을 때 쓰기가 틀을 다 차지하지 않도록 객관식 몫을 남긴다. */
  const fams = new Set(items.map(x => x.fam)).size, mcOn = f.c.mc && f.lv.some(l => USE.mc[l]), room = fams - (mcOn ? Math.min(f.c.mc, Math.ceil(fams * .25)) : 0), wrN = f.c.wr || 0, saN = f.c.sa || 0;
  const cap = {wr:saN ? Math.ceil(room * wrN / (wrN + saN)) : room, sa:room, mc:Infinity}, wrote = new Set();
  const order = shuf(items).sort((a, b) => was(a) - was(b) || (a.id === a.fam ? 0 : 1) - (b.id === b.fam ? 0 : 1));
  for (const kd of ["wr", "sa", "mc"]) {
    const lv = f.lv.filter(l => USE[kd][l]); if (!lv.length) continue;
    let turn = Math.random() * 6 | 0;
    for (const pass of [0, 1]) for (const x of order) {   /* 두 번째에는 같은 틀의 다른 문장도 객관식으로 낸다 */
      if (G[kd].length >= (f.c[kd] || 0)) break;
      const more = kd === "wr" && pass && wrote.has(x.fam) && !G.wr.some(q => q.id === x.id);   /* 영어로 쓰기는 틀이 같아도 서로 답을 알려 주지 않는다 */
      if (!more && ((kd !== "mc" && pen.size >= cap[kd]) || pen.has(x.fam) || shown.has(x.fam) || G.mc.some(q => q.id === x.id) || (busy.has(x.fam) && (kd !== "mc" || !pass)))) continue;
      const P = kd === "mc" ? all.filter(y => !pen.has(y.fam)) : all; let q = null, l;
      if (more) { l = "hi"; q = MAKE.write(x, all); }
      for (let j = 0; j < lv.length && !q; j++) { l = lv[(turn + j) % lv.length];
        const T = USE[kd][l].filter(t => f.audio || (t !== "listen" && t !== "hear")), s = kd === "mc" && l !== "hi" ? shuf(T.filter(t => t !== "en" || l === "lo")).concat(l === "mid" ? ["en"] : []) : T;
        for (const t of s) { q = MAKE[t](x, P, new Set([...busy, ...pen]), new Set([...wrongs, ...shown])); if (q) break; } }
      if (!q || [...G.wr, ...G.sa, ...G.mc].some(o => tells(o, q) || tells(q, o))) continue;
      turn++; busy.add(x.fam); if (kd !== "mc") pen.add(x.fam); if (kd === "wr" && l === "hi") wrote.add(x.fam);
      (q.also || []).forEach(y => shown.add(y)); if (q.bad) wrongs.add(q.bad); delete q.also; delete q.bad;
      G[kd].push({id:x.id, kd, lv:l, ...q});
    }
  }
  /* 빈칸의 답이 다른 문제에 보이면 다른 낱말로, 그래도 보이면 아직 안 쓴 다른 문장으로 바꾼다 */
  G.sa.forEach((q, n) => { const rest = [...G.mc, ...G.sa, ...G.wr].filter(o => o !== q), T = rest.map(seen).join(" "), show = z => norm(z.a[0]).split(" ").filter(w => T.includes(` ${w} `)).length, type = q.a[0].includes(" ") ? "two" : "blank"; let best = q;
    const tryOn = (x, k) => { for (let i = 0; i < k && show(best); i++) { const z = MAKE[type](x); if (!z) return; if (show(z) < show(best) && !rest.some(o => tells(o, z) || tells(z, o))) best = {...q, ...z, id:x.id}; } };
    tryOn(items.find(y => y.id === q.id), 12);
    for (const x of order) { if (!show(best)) break; if (!busy.has(x.fam) && !shown.has(x.fam)) tryOn(x, 4); }
    if (best.id !== q.id) busy.add(items.find(y => y.id === best.id).fam); G.sa[n] = best; });
  /* 순서를 섞은 뒤 정답 번호를 고르게, 세 번 이어지지 않게 놓는다 */
  const mc = shuf(G.mc); let seats, g = 0; do { seats = []; while (seats.length < mc.length) seats.push(...shuf([0,1,2,3])); } while (g++ < 50 && seats.slice(0, mc.length).some((s, i) => s === seats[i + 1] && s === seats[i + 2]));
  mc.forEach((q, i) => { const c = shuf(q.c); c.splice(seats[i], 0, q.a[0]); q.c = c; });
  return [...mc, ...G.sa, ...G.wr];
}

/* ---------- 인쇄 ---------- */
const count = Q => Object.keys(KD).map(k => [KD[k], Q.filter(q => q.kd === k).length]).filter(x => x[1]).map(x => x.join(" ")).join(" · ");
function html(p, what) {
  const Q = p.q, hd = (l, r) => `<div class="hd"><div><b>스텔라의 심쿵영어</b> · ${l}</div><div>${r}</div></div><h1>${esc(p.title)}</h1>`, part = i => i && Q[i - 1].kd === Q[i].kd ? "" : `<div class="pt">${KD[Q[i].kd]}</div>`;
  const show = (q, i) => `${part(i)}<div class="c"><div class="t"><span class="n">${i + 1}</span><div>${esc(q.q)}${q.t ? `<div class="tx">${esc(q.t)}</div>` : ""}</div></div>${q.k === "mc" ? `<div class="o">${q.c.map((c, j) => `<div>${NO[j]} <span>${esc(c)}</span></div>`).join("")}</div>`
    : `<div class="k">${q.k === "or" ? "( " + q.w.map(esc).join(" / ") + " )" : "첫 글자: " + esc(q.h)}</div><div class="ln ${q.kd === "sa" ? "sh" : ""}"></div>`}</div>`;
  const ans = (q, i) => `${part(i)}<div class="a"><span class="n">${i + 1}</span><b>${q.k === "mc" ? NO[q.c.indexOf(q.a[0])] + " " : ""}${esc(q.a[0])}</b> <small>${LV[q.lv]}</small>${q.n ? `<div class="k">${esc(q.n)}</div>` : ""}${q.a.length > 1 ? `<div class="k">※ 인정: ${q.a.slice(1).map(esc).join(" / ")}</div>` : ""}</div>`;
  const a = hd("회화 시험", `날짜 <span class="nm"></span> 이름 <span class="nm"></span> 점수 <span class="nm"></span> / ${Q.length}`) + `<div class="cols">${Q.map(show).join("")}</div>`;
  const b = hd("정답", `모두 ${Q.length}문제`) + `<div class="cols">${Q.map(ans).join("")}</div>${Q.some(q => q.kd === "wr") ? '<p class="k" style="padding:8px 0 0">서술형은 배운 문장이 기준이에요. 뜻이 같은 다른 문장은 선생님이 보고 정답으로 해 주세요.</p>' : ""}`;
  return what === "q" ? a : what === "a" ? b : a + '<div class="pb"></div>' + b;
}
const CSS = `@page{size:A4;margin:9mm 10mm}*{box-sizing:border-box}body{font-family:'Noto Sans KR','Malgun Gothic','Apple SD Gothic Neo',sans-serif;color:#222;background:#fff;margin:0;font-size:10.5pt;line-height:1.45;-webkit-print-color-adjust:exact;print-color-adjust:exact}
  .bar{position:sticky;top:0;background:#fff;padding:8px;border-bottom:1px solid #ddd;text-align:right}.bar button{font:inherit;padding:8px 16px;border:0;background:#d4544b;color:#fff;border-radius:8px;cursor:pointer}.pg{max-width:190mm;margin:0 auto;padding:6mm 0}@media print{.bar{display:none}.pg{padding:0;max-width:none}}
  .hd{display:flex;justify-content:space-between;align-items:flex-end;font-size:9.5pt;border-bottom:1.5px solid #d4544b;padding-bottom:3px;gap:10px}.nm{display:inline-block;min-width:62px;border-bottom:1px solid #999;margin-right:6px}h1{font-size:13pt;margin:6px 0 8px}
  .cols{column-count:2;column-gap:8mm;column-rule:1px solid #e5e5e5}.n{color:#d4544b;font-weight:700;min-width:22px;flex:none;display:inline-block}small{color:#666;font-size:8.5pt}.pt{font-weight:700;padding:3px 8px;margin:4px 0 6px;background:#f3f4f6;border-radius:4px;break-after:avoid}
  .c{break-inside:avoid;padding:5px 0 13px;font-size:10pt}.t{display:flex}.t>div{flex:1;min-width:0}.tx{font-weight:600;padding-top:2px}.o{padding:3px 0 0 22px}.o>div{display:flex;gap:5px;padding:1px 0}.k{padding-left:22px;color:#444;font-size:9pt}.ln{margin:0 0 0 22px;height:32px;border-bottom:1px solid #777}.ln.sh{width:60%}.a{break-inside:avoid;padding:3px 0;font-size:9.5pt}.pb{break-after:page}`;
function print(p, what, win) {
  const w = win || window.open("", "_blank"); if (!w) return false;
  w.document.write(`<!doctype html><html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(p.title)}${what === "a" ? " 정답" : ""}</title><style>${CSS}</style></head><body><div class="bar"><button onclick="print()">인쇄 / PDF로 저장</button></div><div class="pg">${html(p, what)}</div></body></html>`);
  w.document.close(); setTimeout(() => { try { w.focus(); w.print(); } catch (e) { /* 단추로 인쇄 */ } }, 400); return true;
}

/* ---------- 화면 ---------- */
const UI = `.tb{display:grid;gap:14px;max-width:760px;width:100%;margin:0 auto;font-size:16px;line-height:1.55}.tb .bx{background:var(--panel,var(--card,#fff));border:1.5px solid var(--line,#e5ddd6);border-radius:18px;padding:16px;display:grid;gap:12px;min-width:0}
  .tb h2,.tb h3,.tb p{margin:0}.tb h2{font-size:21px}.tb h3{font-size:16px}.tb .mu{color:var(--sub,var(--muted,#6c758c));font-size:14px}.tb .r{display:flex;flex-wrap:wrap;gap:8px;align-items:center}
  .tb button{font:inherit;font-weight:700;color:inherit;cursor:pointer;border:1.5px solid var(--line,#ddd);background:transparent;border-radius:12px;padding:9px 14px;min-height:44px}.tb button:disabled{opacity:.5;cursor:default}.tb button:focus-visible,.tb input:focus-visible{outline:3px solid #3C78D0;outline-offset:2px}
  .tb .go{background:#2F6FC4;border-color:#2F6FC4;color:#fff}.tb [aria-pressed=true]{background:#2F6FC4;border-color:#2F6FC4;color:#fff}.tb .us{display:flex;flex-wrap:wrap;gap:6px;max-height:232px;overflow-y:auto;padding:2px}.tb .us button{min-width:48px;padding:7px 9px}
  .tb .ch{display:grid;gap:8px}.tb .ch button{text-align:left;display:flex;gap:8px;font-weight:600}.tb .ok{background:#2f9e6e!important;border-color:#2f9e6e!important;color:#fff!important;opacity:1!important}.tb .no{background:#d64545!important;border-color:#d64545!important;color:#fff!important;opacity:1!important}
  .tb .tx{font-size:20px;font-weight:700}.tb input{font:inherit;color:inherit;background:transparent;border:1.5px solid var(--line,#ddd);border-radius:12px;padding:11px 12px;width:100%;min-width:0}.tb .nu{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}.tb .slot{min-height:58px;border:2px dashed var(--line,#ddd);border-radius:12px;padding:6px;display:flex;flex-wrap:wrap;gap:6px}
  .tb .pr{height:8px;border-radius:9px;background:var(--line,#ddd);overflow:hidden}.tb .pr i{display:block;height:100%;background:#2F6FC4}.tb .sc{font-size:44px;font-weight:800;text-align:center}.tb .li{display:grid;gap:8px;border-top:1.5px solid var(--line,#ddd);padding-top:12px}.tb .rs{border-radius:12px;padding:10px 12px;border:2px solid}.tb .rs.y{border-color:#2f9e6e}.tb .rs.x{border-color:#d64545}`;
const css = () => { if (!document.getElementById("tbcss")) { const s = document.createElement("style"); s.id = "tbcss"; s.textContent = UI; document.head.append(s); } };
/* o: {title, make(), say(id), end(문제 수, 맞힌 수), back()} */
function play(host, o) {
  css(); let L = [], i = 0, bad = [], out = null, pk = [], again = false;
  const start = l => { L = l || o.make(); again = !!l; i = 0; bad = []; out = null; pk = []; draw(); scrollTo(0, 0); if (L[0] && L[0].say) o.say(L[0].say); };
  const answer = v => { const x = L[i]; if (out || !norm(v)) return; const ok = right(x, v); if (!ok) bad.push(x); out = {ok, v}; draw(); };
  const next = () => { i++; out = null; pk = []; draw(); scrollTo(0, 0); if (L[i] && L[i].say) o.say(L[i].say); };
  function draw() {
    const x = L[i], top = `<div class="r"><button data-b>← 돌아가기</button><h2>${esc(o.title)}</h2></div>`;
    if (!x) { const n = L.length, ok = n - bad.length; if (n && !again && out !== "end") o.end(n, ok);
      host.innerHTML = `<div class="tb">${top}<div class="bx">${n ? `<div class="sc">${Math.round(ok / n * 100)}점</div><p style="text-align:center">${n}문제 가운데 ${ok}문제를 맞혔어요.</p><div class="r" style="justify-content:center">${bad.length ? "<button data-bad>틀린 문제만 다시</button>" : ""}<button class="go" data-new>새 문제로 한 번 더</button></div>` : "<p>아직 낼 수 있는 문제가 없어요.</p>"}</div></div>`; out = "end"; }
    else { let b;
      if (x.k === "mc") b = `<div class="ch">${x.c.map((c, j) => `<button data-c="${j}" ${out ? "disabled" : ""} class="${out ? c === x.a[0] ? "ok" : c === out.v ? "no" : "" : ""}"><b>${NO[j]}</b><span>${esc(c)}</span></button>`).join("")}</div>`;
      else if (x.k === "or") b = `<div class="slot">${pk.map((j, n) => `<button data-un="${n}" ${out ? "disabled" : ""}>${esc(x.w[j])}</button>`).join("")}</div>${out ? "" : `<div class="r">${x.w.map((w, j) => pk.includes(j) ? "" : `<button data-pk="${j}">${esc(w)}</button>`).join("")}</div>${pk.length === x.w.length ? '<button class="go" data-ok>확인</button>' : ""}`}`;
      else b = `${out ? "" : `<p class="mu">첫 글자: ${esc(x.h)}</p>`}<input id="tbi" aria-label="답 쓰기" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="여기에 써요" value="${out ? esc(out.v) : ""}" ${out ? "readonly" : ""}>${out ? "" : '<button class="go" data-ok>확인</button>'}`;
      host.innerHTML = `<div class="tb">${top}<div class="pr"><i style="width:${i / L.length * 100}%"></i></div><div class="bx"><p class="mu">${i + 1} / ${L.length}</p><h3>${esc(x.q)}</h3>${x.t ? `<p class="tx">${esc(x.t)}</p>` : ""}${x.say ? '<button data-say>🔊 다시 듣기</button>' : ""}${b}
        ${out ? `<div class="rs ${out.ok ? "y" : "x"}" role="status"><b>${out.ok ? "맞았어요!" : (x.kd === "wr" ? "배운 문장과 비교해 보세요: " : "정답: ") + esc(x.a[0])}</b>${x.n ? `<p>${esc(x.n)}</p>` : ""}</div><button class="go" data-next>${i + 1 < L.length ? "다음" : "결과 보기"}</button>` : ""}</div></div>`; }
    const on = (s, f) => host.querySelectorAll(s).forEach(e => e.onclick = ev => { ev.stopPropagation(); f(e); }), box = host.querySelector("#tbi");
    on("[data-b]", o.back); on("[data-c]", e => answer(x.c[+e.dataset.c])); on("[data-say]", () => o.say(x.say)); on("[data-pk]", e => { pk.push(+e.dataset.pk); draw(); }); on("[data-un]", e => { pk.splice(+e.dataset.un, 1); draw(); });
    on("[data-ok]", () => answer(x.k === "or" ? pk.map(j => x.w[j]).join(" ") : box.value)); on("[data-next]", next); on("[data-new]", () => start()); on("[data-bad]", () => start(bad.slice()));
    if (box && !out) { box.focus(); box.onkeydown = e => { if (e.key === "Enter" && !e.isComposing) { e.preventDefault(); answer(box.value); } }; } const nx = host.querySelector("[data-next]"); if (nx) nx.focus();
  }
  start();
}
const when = t => { const d = new Date(t); return `${d.getMonth() + 1}/${d.getDate()} ${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`; };
const range = (U, name) => U.length < 4 ? U.map(u => name(u)).join(", ") : `${name(U[0])} 외 ${U.length - 1}개`;
/* 학생: 단원과 난이도를 고르고 푼다. o: {name(u), units, now, get(U)→{items,all}, runs, save(run), say, back, msg} */
function student(host, o) {
  css(); let U = o.now && o.units.includes(o.now) ? [o.now] : o.units.slice(-1), lv = "lo";
  const draw = () => {
    host.innerHTML = `<div class="tb"><div class="r"><button data-b>← 돌아가기</button><h2>🎲 문제은행</h2></div><div class="bx">${o.units.length ? `<h3>어디까지 시험 볼까요?</h3><div class="r"><button data-all>배운 곳 모두</button><span class="mu">여러 개 골라도 돼요</span></div><div class="us">${o.units.map(u => `<button data-u="${u}" aria-pressed="${U.includes(u)}">${u}</button>`).join("")}</div>
      <h3>난이도</h3><div class="r">${Object.entries({lo:"하 · 고르기", mid:"중 · 빈칸과 배열", hi:"상 · 영어로 쓰기"}).map(([k, t]) => `<button data-l="${k}" aria-pressed="${lv === k}">${t}</button>`).join("")}</div><button class="go" data-go ${U.length ? "" : "disabled"}>무작위 10문제 시작</button>` : `<p>${esc(o.empty)}</p>`}</div>
      ${o.runs().length ? `<div class="bx"><h3>내 점수</h3>${o.runs().slice(-8).reverse().map(r => `<p>${when(r.t)} · ${esc(range(r.u, o.name))} · ${LV[r.lv]} · <b>${Math.round(r.ok / r.n * 100)}점</b></p>`).join("")}</div>` : ""}</div>`;
    const on = (s, f) => host.querySelectorAll(s).forEach(e => e.onclick = ev => { ev.stopPropagation(); f(e); });
    on("[data-b]", o.back); on("[data-all]", () => { U = U.length === o.units.length ? [] : o.units.slice(); draw(); }); on("[data-u]", e => { const u = +e.dataset.u; U = U.includes(u) ? U.filter(x => x !== u) : [...U, u].sort((a, b) => a - b); draw(); }); on("[data-l]", e => { lv = e.dataset.l; draw(); });
    on("[data-go]", async e => { e.disabled = true; e.textContent = "문제를 만드는 중…"; let D; try { D = await o.get(U); } catch (x) { o.msg("문제를 불러오지 못했어요. 다시 눌러 주세요."); return draw(); }
      if (!host.isConnected || !host.contains(e)) return; const seen = new Map(), c = {lo:{mc:10}, mid:{mc:5, sa:3, wr:2}, hi:{mc:3, sa:3, wr:4}}[lv];
      play(host, {title:`문제은행 · ${LV[lv]}`, say:o.say, back:draw, end:(n, ok) => o.save({t:Date.now(), u:U, lv, n, ok}), make:() => { const Q = make(D.items, D.all, {lv:[lv], c, audio:true, used:seen}); Q.forEach(q => seen.set(q.id, (seen.get(q.id) || 0) + 1)); return Q; }}); });
  };
  draw();
}
/* 선생님: 시험지를 만들어 인쇄한다. 만든 것은 이 기기에 30장까지 남는다. o: {key, title, name(u), units, get, back, msg} */
function teacher(host, o) {
  css(); const load = () => { try { return JSON.parse(localStorage.getItem(o.key) || "[]"); } catch (e) { return []; } }, keep = L => { try { localStorage.setItem(o.key, JSON.stringify(L.slice(0, 30))); return true; } catch (e) { return false; } };
  const f = {u:[o.units[0]], lv:["lo", "mid"], c:{mc:10, sa:5, wr:5}}; let sure = null;
  const build = async s => { const win = window.open("", "_blank"); if (!win) return o.msg("팝업이 막혀 있어요. 주소창 옆에서 팝업을 허용해 주세요.");
    try { const D = await o.get(s.u), used = new Map(), P = load(); P.forEach(p => p.q.forEach(q => used.set(q.id, (used.get(q.id) || 0) + 1))); const q = make(D.items, D.all, {...s, used}); if (!q.length) { win.close(); return o.msg("고른 범위에 낼 수 있는 문제가 없어요."); }
      const base = `${o.title} · ${range(s.u, o.name)} · ${s.lv.map(l => LV[l]).join("")}`, no = P.filter(p => p.base === base).length + 1, p = {t:Date.now(), base, title:no > 1 ? `${base} (${no}회)` : base, f:JSON.parse(JSON.stringify(s)), q}, ok = keep([p, ...P]); print(p, "", win);
      const want = s.c.mc + s.c.sa + s.c.wr; o.msg((q.length < want ? `이 범위에서는 겹치지 않게 ${q.length}문제까지 나와요. ` : `${q.length}문제 시험지를 만들었어요. `) + (ok ? "" : "이 기기에 저장하지는 못했어요.")); draw();
    } catch (e) { win.close(); o.msg("시험지를 만들지 못했어요. 다시 눌러 주세요."); draw(); } };
  const draw = () => { const P = load(), low = !f.lv.some(l => l !== "lo");
    host.innerHTML = `<div class="tb"><div class="r"><button data-b>← 돌아가기</button><h2>🎲 문제은행 · 시험지 만들기</h2>${o.tryIt ? "<button data-try>학생처럼 풀어 보기</button>" : ""}</div><div class="bx"><h3>범위</h3><div class="r"><button data-all>모두 고르기·풀기</button><span class="mu">${f.u.length}개 골랐어요</span></div><div class="us">${o.units.map(u => `<button data-u="${u}" aria-pressed="${f.u.includes(u)}">${u}</button>`).join("")}</div>
      <h3>난이도 (여러 개 고르면 섞여요)</h3><div class="r">${Object.entries({lo:"하", mid:"중", hi:"상"}).map(([k, t]) => `<button data-l="${k}" aria-pressed="${f.lv.includes(k)}">${t}</button>`).join("")}</div>
      <div class="nu">${Object.entries(KD).map(([k, t]) => `<label>${t}<input type="number" min="0" max="40" data-n="${k}" value="${low && k !== "mc" ? 0 : f.c[k]}" ${low && k !== "mc" ? "disabled" : ""}></label>`).join("")}</div>${low ? '<p class="mu">「하」는 쓰기 없이 고르는 문제만 나와요.</p>' : ""}
      <button class="go" data-go ${f.u.length && f.lv.length ? "" : "disabled"}>시험지 만들고 인쇄</button><p class="mu">누를 때마다 문제가 새로 뽑혀요. 정답지는 문제지 다음 쪽에 따로 나와요.</p></div>
      ${P.length ? `<div class="bx"><h3>만든 시험지 ${P.length}장 <span class="mu">(이 기기에만 저장돼요)</span></h3>${P.map((p, i) => `<div class="li"><div><b>${esc(p.title)}</b><p class="mu">${when(p.t)} · ${count(p.q)}</p></div><div class="r"><button data-p="${i}|q">문제지</button><button data-p="${i}|a">정답지</button><button data-re="${i}">같은 범위로 새로</button><button data-d="${i}">${sure === p.t ? "정말 지우기" : "지우기"}</button></div></div>`).join("")}</div>` : ""}</div>`;
    const on = (s, g) => host.querySelectorAll(s).forEach(e => e.onclick = ev => { ev.stopPropagation(); g(e); });
    on("[data-b]", o.back); on("[data-try]", o.tryIt); on("[data-all]", () => { f.u = f.u.length === o.units.length ? [] : o.units.slice(); draw(); }); on("[data-u]", e => { const u = +e.dataset.u; f.u = f.u.includes(u) ? f.u.filter(x => x !== u) : [...f.u, u].sort((a, b) => a - b); draw(); }); on("[data-l]", e => { const l = e.dataset.l; f.lv = ["lo", "mid", "hi"].filter(x => x === l ? !f.lv.includes(l) : f.lv.includes(x)); draw(); });
    host.querySelectorAll("[data-n]").forEach(e => e.onchange = () => { f.c[e.dataset.n] = Math.max(0, Math.min(40, parseInt(e.value, 10) || 0)); e.value = f.c[e.dataset.n]; });
    on("[data-go]", e => { const c = low ? {mc:f.c.mc, sa:0, wr:0} : {...f.c}; if (!(c.mc + c.sa + c.wr)) return o.msg("문제 수를 넣어 주세요."); e.disabled = true; build({u:f.u.slice(), lv:f.lv.slice(), c}); });
    on("[data-p]", e => { const [i, w] = e.dataset.p.split("|"); if (!print(P[+i], w)) o.msg("팝업이 막혀 있어요. 주소창 옆에서 팝업을 허용해 주세요."); }); on("[data-re]", e => build(P[+e.dataset.re].f));
    on("[data-d]", e => { const p = P[+e.dataset.d]; if (sure === p.t) { keep(P.filter(x => x !== p)); sure = null; } else sure = p.t; draw(); }); };
  draw();
}
/* 낙낙회화 Day 하나 → 문장 목록(원래 문장 7 + 바꿔 말하기 21). id "1-0", "1-0-2" */
const knock = (d, rows) => rows.flatMap((r, i) => { const id = `${d}-${i}`, plain = s => s.replace(/[{}]/g, ""), ko = s => s.replace(/ \/ .*/, "");
  const one = en => { const [a, b, c] = en.split(/(?<=[.?!])\s+(?=[A-Z])/); return b && !c && norm(a) === norm(b) ? a : en; };   /* "What is this? What's this?" 는 한 문장만 */
  return [{id, fam:id, u:d, en:one(r.en), ko:ko(r.ko), sit:r.sit, ask:r.ask && r.ask[0]}, ...(r.swaps || []).map((s, v) => ({id:`${id}-${v}`, fam:id, u:d, en:plain(s[0]), ko:ko(s[1])}))]; });
const summary = (R, name) => (R || []).slice(-3).reverse().map(r => `${when(r.t)} ${range(r.u, name)} ${LV[r.lv]} ${Math.round(r.ok / r.n * 100)}점`);
return {make, html, print, play, student, teacher, summary, knock, near, norm, right, CSS};
})();
