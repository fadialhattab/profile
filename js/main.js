/* ===== وحدات: theme · language · prompts · video · motion · cursor ===== */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const root = document.documentElement;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const store = { get: k => { try { return localStorage.getItem(k); } catch { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch {} } };

  /* ---- Theme ---- */
  const themeMeta = $('meta[name="theme-color"]');
  const applyTheme = t => { root.dataset.theme = t; themeMeta.content = t === "light" ? "#eef0f5" : "#0d0f14"; };
  applyTheme(root.dataset.theme);
  $("#theme").addEventListener("click", () => {
    const t = root.dataset.theme === "light" ? "dark" : "light";
    applyTheme(t); store.set("theme", t);
  });

  /* ---- Language (Arabic is the source in HTML) ---- */
  const dict = window.I18N;
  $$("[data-i18n]").forEach(el => { dict.ar[el.dataset.i18n] = el.textContent; });
  $$("[data-i18n-aria]").forEach(el => { dict.ar[el.dataset.i18nAria] = el.getAttribute("aria-label"); });
  dict.ar.__title = document.title;
  dict.en.__title = "Ahmad Ayman — AI Applications";
  let lang = "ar", tab = 0;
  const setLang = l => {
    lang = l;
    root.lang = l; root.dir = l === "ar" ? "rtl" : "ltr";
    $$("[data-i18n]").forEach(el => { const v = dict[l][el.dataset.i18n]; if (v != null) el.textContent = v; });
    $$("[data-i18n-aria]").forEach(el => { el.setAttribute("aria-label", dict[l][el.dataset.i18nAria]); });
    document.title = dict[l].__title;
    $("#lang").textContent = l === "ar" ? "EN" : "ع";
    $("#lang").setAttribute("aria-label", l === "ar" ? "Switch to English" : "التبديل إلى العربية");
    showPrompt(tab, false);
    store.set("lang", l);
    if (window.ScrollTrigger) ScrollTrigger.refresh();
  };
  $("#lang").addEventListener("click", () => setLang(lang === "ar" ? "en" : "ar"));

  /* ---- Prompt tabs ---- */
  const tabs = $$('[role="tab"]');
  function showPrompt(i, animate = true) {
    tab = i;
    tabs.forEach((t, n) => { t.setAttribute("aria-selected", n === i); t.tabIndex = n === i ? 0 : -1; });
    const [q, src, alt] = window.PROMPTS[lang][i];
    const bq = $("#pq"), im = $("#pi");
    bq.textContent = q; bq.lang = lang; bq.dir = lang === "ar" ? "rtl" : "ltr";
    im.src = src; im.alt = alt;
    $("#pp").setAttribute("aria-labelledby", "t" + i);
    if (animate && window.gsap && !reduce) gsap.fromTo([bq, im], { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: .35, ease: "power3.out", stagger: .06 });
  }
  tabs.forEach((t, n) => {
    t.addEventListener("click", () => showPrompt(n));
    t.addEventListener("keydown", e => {
      const d = { ArrowRight: root.dir === "rtl" ? -1 : 1, ArrowLeft: root.dir === "rtl" ? 1 : -1 }[e.key];
      if (!d) return;
      const next = (n + d + tabs.length) % tabs.length;
      tabs[next].focus(); showPrompt(next);
    });
  });

  /* ---- Video dialog ---- */
  const dlg = $("#player"), pv = $("video", dlg);
  $$(".vid__play").forEach(b => b.addEventListener("click", () => {
    pv.src = b.dataset.src; dlg.showModal(); pv.play().catch(() => {});
  }));
  const closeDlg = () => { pv.pause(); pv.removeAttribute("src"); pv.load(); dlg.close(); };
  $("#pclose").addEventListener("click", closeDlg);
  dlg.addEventListener("cancel", () => { pv.pause(); });
  dlg.addEventListener("click", e => { if (e.target === dlg) closeDlg(); });

  /* ---- Motion (GSAP) ---- */
  if (window.gsap && !reduce) {
    gsap.registerPlugin(ScrollTrigger);
    // Hero: one orchestrated staggered entrance
    gsap.set("[data-h]", { opacity: 0, y: 32 });
    gsap.timeline({ defaults: { ease: "expo.out", duration: 1.1 }, delay: .1 })
      .to("[data-h]", { opacity: 1, y: 0, stagger: .12 })
      .fromTo(".hero__art img", { clipPath: "inset(0 0 100% 0)" }, { clipPath: "inset(0 0 0% 0)", duration: 1.3 }, 0.2);

    // Scroll-triggered reveals for work cards, videos and list rows
    gsap.set("[data-work]", { opacity: 0, y: 48 });
    ScrollTrigger.batch("[data-work]", {
      start: "top 88%", once: true,
      onEnter: els => gsap.to(els, { opacity: 1, y: 0, duration: .9, ease: "expo.out", stagger: .12, overwrite: true })
    });
    // fail-safe: never leave content hidden
    setTimeout(() => $$("[data-work]").forEach(el => { if (getComputedStyle(el).opacity === "0" && el.getBoundingClientRect().top < innerHeight) gsap.to(el, { opacity: 1, y: 0, duration: .4 }); }), 3000);
  }

  /* ---- Custom cursor ---- */
  if (window.gsap && !reduce && matchMedia("(hover:hover) and (pointer:fine)").matches) {
    root.classList.add("has-cursor");
    const cur = $(".cursor"), ring = $(".cursor__ring"), dot = $(".cursor__dot"), label = $(".cursor__label");
    const labels = { ar: { view: "عرض", play: "تشغيل", open: "فتح" }, en: { view: "View", play: "Play", open: "Open" } };
    const rx = gsap.quickTo(ring, "x", { duration: .45, ease: "power3.out" }), ry = gsap.quickTo(ring, "y", { duration: .45, ease: "power3.out" });
    const lx = gsap.quickTo(label, "x", { duration: .45, ease: "power3.out" }), ly = gsap.quickTo(label, "y", { duration: .45, ease: "power3.out" });
    const dx = gsap.quickTo(dot, "x", { duration: .08 }), dy = gsap.quickTo(dot, "y", { duration: .08 });
    let shown = false;
    addEventListener("pointermove", e => { if (!shown) { shown = true; gsap.set([ring, label, dot], { x: e.clientX, y: e.clientY }); gsap.to(cur, { opacity: 1, duration: .2 }); } dx(e.clientX); dy(e.clientY); rx(e.clientX); ry(e.clientY); lx(e.clientX); ly(e.clientY); }, { passive: true });
    const grow = (on, kind) => {
      cur.classList.toggle("is-label", on && !!kind);
      label.textContent = on && kind ? labels[lang][kind] : "";
      gsap.to(ring, { scale: on ? (kind ? 2 : 1.6) : 1, duration: .35, ease: "power3.out" });
      gsap.to(label, { opacity: on && kind ? 1 : 0, duration: .2 });
      gsap.to(dot, { scale: on ? 0 : 1, duration: .2 });
    };
    $$("a, button, [data-cursor]").forEach(el => {
      el.addEventListener("pointerenter", () => grow(true, el.dataset.cursor));
      el.addEventListener("pointerleave", () => grow(false));
    });
    // image zoom on hover follows the same trigger
    $$(".work a, .vid__play").forEach(a => {
      const img = $("img", a);
      a.addEventListener("pointerenter", () => gsap.to(img, { scale: 1.04, duration: .6, ease: "power3.out" }));
      a.addEventListener("pointerleave", () => gsap.to(img, { scale: 1, duration: .6, ease: "power3.out" }));
    });
    document.addEventListener("pointerleave", () => gsap.to(cur, { opacity: 0, duration: .2 }));
    document.addEventListener("pointerenter", () => { if (shown) gsap.to(cur, { opacity: 1, duration: .2 }); });
  }

  /* ---- Init ---- */
  const saved = store.get("lang");
  if (saved === "en") setLang("en");
})();
