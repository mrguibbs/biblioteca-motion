import { CATS, FX, RECIPES, INSTALL, prompt } from "./data.js";
import { glass } from "./glass.js";
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)], by = Object.fromEntries(FX.map(e => [e.code, e]));
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches, touch = matchMedia("(hover: none)").matches, clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const mem = { get(k, d) { try { return JSON.parse(localStorage.getItem("fx-" + k)) ?? d; } catch { return d; } }, set(k, v) { try { localStorage.setItem("fx-" + k, JSON.stringify(v)); } catch {} } };
const me = mem.get("me", {}), vals = mem.get("vals", {}); let picks = mem.get("picks", []).filter(c => by[c]);
document.documentElement.classList.add("js"); if (!navigator.userAgentData?.brands?.some(b => b.brand === "Chromium")) document.documentElement.classList.add("no-refract");

// raise this when a video changes, so returning visitors do not see the cached one
const REV = "?2";

// ---- videos: wait for the page itself, load near the screen, play only on screen
const ready = new Promise(ok => document.readyState === "complete" ? ok() : addEventListener("load", ok, { once: true }));
const io = new IntersectionObserver(es => es.forEach(({ target: v, isIntersecting: on }) => { if (on) { if (!v.src) v.src = v.dataset.src; if (!calm) v.play().catch(() => {}); } else if (v.src) v.pause(); }), { rootMargin: "120px" });
function vid(code, small) { const v = document.createElement("video"); Object.assign(v, { muted: true, loop: true, playsInline: true, preload: "none", poster: `/assets/fx/${code}${small ? "-s" : ""}.jpg${REV}` }); v.dataset.src = `/assets/fx/${code}${small ? "-s" : ""}.mp4${REV}`; v.setAttribute("aria-hidden", "true"); v.tabIndex = -1; if (calm) v.controls = !small; ready.then(() => io.observe(v)); return v; }

// ---- copy, with the button itself confirming
async function copy(btn, text) {
  try { await navigator.clipboard.writeText(text); } catch { const a = document.createElement("textarea"); a.value = text; (btn.closest("dialog") || document.body).append(a); a.select(); document.execCommand("copy"); a.remove(); }
  btn._t ??= btn.textContent; btn.textContent = "Pedido copiado"; btn.classList.add("done"); $("#live").textContent = "Pedido copiado. Cole no Claude Code."; clearTimeout(btn._c); btn._c = setTimeout(() => { btn.textContent = btn._t; btn.classList.remove("done"); }, 2000);
}

// ---- hero: a leaning wall of effects, and a glass lens that bends whatever is under it
const wall = $(".wall"), pool = ["DN-02", "DN-13", "DN-08", "DN-25", "DN-19", "DN-07", "DN-18", "DN-23", "DN-14", "DN-01", "DN-21", "DN-16", "DN-10", "DN-22", "DN-32"], cols = innerWidth < 820 ? 4 : 7;
for (let c = 0; c < cols; c++) { const col = document.createElement("div"); col.className = "col"; const set = [0, 1, 2].map(i => pool[(c * 4 + i * 3) % pool.length]);
  [...set, ...set].forEach((code, i) => { if ((i + c) % 3 === 0 && innerWidth > 820) col.append(vid(code, true)); else { const im = new Image(); im.src = `/assets/fx/${code}-s.jpg${REV}`; im.alt = ""; col.append(im); } }); wall.append(col); }
const lens = $(".lens"), hero = $(".hero"), copyEl = $(".hero-copy"); let mx = innerWidth * .72, my = innerHeight * .34, lx = mx, ly = my, px = 0, py = 0, moved = 0;
hero.addEventListener("pointermove", e => { if (e.pointerType === "touch") return; const r = hero.getBoundingClientRect(); mx = e.clientX; my = e.clientY - r.top; moved = performance.now(); });

// ---- speech demo
const TALK = ["Hoje eu te mostro ", ["três erros", "DN-02", "Um número abre o vídeo de ponta a ponta. A pessoa entende o assunto antes de você terminar a frase."], " de quem usa o ", ["Claude", "DN-08", "Falou o nome da ferramenta, o logo dela aparece girando ao seu lado."], ". Eu corrigi tudo e já tenho ", ["mais de dois mil", "DN-25", "O número rola até o valor, atrás da sua cabeça, enquanto você fala."], " seguidores. Quer aprender? ", ["Comenta quero", "DN-07", "A palavra cai em 3D na hora do convite. Fica claro o que a pessoa precisa fazer."], "."];
const speech = $(".speech"), screen = $(".screen"), words = [], shots = []; let step = -1;
TALK.forEach(p => { if (typeof p === "string") { const s = document.createElement("span"); s.textContent = p; s._n = words.length; speech.append(s); return; }
  const b = document.createElement("button"), n = words.length; b.textContent = p[0]; b.onclick = () => { if (calm) return show(n); const t = $(".talk"), top = t.getBoundingClientRect().top + scrollY; scrollTo({ top: top + (t.offsetHeight - innerHeight) * (n + .5) / 4 }); }; speech.append(b); words.push(b);
  const v = vid(p[1]); screen.append(v); shots.push(v); $(".dots").append(document.createElement("i")); });
const info = TALK.filter(Array.isArray);
function show(n) { if (n === step) return; const old = shots[step]; step = n;
  shots.forEach((v, i) => { v.classList.remove("top", "under"); v.style.zIndex = ""; if (v === old) v.classList.add("under"); }); const v = shots[n]; if (document.readyState === "complete") { if (!v.src) v.src = v.dataset.src; v.currentTime = 0; if (!calm) v.play().catch(() => {}); } v.getBoundingClientRect(); v.classList.add("top");
  words.forEach((b, i) => b.setAttribute("aria-pressed", i === n)); $$(".dots i").forEach((d, i) => d.classList.toggle("on", i === n)); $$("span", speech).forEach(s => s.classList.toggle("said", s._n <= n));
  $(".explain").innerHTML = `<div><b></b><p></p></div>`; $(".explain b").textContent = by[info[n][1]].name; $(".explain p").textContent = info[n][2]; }

// ---- one animation loop for everything tied to scroll or pointer
const phone = $(".phone"), talk = $(".talk"); let ps = 0, last = 0;
function tick(now) {
  const dt = Math.min(.05, (now - last) / 1000 || .016), k = 1 - Math.exp(-dt * 7); last = now; const y = scrollY, vh = innerHeight;
  if (y < vh * 1.1) { const p = clamp(y / vh);
    if (now - moved > 2600) { mx = innerWidth * (.5 + .33 * Math.cos(now / 2600)); my = copyEl.offsetTop + 60 + 50 * Math.sin(now / 1900); }
    lx += (mx - lx) * k; ly += (my - ly) * k; px += ((mx / innerWidth - .5) - px) * k * .5; py += ((my / vh - .5) - py) * k * .5; const w = lens.offsetWidth / 2, vx = clamp((mx - lx) / 900, -.16, .16), vy = clamp((my - ly) / 900, -.16, .16);
    lens.style.transform = `translate(${lx - w}px,${ly - w}px) scale(${1 + Math.abs(vx)},${1 + Math.abs(vy)})`;
    wall.style.setProperty("--rx", 44 - p * 30 - py * 7 + "deg"); wall.style.setProperty("--rz", -20 + p * 16 + px * 6 + "deg"); wall.style.setProperty("--sc", 1 + p * .25); wall.style.setProperty("--ty", -p * 12 + "%");
    copyEl.style.transform = `translateY(${p * 90}px) scale(${1 - p * .14})`; copyEl.style.opacity = 1 - p * 1.5; }
  const r = talk.getBoundingClientRect(); if (r.top < vh && r.bottom > 0) { const p = clamp(-r.top / (r.height - vh)), n = Math.min(3, Math.floor(p * 4)); show(n); ps += (p * 4 - ps) * k; const enter = clamp(1 - r.top / vh), f = ps * Math.PI;
    phone.style.transform = `translateY(${(1 - enter) * 240}px) rotateY(${-Math.sin(f + .5) * 19}deg) rotateX(${Math.cos(f) * 6 + (1 - enter) * 30}deg)`; }
  requestAnimationFrame(tick);
}
if (calm) show(0); else { show(0); requestAnimationFrame(tick); setTimeout(() => lens.classList.add("on"), 1300); }

// ---- typed line in step 4
{ const c = $(".a4 code"), s = "Edite o meu vídeo com estes efeitos…"; let i = calm ? s.length : 0; const go = () => { c.textContent = s.slice(0, i); i = i > s.length + 24 ? 0 : i + 1; if (!calm) setTimeout(go, 62); }; go(); }

// ---- library
const grid = $("#grid"); let cat = "all";
const list = () => picks.map(c => by[c]);
FX.forEach(e => { const a = document.createElement("article"); a.className = "card rise"; a.dataset.code = e.code;
  a.innerHTML = `<button class="open"><span class="vid"></span><h3></h3><span class="use"></span></button><div class="acts"><button class="btn small copy">Copiar pedido</button><button class="add"></button></div>`;
  $(".vid", a).append(vid(e.code)); $("h3", a).textContent = e.name; $(".use", a).textContent = e.when; const v = $(".vid", a);
  if (["DN-07", "DN-28", "DN-31", "DN-32", "DN-06"].includes(e.code)) v.style.setProperty("--py", "100%");
  $(".open", a).onclick = () => openFx(e); $(".copy", a).onclick = ev => copy(ev.currentTarget, prompt([e], vals, me)); $(".add", a).onclick = () => toggle(e.code);
  if (!touch && !calm) { v.addEventListener("pointermove", ev => { const r = v.getBoundingClientRect(), x = (ev.clientX - r.left) / r.width, y = (ev.clientY - r.top) / r.height; v.style.setProperty("--ty", (x - .5) * 13 + "deg"); v.style.setProperty("--tx", (.5 - y) * 10 + "deg"); v.style.setProperty("--mx", x * 100 + "%"); v.style.setProperty("--my", y * 100 + "%"); });
    v.addEventListener("pointerleave", () => { v.style.setProperty("--tx", "0deg"); v.style.setProperty("--ty", "0deg"); }); }
  grid.append(a); });
const norm = s => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
function filter() { const q = norm($("#q").value.trim()), cards = $$(".card"), was = new Map(cards.filter(c => !c.hidden).map(c => [c, c.getBoundingClientRect()])); let n = 0;
  cards.forEach(c => { const e = by[c.dataset.code], ok = (cat === "all" || e.cat === cat) && (!q || norm([e.name, e.when, e.code, e.text, e.fn].join(" ")).includes(q)); c.hidden = !ok; n += ok; }); $(".empty").hidden = n > 0;
  if (!calm) cards.filter(c => !c.hidden).forEach((c, i) => { c.classList.add("in"); const a = was.get(c), b = c.getBoundingClientRect(); if (b.top > innerHeight + 300) return; c.animate(a ? [{ transform: `translate(${a.left - b.left}px,${a.top - b.top}px)` }, { transform: "none" }] : [{ opacity: 0, transform: "scale(.8)" }, { opacity: 1, transform: "none" }], { duration: 650, easing: "cubic-bezier(.16,1,.3,1)", delay: a ? 0 : Math.min(i, 8) * 28, fill: "backwards" }); });
  $("#live").textContent = `${n} efeitos`; }
const seg = $(".seg"), thumb = $(".thumb"), moveThumb = () => { const b = $("[aria-pressed=true]", seg); thumb.style.transform = `translateX(${b.offsetLeft}px)`; thumb.style.width = b.offsetWidth + "px"; };
CATS.forEach(([id, name], i) => { const b = document.createElement("button"); b.textContent = name; b.setAttribute("aria-pressed", !i); b.onclick = () => { cat = id; $$("button", seg).forEach(x => x.setAttribute("aria-pressed", x === b)); moveThumb(); seg.scrollTo({ left: b.offsetLeft - seg.clientWidth / 2 + b.offsetWidth / 2, behavior: "smooth" }); filter(); const top = $(".tools").offsetTop; const g = grid.getBoundingClientRect().top; if (g < 0) scrollTo({ top: scrollY + g - 200 }); }; seg.append(b); });
moveThumb(); document.fonts.ready.then(moveThumb); addEventListener("resize", moveThumb);
$("#q").oninput = filter; $("#clear-q").onclick = () => { $("#q").value = ""; $$("button", seg)[0].click(); };

// ---- your data
["topic", "handle", "word"].forEach(k => { const i = $("#d-" + k); i.value = me[k] || ""; i.oninput = () => { me[k] = i.value.trim(); mem.set("me", me); }; });

// ---- one effect, big, with its words editable
const sheet = $("#sheet"); let now = null;
const paint = () => { $("#s-out").textContent = prompt([now], vals, me); const on = picks.includes(now.code); $("#s-add").textContent = on ? "Tirar do meu vídeo" : "Adicionar ao meu vídeo"; };
function openFx(e) { now = e; $("#s-name").textContent = e.name; $("#sheet .s-when").textContent = e.when; $("#sheet .tip").textContent = e.tip; const v = vals[e.code] || {}; $("#s-text").value = v.text ?? e.text; $("#s-cue").value = v.cue ?? e.cue; $(".f-text").hidden = !e.text; $(".f-cue").hidden = !e.cue;
  $(".s-video").replaceChildren(vid(e.code)); paint(); sheet.showModal(); sheet.scrollTop = 0; }
[["text", "#s-text"], ["cue", "#s-cue"]].forEach(([k, s]) => $(s).oninput = ev => { (vals[now.code] ??= {})[k] = ev.target.value; mem.set("vals", vals); paint(); });
$("#s-copy").onclick = ev => copy(ev.currentTarget, prompt([now], vals, me)); $("#s-add").onclick = () => { toggle(now.code); paint(); };
$$("dialog").forEach(d => { $(".close", d).onclick = () => d.close(); d.addEventListener("click", e => { if (e.target === d) { const r = d.getBoundingClientRect(); if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) d.close(); } }); }); sheet.addEventListener("close", () => $(".s-video").replaceChildren());

// ---- the video being assembled
const dock = $(".dock"), listing = $("#listing");
function toggle(c) { picks = picks.includes(c) ? picks.filter(x => x !== c) : [...picks, c]; sync(); }
function sync() { mem.set("picks", picks); dock.hidden = !picks.length; $(".dock-n").textContent = picks.length === 1 ? "1 efeito" : `${picks.length} efeitos`; const t = $(".thumbs"), have = $$("img", t); have.forEach(i => { if (!picks.slice(-5).includes(i.dataset.c)) i.remove(); });
  picks.slice(-5).forEach(c => { let i = $(`[data-c="${c}"]`, t); if (!i) { i = new Image(); i.src = `/assets/fx/${c}-s.jpg${REV}`; i.alt = ""; i.dataset.c = c; } t.append(i); });
  $$(".card").forEach(a => { const on = picks.includes(a.dataset.code), b = $(".add", a), n = by[a.dataset.code].name; b.setAttribute("aria-pressed", on); b.setAttribute("aria-label", `Adicionar ${n} ao meu vídeo`); b.title = on ? "Tirar do meu vídeo" : "Adicionar ao meu vídeo"; });
  const l = $("#l-items"); l.replaceChildren(...list().map((e, i) => { const li = document.createElement("li"); li.innerHTML = `<img alt="" src="/assets/fx/${e.code}-s.jpg${REV}"><span></span><button class="mv" aria-label="Subir"></button><button class="mv down" aria-label="Descer"></button><button class="x" aria-label="Tirar"></button>`; $("span", li).textContent = e.name; const [u, d, x] = $$("button", li); u.disabled = !i; d.disabled = i === picks.length - 1; const mv = o => { [picks[i], picks[i + o]] = [picks[i + o], picks[i]]; sync(); }; u.onclick = () => mv(-1); d.onclick = () => mv(1); x.onclick = () => toggle(e.code); return li; }));
  if (picks.length) $("#l-out").textContent = prompt(list(), vals, me); else if (listing.open) listing.close(); if (picks.length) glass(); }
$(".dock-list").onclick = () => { sync(); listing.showModal(); }; $("#dock-clear").onclick = () => { picks = []; sync(); };
$("#copy-all").onclick = $("#l-copy").onclick = ev => copy(ev.currentTarget, prompt(list(), vals, me));

if (innerWidth < 520) $("#copy-all").textContent = "Copiar pedido";

// ---- recipes, install
RECIPES.forEach(r => { const d = document.createElement("article"); d.className = "rec rise"; d.innerHTML = `<div class="fan" aria-hidden="true"></div><h3></h3><p></p><button class="btn small">Usar esta receita</button>`; d.style.setProperty("--m", (r.codes.length - 1) / 2); r.codes.forEach((c, i) => { const v = vid(c, true); v.style.setProperty("--i", i); $(".fan", d).append(v); }); $("h3", d).textContent = r.name; $("p", d).textContent = r.text; $("button", d).onclick = () => { picks = [...r.codes]; sync(); listing.showModal(); }; $(".rec-row").append(d); });
$("#install-text").textContent = INSTALL; $("#copy-install").onclick = ev => copy(ev.currentTarget, INSTALL);

// ---- reveal
const seen = new IntersectionObserver(es => es.filter(e => e.isIntersecting).forEach((e, i) => { e.target.style.setProperty("--d", Math.min(i, 5) * .07 + "s"); e.target.classList.add("in"); seen.unobserve(e.target); }), { rootMargin: "0px 0px -8% 0px" }); $$(".rise").forEach(n => seen.observe(n));
sync(); glass();
