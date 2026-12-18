{
/* ════════════ data & helpers ════════════ */
const ALBUMS = window.ALBUMS || [], L = window.LIBRARY, NOTES = window.NOTES, VOCAB = window.VOCAB;
const $ = id => document.getElementById(id);
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;","'":"&#39;"}[c]));
const fmtN = n => n >= 1e6 ? (n / 1e6).toFixed(n >= 1e7 ? 0 : 1) + "M" : n >= 1e3 ? Math.round(n / 1e3) + "K" : n ? String(n) : "–";
const img = (id, q = "mqdefault") => `https://i.ytimg.com/vi/${id}/${q}.jpg`;
const secs = d => String(d || "").split(":").reduce((a, x) => a * 60 + (+x || 0), 0);
const hm = s => { const h = Math.floor(s / 3600), m = Math.round(s % 3600 / 60); return h ? `${h} hr ${m} min` : `${m} min`; };
const mmss = s => { s = Math.floor(s || 0); const h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60), x = String(s % 60).padStart(2, "0"); return h ? `${h}:${String(m).padStart(2, "0")}:${x}` : `${m}:${x}`; };
const store = {
  get(k, d) { try { return JSON.parse(localStorage.getItem("nfak:" + k)) ?? d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem("nfak:" + k, JSON.stringify(v)); } catch {} }
};
const toast = msg => { const t = $("toast"); t.textContent = msg; t.classList.add("show"); clearTimeout(toast.h); toast.h = setTimeout(() => t.classList.remove("show"), 2600); };

const byId = new Map();
L.forEach((t, i) => { if (t.d && !t.d.includes(":")) t.d = "0:" + t.d.padStart(2, "0"); t.i = i; t.note = NOTES.find(n => n.m.test(t.t + " " + t.mt)) || null; if (!byId.has(t.id)) byId.set(t.id, t); });

const SECTIONS = [["all","Everything"],["core","Songs"],["live","Live"],["albums","Records"],["film","Film & collaborations"],["rare","Rare & mehfils"],["hidden","Name not in title"],["sweep","More uploads"]];
const SEC_NAME = Object.fromEntries(SECTIONS);
const CF = { "High": "Confirmed", "Medium": "Likely", "Song matches, event unconfirmed": "Song confirmed", "Low - check manually": "Unverified", "Uploaded title": "Uploader's title" };

/* ════════════ collection: favourites & playlists ════════════ */
let favs = store.get("favs", []);                         // array of video ids, oldest first
let lists = store.get("lists", []);                       // [{id,name,ids,at}]
const isFav = id => favs.includes(id);
const saveFavs = () => { store.set("favs", favs); drawSide(); syncHearts(); };
const saveLists = () => { store.set("lists", lists); drawSide(); };
const toggleFav = id => {
  if (isFav(id)) { favs = favs.filter(x => x !== id); toast("Removed from Favourites"); }
  else { favs.push(id); toast("Added to Favourites ♥"); }
  saveFavs();
  if (view === "favourites") render();
};
const getList = id => id === "fav" ? { id: "fav", name: "Favourites", ids: favs } : lists.find(p => p.id === id);
const addTo = (pl, id) => {
  if (pl.ids.includes(id)) return toast(`Already in “${pl.name}”`);
  pl.ids.push(id); saveLists(); toast(`Added to “${pl.name}”`);
};
let ratings = store.get("rate", {});                     // {videoId: 1-5}
const stars = id => { const v = ratings[id] || 0;
  return `<span class="stars" role="radiogroup" aria-label="Your rating">${[1, 2, 3, 4, 5].map(n => `<button type="button" class="st${n <= v ? " on" : ""}" data-rate="${n}" data-rid="${esc(id)}" role="radio" aria-checked="${n === v}" aria-label="${n} star${n > 1 ? "s" : ""}">★</button>`).join("")}</span>`; };
const setRate = (id, n) => {
  if (ratings[id] === n) delete ratings[id]; else ratings[id] = n;      // clicking the same star again clears it
  store.set("rate", ratings);
  document.querySelectorAll(`.stars [data-rid="${CSS.escape(id)}"]`).forEach(b => { const k = +b.dataset.rate, v = ratings[id] || 0; b.classList.toggle("on", k <= v); b.setAttribute("aria-checked", k === v); });
  toast(ratings[id] ? `Rated ${ratings[id]} of 5` : "Rating cleared");
  if (view === "library" && lib.sort === "rate") drawLib();
};
document.addEventListener("click", e => { const b = e.target.closest("[data-rate]"); if (b) { e.stopPropagation(); setRate(b.dataset.rid, +b.dataset.rate); } }, true);
const syncHearts = () => {
  if (cur && $("npRate")) $("npRate").innerHTML = stars(cur.id);
  document.querySelectorAll("[data-fav]").forEach(b => b.setAttribute("aria-pressed", isFav(b.dataset.fav)));
  if (cur) { $("barFav").setAttribute("aria-pressed", isFav(cur.id)); $("npFav").setAttribute("aria-pressed", isFav(cur.id)); $("npFav").textContent = isFav(cur.id) ? "♥ In Favourites" : "♥ Favourite"; }
};

$("nameIn").addEventListener("keydown", e => { if (e.key === "Enter") { e.preventDefault(); $("nameDlg").close("ok"); } });
function askName(kicker, initial = "") {
  const d = $("nameDlg");
  $("nameKicker").textContent = kicker; $("nameIn").value = initial;
  d.showModal(); $("nameIn").select();
  return new Promise(res => d.addEventListener("close", () => res(d.returnValue === "ok" && $("nameIn").value.trim() ? $("nameIn").value.trim() : null), { once: true }));
}
async function newPlaylist(withId) {
  const name = await askName("New playlist");
  if (!name) return null;
  const pl = { id: Math.random().toString(36).slice(2, 9), name, ids: withId ? [withId] : [], at: Date.now() };
  lists.push(pl); saveLists();
  toast(withId ? `Created “${name}” with this recording` : `Created “${name}”`);
  return pl;
}

function drawSide() {
  $("favCount").textContent = favs.length;
  $("plNav").innerHTML = lists.map(p => `<a href="#pl-${esc(p.id)}" data-v="pl-${esc(p.id)}"><span style="color:var(--gold)">≡</span> ${esc(p.name)} <em>${p.ids.length}</em></a>`).join("");
  markNav();
}
$("newPl").addEventListener("click", async () => { const pl = await newPlaylist(); if (pl) location.hash = "pl-" + pl.id; });

/* add-to-playlist menu */
let menuFor = null;
function openMenu(anchor, id) {
  menuFor = id;
  const m = $("menu");
  m.innerHTML = `<p>Add to playlist</p>
    <button type="button" data-m="fav">♥ Favourites ${isFav(id) ? "<em>✓</em>" : ""}</button>
    ${lists.map(p => `<button type="button" data-m="${esc(p.id)}">≡ ${esc(p.name)} ${p.ids.includes(id) ? "<em>✓</em>" : ""}</button>`).join("")}
    <hr><button type="button" data-m="new">+ New playlist…</button>`;
  m.hidden = false;
  const r = anchor.getBoundingClientRect(), mw = m.offsetWidth, mh = m.offsetHeight;
  m.style.left = Math.max(8, Math.min(innerWidth - mw - 8, r.right - mw)) + "px";
  m.style.top = (r.bottom + mh + 8 < innerHeight ? r.bottom + 6 : Math.max(8, r.top - mh - 6)) + "px";
}
const closeMenu = () => { $("menu").hidden = true; menuFor = null; };
$("menu").addEventListener("click", async e => {
  const b = e.target.closest("[data-m]"); if (!b) return;
  const id = menuFor, k = b.dataset.m; closeMenu();
  if (k === "fav") { if (!isFav(id)) toggleFav(id); else toast("Already in Favourites"); }
  else if (k === "new") await newPlaylist(id);
  else addTo(getList(k), id);
  if (view.startsWith("pl-")) render();
});
document.addEventListener("click", e => { if (!$("menu").hidden && !e.target.closest("#menu,[data-add],#barAdd,#npAdd")) closeMenu(); }, true);

/* ════════════ track row ════════════ */
const ctxs = {};                                          // queue contexts for rendered lists
function row(t, n, ctx, mode, title, len) {
  const meaning = t.note ? `<span class="mn">${(t.note.full || t.note.lyrics) ? "Lyrics" : "Meaning"}</span>` : "";
  const sub = [t.mt !== t.t ? t.mt : "", t.o].filter(Boolean).join(" · ");
  const tail = mode === "pl"
    ? `<span class="rc rd">${esc(t.d)}</span>
       <button class="ico" type="button" data-act="up" data-k="${n}" aria-label="Move up" ${n ? "" : "disabled"}>↑</button>
       <button class="ico" type="button" data-act="down" data-k="${n}" aria-label="Move down">↓</button>
       <button class="ico" type="button" data-act="rm" data-k="${n}" aria-label="Remove">✕</button>`
    : mode === "mini" ? `<span class="rc rd">${esc(t.d)}</span>`
    : mode === "alb" ? `<span class="rc rd">${esc(len || t.d)}</span>
       <button class="ico heart" type="button" data-fav="${esc(t.id)}" aria-pressed="${isFav(t.id)}" aria-label="Favourite">♥</button>
       <button class="ico" type="button" data-add="${t.i}" aria-label="Add to playlist">+</button>`
    : `<span class="rc ry">${esc(t.y)}</span><span class="rc rd">${esc(t.d)}</span><span class="rc rv">${fmtN(t.v)}</span><span class="rc rr">${stars(t.id)}</span>
       <button class="ico heart" type="button" data-fav="${esc(t.id)}" aria-pressed="${isFav(t.id)}" aria-label="Favourite">♥</button>
       <button class="ico" type="button" data-add="${t.i}" aria-label="Add to playlist">+</button>`;
  const sub2 = mode === "alb" ? (t.mt !== title ? "YouTube: " + t.mt : "") : sub;
  return `<div class="row${mode === "pl" ? " pl" : mode === "alb" ? " al" : ""}${cur && cur.id === t.id ? " playing" : ""}" data-id="${esc(t.id)}">
    ${mode === "mini" ? "" : `<span class="no">${n + 1}</span>`}
    <button class="rthumb" type="button" data-play="${t.i}" data-ctx="${ctx}" aria-label="Play ${esc(t.t)}"><img loading="lazy" src="${img(t.id, "default")}" alt=""></button>
    <div class="rt" data-play="${t.i}" data-ctx="${ctx}"><b>${esc(title || t.t)}</b><small>${meaning}${esc(sub2)}</small></div>
    ${tail}</div>`;
}

/* ════════════ views ════════════ */
let view = "home";
const lib = { sec: "all", q: "", sort: "views", rev: false, om: false, dur: "any", shown: 80 };
// column headings: [label, class, sort key when clicked, key that means "already sorted by this"]
const HEADS = [["Title", "rt", "az"], ["Year", "rc ry", "year"], ["Length", "rc rd", "long"], ["Plays", "rc rv", "views"], ["Rating", "rc rr", "rate"]];
function drawHead() {
  const on = k => lib.sort === k || (k === "long" && lib.sort === "short");
  const arrow = k => !on(k) ? "" : (k === "long" ? lib.sort === "short" : k === "az" || k === "year" ? !lib.rev : lib.rev) ? " ↑" : " ↓";
  $("libHead").innerHTML = `<span class="no">#</span><span></span>` + HEADS.map(([l, c, k]) =>
    `<button type="button" class="${c} hd${on(k) ? " on" : ""}" data-hsort="${k}" aria-label="Sort by ${l.toLowerCase()}">${l}${arrow(k)}</button>`).join("") + `<span></span><span></span>`;
}
const DURS = [["any", "Any length", 0, 1e9], ["s", "Under 10 min", 0, 600], ["m", "10 – 20 min", 600, 1200], ["l", "20 – 40 min", 1200, 2400], ["xl", "40 min – 1 hr", 2400, 3600], ["xxl", "Over an hour", 3600, 1e9]];
const heroPool = L.filter(t => /real world/i.test(t.c) && !/remix|making of/i.test(t.mt)).sort((a, b) => b.v - a.v).slice(0, 10);
const liveHi = L.filter(t => t.s === "live" && t.cf === "High").sort((a, b) => b.v - a.v);
const essentials = L.filter(t => t.s === "core" && t.cf === "High").sort((a, b) => b.v - a.v);
const yrNum = y => { const m = String(y).match(/\d{4}/); return m ? +m[0] : /80/.test(y) ? 1985 : /90/.test(y) ? 1995 : 1999; };
const concerts = L.filter(t => t.s === "live" && t.k === "Full concert / event").sort((a, b) => yrNum(a.y) - yrNum(b.y));
const records = L.filter(t => t.s === "albums").sort((a, b) => (+a.y || 0) - (+b.y || 0));
const POETS = [["Bulleh Shah","1680–1757 · Punjabi kafis"],["Amir Khusrau","1253–1325 · father of qawwali"],["Allama Muhammad Iqbal","1877–1938 · Shikwa"],["Rumi","1207–1273 · Persian"],["Purnam Allahabadi","Dillagi, Bhar do jholi"],["Fana Bulandshahri","Mere Rashke Qamar"],["Naz Khialvi","Gorakh Dhanda"],["Javed Akhtar","Sangam (1996)"],["Guru Gobind Singh","Shabads"],["Traditional","hamd, manqabat, dhamaal"]];
ctxs.ess = essentials.map(t => t.i); ctxs.live = liveHi.map(t => t.i); ctxs.conc = concerts.map(t => t.i); ctxs.rec = records.map(t => t.i);

const V = {
home() {
  const doy = Math.floor((new Date() - new Date(new Date().getFullYear(), 0, 0)) / 864e5);
  const w = VOCAB[doy % VOCAB.length];
  const nights = concerts.filter(t => t.cf === "High");
  ctxs.nights = nights.map(t => t.i);
  return `<section class="hero">
    <div class="hero-l">
      <p class="ur big">نصرت فتح علی خان</p>
      <h1>Nusrat <i>Fateh Ali Khan</i></h1>
      <p class="dates">Shahenshah-e-Qawwali · 1948 — 1997</p>
      <p class="lead">A private salon for the voice that carried six centuries of Sufi devotion from the shrines of Punjab to the world. Every record, every surviving night on stage, with the poetry explained.</p>
      <div class="facts"><div><b>${L.length.toLocaleString()}</b><span>recordings</span></div><div><b>${concerts.length}</b><span>nights on record</span></div><div><b>125+</b><span>albums</span></div><div><b>${VOCAB.length}</b><span>words explained</span></div></div>
      <div class="hero-cta"><button class="pill solid" type="button" data-act="ess">▶ Begin with the essentials</button><a class="pill" href="#life">Read his life</a></div>
    </div>
    <div class="hero-r"><div class="portrait" id="portrait"><img id="heroImg" alt="Nusrat Fateh Ali Khan in performance"></div><p class="portrait-cap" id="heroCap"></p></div>
  </section>
  <div class="pad">
    <section class="sec" style="margin-top:8px"><div class="sec-h"><h2>Begin here</h2><a href="#library">The full library →</a></div>
      <div class="shelf scroll">${essentials.slice(0, 14).map(t => `<button class="tile" type="button" data-play="${t.i}" data-ctx="ess"><div class="art"><img loading="lazy" src="${img(t.id, "hqdefault")}" alt=""></div><h4>${esc(t.t)}</h4><p>${esc(t.l || t.k)} · ${fmtN(t.v)} plays</p></button>`).join("")}</div></section>
    <section class="sec"><div class="sec-h"><h2>Nights that made history</h2><a href="#concerts">All concerts →</a></div>
      <div class="shelf wide scroll">${nights.slice(0, 16).map(t => `<button class="tile" type="button" data-play="${t.i}" data-ctx="nights"><div class="art"><img loading="lazy" src="${img(t.id, "hqdefault")}" alt=""></div><h4>${esc(t.t)}</h4><p>${esc(t.y)} · ${esc(t.d)}</p></button>`).join("")}</div></section>
    ${lists.length ? `<section class="sec"><div class="sec-h"><h2>Your playlists</h2><button type="button" data-act="newpl">+ New</button></div>
      <div class="shelf scroll">${lists.map(p => `<a class="tile" href="#pl-${esc(p.id)}"><div class="art">${mosaic(p.ids)}</div><h4>${esc(p.name)}</h4><p>${p.ids.length} recordings</p></a>`).join("")}</div></section>` : ""}
    <section class="sec"><div class="sec-h"><h2>Listen by poet</h2></div>
      <div class="poets">${POETS.map(([n, s]) => { const c = L.filter(t => t.note && t.note.poet.includes(n)).length; return `<button class="poet" type="button" data-poet="${esc(n)}"><b>${esc(n)}</b><span>${esc(s)} · ${c} recordings</span></button>`; }).join("")}</div></section>
    <section class="sec"><div class="sec-h"><h2>Word of the day</h2><a href="#lexicon">The lexicon →</a></div>
      <div class="word-day"><span class="ur">${esc(w[1])}</span><div><b>${esc(w[0])}</b><p>${esc(w[2])}${w[3] ? " · " + esc(w[3]) : ""}</p></div></div></section>
  </div>`;
},
library() {
  return `<div class="pad lib-head"><p class="kicker">The library</p><h1>Every <i>recording</i></h1>
    <p class="lead">Studio records, concerts, film work, rare mehfils and the uploads nobody named properly. Search a song, a city, a year or a poet.</p>
    <div class="filters">
      <label class="search"><input id="q" type="search" placeholder="Search…  e.g. Paris 1988, Bulleh Shah, Allah Hoo" value="${esc(lib.q)}" aria-label="Search the library"></label>
      <select id="sort" aria-label="Sort">${[["views","Most played"],["az","A – Z"],["year","Chronological"],["long","Longest first"],["short","Shortest first"],["rate","Your rating"],["cf","Best match first"]].map(([v, l]) => `<option value="${v}"${lib.sort === v ? " selected" : ""}>${l}</option>`).join("")}</select>
      <select id="dur" aria-label="Length">${DURS.map(([v, l]) => `<option value="${v}"${lib.dur === v ? " selected" : ""}>${l}</option>`).join("")}</select>
      <label class="tog"><input type="checkbox" id="om"${lib.om ? " checked" : ""}> With meaning or lyrics</label>
    </div>
    <div class="chips scroll" id="chips"></div><p class="count" id="count"></p><div class="row head" id="libHead"></div><div class="rows" id="libRows"></div>
    <div class="more"><button class="pill" type="button" id="more">Show more</button></div></div>`;
},
records() {
  return `<div class="pad"><p class="kicker">Discography</p><h1 class="page-h" style="font-weight:300;font-size:clamp(48px,6vw,84px)">The <i>records</i></h1>
    ${ALBUMS.length ? `<p class="lead">${ALBUMS.length} albums with full tracklists, from the 1970s Pakistani cassettes and the Oriental Star volumes to Real World and the posthumous releases. Open one to see and play its songs.</p>
    <div class="filters"><label class="search"><input id="aq" type="search" placeholder="Search albums or songs…  e.g. Mustt Mustt, Vol. 25, Haq Ali" value="${esc(disc.q)}" aria-label="Search albums"></label>
      <select id="asort" aria-label="Sort albums">${[["year","Oldest first"],["new","Newest first"],["az","A – Z"],["play","Most playable"]].map(([v, l]) => `<option value="${v}"${disc.sort === v ? " selected" : ""}>${l}</option>`).join("")}</select></div>
    <div class="chips scroll" id="achips"></div><p class="count" id="acount"></p><div class="sleeves sec" id="disc"></div>
    <h2 class="sec-h" style="margin-top:80px">The essential <i>international releases</i></h2>` : ""}
    <p class="lead">International releases, from the Paris tapes to the rediscovered <i>Chain of Light</i>. In Birmingham, Oriental Star Agencies also issued around 125 albums, and he recorded 40–50 cassettes in Pakistan.</p>
    <div class="sleeves sec">${records.map(t => `<button class="sleeve" type="button" data-play="${t.i}" data-ctx="rec"><div class="art"><img loading="lazy" src="${img(t.id, "hqdefault")}" alt=""></div><span class="yr">${esc(t.y)} · ${esc(t.o)}</span><h4>${esc(t.t)}</h4>${t.n ? `<p>${esc(t.n)}</p>` : ""}</button>`).join("")}</div></div>`;
},
concerts() {
  return `<div class="pad"><p class="kicker">On stage</p><h1 style="font-weight:300;font-size:clamp(48px,6vw,84px)">Nights on <i>record</i></h1>
    <p class="lead">Every filmed or taped event we could trace, from a Birmingham cinema in 1979 to his last tours. Each one plays the best surviving upload.</p>
    <div class="sec">${concerts.map(t => `<div class="crow"><span class="y">${esc(t.y)}</span><div><h4>${esc(t.t)}</h4><p>${esc(t.o)}${t.n ? " · " + esc(t.n) : ""}<br><i>${esc(t.mt)}</i> · ${esc(t.d)} · ${esc(CF[t.cf] || t.cf)}</p></div>
      <button class="playc" type="button" data-play="${t.i}" data-ctx="conc" aria-label="Play ${esc(t.t)}">▶</button></div>`).join("")}</div></div>`;
},
life() {
  const T = window.TIMELINE, I = window.IDEAS, P = window.PEOPLE;
  return `<article class="booklet">
    <header class="page-h"><p class="kicker">Liner notes</p><h1 style="font-weight:300;font-size:clamp(52px,7vw,100px)">A life in <i>qawwali</i></h1>
      <p class="lead">Born 13 October 1948, Lyallpur. Died 16 August 1997, London. Forty-eight years, twenty-six of them leading the most famous qawwali party in history.</p></header>
    <div class="essay">
      <p>Nusrat Fateh Ali Khan was born into a family of qawwals, singers of the devotional music of Sufi Islam, in Lyallpur (now Faisalabad), Pakistan. The family traces its musical line back about six hundred years. His father, Ustad Fateh Ali Khan, was a respected qawwal, but he wanted his son to become a doctor or an engineer. In those days qawwals did not have much social standing.</p>
      <p>The boy learned anyway, listening in secret and copying the lessons given to others. When his father died in 1964, his uncles Mubarak Ali Khan and Salamat Ali Khan took over his training. In 1971 Mubarak Ali Khan died, and Nusrat, just twenty-three, became the leader of the family party.</p>
      <p>What made him different was the way he combined things. He used the technique of a classical khayal singer, with long improvised runs of sargam (sung note-names), inside qawwali, a form built for trance and collective ecstasy. He sang Bulleh Shah, Amir Khusrau, Rumi and Iqbal, but also simple Punjabi love songs, and often you couldn't tell whether the beloved was a person or God. That ambiguity is the point of Sufi poetry.</p>
      <p>From 1985 the world caught up. The WOMAD festival, Peter Gabriel's Real World label, Paris concerts for Ocora and tours of Japan made him the first qawwal most Westerners had heard. He recorded with Michael Brook, Eddie Vedder and Massive Attack, and then wrote for Bollywood. Purists complained; he said reaching new hearts was the Sufi mission. Exhausted and ill, he died in London at forty-eight. He left behind more recorded qawwali than anyone in history.</p>
    </div>
    <section class="bsec"><h2>Timeline</h2><ol class="tl">${T.map(([y, p]) => `<li><b>${esc(y)}</b><p>${esc(p)}</p></li>`).join("")}</ol></section>
    <section class="bsec"><h2>What he believed</h2>
      <blockquote class="quote">“My message is the message of humanity: love and peace.”<cite>Nusrat Fateh Ali Khan, quoted by Beliefnet</cite></blockquote>
      <div class="ideas">${I.map(([h, p]) => `<div><h3>${esc(h)}</h3><p>${esc(p)}</p></div>`).join("")}</div></section>
    <section class="bsec"><h2>Anatomy of a qawwali</h2><div class="steps">
      <div><b>Alaap</b><span>Harmonium and voice slowly unfold the raag.</span></div>
      <div><b>The verse</b><span>The lead sings the poem; the chorus answers and claps.</span></div>
      <div><b>Girah</b><span>Couplets from other poets are knotted in to deepen the meaning.</span></div>
      <div><b>Sargam</b><span>Improvised flights of sa-re-ga-ma, his signature.</span></div>
      <div><b>Wajd</b><span>Tempo and repetition rise until the room reaches ecstasy.</span></div></div></section>
    <section class="bsec"><h2>The party, the family, the collaborators</h2><div class="people">${P.map(([n, r, p]) => `<div class="person"><h4>${esc(n)}</h4><em>${esc(r)}</em><p>${esc(p)}</p></div>`).join("")}</div></section>
    <section class="bsec"><p class="kicker">Sources</p><p style="font:400 15px/1.6 var(--sans);color:var(--ink2);max-width:80ch">Wikipedia; Real World Records; NPR; Sufi Journal (1998 interview); Beliefnet; Outlook India; Dawn; The News; nusratonline.com. Some names and dates differ between sources; where they disagree, the page says so or uses the most common version.</p></section>
  </article>`;
},
lexicon() {
  return `<div class="pad"><p class="kicker">Lexicon</p><h1 style="font-weight:300;font-size:clamp(48px,6vw,84px)">The words of <i>longing</i></h1>
    <p class="lead">${VOCAB.length} Urdu, Punjabi and Persian words. In Sufi poetry the wine, the tavern and the beloved almost always point to God.</p>
    <div class="filters"><label class="search"><input id="wq" type="search" placeholder="Search a word or a meaning…" aria-label="Search the lexicon"></label></div>
    <div class="lex" id="lex"></div></div>`;
},
playlist(id) {
  const pl = getList(id);
  if (!pl) return `<div class="pad"><p class="empty">This playlist no longer exists.</p></div>`;
  const ts = pl.ids.map(x => byId.get(x)).filter(Boolean);
  ctxs.pl = ts.map(t => t.i);
  const dur = ts.reduce((a, t) => a + secs(t.d), 0);
  return `<div class="pad"><div class="pl-head"><div class="mosaic${ts.length < 4 ? " one" : ""}">${mosaic(pl.ids)}</div>
    <div><p class="kicker">${id === "fav" ? "Your collection" : "Playlist"}</p><h1>${id === "fav" ? "<i>Favourites</i>" : esc(pl.name)}</h1>
      <p class="pl-meta">${ts.length} recordings${dur ? " · " + hm(dur) : ""}</p>
      <div class="pl-act">
        <button class="pill solid" type="button" data-act="pl-play"${ts.length ? "" : " disabled"}>▶ Play</button>
        <button class="pill" type="button" data-act="pl-shuf"${ts.length ? "" : " disabled"}>⤮ Shuffle</button>
        <button class="pill" type="button" data-act="pl-copy"${ts.length ? "" : " disabled"}>Copy URLs for offline</button>
        ${id === "fav" ? "" : `<button class="pill" type="button" data-act="pl-ren">Rename</button><button class="pill" type="button" data-act="pl-del">Delete</button>`}
      </div></div></div>
    ${ts.length ? `<div class="rows sec" style="margin-top:24px">${ts.map((t, n) => row(t, n, "pl", "pl")).join("")}</div>`
      : `<p class="empty">Nothing here yet. Use ${id === "fav" ? "♥" : "+"} on any recording to add it.</p>`}</div>`;
}
};
function mosaic(ids) {
  const u = [...new Set(ids)].slice(0, 4);
  if (!u.length) return `<span class="ph">♪</span>`;
  return (u.length < 4 ? u.slice(0, 1) : u).map(x => `<img loading="lazy" src="${img(x, "hqdefault")}" alt="">`).join("");
}

/* library rows */
const cfRank = c => ({ "High": 4, "Medium": 3, "Song matches, event unconfirmed": 2, "Uploaded title": 1 }[c] || 0);
function libFilter() {
  const w = lib.q.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const r = L.filter(t => (lib.sec === "all" || t.s === lib.sec || (lib.sec === "hidden" && t.nt)) && (!lib.om || t.note) &&
    (lib.dur === "any" || (([, , lo, hi], s) => s >= lo && s < hi)(DURS.find(d => d[0] === lib.dur), secs(t.d))) &&
    (!w.length || (h => w.every(x => h.includes(x)))((t.t + " " + t.mt + " " + t.o + " " + t.y + " " + t.k + " " + t.l + " " + (t.note ? t.note.poet + " " + t.note.name : "")).toLowerCase())));
  const yr = t => +String(t.y).slice(0, 4) || 9999;
  const nm = t => t.t.replace(/^[^\p{L}\p{N}]+/u, "");
  const cmp = lib.sort === "az" ? (a, b) => nm(a).localeCompare(nm(b)) : lib.sort === "year" ? (a, b) => yr(a) - yr(b) || b.v - a.v
       : lib.sort === "long" ? (a, b) => secs(b.d) - secs(a.d) : lib.sort === "short" ? (a, b) => (secs(a.d) || 1e9) - (secs(b.d) || 1e9)
       : lib.sort === "rate" ? (a, b) => (ratings[b.id] || 0) - (ratings[a.id] || 0) || b.v - a.v
       : lib.sort === "cf" ? (a, b) => cfRank(b.cf) - cfRank(a.cf) || b.v - a.v : (a, b) => b.v - a.v;
  r.sort(lib.rev ? (a, b) => cmp(b, a) : cmp);
  return r;
}
function drawLib() {
  const r = libFilter(); ctxs.lib = r.map(t => t.i);
  $("chips").innerHTML = SECTIONS.map(([k, n]) => `<button type="button" data-sec="${k}" aria-pressed="${k === lib.sec}">${esc(n)}<small>${k === "all" ? L.length : L.filter(t => t.s === k || (k === "hidden" && t.nt)).length}</small></button>`).join("");
  $("libRows").innerHTML = r.length ? r.slice(0, lib.shown).map((t, n) => row(t, n, "lib")).join("") : `<p class="empty">Nothing matches. Try fewer words.</p>`;
  $("count").textContent = `${r.length.toLocaleString()} recordings`;
  $("more").hidden = lib.shown >= r.length;
  drawHead(); $("sort").value = lib.sort;
}
function drawLex() {
  const q = ($("wq")?.value || "").trim().toLowerCase();
  $("lex").innerHTML = VOCAB.filter(v => !q || v.join(" ").toLowerCase().includes(q)).map(([r, u, m, n]) =>
    `<div class="wd"><span class="ur">${esc(u)}</span><b>${esc(r)}</b><span>${esc(m)}</span>${n ? `<small>${esc(n)}</small>` : ""}</div>`).join("") || `<p class="empty">No word found.</p>`;
}

/* ════════════ discography ════════════ */
const disc = { q: "", sort: "year", kind: "all" };
const KINDS = [["all", "All"], ["Studio", "Studio"], ["Live", "Live"], ["Compilation", "Compilations"], ["Soundtrack", "Soundtracks"], ["Remix", "Remixes"]];
const albKind = a => KINDS.slice(1).find(([k]) => a.k.includes(k))?.[0] || "Studio";
const albById = new Map(ALBUMS.map(a => [a.g, a]));
const albPlayable = a => a.tr.filter(x => x[2] && byId.has(x[2])).length;
const cover = (a, size = 250) => `https://coverartarchive.org/release-group/${a.g}/front-${size}`;
const albArt = (a, size) => { const f = a.tr.find(x => x[2] && byId.has(x[2])); return `<div class="art alb"><span class="ph">${esc(a.t.replace(/^(the|a)\s+/i, "").slice(0, 1))}</span>${f ? `<img class="yt" loading="lazy" src="${img(f[2], "hqdefault")}" alt="">` : ""}<img loading="lazy" src="${cover(a, size)}" alt="" onload="this.previousElementSibling&&this.previousElementSibling.remove&&this.previousElementSibling.classList.contains('yt')&&this.previousElementSibling.remove()"></div>`; };
function drawDisc() {
  const w = disc.q.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const r = ALBUMS.filter(a => (disc.kind === "all" || albKind(a) === disc.kind) &&
    (!w.length || (h => w.every(x => h.includes(x)))((a.t + " " + a.y + " " + a.lb + " " + a.k + " " + a.tr.map(x => x[0]).join(" ")).toLowerCase())));
  r.sort(disc.sort === "az" ? (x, y) => x.t.localeCompare(y.t) : disc.sort === "new" ? (x, y) => (y.y || "0").localeCompare(x.y || "0")
       : disc.sort === "play" ? (x, y) => albPlayable(y) - albPlayable(x) : (x, y) => (x.y || "9999").localeCompare(y.y || "9999"));
  $("achips").innerHTML = KINDS.map(([k, n]) => `<button type="button" data-kind="${k}" aria-pressed="${k === disc.kind}">${n}<small>${k === "all" ? ALBUMS.length : ALBUMS.filter(a => albKind(a) === k).length}</small></button>`).join("");
  $("acount").textContent = r.length + " albums";
  $("disc").innerHTML = r.map(a => `<a class="sleeve" href="#album-${a.g}">${albArt(a, 250)}<span class="yr">${esc(a.y || "Undated")} · ${esc(albKind(a))}</span><h4>${esc(a.t)}</h4>
    <p>${a.tr.length} songs${albPlayable(a) ? ` · ${albPlayable(a)} playable` : ""}${a.lb ? " · " + esc(a.lb) : ""}</p></a>`).join("") || `<p class="empty">No album matches.</p>`;
}
V.album = g => {
  const a = albById.get(g);
  if (!a) return `<div class="pad"><p class="empty">Album not found. <a href="#records">Back to the records</a></p></div>`;
  const play = a.tr.filter(x => x[2] && byId.has(x[2])).map(x => byId.get(x[2]).i);
  ctxs.alb = play;
  const total = a.tr.reduce((s, x) => s + secs(x[1]), 0);
  return `<div class="pad"><a class="back" href="#records">← All records</a>
    <div class="pl-head"><div class="cov">${albArt(a, 500)}</div><div><p class="kicker">${esc(albKind(a))} album${a.y ? " · " + esc(a.y) : ""}</p>
      <h1 class="page-h" style="font-weight:300;font-size:clamp(40px,5vw,72px)">${esc(a.t)}</h1>
      <p class="lead" style="margin:6px 0 18px">${a.tr.length} songs${total ? " · " + hm(total) : ""}${a.lb ? " · " + esc(a.lb) : ""}${a.cr !== "Nusrat Fateh Ali Khan" ? " · credited to " + esc(a.cr) : ""}</p>
      <div class="acts">${play.length ? `<button class="pill solid" type="button" data-act="alb-play">▶ Play album</button><button class="pill" type="button" data-act="alb-shuf">⤮ Shuffle</button>` : ""}
      <a class="pill" href="https://musicbrainz.org/release-group/${a.g}" target="_blank" rel="noopener">Album details ↗</a></div>
      <p class="note" style="margin-top:14px">${play.length} of ${a.tr.length} songs found on YouTube and playable here.</p></div></div>
    <div class="rows sec">${a.tr.map(([title, len, vid], n) => { const t = vid && byId.get(vid);
      return t ? row(t, n, "alb", "alb", title, len) : `<div class="row al off"><span class="no">${n + 1}</span><span class="rthumb none">♪</span><div class="rt"><b>${esc(title)}</b><small>Not found on YouTube yet</small></div><span class="rc rd">${esc(len)}</span><span></span><span></span></div>`; }).join("")}</div></div>`;
};

/* router */
let heroTimer;
function render() {
  const h = location.hash.slice(1) || "home";
  view = h.startsWith("pl-") || h.startsWith("album-") || h === "favourites" || (V[h] && h !== "album") ? h : "home";
  const main = $("main");
  main.innerHTML = `<div class="view">${view === "favourites" ? V.playlist("fav") : view.startsWith("pl-") ? V.playlist(view.slice(3)) : view.startsWith("album-") ? V.album(view.slice(6)) : V[view]()}</div>`;
  clearInterval(heroTimer);
  if (view === "home") { heroShow(); heroTimer = setInterval(heroShow, 8000); }
  if (view === "library") {
    drawLib();
    let qt; $("q").addEventListener("input", e => { clearTimeout(qt); qt = setTimeout(() => { lib.q = e.target.value; lib.shown = 80; drawLib(); }, 160); });
    $("sort").addEventListener("change", e => { lib.sort = e.target.value; lib.rev = false; drawLib(); });
    $("libHead").addEventListener("click", e => { const b = e.target.closest("[data-hsort]"); if (!b) return;
      const k = b.dataset.hsort, same = lib.sort === k || (k === "long" && lib.sort === "short");
      if (k === "long" && same) lib.sort = lib.sort === "long" ? "short" : "long";      // length flips between longest/shortest, unknown lengths stay last
      else if (same) lib.rev = !lib.rev; else { lib.sort = k; lib.rev = false; }
      lib.shown = 80; drawLib(); });
    $("dur").addEventListener("change", e => { lib.dur = e.target.value; lib.shown = 80; drawLib(); });
    $("om").addEventListener("change", e => { lib.om = e.target.checked; drawLib(); });
    $("chips").addEventListener("click", e => { const b = e.target.closest("[data-sec]"); if (b) { lib.sec = b.dataset.sec; lib.shown = 80; drawLib(); } });
    $("more").addEventListener("click", () => { lib.shown += 80; drawLib(); });
  }
  if (view === "records" && ALBUMS.length) {
    drawDisc();
    let qt; $("aq").addEventListener("input", e => { clearTimeout(qt); qt = setTimeout(() => { disc.q = e.target.value; drawDisc(); }, 160); });
    $("asort").addEventListener("change", e => { disc.sort = e.target.value; drawDisc(); });
    $("achips").addEventListener("click", e => { const b = e.target.closest("[data-kind]"); if (b) { disc.kind = b.dataset.kind; drawDisc(); } });
  }
  if (view === "lexicon") { drawLex(); $("wq").addEventListener("input", drawLex); }
  markNav();
  document.body.classList.remove("drawer");
}
function markNav() {
  const v = view === "favourites" ? "favourites" : view.startsWith("album-") ? "records" : view;
  document.querySelectorAll("[data-v]").forEach(a => a.dataset.v === v ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current"));
}
window.addEventListener("hashchange", () => { render(); scrollTo(0, 0); });

let hi = 0;
function heroShow() {
  const t = heroPool[hi++ % heroPool.length], im = $("heroImg"), p = $("portrait");
  if (!t || !im) return;
  im.style.opacity = 0; p.classList.remove("on");
  setTimeout(() => {
    im.onerror = () => { im.onerror = null; im.src = img(t.id, "hqdefault"); };
    im.onload = () => { if (im.naturalWidth < 400 && !im.src.includes("hqdefault")) { im.src = img(t.id, "hqdefault"); return; } im.style.opacity = 1; p.classList.add("on"); };
    im.src = img(t.id, "maxresdefault");
    $("heroCap").textContent = t.mt.replace(/^Nusrat Fateh Ali Khan( & Michael Brook)? - /, "");
  }, 500);
}

/* main-area clicks */
$("main").addEventListener("click", async e => {
  const el = e.target.closest("[data-play],[data-fav],[data-add],[data-act],[data-poet]"); if (!el) return;
  if (el.dataset.fav) return toggleFav(el.dataset.fav);
  if (el.dataset.add) return openMenu(el, L[+el.dataset.add].id);
  if (el.dataset.poet) { Object.assign(lib, { q: el.dataset.poet === "Traditional" ? "traditional" : el.dataset.poet, sec: "all", om: true, shown: 80 }); location.hash = "library"; return; }
  if (el.dataset.play) return playIndex(+el.dataset.play, ctxs[el.dataset.ctx]);
  const a = el.dataset.act, plId = view === "favourites" ? "fav" : view.slice(3), pl = view === "favourites" || view.startsWith("pl-") ? getList(plId) : null;
  if (a === "ess") return playIndex(ctxs.ess[0], ctxs.ess);
  if (a === "alb-play") { shuffle = false; setShuf(); return playIndex(ctxs.alb[0], ctxs.alb); }
  if (a === "alb-shuf") { shuffle = true; setShuf(); return playIndex(ctxs.alb[Math.floor(Math.random() * ctxs.alb.length)], ctxs.alb); }
  if (a === "newpl") { const p = await newPlaylist(); if (p) location.hash = "pl-" + p.id; return; }
  if (!pl) return;
  const save = () => { plId === "fav" ? saveFavs() : saveLists(); render(); };
  const k = +el.dataset.k;
  if (a === "up" && k > 0) { [pl.ids[k - 1], pl.ids[k]] = [pl.ids[k], pl.ids[k - 1]]; save(); }
  if (a === "down" && k < pl.ids.length - 1) { [pl.ids[k + 1], pl.ids[k]] = [pl.ids[k], pl.ids[k + 1]]; save(); }
  if (a === "rm") { pl.ids.splice(k, 1); if (plId === "fav") favs = pl.ids; save(); toast("Removed"); }
  if (a === "pl-play") { shuffle = false; setShuf(); playIndex(ctxs.pl[0], ctxs.pl); }
  if (a === "pl-shuf") { shuffle = true; setShuf(); playIndex(ctxs.pl[Math.floor(Math.random() * ctxs.pl.length)], ctxs.pl); }
  if (a === "pl-copy") {
    const txt = pl.ids.map(x => "https://www.youtube.com/watch?v=" + x).join("\n");
    try { await navigator.clipboard.writeText(txt); toast(`Copied ${pl.ids.length} URLs. Save as a .txt file and run download_offline.sh`); } catch { toast("Copy failed. Your browser blocked the clipboard."); }
  }
  if (a === "pl-ren") { const n = await askName("Rename playlist", pl.name); if (n) { pl.name = n; saveLists(); render(); } }
  if (a === "pl-del" && confirm(`Delete “${pl.name}”? The recordings themselves are not affected.`)) { lists = lists.filter(p => p !== pl); saveLists(); location.hash = "home"; toast("Playlist deleted"); }
});

/* mobile drawer */
$("burger").addEventListener("click", () => document.body.classList.toggle("drawer"));
$("scrim").addEventListener("click", () => document.body.classList.remove("drawer"));
$("side").addEventListener("click", e => { if (e.target.closest("a")) document.body.classList.remove("drawer"); });
$("ytAcct").addEventListener("click", () => $("acct").showModal());

/* ════════════ player ════════════ */
let yt = null, ready = false, cur = null, queue = [], qpos = 0, altIdx = 0, pending = null, tab = "meaning";
let shuffle = store.get("shuf", false), repeat = store.get("rep", false);
const setShuf = () => { $("shuf").setAttribute("aria-pressed", shuffle); store.set("shuf", shuffle); };
setShuf(); $("rep").setAttribute("aria-pressed", repeat);
const fill = el => el.style.setProperty("--p", (el.value / el.max * 100) + "%");
$("vol").value = store.get("vol", 80); fill($("vol"));

window.onYouTubeIframeAPIReady = () => {
  yt = new YT.Player("yt", {
    width: "100%", height: "100%",
    playerVars: { playsinline: 1, rel: 0, modestbranding: 1, origin: location.origin },
    events: {
      onReady: () => { ready = true; yt.setVolume(+$("vol").value); if (pending) { load(pending); pending = null; } },
      onStateChange: e => {
        const on = e.data === YT.PlayerState.PLAYING;
        document.body.classList.toggle("on", on); $("play").textContent = on ? "❚❚" : "▶"; $("play").setAttribute("aria-label", on ? "Pause" : "Play");
        if (e.data === YT.PlayerState.ENDED) repeat ? (yt.seekTo(0, true), yt.playVideo()) : next();
      },
      onError: () => {
        const ids = [cur.id, ...cur.a];
        if (++altIdx < ids.length) { toast("That upload can't play here. Trying another copy…"); yt.loadVideoById(ids[altIdx]); }
        else { toast("Not playable here. Skipping."); setTimeout(next, 1500); }
      }
    }
  });
};
function load(t) { if (!ready) { pending = t; return; } altIdx = 0; yt.loadVideoById(t.id); }
function playIndex(i, list) {
  queue = list && list.length ? list : [i];
  qpos = Math.max(0, queue.indexOf(i));
  cur = L[i];
  $("vbox").hidden = false;
  load(cur); drawNow();
  document.querySelectorAll(".row.playing").forEach(r => r.classList.remove("playing"));
  document.querySelectorAll(`.row[data-id="${CSS.escape(cur.id)}"]`).forEach(r => r.classList.add("playing"));
}
function next() { if (!queue.length) return; qpos = shuffle ? Math.floor(Math.random() * queue.length) : (qpos + 1) % queue.length; playIndex(queue[qpos], queue); }
function prev() { if (!queue.length) return; if (ready && yt.getCurrentTime() > 5) return yt.seekTo(0, true); qpos = (qpos - 1 + queue.length) % queue.length; playIndex(queue[qpos], queue); }

function drawNow() {
  const t = cur, n = t.note;
  $("barTitle").textContent = n && t.s !== "live" ? n.name : t.t; $("barSub").textContent = t.mt;
  $("barImg").src = img(t.id, "default");
  $("sheetBg").style.backgroundImage = `url(${img(t.id, "hqdefault")})`;
  $("npKicker").textContent = SEC_NAME[t.s] + (t.y ? " · " + t.y : "");
  $("npTitle").textContent = n && t.s !== "live" ? n.name : t.t;
  $("npUp").textContent = t.mt;
  $("npFacts").innerHTML = [[t.d, "Length"], [fmtN(t.v), "Plays"], [t.y, "Year"], [t.l, "Language"], [CF[t.cf] || t.cf, "Match"]]
    .filter(([v]) => v && v !== "–").map(([v, l]) => `<div><b>${esc(v)}</b><span>${l}</span></div>`).join("");
  $("npYt").href = "https://www.youtube.com/watch?v=" + t.id;
  const tabs = n ? [["meaning", "Meaning"], ["lyrics", "Lyrics"], ...(n.words.length ? [["words", "Words"]] : []), ["details", "Details"]] : [["lyrics", "Lyrics"], ["details", "Details"]];
  if (!tabs.some(([k]) => k === tab)) tab = tabs[0][0];
  $("npTabs").innerHTML = tabs.map(([k, l]) => `<button type="button" role="tab" data-t="${k}" aria-selected="${k === tab}">${l}</button>`).join("");
  drawTab();
  const up = []; for (let k = 1; k <= 6 && k < queue.length; k++) up.push(L[queue[(qpos + k) % queue.length]]);
  ctxs.q = queue;
  $("upNext").innerHTML = up.length ? up.map((x, k) => row(x, k, "q", "mini")).join("") : `<p class="liner note">The queue ends here.</p>`;
  syncHearts();
}
const findWord = w => VOCAB.find(v => v[0].toLowerCase().split(/\s*\/\s*/).some(x => x === w || x.startsWith(w))) || VOCAB.find(v => v[0].toLowerCase().includes(w));
function drawTab() {
  const t = cur, n = t.note, b = $("npBody");
  const walk = n && n.walk ? `<h4 class="wk">Verse by verse</h4><ol class="walk">${n.walk.map(w => `<li>${esc(w)}</li>`).join("")}</ol>` : "";
  if (tab === "meaning" && n) b.innerHTML = `<p class="src">${esc(n.form)} · ${esc(n.poet)}</p><p class="theme">${esc(n.theme)}</p><p>${esc(n.meaning)}</p>${walk}`;
  else if (tab === "lyrics") {
    const lines = n && (n.full || n.lyrics), q = encodeURIComponent((n ? n.name.split(" / ")[0] : t.t.replace(/\s*[—(\[].*$/, "")) + " lyrics Nusrat Fateh Ali Khan");
    const find = `<div class="findly"><span>Full lyrics on the web</span><a href="https://www.google.com/search?q=${q}" target="_blank" rel="noopener">Google ↗</a><a href="https://lyricstranslate.com/en/site-search?query=${q}" target="_blank" rel="noopener">LyricsTranslate ↗</a><a href="https://www.rekhta.org/search/all?q=${encodeURIComponent(n ? n.name.split(" / ")[0] : t.t)}" target="_blank" rel="noopener">Rekhta ↗</a></div>`;
    b.innerHTML = lines
      ? lines.map(([o, e]) => /^—/.test(o) ? `<h4 class="wk">${esc(o.replace(/—/g, "").trim())}</h4>` : `<p class="ly"><i>${esc(o)}</i><span>${esc(e)}</span></p>`).join("") +
        `<p class="note">${n.full ? esc(n.fullNote) + " " : "Key lines from a public-domain text. "}NFAK's live versions repeat, reorder and stretch these lines, and add couplets (girah) from other poets, so what he sings won't always match line for line.</p>${find}`
      : n ? `<p class="note">The words of this song are still under copyright, so they aren't reproduced here. This is what each part says:</p>${walk || `<p>${esc(n.meaning)}</p>`}${find}`
      : `<p class="note">No notes for this recording yet. Search for the lyrics here:</p>${find}`;
  }
  else if (tab === "words" && n) b.innerHTML = `<div class="wl">${n.words.map(w => { const v = findWord(w); return v ? `<div><span class="ur">${esc(v[1])}</span><b>${esc(v[0])}</b><span>${esc(v[2])}</span></div>` : ""; }).join("")}</div>`;
  else b.innerHTML = `<dl><dt>Catalogue</dt><dd>${esc(t.t)}</dd>${t.o ? `<dt>Source</dt><dd>${esc(t.o)}</dd>` : ""}${t.n ? `<dt>Notes</dt><dd>${esc(t.n)}</dd>` : ""}
    <dt>Uploader</dt><dd>${esc(t.c || "–")}</dd><dt>On YouTube</dt><dd><a href="https://www.youtube.com/watch?v=${esc(t.id)}" target="_blank" rel="noopener">Open the original ↗</a></dd></dl>
    ${n ? "" : `<p class="note" style="margin-top:18px">No liner notes for this recording yet. The lexicon has most of the words you'll hear.</p>`}`;
}
$("npTabs").addEventListener("click", e => { const b = e.target.closest("[data-t]"); if (b) { tab = b.dataset.t; drawNow(); } });
$("upNext").addEventListener("click", e => { const p = e.target.closest("[data-play]"); if (p) playIndex(+p.dataset.play, queue); });

const openSheet = () => { if (!cur) return; $("sheet").hidden = false; document.body.classList.add("stage"); };
const closeSheet = () => { $("sheet").hidden = true; document.body.classList.remove("stage"); };
$("barArt").addEventListener("click", () => $("sheet").hidden ? openSheet() : closeSheet());
$("vexp").addEventListener("click", openSheet);
$("sheetX").addEventListener("click", closeSheet);
$("play").addEventListener("click", () => { if (!cur) return playIndex(ctxs.ess[0], ctxs.ess); if (ready) yt.getPlayerState() === YT.PlayerState.PLAYING ? yt.pauseVideo() : yt.playVideo(); });
$("next").addEventListener("click", next); $("prev").addEventListener("click", prev);
$("shuf").addEventListener("click", () => { shuffle = !shuffle; setShuf(); toast(shuffle ? "Shuffle on" : "Shuffle off"); });
$("rep").addEventListener("click", () => { repeat = !repeat; store.set("rep", repeat); $("rep").setAttribute("aria-pressed", repeat); toast(repeat ? "Repeating this recording" : "Repeat off"); });
$("vol").addEventListener("input", e => { fill(e.target); ready && yt.setVolume(+e.target.value); store.set("vol", +e.target.value); });
$("barFav").addEventListener("click", () => cur && toggleFav(cur.id));
$("npFav").addEventListener("click", () => cur && toggleFav(cur.id));
$("barAdd").addEventListener("click", e => cur && openMenu(e.currentTarget, cur.id));
$("npAdd").addEventListener("click", e => cur && openMenu(e.currentTarget, cur.id));
let seeking = false;
$("seek").addEventListener("input", e => { seeking = true; fill(e.target); });
$("seek").addEventListener("change", e => { if (ready && yt.getDuration) yt.seekTo(yt.getDuration() * e.target.value / 1000, true); seeking = false; });
setInterval(() => {
  if (!ready || !cur || !yt.getDuration) return;
  const d = yt.getDuration(), c = yt.getCurrentTime();
  $("tCur").textContent = mmss(c); $("tDur").textContent = mmss(d);
  if (!seeking && d) { $("seek").value = Math.round(c / d * 1000); fill($("seek")); }
}, 500);
document.addEventListener("keydown", e => {
  if (e.key === "Escape") { closeMenu(); closeSheet(); document.body.classList.remove("drawer"); }
  if (e.target.matches("input,select,textarea") || !cur || !ready) return;
  if (e.code === "Space") { e.preventDefault(); $("play").click(); }
  if (e.key === "ArrowRight" && e.shiftKey) next();
  if (e.key === "ArrowLeft" && e.shiftKey) prev();
});

document.addEventListener("error", e => { const t = e.target; if (t.tagName === "IMG" && t.id !== "heroImg") t.style.visibility = "hidden"; }, true);
drawSide(); render();
}
