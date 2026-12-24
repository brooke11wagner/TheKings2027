(() => {
  /* Always open a page at the top (unless the link points to a spot on the page) */
  if ("scrollRestoration" in history) history.scrollRestoration = "manual";
  if (!location.hash) { document.documentElement.style.scrollBehavior = "auto"; scrollTo(0, 0); addEventListener("load", () => { scrollTo(0, 0); document.documentElement.style.scrollBehavior = ""; }); }
  const $ = (s) => document.querySelector(s);
  const esc = (s) => String(s ?? "").replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
  const fmt = (s) => esc(s).replace(/\[\[(.+?)\]\]/g, '<span class="tbd">$1</span>');
  const plain = (s) => String(s ?? "").replace(/\[\[(.+?)\]\]/g, "$1");
  const isTbd = (s) => /\[\[/.test(String(s ?? ""));
  const S = SITE;

  /* ---------- Handwriting: draw a word from window.HW as traced, then filled, letters ---------- */
  const hwSvg = (word, cls = "") => {
    const d = window.HW && window.HW[word]; if (!d) return "";
    return `<svg class="hw ${cls}" viewBox="${d.vb}" aria-hidden="true"><g fill="currentColor" stroke="currentColor">${d.body}</g></svg>`;
  };
  document.querySelectorAll("[data-hw]").forEach(el => {
    const words = el.dataset.hw.split("|"), html = words.map(w => hwSvg(w, "line")).join("");
    if (html) el.innerHTML = `<span class="sr-only">${esc(el.textContent)}</span>${html}`;
  });

  /* ---------- Floral cut-out frame (assets/floral-frame.png) ---------- */
  function frame({ src = "", alt = "", placeholder = "" }) {
    const inner = src ? `<img class="ph" src="${esc(src)}" alt="${esc(alt)}">` : `<div class="ph empty">${esc(placeholder)}</div>`;
    return `<div class="pframe">${inner}<img class="fr" src="assets/floral-frame.png" alt=""></div>`;
  }

  /* ---------- Keep the couple's names on one line at any screen width ---------- */
  function fitNames() {
    const el = $(".banner .names"); if (!el || el.querySelector("svg")) return;
    const box = el.parentElement, max = parseFloat(getComputedStyle(document.documentElement).fontSize) * 4.6;
    el.style.fontSize = max + "px";
    const avail = box.clientWidth - parseFloat(getComputedStyle(box).paddingLeft) - parseFloat(getComputedStyle(box).paddingRight);
    if (el.scrollWidth > avail) el.style.fontSize = Math.floor(max * avail / el.scrollWidth * 0.98) + "px";
  }
  fitNames();

  /* ---------- Page titles: shrink a long title just enough to stay inside the lace oval ---------- */
  function fitTitle() {
    const box = $(".head-oval"); if (!box) return;
    const cs = getComputedStyle(box);
    const avail = (box.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight)) * 0.92;   // the oval narrows toward its edges
    box.querySelectorAll("h1, .eyebrow").forEach(el => {
      el.style.fontSize = "";
      if (el.scrollWidth > avail) el.style.fontSize = (parseFloat(getComputedStyle(el).fontSize) * avail / el.scrollWidth) + "px";
    });
  }
  if (document.fonts) document.fonts.ready.then(() => { fitNames(); placeBanner(); });
  addEventListener("resize", fitNames);

  /* ---------- Zoom the banner photo in on the couple, keeping their heads below the lettering ---------- */
  // Where the couple is in the photo, as fractions of its width and height (top of Joseph's head).
  const FOCUS = { x: 0.47, headTop: 0.365, waist: 0.8, bottom: 0.82 }, ZOOM = 1.12, GAP = 18;
  function placeBanner() {
    const box = $(".banner"), img = $("#banner-img"), text = $(".banner-text");
    if (!box || !img || !img.naturalWidth) return;
    box.style.height = "";
    const W = box.clientWidth, iw = img.naturalWidth, ih = img.naturalHeight;
    const textBottom = text ? text.getBoundingClientRect().bottom - box.getBoundingClientRect().top : 0;
    const roof = textBottom + GAP;
    let H = box.clientHeight;
    let s = Math.max(W / iw, roof / (FOCUS.headTop * ih));
    // show the couple down to their waist (his other hand): grow the banner if it isn't tall enough
    H = Math.max(H, Math.ceil(roof + (FOCUS.waist - FOCUS.headTop) * ih * s));
    // phones: crop at the same point as the desktop view (just below his hand), not the whole photo
    if (W < 760) H = Math.ceil(roof + (FOCUS.bottom - FOCUS.headTop) * ih * s);
    // computers: the photo fills the whole window below the menu
    else H = Math.max(H, Math.ceil(innerHeight - (box.getBoundingClientRect().top + scrollY)));
    box.style.height = H + "px";
    if (W >= 760) s = Math.max(s, H / ih);
    s = Math.min(s * ZOOM, Math.max(s, (H - roof) / ((FOCUS.waist - FOCUS.headTop) * ih)));   // a little zoom only if the waist still fits
    const w = iw * s, h = ih * s;
    const top = Math.min(0, Math.max(H - h, roof - FOCUS.headTop * h));
    const left = Math.min(0, Math.max(W - w, W / 2 - FOCUS.x * w));
    Object.assign(img.style, { width: w + "px", height: h + "px", left: left + "px", top: top + "px" });
    img.classList.add("placed");
  }
  if ($("#banner-img")) {
    const bi = $("#banner-img");
    if (bi.complete) placeBanner(); else bi.addEventListener("load", placeBanner);
    addEventListener("resize", () => requestAnimationFrame(placeBanner));
  }

  /* ---------- Hero ---------- */
  const start = new Date(S.weddingStart), end = new Date(S.weddingEnd);
  const mon = start.toLocaleString("en-US", { month: "long", timeZone: "America/New_York" }).toUpperCase();
  const day = start.toLocaleString("en-US", { day: "numeric", timeZone: "America/New_York" });
  const yr = start.toLocaleString("en-US", { year: "numeric", timeZone: "America/New_York" });
  if ($("#h-names")) {
  if (!$("#h-names svg")) $("#h-names").innerHTML = `<span>${esc(S.partner1.first)} ${esc(S.partner1.last)}</span> <span class="amp">&amp;</span> <span>${esc(S.partner2.first)} ${esc(S.partner2.last)}</span>`;
  $("#h-where").innerHTML = `${fmt(S.venue)} · ${fmt(S.city)}`;
  if (S.heroPhoto && $("#banner-img")) {
    const im = $("#banner-img");
    im.src = S.heroPhoto.src; im.alt = S.heroPhoto.alt;
    im.srcset = S.heroPhoto.small ? `${S.heroPhoto.small} 1200w, ${S.heroPhoto.src} 2000w` : "";
  }
  }
  const dots = `${String(start.getMonth() + 1).padStart(2, "0")} · ${day.padStart(2, "0")} · ${yr}`;
  if ($("#banner-date")) $("#banner-date").textContent = dots;
  $("#f-date").textContent = `${String(start.getMonth() + 1).padStart(2, "0")} · ${day.padStart(2, "0")} · ${yr}`;

  function tick() {
    let ms = start - new Date();
    if (ms < 0) ms = 0;
    const d = Math.floor(ms / 864e5), h = Math.floor(ms / 36e5) % 24, m = Math.floor(ms / 6e4) % 60;
    $("#cd-d").textContent = d; $("#cd-h").textContent = h; $("#cd-m").textContent = m;
  }
  if ($("#cd-d")) { tick(); setInterval(tick, 30000); }

  const gdate = (d) => d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
  const where = [plain(S.venue), plain(S.city)].filter(Boolean).join(", ");
  const cal = "https://calendar.google.com/calendar/render?action=TEMPLATE" +
    "&text=" + encodeURIComponent(`${S.partner1.nick} & ${S.partner2.nick}'s Wedding`) +
    "&dates=" + gdate(start) + "/" + gdate(end) +
    "&details=" + encodeURIComponent("Details and RSVP on our wedding website.") +
    "&location=" + encodeURIComponent(where);
  document.querySelectorAll("[data-cal]").forEach(a => a.href = cal);

  if ($("#welcome")) $("#welcome").innerHTML = (S.welcome || []).map(p => `<p>${fmt(p)}</p>`).join("");

  /* ---------- Story ---------- */
  if ($("#story-doily")) $("#story-doily").innerHTML = frame({ src: S.photos[1]?.src, alt: S.photos[1]?.alt, placeholder: "Joseph & Savannah" });
  if ($("#marquee-track")) {
    const ph = S.photos || [], track = $("#marquee-track");
    const fig = (p, hide) => `<figure${hide ? ' aria-hidden="true"' : ""}><img src="${esc(p.src)}" alt="${hide ? "" : esc(p.alt)}" loading="eager" decoding="async"></figure>`;
    track.innerHTML = ph.map(p => fig(p)).join("") + ph.map(p => fig(p, true)).join("");   // two copies so the loop is seamless
    track.style.setProperty("--dur", Math.max(60, ph.length * 9.5) + "s");
    const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
    track.style.setProperty("--gap-half", gap / 2 + "px");
    track.querySelectorAll("img").forEach(im => {
      const setAr = () => im.naturalWidth && im.parentElement.style.setProperty("--ar", im.naturalWidth + "/" + im.naturalHeight);
      im.complete ? setAr() : im.addEventListener("load", setAr);
    });
  }
  if ($("#chapters")) {
  if ($("#story-text")) $("#story-text").innerHTML = S.story.map(p => `<p>${fmt(p)}</p>`).join("");
  if ($("#moments")) $("#moments").innerHTML = S.moments.map(m => `<div class="moment"><span class="when">${fmt(m.when)}</span><span>${fmt(m.what)}</span></div>`).join("");
  const paras = (x) => [].concat(x || []).map(t => `<p>${fmt(t)}</p>`).join("");
  const voice = (who, label, text) => text ? `<figure class="voice ${who} lace"><figcaption>${fmt(label)}</figcaption><blockquote>${paras(text)}</blockquote></figure>` : "";
  if ($("#chapters")) $("#chapters").innerHTML = (S.chapters || []).map(c => `
    <section class="chapter">
      <h2 class="ch-title">${fmt(c.title)}</h2>
      <div class="voices">${voice("her", c.herLabel || "Her answer", c.her)}${voice("his", c.hisLabel || "His answer", c.his)}</div>
      ${c.after ? `<div class="prose ch-after">${paras(c.after)}</div>` : ""}
    </section>`).join("");
  if ($("#story-end")) $("#story-end").innerHTML = paras(S.storyEnd);
  }

  /* ---------- Schedule: calendar with the date starred, then the weekend zigzag ---------- */
  if ($("#cal")) {
    const y = +yr, m = start.getMonth(), dd = +day;
    const first = new Date(y, m, 1).getDay(), days = new Date(y, m + 1, 0).getDate();
    const evDays = new Set(S.days.map(x => +((plain(x.title).match(/\b(\d{1,2}),\s*\d{4}/) || [])[1] || 0)).filter(n => n && n !== dd));
    let cells = "";
    for (let i = 0; i < first; i++) cells += `<span class="c empty"></span>`;
    for (let n = 1; n <= days; n++) {
      if (n === dd) cells += `<span class="c wed"><svg class="cal-star" viewBox="0 0 100 100" aria-hidden="true"><defs><linearGradient id="star-gold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#8A6420"/><stop offset=".28" stop-color="#D9B45A"/><stop offset=".45" stop-color="#F6E3A1"/><stop offset=".6" stop-color="#C8973A"/><stop offset=".82" stop-color="#E7C877"/><stop offset="1" stop-color="#7A561A"/></linearGradient><linearGradient id="star-shine" x1="0" y1="0" x2="1" y2="0" gradientTransform="rotate(25)"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#FFFDF2" stop-opacity=".95"/><stop offset=".55" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#fff" stop-opacity="0"/><animateTransform attributeName="gradientTransform" type="translate" values="-1.2 0; 1.2 0; 1.2 0" keyTimes="0; .45; 1" dur="3.6s" begin="1.3s" repeatCount="indefinite" additive="sum"/></linearGradient></defs><path d="M50.00 6.00 L60.78 39.17 L95.65 39.17 L67.44 59.67 L78.21 92.83 L50.00 72.34 L21.79 92.83 L32.56 59.67 L4.35 39.17 L39.22 39.17 Z" fill="url(#star-gold)"/><path d="M50.00 6.00 L60.78 39.17 L95.65 39.17 L67.44 59.67 L78.21 92.83 L50.00 72.34 L21.79 92.83 L32.56 59.67 L4.35 39.17 L39.22 39.17 Z" fill="url(#star-shine)"/><path d="M50 14 L52 30 L50 26 L48 30 Z" fill="#FFF8DC" opacity=".55"/></svg><b>${n}</b></span>`;
      else cells += `<span class="c${evDays.has(n) ? " ev" : ""}">${n}</span>`;
    }
    $("#cal").innerHTML = `<p class="cal-month">${mon.charAt(0) + mon.slice(1).toLowerCase()} ${yr}</p>
      <div class="cal-grid">${["S","M","T","W","T","F","S"].map(w => `<span class="wd">${w}</span>`).join("")}${cells}</div>`;
    if ($("#cal-where")) $("#cal-where").innerHTML = `${fmt(S.venue)} · ${fmt(S.city)}`;
  }
  if ($("#days")) {
  let k = 0;
  $("#days").innerHTML = S.days.map(d => `
    <section class="day">
      <div class="day-head">${d.kicker ? `<p class="day-kicker">${fmt(d.kicker)}</p>` : ""}<h2 class="day-title">${fmt(d.title)}</h2>${d.note ? `<p class="day-note">${fmt(d.note)}</p>` : ""}</div>
      <ol class="zig">${d.events.map(e => `
        <li class="zz ${k++ % 2 ? "right" : "left"}">
          <div class="zz-text"><span class="t">${fmt(e.time)}</span><h3>${fmt(e.name)}</h3>${e.place ? `<div class="where-sm">${fmt(e.place)}</div>` : ""}${e.note ? `<p class="note">${fmt(e.note)}</p>` : ""}</div>
          <span class="zz-dot"></span>
          <div class="zz-img">${e.icon ? `<img src="assets/${esc(e.icon)}.png" alt="">` : ""}</div>
        </li>`).join("")}
      </ol>
    </section>`).join("");
  }

  /* ---------- Cards ---------- */
  const card = (c) => `
    <div class="card lace${c.pic ? " has-pic" : ""}">
      ${c.pic ? `<img class="place-pic${/\.(jpe?g|webp)$/i.test(c.pic) ? " photo" : ""}" src="${esc(c.pic)}" alt="${/\.(jpe?g|webp)$/i.test(c.pic) ? esc(plain(c.name)) : ""}" loading="lazy">` : ""}
      ${c.kind ? `<div class="kind">${fmt(c.kind)}</div>` : ""}
      <h3>${fmt(c.name)}</h3>
      ${c.text ? `<p>${fmt(c.text)}</p>` : ""}
      ${c.items ? `<ul class="card-items">${c.items.map(it => `<li><a href="${esc(it.link || "#")}" target="_blank" rel="noopener" class="it-name">${fmt(it.name)}</a>${it.text ? `<span>${fmt(it.text)}</span>` : ""}</li>`).join("")}</ul>` : ""}
      ${c.link === false ? "" : c.link ? `<a class="go" href="${esc(c.link)}" target="_blank" rel="noopener">${esc(c.linkText || "Visit")} →</a>` : `<span class="go soon">Link coming soon</span>`}
    </div>`;
  if ($("#travel-cards")) {
  const travel = S.travel.map(c => c.kind === "Stay" && !c.link && S.hotelBlockUrl ? { ...c, link: S.hotelBlockUrl } : c);
  const mapsQ = S.mapsQuery || (isTbd(S.venue) ? "" : where);
  travel.push({ kind: "Directions", name: S.venue, text: S.city, link: mapsQ ? "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(mapsQ) : "", linkText: "Open in Google Maps" });
  $("#travel-cards").innerHTML = travel.map(card).join("");
  $("#travel-note").innerHTML = fmt(S.travelNote || "");
  $("#travel-note").hidden = !S.travelNote;
  if ($("#block-link") && S.hotelBlockUrl) { $("#block-link").href = S.hotelBlockUrl; $("#block-row").hidden = false; }
  }
  if ($("#todo")) {
  $("#todo-note").innerHTML = fmt(S.thingsToDoNote || "");
  $("#todo").innerHTML = (S.thingsToDo || []).map(g => `
    ${g.road ? `<div class="road" data-dir="${g.road}" aria-hidden="true"><img class="car" src="assets/sched/getaway.png" alt=""></div>` : ""}
    <div class="todo-group"><h3 class="group-title">${fmt(g.group)}</h3>${g.note ? `<p class="group-note">${fmt(g.note)}</p>` : ""}
      <div class="cards">${g.places.map(pl => card({ pic: pl.pic, kind: pl.kind || "", name: pl.name, text: pl.text, items: pl.items, link: pl.link, linkText: pl.linkText || "Learn more" })).join("")}</div>
    </div>`).join("");
  }
  if ($("#reg-link")) {   // registry page: one link out to The Knot
    $("#reg-link").href = S.registryUrl || "#";
    $("#registry-note").innerHTML = fmt(S.registryNote);
    $("#registry-footer").innerHTML = fmt(S.registryFooter || "");
  }
  if ($("#reg-grid")) {
  $("#registry-note").innerHTML = fmt(S.registryNote);
  $("#registry-footer").innerHTML = fmt(S.registryFooter || "");
  const gifts = (S.gifts || []).map((g, i) => ({ ...g, i }));
  const money = (n) => "$" + (Number.isInteger(n) ? n.toLocaleString("en-US") : n.toFixed(2));
  const stores = [...new Set(gifts.map(g => g.store).filter(Boolean))];
  $("#reg-stores").innerHTML = stores.map(s => `<label><input type="checkbox" name="store" value="${esc(s)}"> ${esc(s)}</label>`).join("");
  const giftCard = (g) => {
    const link = g.link || S.registryUrl || "";
    const btn = g.purchased ? `<span class="rbtn done">Purchased</span>`
      : link ? `<a class="rbtn card-link" href="${esc(link)}" target="_blank" rel="noopener" aria-label="${g.type === "fund" ? "Choose amount" : "Add to cart"}: ${esc(plain(g.name))} (opens The Knot)">${g.type === "fund" ? "Choose amount" : "Add to cart"}</a>`
      : `<span class="rbtn done">Link coming soon</span>`;
    return `<article class="gift${g.purchased ? " is-bought" : ""}">
      <div class="gift-ph">${g.top ? `<span class="gift-badge"><svg viewBox="0 0 24 22" aria-hidden="true"><path d="M12 20.5C5.5 15.6 1.5 12 1.5 7.2 1.5 4 4 1.5 7 1.5c2.1 0 3.8 1.1 5 2.9 1.2-1.8 2.9-2.9 5-2.9 3 0 5.5 2.5 5.5 5.7 0 4.8-4 8.4-10.5 13.3z"/></svg>Our top choice</span>` : ""}${g.photo ? `<img src="${esc(g.photo)}" alt="" loading="lazy">` : ""}</div>
      <div class="gift-store">${g.type === "fund" ? "Cash Fund" : fmt(g.store)}</div>
      <h3 class="gift-name">${fmt(g.name)}</h3>
      ${g.price != null ? `<div class="gift-price">${money(g.price)}</div>` : ""}
      ${g.shipping ? `<div class="gift-ship">${fmt(g.shipping)}</div>` : ""}
      <div class="gift-foot">${btn}<div class="gift-need">${g.purchased ? "Thank you!" : g.type === "fund" ? "Gift what you wish" : `Needs ${g.needs || 1}`}</div></div>
    </article>`;
  };
  const render = () => {
    const pick = (n) => [...document.querySelectorAll(`#reg-side input[name=${n}]:checked`)].map(i => i.value);
    const prices = pick("price").map(v => v.split("-").map(Number)), st = pick("store"), status = pick("status");
    let list = gifts.filter(g =>
      (!prices.length || (g.price != null && prices.some(([lo, hi]) => g.price >= lo && g.price <= hi))) &&
      (!st.length || st.includes(g.store)) &&
      (!status.length || status.includes(g.purchased ? "purchased" : "available")));
    const sort = $("#reg-sort").value;
    if (sort !== "featured") list = [...list].sort((a, b) => ((a.price ?? 0) - (b.price ?? 0)) * (sort === "low" ? 1 : -1));
    else list = [...list].sort((a, b) => (!!a.purchased - !!b.purchased) || a.i - b.i);
    $("#reg-grid").innerHTML = list.length ? list.map(giftCard).join("") : `<p class="reg-empty">No gifts match those filters.</p>`;
    const avail = gifts.filter(g => !g.purchased).length;
    $("#reg-count").textContent = `${avail} gift${avail === 1 ? "" : "s"} available`;
  };
  $("#reg-side").addEventListener("change", render);
  $("#reg-sort").addEventListener("change", render);
  $("#reg-filter-btn").onclick = () => { const open = $("#reg-side").classList.toggle("open"); $("#reg-filter-btn").setAttribute("aria-expanded", open); };
  render();
  }

  /* ---------- Wedding party ---------- */
  const initials = (n) => isTbd(n) ? "" : plain(n).split(/\s+/).filter(w => /^[A-Za-z]/.test(w)).map(w => w[0]).slice(0, 2).join("").toUpperCase();
  const side = (s, key) => `
    <div class="side lace">
      <div class="side-card"><div class="side-head">
        <span class="swatch" style="background:${s.accent ? `linear-gradient(135deg, ${s.color} 0 55%, ${s.accent} 55% 100%)` : s.color}"></span>
        <div><span class="label">The</span><h3>${window.HW && window.HW[plain(s.title)] ? `<span class="sr-only">${esc(plain(s.title))}</span>${hwSvg(plain(s.title), "side-hw")}` : fmt(s.title)}</h3><p>${fmt(s.colorName)}</p></div>
      </div></div>
      <ul class="people">${s.people.map((p, i) => `<li><button type="button" class="person" data-side="${key}" data-i="${i}" aria-haspopup="dialog">
        <span class="nm">${!isTbd(p.name) && window.HW && window.HW[plain(p.name)] ? `<span class="sr-only">${esc(plain(p.name))}</span>${hwSvg(plain(p.name), "nm-hw")}` : fmt(p.name)}</span><span class="role">${fmt(p.role)}</span></button></li>`).join("")}</ul>
    </div>`;
  if ($("#party-sides")) {
    $("#party-sides").innerHTML = side(S.bridesmaids, "bridesmaids") + side(S.groomsmen, "groomsmen");
    const dlg = $("#person-card");
    let back = null;
    const close = () => { dlg.hidden = true; document.body.style.overflow = ""; back && back.focus(); };
    $("#party-sides").addEventListener("click", (e) => {
      const b = e.target.closest(".person"); if (!b) return;
      const p = S[b.dataset.side].people[+b.dataset.i];
      $("#pc-role").innerHTML = fmt(p.role); $("#pc-name").innerHTML = fmt(p.name); $("#pc-about").innerHTML = fmt(p.about || ""); $("#pc-from").textContent = p.about && p.from ? "– " + p.from : "";
      back = b; dlg.hidden = false; document.body.style.overflow = "hidden"; $("#pc-close").focus();
    });
    $("#pc-close").onclick = close;
    dlg.addEventListener("click", (e) => { if (e.target === dlg) close(); });
    addEventListener("keydown", (e) => { if (!dlg.hidden && e.key === "Escape") close(); });
  }

  /* ---------- Attire ---------- */
  if ($("#dress")) {
  $("#dress").innerHTML = `<p class="label">Dress code</p><p class="code">${fmt(S.dressCode)}</p><p>${fmt(S.dressNote)}</p>
    ${(S.dressTips || []).length ? `<dl class="tips">${S.dressTips.map(t => `<div class="lace"><dt>${fmt(t.who)}</dt><dd>${fmt(t.text)}</dd></div>`).join("")}</dl>` : ""}
    ${S.dressAvoid ? `<p class="avoid">${fmt(S.dressAvoid)}</p>` : ""}`;
  if ($("#inspo")) {
    const ins = S.dressInspo || [];
    const one = (p, i, hide) => `<button type="button" class="inspo-ph" data-k="${i}"${hide ? ' tabindex="-1" aria-hidden="true"' : ` aria-label="View larger: ${esc(p.alt)}"`}><img src="${esc(p.src)}" alt="${hide ? "" : esc(p.alt)}" loading="eager" decoding="sync" fetchpriority="low"></button>`;
    // three identical sets, scrolled by exactly one set, so the strip never shows an end
    $("#inspo").innerHTML = `<div class="marquee-track inspo-track">${[0, 1, 2].map(n => ins.map((p, i) => one(p, i, n > 0)).join("")).join("")}</div>`;
    $("#inspo").classList.add("marquee", "inspo-strip");
    const itrack = $("#inspo .inspo-track");
    itrack.style.setProperty("--dur", Math.max(26, ins.length * 4.5) + "s");
    // match the Our Story carousel's pace: about 0.15 photo-heights per second
    const pace = () => { const ph = itrack.querySelector(".inspo-ph"); if (!ph || !ph.offsetHeight) return;
      const storyH = Math.min(400, Math.max(230, innerWidth * 0.28));   // Our Story photo height
      itrack.style.setProperty("--dur", (itrack.scrollWidth / 3 / (storyH * 0.151)).toFixed(1) + "s"); };
    addEventListener("load", pace); addEventListener("resize", pace); itrack.querySelectorAll("img").forEach(im => im.complete || im.addEventListener("load", pace)); pace();
    $("#inspo-wrap").hidden = !ins.length;
    let k = 0; const lb = $("#lightbox"), im = $("#lb-img");
    const show = (i) => { k = (i + ins.length) % ins.length; im.src = ins[k].src; im.alt = ins[k].alt; $("#lb-count").textContent = `${k + 1} of ${ins.length}`; };
    const close = () => { lb.hidden = true; document.body.style.overflow = ""; };
    $("#inspo").addEventListener("click", (e) => { const b = e.target.closest("[data-k]"); if (!b) return; show(+b.dataset.k); lb.hidden = false; document.body.style.overflow = "hidden"; $("#lb-close").focus(); });
    $("#lb-prev").onclick = () => show(k - 1); $("#lb-next").onclick = () => show(k + 1); $("#lb-close").onclick = close;
    lb.addEventListener("click", (e) => { if (e.target === lb) close(); });
    addEventListener("keydown", (e) => { if (lb.hidden) return; if (e.key === "Escape") close(); if (e.key === "ArrowRight") show(k + 1); if (e.key === "ArrowLeft") show(k - 1); });
  }
  $("#palette").innerHTML = S.palette.map(c => `<div class="chip"><i style="background:${esc(c.hex)}"></i><span>${esc(c.name)}</span></div>`).join("");
  }

  /* ---------- Gold sheen follows scrolling (home banner) ---------- */
  const banner = document.querySelector(".banner");
  if (banner && (banner.querySelector(".gold") || document.getElementById("gold-g"))) {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { banner.style.setProperty("--shine", "50%"); }
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = banner.getBoundingClientRect(), p = 1 - (r.top + r.height / 2) / innerHeight;
      banner.style.setProperty("--shine", (Math.max(-0.5, Math.min(1.5, p)) * 100).toFixed(1) + "%");
      const g = document.getElementById("gold-g"), sv = g && g.closest("svg");
      if (g) g.setAttribute("gradientTransform", `translate(${(-2 * +sv.dataset.w * Math.max(-0.5, Math.min(1.5, p))).toFixed(0)} 0)`);
    };
    addEventListener("scroll", () => { if (!raf) raf = requestAnimationFrame(update); }, { passive: true });
    addEventListener("resize", update); update();
  }

  /* ---------- Photos ---------- */
  if ($("#gallery")) {
  const cols = [{ hex: S.frameColor || "#6B4A33" }];
  // gold frames for the gallery wall: size in px and the photo opening (left, top, width, height in %)
  const FRAMES = [{"src": "assets/frames/frame-01.png", "mask": "assets/frames/mask-01.png", "w": 365, "h": 574, "o": [13.97, 25.61, 72.05, 62.37]}, {"src": "assets/frames/frame-02.png", "mask": null, "w": 314, "h": 384, "o": [24.84, 20.05, 52.55, 59.64]}, {"src": "assets/frames/frame-03.png", "mask": null, "w": 349, "h": 331, "o": [19.48, 19.64, 61.89, 60.42]}, {"src": "assets/frames/frame-04.png", "mask": null, "w": 384, "h": 566, "o": [12.5, 9.72, 74.22, 81.63]}, {"src": "assets/frames/frame-05.png", "mask": "assets/frames/mask-05.png", "w": 418, "h": 567, "o": [21.29, 25.57, 57.42, 52.38]}, {"src": "assets/frames/frame-06.png", "mask": null, "w": 282, "h": 357, "o": [12.41, 9.8, 75.18, 80.67]}, {"src": "assets/frames/frame-07.png", "mask": "assets/frames/mask-07.png", "w": 450, "h": 447, "o": [9.56, 9.4, 80.89, 80.98]}, {"src": "assets/frames/frame-08.png", "mask": null, "w": 546, "h": 435, "o": [9.89, 13.1, 79.85, 73.79]}, {"src": "assets/frames/frame-09.png", "mask": "assets/frames/mask-09.png", "w": 380, "h": 574, "o": [10.0, 19.34, 78.95, 66.9]}, {"src": "assets/frames/frame-10.png", "mask": "assets/frames/mask-10.png", "w": 714, "h": 486, "o": [6.3, 9.67, 85.99, 81.89]}];
  // Photos page: one big framed photo, arrows, and a strip of thumbnails to tap through
  const gal = [`
    <div class="stage">
      <button type="button" class="st-arrow prev" id="st-prev" aria-label="Previous photo">&#8249;</button>
      <button type="button" class="stage-photo" id="st-open" data-i="0" aria-label="Open photo full size">
        <img id="st-img" src="${esc(S.photos[0].src)}" alt="${esc(S.photos[0].alt)}">
      </button>
      <button type="button" class="st-arrow next" id="st-next" aria-label="Next photo">&#8250;</button>
    </div>
    <p class="st-count" id="st-count"></p>
    <div class="thumbs" id="thumbs">${S.photos.map((p, i) => `<button type="button" data-t="${i}" aria-label="Show photo ${i + 1}"><img src="${esc(p.src)}" alt="" loading="lazy"></button>`).join("")}</div>`];
  $("#gallery").innerHTML = gal.join("");
  let stCur = 0; const lb = $("#lightbox");
  const stShow = (i) => {
    const n = S.photos.length; stCur = (i + n) % n; const p = S.photos[stCur], im = $("#st-img");
    im.classList.add("fade");
    setTimeout(() => { im.src = p.src; im.alt = p.alt; im.style.objectPosition = p.focus || "50% 45%"; im.classList.remove("fade"); }, 160);
    $("#st-open").dataset.i = stCur;
    $("#st-count").textContent = `${stCur + 1} of ${n}`;
    document.querySelectorAll("#thumbs button").forEach((b, k) => b.classList.toggle("on", k === stCur));
    const on = document.querySelector("#thumbs button.on");
    if (on) { const t = $("#thumbs"); t.scrollTo({ left: on.offsetLeft - t.clientWidth / 2 + on.clientWidth / 2, behavior: "smooth" }); }
  };
  // flips on its own every few seconds until someone clicks, then they go at their own pace
  let auto = matchMedia("(prefers-reduced-motion: reduce)").matches ? null : setInterval(() => { if (!document.hidden && lb.hidden) stShow(stCur + 1); }, 4000);
  const manual = () => { if (auto) { clearInterval(auto); auto = null; } };
  $("#st-prev").onclick = () => { manual(); stShow(stCur - 1); };
  $("#st-next").onclick = () => { manual(); stShow(stCur + 1); };
  $("#st-open").addEventListener("click", manual);
  $("#thumbs").addEventListener("click", (e) => { const b = e.target.closest("button[data-t]"); if (b) { manual(); stShow(+b.dataset.t); } });
  let stx = null; const stage = document.querySelector(".stage");
  stage.addEventListener("touchstart", (e) => { stx = e.touches[0].clientX; }, { passive: true });
  stage.addEventListener("touchend", (e) => { if (stx === null) return; const dx = e.changedTouches[0].clientX - stx; stx = null; if (Math.abs(dx) > 40) { e.preventDefault(); manual(); stShow(stCur + (dx < 0 ? 1 : -1)); } });
  stShow(0);
  let cur = 0, lastFocus = null;
  const lbImg = $("#lb-img");
  const show = (i) => {
    const n = S.photos.length; cur = (i + n) % n;
    const p = S.photos[cur];
    lbImg.src = p.src; lbImg.alt = p.alt; $("#lb-ph").style.borderColor = cols[cur % cols.length].hex;
    lbImg.style.transform = p.zoom ? `scale(${+p.zoom})` : ""; lbImg.style.transformOrigin = p.focus || "50% 50%";
    $("#lb-count").textContent = n > 1 ? `${cur + 1} of ${n}` : "";
    $("#lb-prev").hidden = $("#lb-next").hidden = n < 2;
  };
  const openLb = (i) => { lastFocus = document.activeElement; show(i); lb.hidden = false; document.body.style.overflow = "hidden"; $("#lb-close").focus(); };
  const closeLb = () => { if (lb.hidden) return; lb.hidden = true; stShow(cur); document.body.style.overflow = ""; lastFocus && lastFocus.focus(); };
  $("#gallery").addEventListener("click", (e) => { const b = e.target.closest("button[data-i]"); if (b) openLb(+b.dataset.i); });
  $("#lb-prev").onclick = () => show(cur - 1);
  $("#lb-next").onclick = () => show(cur + 1);
  $("#lb-close").onclick = closeLb;
  lb.addEventListener("click", (e) => { if (e.target === lb) closeLb(); });
  addEventListener("keydown", (e) => {
    if (lb.hidden) return;
    if (e.key === "Escape") closeLb();
    if (e.key === "ArrowRight") show(cur + 1);
    if (e.key === "ArrowLeft") show(cur - 1);
  });
  let sx = null;
  lb.addEventListener("touchstart", (e) => { sx = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener("touchend", (e) => { if (sx === null) return; const dx = e.changedTouches[0].clientX - sx; sx = null; if (Math.abs(dx) > 40) show(cur + (dx < 0 ? 1 : -1)); });
  }

  /* ---------- FAQ ---------- */
  if ($("#faq-list")) {
  $("#faq-list").innerHTML = S.faq.map(f => `<details><summary>${fmt(f.q)}</summary><p>${fmt(f.a)}</p></details>`).join("");
  }

  /* ---------- Nav ---------- */

  /* ---------- Draft + gate ---------- */
  $("#draft").hidden = !S.draft; document.body.classList.toggle("is-draft", !!S.draft);
  if (S.password) {
    let ok = false; try { ok = sessionStorage.getItem("sj-ok") === "1"; } catch (e) {}
    if (!ok) {
      $("#gate").hidden = false;
      $("#gate-form").onsubmit = (e) => {
        e.preventDefault();
        if ($("#gate-pw").value.trim().toLowerCase() === S.password.toLowerCase()) {
          $("#gate").hidden = true; try { sessionStorage.setItem("sj-ok", "1"); } catch (e) {}
        } else $("#gate-msg").hidden = false;
      };
    }
  }

  /* ---------- RSVP ---------- */
  if ($("#find-form")) {
  $("#deadline").innerHTML = `Please reply by <strong>${fmt(S.rsvpBy)}</strong>`;
  const norm = (s) => String(s).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z ]/g, "").replace(/\s+/g, " ").trim();
  let party = null;

  // invitations are locked with each guest's own name (js/rsvp-list.js), so the list can't be read off the page
  const unlock = async (q) => {
    const L = window.RSVP_LIST; if (!L || !window.crypto || !crypto.subtle) return null;
    const enc = new TextEncoder(), hex = (b) => [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, "0")).join("");
    const idx = hex(await crypto.subtle.digest("SHA-256", enc.encode("jsw2027|" + q))).slice(0, 24);
    const blob = L[idx]; if (!blob) return null;
    const raw = Uint8Array.from(atob(blob), c => c.charCodeAt(0));
    const base = await crypto.subtle.importKey("raw", enc.encode(q), "PBKDF2", false, ["deriveKey"]);
    const key = await crypto.subtle.deriveKey({ name: "PBKDF2", salt: enc.encode("jsw2027-rsvp"), iterations: 150000, hash: "SHA-256" }, base, { name: "AES-GCM", length: 256 }, false, ["decrypt"]);
    const out = await crypto.subtle.decrypt({ name: "AES-GCM", iv: raw.slice(0, 12) }, key, raw.slice(12));
    return JSON.parse(new TextDecoder().decode(out));
  };

  $("#find-form").onsubmit = async (e) => {
    e.preventDefault();
    const q = norm($("#find-name").value), msg = $("#find-msg");
    msg.hidden = true;
    if (q.split(" ").length < 2) { msg.textContent = "Enter your first and last name, as it appears on your invitation."; msg.hidden = false; return; }
    // 1) ask the guest sheet itself, so new guests and changes show up right away
    let live;
    if (S.rsvpEndpoint) {
      const fb = $("#find-form button[type=submit]"), label = fb.textContent;
      fb.disabled = true; fb.textContent = "Looking…";
      try {
        const r = await fetch(S.rsvpEndpoint + "?name=" + encodeURIComponent(q), { cache: "no-store" });
        live = await r.json();
      } catch (err) { live = undefined; }          // sheet unreachable: use the saved list below
      fb.disabled = false; fb.textContent = label;
    }
    if (live && typeof live.found === "boolean") {
      if (!live.found) { msg.textContent = "We couldn't find that name. Try the spelling on your invitation, or reach out to Joseph & Savannah."; msg.hidden = false; return; }
      party = { party: live.party, names: live.names, plus: live.plus || 0 };
    } else if (window.RSVP_LIST) {
      // 2) backup: the saved list in js/rsvp-list.js
      try { party = await unlock(q); } catch (err) { party = null; }
      if (!party) { msg.textContent = "We couldn't find that name. Try the spelling on your invitation, or reach out to Joseph & Savannah."; msg.hidden = false; return; }
    } else if (!S.guests.length) {
      party = { party: $("#find-name").value.trim(), names: [$("#find-name").value.trim()] };
    } else {
      party = S.guests.find(p => p.names.some(n => norm(n) === q));
      if (!party) { msg.textContent = "We couldn't find that name. Try the spelling on your invitation, or reach out to Joseph & Savannah."; msg.hidden = false; return; }
    }
    renderParty();
  };

  function renderParty() {
    const plus = party.plus || 0, total = party.names.length + plus;
    $("#party-label").textContent = total > 1 ? `Your invitation includes ${party.names.length > 1 ? party.names.length + " guests" : "you"}${plus ? ` and ${plus === 1 ? "a guest" : plus + " guests"} of your choice` : ""}` : "Your invitation";
    const meals = S.meals.filter(Boolean);
    const mealSel = (i) => meals.length ? `<div class="field" id="meal-wrap-${i}"><label for="meal-${i}">Dinner</label>
          <select id="meal-${i}"><option value="">Choose an entrée</option>${meals.map(m => `<option>${esc(plain(m))}</option>`).join("")}</select></div>` : "";
    const named = party.names.map((n, i) => `
      <fieldset class="guest">
        <legend class="gname">${esc(n)}</legend>
        <div class="choice" role="radiogroup">
          <label><input type="radio" name="att-${i}" id="att-${i}-y" value="yes"> Joyfully accepts</label>
          <label><input type="radio" name="att-${i}" id="att-${i}-n" value="no"> Regretfully declines</label>
        </div>
        ${mealSel(i)}
      </fieldset>`).join("");
    const extra = Array.from({ length: plus }, (_, k) => { const i = party.names.length + k; return `
      <fieldset class="guest plus">
        <legend class="gname">${plus > 1 ? "Guest " + (k + 1) : "Your guest"}</legend>
        <div class="choice" role="radiogroup">
          <label><input type="radio" name="att-${i}" id="att-${i}-y" value="yes"> Bringing a guest</label>
          <label><input type="radio" name="att-${i}" id="att-${i}-n" value="no"> Not bringing a guest</label>
        </div>
        <div class="field plus-name" id="pn-wrap-${i}" hidden><label for="pn-${i}">Your guest's first and last name</label><input id="pn-${i}" type="text" autocomplete="off"></div>
        ${mealSel(i)}
      </fieldset>`; }).join("");
    $("#guest-rows").innerHTML = named + extra;
    $("#guest-rows").querySelectorAll(".guest.plus input[type=radio]").forEach(r => r.addEventListener("change", () => {
      const i = r.name.slice(4); $("#pn-wrap-" + i).hidden = r.value !== "yes"; if (r.value === "yes") $("#pn-" + i).focus();
    }));
    $("#find-form").hidden = true; $("#reply-form").hidden = false; $("#done").hidden = true; $("#reply-msg").hidden = true;
    $("#guest-rows").querySelector("input")?.focus();
  }

  $("#r-back").onclick = () => { party = null; $("#reply-form").hidden = true; $("#find-form").hidden = false; $("#find-name").focus(); };

  $("#reply-form").onsubmit = async (e) => {
    e.preventDefault();
    const msg = $("#reply-msg"); msg.hidden = true;
    const pick = (i) => document.querySelector(`input[name="att-${i}"]:checked`)?.value || "";
    const guests = party.names.map((n, i) => ({ name: n, attending: pick(i), meal: document.getElementById(`meal-${i}`)?.value || "" }));
    const host = party.names[0];
    for (let k = 0; k < (party.plus || 0); k++) {
      const i = party.names.length + k, a = pick(i);
      if (!a) { msg.textContent = "Let us know whether you're bringing a guest."; msg.hidden = false; return; }
      const nm = (document.getElementById(`pn-${i}`)?.value || "").trim();
      if (a === "yes" && nm.split(/\s+/).length < 2) { msg.textContent = "Add your guest's first and last name."; msg.hidden = false; return; }
      if (a === "yes") guests.push({ name: nm, attending: "yes", meal: document.getElementById(`meal-${i}`)?.value || "", plusOneOf: host });
    }
    const missing = guests.find(g => !g.attending);
    if (missing) { msg.textContent = `Let us know whether ${missing.name} can make it.`; msg.hidden = false; return; }
    const needMeal = S.meals.filter(Boolean).length && guests.find(g => g.attending === "yes" && !g.meal);
    if (needMeal) { msg.textContent = `Choose a dinner for ${needMeal.name}.`; msg.hidden = false; return; }

    const payload = {
      submitted: new Date().toISOString(), party: party.party, guests,
      email: $("#r-email").value.trim(), dietary: $("#r-diet").value.trim(),
      song: $("#r-song").value.trim(), note: $("#r-note").value.trim()
    };
    const btn = $("#r-send"); btn.disabled = true; btn.textContent = "Sending…";
    let preview = !S.rsvpEndpoint;
    if (!preview) {
      try {
        await fetch(S.rsvpEndpoint, { method: "POST", mode: "no-cors", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify(payload) });
      } catch (err) {
        btn.disabled = false; btn.textContent = "Send RSVP";
        msg.textContent = "Your RSVP didn't go through. Check your connection and try again."; msg.hidden = false; return;
      }
    }
    btn.disabled = false; btn.textContent = "Send RSVP";
    const anyYes = guests.some(g => g.attending === "yes");
    if ($("#done-doodle")) $("#done-doodle").src = anyYes ? "assets/coupes.png" : "assets/swans.png";
    $("#done-title").textContent = anyYes ? "See you there!" : "You'll be missed";
    $("#done-text").innerHTML = (anyYes ? "Thank you for your reply. We can't wait to celebrate with you." : "Thank you for letting us know. We'll be thinking of you.") +
      (preview ? `<br><br><span class="tbd">Preview mode: this reply wasn't saved. Add the RSVP sheet link to turn it on.</span>` : "");
    $("#reply-form").hidden = true; $("#done").hidden = false;
  };
  }

  /* ---------- Movement: cards and sections rise in, one after another ---------- */
  if (!matchMedia("(prefers-reduced-motion: reduce)").matches && "IntersectionObserver" in window) {
    const sel = ".lace:not(.pc):not(.cal-card), .timeline li, .zz, .day-head, .sect > .head, .day-title, .ch-title, .ch-after, .story-end, .chip, .gallery > *, .block-row, .welcome, .moment, .reg-grid > *";
    const els = [...document.querySelectorAll(sel)].filter(el => !el.closest("[hidden], .gate, .person-pop, .lightbox, .reg-side"));
    const io = new IntersectionObserver((entries) => {
      let n = 0;
      entries.filter(e => !e.isIntersecting && e.boundingClientRect.top > 0).forEach(e => e.target.classList.remove("in"));   // left below the screen: rise again next time
      entries.filter(e => e.isIntersecting && !e.target.classList.contains("in"))
        .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top || a.boundingClientRect.left - b.boundingClientRect.left)
        .forEach(e => { e.target.style.setProperty("--rd", Math.min(n++, 8) * 140 + "ms"); e.target.classList.add("in"); });
    }, { rootMargin: "0px 0px -6% 0px", threshold: 0.06 });
    els.forEach(el => { el.classList.add("rv"); io.observe(el); });

    /* the white lace cards float upward a touch faster than the page as you scroll */
    const cards = els.filter(el => el.classList.contains("lace"));
    cards.forEach(el => el.classList.add("drift"));
    let raf2 = 0;
    const drift = () => {
      raf2 = 0;
      const vh = innerHeight;
      cards.forEach(el => {
        const r = el.getBoundingClientRect();
        if (r.bottom < -200 || r.top > vh + 200) return;
        const off = (r.top + r.height / 2 - vh / 2) / vh;          // -1 (top) .. 1 (bottom)
        el.style.setProperty("--py", (Math.max(-1.2, Math.min(1.2, off)) * 34).toFixed(1) + "px");
      });
    };
    addEventListener("scroll", () => { if (!raf2) raf2 = requestAnimationFrame(drift); }, { passive: true });
    addEventListener("resize", drift); drift();
  }

  /* ---------- Page touches tied to scrolling ---------- */
  if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const tl = $(".timeline, .zig"), road = $(".road:not(.top)");
    let raf3 = 0;
    const tick = () => {
      raf3 = 0;
      const vh = innerHeight;
      document.querySelectorAll(".timeline, .zig").forEach(el => {   // schedule lines draw themselves down as you read
        const r = el.getBoundingClientRect();
        el.style.setProperty("--tl", Math.max(0, Math.min(1, (vh * .8 - r.top) / r.height)).toFixed(3));
      });
      document.querySelectorAll(".road:not(.top)").forEach(rd => { // the getaway car drives across as each road scrolls past
        const r = rd.getBoundingClientRect();
        rd.style.setProperty("--car", Math.max(0, Math.min(1, (vh - r.top) / (vh + r.height))).toFixed(3));
      });
      if (false) {
      }
    };
    document.querySelectorAll(".timeline, .zig").forEach(el => el.classList.add("draws"));
    addEventListener("scroll", () => { if (!raf3) raf3 = requestAnimationFrame(tick); }, { passive: true });
    addEventListener("resize", tick); tick();
  }
})();

/* Doily lace edges: draw each panel's lace to its exact size, with a whole number of
   scallops on every side, so no browser ever shows a cut-off half scallop. */
(function () {
  if (!("ResizeObserver" in window)) return;           // old browsers keep the CSS version
  const SEL = ".lace, .stage-photo, .lb-ph";
  const DEFS =
    '<g id="uw"><circle cx="16" cy="13" r="13"/><rect x="-0.4" y="13" width="32.8" height="19.5"/></g>' +
    '<g id="uh"><circle cx="16" cy="9.5" r="2.4"/>' +
      '<ellipse cx="10.6" cy="18" rx="1.25" ry="3.1" transform="rotate(-38 10.6 18)"/>' +
      '<ellipse cx="16" cy="16.6" rx="1.25" ry="3.1"/>' +
      '<ellipse cx="21.4" cy="18" rx="1.25" ry="3.1" transform="rotate(38 21.4 18)"/>' +
      '<circle cx="4" cy="26.5" r="1.05"/><circle cx="12" cy="26.5" r="1.05"/>' +
      '<circle cx="20" cy="26.5" r="1.05"/><circle cx="28" cy="26.5" r="1.05"/>' +
      '<circle cx="0" cy="19" r="1.3"/><circle cx="32" cy="19" r="1.3"/></g>' +
    '<g id="cw"><circle cx="16" cy="16" r="15"/><rect x="13" y="13" width="19.9" height="19.9"/></g>' +
    '<g id="ch"><circle cx="16" cy="16" r="2.8"/>' +
      '<circle cx="16" cy="9" r="1.2"/><circle cx="16" cy="23" r="1.2"/>' +
      '<circle cx="9" cy="16" r="1.2"/><circle cx="23" cy="16" r="1.2"/>' +
      '<circle cx="11" cy="11" r="1"/><circle cx="21" cy="21" r="1"/>' +
      '<circle cx="21" cy="11" r="1"/><circle cx="11" cy="21" r="1"/>' +
      '<circle cx="28" cy="26.5" r="1.05"/><circle cx="26.5" cy="28" r="1.05"/>' +
      '<circle cx="32" cy="19" r="1.3"/><circle cx="19" cy="32" r="1.3"/></g>';
  const f = n => Math.round(n * 1000) / 1000;

  function svgFor(w, h, b) {
    const k = b / 32, nx = Math.max(1, Math.round((w - 2 * b) / b)), ny = Math.max(1, Math.round((h - 2 * b) / b));
    const cw = (w - 2 * b) / nx, chh = (h - 2 * b) / ny, sx = cw / 32, sy = chh / 32;
    const place = id => {
      let s = '<use href="#c' + id + '" transform="scale(' + f(k) + ')"/>' +
        '<use href="#c' + id + '" transform="translate(' + f(w) + ',0) scale(' + f(-k) + ',' + f(k) + ')"/>' +
        '<use href="#c' + id + '" transform="translate(0,' + f(h) + ') scale(' + f(k) + ',' + f(-k) + ')"/>' +
        '<use href="#c' + id + '" transform="translate(' + f(w) + ',' + f(h) + ') scale(' + f(-k) + ')"/>';
      for (let i = 0; i < nx; i++) {
        const x = b + i * cw;
        s += '<use href="#u' + id + '" transform="translate(' + f(x) + ',0) scale(' + f(sx) + ',' + f(k) + ')"/>' +
             '<use href="#u' + id + '" transform="translate(' + f(x + cw) + ',' + f(h) + ') rotate(180) scale(' + f(sx) + ',' + f(k) + ')"/>';
      }
      for (let i = 0; i < ny; i++) {
        const y = b + i * chh;
        s += '<use href="#u' + id + '" transform="translate(0,' + f(y + chh) + ') rotate(-90) scale(' + f(sy) + ',' + f(k) + ')"/>' +
             '<use href="#u' + id + '" transform="translate(' + f(w) + ',' + f(y) + ') rotate(90) scale(' + f(sy) + ',' + f(k) + ')"/>';
      }
      return s;
    };
    return '<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="' + f(w) + '" height="' + f(h) +
      '" viewBox="0 0 ' + f(w) + ' ' + f(h) + '"><defs>' + DEFS +
      '<mask id="m" maskUnits="userSpaceOnUse" x="0" y="0" width="' + f(w) + '" height="' + f(h) + '"><g fill="#fff">' + place("w") +
      '<rect x="' + f(b - 1) + '" y="' + f(b - 1) + '" width="' + f(w - 2 * b + 2) + '" height="' + f(h - 2 * b + 2) + '"/></g>' +
      '<g fill="#000">' + place("h") + '</g></mask></defs>' +
      '<rect width="' + f(w) + '" height="' + f(h) + '" fill="#F8F4EE" mask="url(#m)"/></svg>';
  }

  const last = new WeakMap();
  function draw(el, w, h) {
    const b = parseFloat(getComputedStyle(el).borderTopWidth) || 0;
    if (b < 4 || w < 3 * b || h < 3 * b) return;
    const key = f(w) + "x" + f(h) + "x" + f(b);
    if (last.get(el) === key) return;
    last.set(el, key);
    const url = 'url("data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svgFor(w, h, b)) + '")';
    el.style.setProperty("border-image", url + " " + f(b) + " / " + f(b) + "px stretch", "important");
  }

  const ro = new ResizeObserver(entries => {
    for (const e of entries) {
      const bs = e.borderBoxSize && (e.borderBoxSize[0] || e.borderBoxSize);
      const w = bs ? bs.inlineSize : e.target.offsetWidth, h = bs ? bs.blockSize : e.target.offsetHeight;
      draw(e.target, w, h);
    }
  });
  const seen = new WeakSet();
  function scan(root) {
    (root.querySelectorAll ? root : document).querySelectorAll(SEL).forEach(el => {
      if (!seen.has(el)) { seen.add(el); ro.observe(el); }
    });
    if (root.matches && root.matches(SEL) && !seen.has(root)) { seen.add(root); ro.observe(root); }
  }
  scan(document);
  new MutationObserver(ms => ms.forEach(m => m.addedNodes.forEach(n => { if (n.nodeType === 1) scan(n); })))
    .observe(document.body, { childList: true, subtree: true });
})();

/* ---- no pinch or double-tap zoom (iPhone Safari ignores the viewport setting, so block the gestures too) ---- */
(function () {
  ["gesturestart", "gesturechange", "gestureend"].forEach(ev => document.addEventListener(ev, e => e.preventDefault(), { passive: false }));
  document.addEventListener("touchmove", e => { if (e.touches.length > 1 || (e.scale && e.scale !== 1)) e.preventDefault(); }, { passive: false });
  document.addEventListener("touchstart", e => { if (e.touches.length > 1) e.preventDefault(); }, { passive: false });
  addEventListener("wheel", e => { if (e.ctrlKey || e.metaKey) e.preventDefault(); }, { passive: false });
  addEventListener("keydown", e => { if ((e.ctrlKey || e.metaKey) && ["+", "=", "-", "_", "0"].includes(e.key)) e.preventDefault(); });
})();
