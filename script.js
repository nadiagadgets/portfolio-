/* ------------------------------------------------------------------
   Edit this block to personalise the site. Leave a value empty ("")
   and that item is simply hidden.
------------------------------------------------------------------- */
const CONFIG = {
  name: "",                       // e.g. "Rahim Uddin". Empty shows the GitHub handle
  email: "",                      // e.g. "hello@yourdomain.com"
  whatsapp: "",                   // digits only with country code, e.g. "8801XXXXXXXXX"
  facebook: "",                   // full profile URL
  linkedin: ""                    // full profile URL
};

(function () {
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  /* ---- contact links from CONFIG ---- */
  if (CONFIG.name) {
    $("#siteName").textContent = CONFIG.name;
    document.title = CONFIG.name + " | Web Developer & Digital Entrepreneur";
  }
  const list = $("#contactLinks");
  const extra = [];
  if (CONFIG.email) extra.push(["Email me", "mailto:" + CONFIG.email, true]);
  if (CONFIG.whatsapp) extra.push(["WhatsApp", "https://wa.me/" + CONFIG.whatsapp.replace(/\D/g, ""), false]);
  if (CONFIG.facebook) extra.push(["Facebook", CONFIG.facebook, false]);
  if (CONFIG.linkedin) extra.push(["LinkedIn", CONFIG.linkedin, false]);
  extra.reverse().forEach(([label, href, primary]) => {
    const li = document.createElement("li");
    const a = document.createElement("a");
    a.textContent = label;
    a.href = href;
    if (primary) a.className = "primary";
    if (!href.startsWith("mailto:")) { a.target = "_blank"; a.rel = "noopener"; }
    li.appendChild(a);
    list.prepend(li);
  });
  $("#year").textContent = new Date().getFullYear();

  /* ---- chapter bar ---- */
  const chapters = $$(".chapter");
  const ol = $("#chapters");
  const buttons = chapters.map((sec) => {
    const li = document.createElement("li");
    const b = document.createElement("button");
    b.type = "button";
    b.textContent = sec.dataset.chapter;
    b.addEventListener("click", () => sec.scrollIntoView({ behavior: reduce ? "auto" : "smooth" }));
    li.appendChild(b);
    ol.appendChild(li);
    return b;
  });
  const barFill = $("#barFill");
  let current = -1;
  function setCurrent(i) {
    if (i === current) return;
    current = i;
    buttons.forEach((b, k) => b.setAttribute("aria-current", k === i ? "true" : "false"));
  }
  function onScroll() {
    const max = document.documentElement.scrollHeight - innerHeight;
    barFill.style.width = (max > 0 ? Math.min(100, (scrollY / max) * 100) : 0) + "%";
    const probe = scrollY + innerHeight * 0.4;
    let idx = 0;
    chapters.forEach((sec, k) => { if (sec.offsetTop <= probe) idx = k; });
    if (max > 0 && scrollY >= max - 4) idx = chapters.length - 1;
    setCurrent(idx);
  }
  addEventListener("scroll", onScroll, { passive: true });
  addEventListener("resize", onScroll);
  onScroll();

  /* ---- hero player: one sweep on load, then jump to a project ---- */
  const head = $("#scrubHead");
  const fill = $("#scrubFill");
  const now = $("#nowPlaying");
  const marks = $$(".scrub-marks button");
  function setPos(p) { head.style.left = p + "%"; fill.style.width = p + "%"; }
  function mode(cls) {
    [head, fill].forEach((el) => { el.classList.remove("sweep", "move"); if (cls) el.classList.add(cls); });
  }
  function select(btn) {
    marks.forEach((m) => m.setAttribute("aria-current", m === btn ? "true" : "false"));
    now.textContent = "Now showing: " + btn.textContent;
  }
  function intro() {
    if (reduce) { setPos(88); select(marks[2]); return; }
    mode(null); setPos(0);
    requestAnimationFrame(() => requestAnimationFrame(() => {
      mode("sweep");
      setPos(88);
      marks.forEach((m, k) => setTimeout(() => select(m), 350 + k * 520));
    }));
  }
  marks.forEach((btn) => {
    btn.addEventListener("click", () => {
      mode("move");
      setPos(+btn.dataset.pos);
      select(btn);
      const card = document.getElementById(btn.dataset.go);
      openCard(card, true);
      card.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "center" });
    });
  });
  $("#playBtn").addEventListener("click", intro);
  setTimeout(intro, 500);

  /* ---- project cards ---- */
  function openCard(card, force) {
    const head = $(".card-head", card);
    const willOpen = force ? true : !card.classList.contains("open");
    card.classList.toggle("open", willOpen);
    head.setAttribute("aria-expanded", String(willOpen));
  }
  $$(".card").forEach((card) => {
    $(".card-head", card).addEventListener("click", () => openCard(card));
  });
})();
