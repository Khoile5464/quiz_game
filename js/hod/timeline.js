/* HOD102 Timeline: chọn mốc trên đường thời gian, xem phong cách, bấm nhân vật để xem tác phẩm. Không dùng scroll listener. */
(() => {
  const D = window.HOD_TIMELINE || [];
  const $ = s => document.querySelector(s);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({"&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"}[c]));
  const reduce = matchMedia("(prefers-reduced-motion: reduce)");
  const store = {get(k){ try{ return localStorage.getItem(k); }catch(e){ return null; } }, set(k, v){ try{ localStorage.setItem(k, v); }catch(e){} }};
  let cur = 0, pIdx = -1, lastFocus = null;
  const seen = new Set((store.get("hod_tl_seen") || "").split(",").filter(Boolean));
  const initials = n => n.replace(/[^A-Za-zÀ-ỹ ]/g, "").split(" ").filter(Boolean).slice(0, 2).map(w => w[0]).join("").toUpperCase() || "H";

  /* ----- đường thời gian ----- */
  const railEl = $("#rail");
  railEl.innerHTML = D.map((e, i) => `<button class="node" data-i="${i}" role="tab" aria-label="${esc(e.years + ": " + e.title)}"><b>${esc(e.years)}</b><span>${esc(e.title)}</span></button>`).join("");
  const nodes = [...railEl.children];
  function paintRail(){
    nodes.forEach((n, i) => { n.setAttribute("aria-current", i === cur ? "true" : "false"); n.classList.toggle("seen", seen.has(D[i].id) && i !== cur); });
    nodes[cur].scrollIntoView({behavior: reduce.matches ? "auto" : "smooth", inline: "center", block: "nearest"});
  }
  railEl.addEventListener("click", e => { const b = e.target.closest(".node"); if (b) go(+b.dataset.i); });

  /* ----- ảnh có khung chờ và phương án dự phòng ----- */
  function imgTag(url, alt){
    if (!url) return "";
    return `<img src="${esc(url)}" alt="${esc(alt)}" loading="lazy" decoding="async" referrerpolicy="no-referrer">`;
  }
  function wireImgs(root){
    root.querySelectorAll("img").forEach(img => {
      const box = img.parentElement, ok = () => { img.classList.add("ok"); box.classList.add("done"); box.querySelector(".ini")?.remove(); };
      const bad = () => { box.classList.add("done", "none"); img.remove(); };
      if (img.complete && img.naturalWidth) ok(); else { img.addEventListener("load", ok, {once: true}); img.addEventListener("error", bad, {once: true}); }
    });
  }

  /* ----- nội dung một mốc ----- */
  function renderEra(e){
    const stage = $("#stage");
    stage.innerHTML = `
      <section class="hero" aria-labelledby="eraTitle">
        <p class="yr">${esc(e.years)}</p>
        <h1 id="eraTitle">${esc(e.title)}</h1>
        <p>${esc(e.tag)}</p>
        <div class="hero-nav">
          <button class="pill" id="prevBtn" ${cur === 0 ? "disabled" : ""}>Mốc trước</button>
          <button class="pill solid" id="nextBtn" ${cur === D.length - 1 ? "disabled" : ""}>Mốc sau</button>
        </div>
        <div class="cta"><a class="pill" href="index.html" id="quizGo" data-ch="${e.ch}">Luyện quiz Chương ${e.ch}</a></div>
        <div class="chbar" aria-hidden="true">${D.map((_, i) => `<i class="${i <= cur ? "on" : ""}"></i>`).join("")}</div>
      </section>
      <div class="body enter">
        <section class="sec" style="--i:0"><h2>Mốc cần nhớ</h2>
          <ol class="facts">${e.facts.map(f => `<li class="fact"><b>${esc(f[0])}</b><span>${esc(f[1])}</span></li>`).join("")}</ol></section>
        <section class="sec" style="--i:1"><h2>Phong cách</h2>
          <div class="styles">${e.styles.map(s => `<article class="style"><h3>${esc(s[0])}</h3><small>${esc(s[1])}</small><p>${esc(s[2])}</p></article>`).join("")}</div></section>
        <section class="sec" style="--i:2"><h2>Nhân vật và tác phẩm</h2><p class="hint">Bấm vào một người để xem tác phẩm và ghi chú.</p>
          <div class="people">${e.people.map((p, i) => { const w = p.w[0] || {}; return `<button class="person" data-p="${i}"><div class="ph">${imgTag(w.img, p.n)}<span class="ini">${esc(initials(p.n))}</span><span class="n">${p.w.length} ảnh</span></div><div class="pb"><b>${esc(p.n)}</b><span>${esc(p.r)}</span></div></button>`; }).join("")}</div></section>
        <section class="sec" style="--i:3"><h2>Nhớ nhanh</h2><p class="hint">Bấm thẻ để lật.</p>
          <div class="cards">${e.cards.map((c, i) => `<button class="fc" aria-pressed="false" data-c="${i}"><span class="fc-in"><span class="fc-f"><small>Câu hỏi</small>${esc(c[0])}</span><span class="fc-b"><small>Đáp án</small>${esc(c[1])}</span></span></button>`).join("")}</div></section>
      </div>`;
    stage.querySelectorAll(".ph").forEach(ph => { const im = ph.querySelector("img"); if (!im) ph.classList.add("done"); });
    wireImgs(stage);
  }
  function go(i, push = true){
    i = Math.max(0, Math.min(D.length - 1, i)); if (i === cur && $("#stage").children.length) return;
    const dir = i > cur ? 1 : -1; cur = i;
    const apply = () => { renderEra(D[cur]); paintRail(); window.scrollTo({top: 0, behavior: "auto"}); };
    if (document.startViewTransition && !reduce.matches){ document.documentElement.dataset.dir = dir; document.startViewTransition(apply); } else apply();
    seen.add(D[cur].id); store.set("hod_tl_seen", [...seen].join(",")); store.set("hod_tl_cur", String(cur));
    if (push) history.replaceState(null, "", "#" + D[cur].id);
    document.title = `HOD102 Timeline · ${D[cur].years}`;
  }

  /* ----- sự kiện trong sân khấu ----- */
  $("#stage").addEventListener("click", ev => {
    const t = ev.target;
    if (t.closest("#prevBtn")) return go(cur - 1);
    if (t.closest("#nextBtn")) return go(cur + 1);
    const fc = t.closest(".fc"); if (fc){ fc.setAttribute("aria-pressed", fc.getAttribute("aria-pressed") === "true" ? "false" : "true"); return; }
    const pp = t.closest(".person"); if (pp){ lastFocus = pp; openPerson(+pp.dataset.p); return; }
    const q = t.closest("#quizGo"); if (q){ store.set("mln111_subject", "hod"); store.set("mln111_scope_hod", "c" + q.dataset.ch); }
  });

  /* ----- ngăn kéo ----- */
  const dr = $("#drawer"), scrim = $("#scrim"), zoom = $("#zoom");
  function openPerson(i){
    const list = D[cur].people; pIdx = (i + list.length) % list.length; const p = list[pIdx];
    $("#dName").textContent = p.n; $("#dRole").textContent = p.r;
    $("#dBody").innerHTML = `<p class="note">${esc(p.note)}</p>` + p.w.map(w => `<figure class="work"><div class="im">${imgTag(w.img, w.cap)}</div><figcaption><span>${esc(w.cap)}</span>${w.page ? `<a href="${esc(w.page)}" target="_blank" rel="noopener">Nguồn Wikipedia</a>` : ""}</figcaption></figure>`).join("");
    $("#dBody").querySelectorAll(".im").forEach(b => { if (!b.querySelector("img")) b.classList.add("done", "none"), b.textContent = "Chưa có ảnh cho mục này"; });
    wireImgs($("#dBody")); $("#dBody").scrollTop = 0;
    dr.classList.add("on"); scrim.classList.add("on"); dr.setAttribute("aria-hidden", "false"); document.body.style.overflow = "hidden";
    $("#dClose").focus({preventScroll: true});
  }
  function closeDrawer(){ dr.classList.remove("on"); scrim.classList.remove("on"); dr.setAttribute("aria-hidden", "true"); document.body.style.overflow = ""; lastFocus && lastFocus.focus({preventScroll: true}); }
  $("#dClose").onclick = closeDrawer; scrim.onclick = closeDrawer;
  $("#dPrev").onclick = () => openPerson(pIdx - 1); $("#dNext").onclick = () => openPerson(pIdx + 1);
  $("#dBody").addEventListener("click", ev => { const im = ev.target.closest("img.ok"); if (im){ zoom.innerHTML = `<img src="${esc(im.src)}" alt="${esc(im.alt)}">`; zoom.classList.add("on"); } });
  zoom.onclick = () => zoom.classList.remove("on");
  document.addEventListener("keydown", ev => {
    if (ev.key === "Escape"){ if (zoom.classList.contains("on")) zoom.classList.remove("on"); else if (dr.classList.contains("on")) closeDrawer(); return; }
    if (/INPUT|TEXTAREA/.test(document.activeElement.tagName)) return;
    const drawerOpen = dr.classList.contains("on");
    if (ev.key === "ArrowRight") drawerOpen ? openPerson(pIdx + 1) : go(cur + 1);
    if (ev.key === "ArrowLeft") drawerOpen ? openPerson(pIdx - 1) : go(cur - 1);
  });

  /* ----- giao diện sáng/tối ----- */
  const root = document.documentElement, tg = $("#themeBtn");
  const sysDark = () => matchMedia("(prefers-color-scheme: dark)").matches;
  const setTheme = t => { root.dataset.theme = t; tg.textContent = t === "dark" ? "Chế độ sáng" : "Chế độ tối"; };
  setTheme(store.get("hod_tl_theme") || (sysDark() ? "dark" : "light"));
  tg.onclick = () => { const t = root.dataset.theme === "dark" ? "light" : "dark"; store.set("hod_tl_theme", t); setTheme(t); };

  /* hero dính ngay dưới thanh trên + đường thời gian (không bị che) */
  const stick = () => { const top = document.querySelector(".top").getBoundingClientRect().height, r = railEl.parentElement.parentElement.getBoundingClientRect().height; document.documentElement.style.setProperty("--stick", (top + r + 20) + "px"); };
  stick(); new ResizeObserver(stick).observe(railEl);

  /* ----- khởi động ----- */
  const fromHash = D.findIndex(e => "#" + e.id === location.hash), saved = +store.get("hod_tl_cur");
  go(fromHash >= 0 ? fromHash : Number.isInteger(saved) && saved >= 0 && saved < D.length ? saved : 0, false);
})();
