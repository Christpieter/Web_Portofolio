const SK = [
  ["Adobe Illustrator", 98, "Logo, merchandise"],
  ["Adobe Photoshop", 90, "Poster, thumbnail, feed"],
  ["After Effects", 88, "Motion design"],
  ["Premiere Pro", 80, "Video editing"],
  ["Figma", 95, "UI/UX design"],
  ["InDesign", 80, "Book layout"],
  ["CapCut", 70, "Short-form video"],
  ["Blender", 60, "3D mockup"],
];
const CATS = [
  {
    n: "Poster",
    d: "Portrait posters and landscape thumbnails that read clearly in a second.",
    r: 3 / 4.2,
    k: "poster",
    s: [
      ["100+", "Poster"],
      ["80+", "Thumbnail"],
    ],
    w: 200,
    tx: ["Sport", "Exhibition", "Campaign", "Workshop", "Calendar"],
    img: [
      "images/poster/poster1.jpg",
      "images/poster/poster5.gif",
      "images/poster/poster3.gif",
      "images/poster/poster4.gif",
      "images/poster/poster2.png",
    ],
  },
  {
    n: "Social Media",
    d: "Consistent feeds and stories made to be shared.",
    r: 9 / 16,
    k: "story",
    s: [
      ["20+", "Posts"],
      ["1K+", "Reach"],
    ],
    w: 180,
    tx: ["Promo", "Tips", "Quote", "Event", "Sale"],
    img: [
      "images/socialmedia/sosmed1.jpg",
      "images/socialmedia/sosmed2.jpg",
      "images/socialmedia/sosmed3.png",
      "images/socialmedia/sosmed4.jpg",
      "images/socialmedia/sosmed5.jpg",
    ],
  },
  {
    n: "Motion Design",
    d: "Short animations, logo intros, and promo videos. Press play to see them move.",
    r: 16 / 9,
    k: "motion",
    s: [
      ["10+", "Video"],
      ["1M+", "Views"],
    ],
    w: 250,
    tx: ["Logo Reveal", "Kinetic", "Explainer", "Promo", "Intro"],
    img: [
      "images/motion/motion5.gif",
      "images/motion/motion2.gif",
      "images/motion/motion1.gif",
      "images/motion/motion4.gif",
      "images/motion/motion3.gif",
    ],
  },
  {
    n: "UI/UX Design",
    d: "App and web interfaces from research to prototype.",
    r: 16 / 10,
    k: "ui",
    s: [
      ["10+", "Projects"],
      ["4", "Prototypes"],
    ],
    w: 250,
    tx: ["Home", "Catalog", "Profile", "Checkout", "Dashboard"],
    img: [
      "images/uiux/framerent1.png",
      "images/uiux/framerent2.png",
      "images/uiux/brochure3d.png",
      "images/uiux/konseling1.png",
      "images/uiux/konseling2.png",
    ],
  },
  {
    n: "Book Cover & Layout",
    d: "Book covers and layouts that are a pleasure to read.",
    r: 3.2 / 2.2,
    k: "book",
    s: [
      ["5+", "Books"],
      ["200+", "Pages"],
    ],
    w: 250,
    tx: ["Dusk", "Abroad", "City", "Rain", "Home"],
    img: [
      "images/book/book1.jpg",
      "images/book/layout1.png",
      "images/book/book2.jpg",
      "images/book/layout3.png",
      "images/book/book3.jpg",
    ],
  },
  {
    n: "Strip Invitation",
    d: "Long strip invitations with neat, elegant details.",
    r: 1.1 / 4,
    k: "strip",
    s: [["10+", "Invitations"]],
    w: 160,
    tx: ["A & B", "C & D", "E & F", "G & H", "I & J"],
    img: [
      "images/invitation/invitation1.png",
      "images/invitation/invitation2.png",
      "images/invitation/invitation3.png",
      "images/invitation/invitation4.png",
      "images/invitation/invitation5.png",
    ],
  },
  {
    n: "Logo Design",
    d: "Simple, strong, memorable visual identities.",
    r: 5 / 3,
    k: "logo",
    s: [
      ["3", "Logo"],
      ["3", "Brand"],
    ],
    w: 350,
    tx: ["Celestiary", "Toko Terang", "Memopora"],
    img: [
      "images/logo/logo1mockup.jpeg",
      "images/logo/logo2mockup.jpeg",
      "images/logo/logo3mockup.jpeg",
    ],
  },
  // {
  //   n: "Merch Design",
  //   d: "T-shirts, totebags, stickers, and mugs people wear with pride.",
  //   r: 1,
  //   k: "merch",
  //   s: [["10+", "Products"]],
  //   w: 180,
  //   tx: ["T-Shirt", "Totebag", "Mug", "Sticker", "Hoodie"],
  //   img: [
  //     "images/placeholder.svg",
  //     "images/placeholder.svg",
  //     "images/placeholder.svg",
  //     "images/placeholder.svg",
  //     "images/placeholder.svg",
  //   ],
  // },
];
const PAL = [
  ["#ff4a00", "#ffb199"],
  ["#1b3cff", "#8aa0ff"],
  ["#0f9d73", "#7ee2bd"],
  ["#a21caf", "#f0a6ff"],
  ["#111", "#555"],
];
const LOGO = {
  "Adobe Photoshop": '<img src="images/photoshop.png" alt="Adobe Photoshop">',
  "Adobe Illustrator": '<img src="images/illustrator.png" alt="Adobe Illustrator">',
  "After Effects": '<img src="images/aftereffect.png" alt="After Effects">',
  "Premiere Pro": '<img src="images/premiere.png" alt="Premiere Pro">',
  InDesign: '<img src="images/indesign.png" alt="InDesign">',
  Figma: '<img src="images/figma.png" alt="Figma">',
  Blender: '<img src="images/blender.png" alt="Blender">',
  CapCut: '<img src="images/capcut.png" alt="CapCut">',
};

const $ = (s) => document.querySelector(s);
const $$ = (s) => document.querySelectorAll(s);
const root = document.documentElement;
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- marquee ---------- */
$("#mq").innerHTML =
  "<span>Photoshop</span><span>Illustrator</span><span>After Effects</span><span>Premiere</span><span>Figma</span><span>InDesign</span><span>CapCut</span><span>Blender</span>".repeat(
    4,
  );

/* ---------- skills ---------- */
$("#skills").innerHTML = SK.map(
  (s, i) =>
    `<div class="sk rv" style="--d:${i}"><div class="sk-top"><div class="lg">${LOGO[s[0]]}</div><span class="sk-n">0${i + 1}</span></div><b>${s[0]}<span class="pct" data-n="${s[1]}">0%</span></b><small>${s[2]}</small><div class="bar"><i data-w="${s[1]}"></i></div></div>`,
).join("");

function countUp(el, delay) {
  const n = +el.dataset.n;
  if (reduceMotion) return (el.textContent = n + "%");
  setTimeout(() => {
    const t0 = performance.now(),
      dur = 1400;
    const step = (t) => {
      const p = Math.max(0, Math.min((t - t0) / dur, 1));
      el.textContent = Math.round(n * (1 - Math.pow(1 - p, 3))) + "%";
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, delay);
}

new IntersectionObserver(
  (e, o) =>
    e.forEach((x) => {
      if (x.isIntersecting) {
        x.target
          .querySelectorAll("i[data-w]")
          .forEach((i) => (i.style.width = i.dataset.w + "%"));
        x.target.querySelectorAll(".pct").forEach((p, i) => countUp(p, i * 80));
        o.unobserve(x.target);
      }
    }),
  { threshold: 0.2 },
).observe($("#skills"));

// glow that follows the pointer on skill cards
$("#skills").addEventListener("pointermove", (e) => {
  const c = e.target.closest(".sk");
  if (!c) return;
  const r = c.getBoundingClientRect();
  c.style.setProperty("--mx", e.clientX - r.left + "px");
  c.style.setProperty("--my", e.clientY - r.top + "px");
});

// $("#files").innerHTML = CATS.map(
//   (c) => `<div>${c.n.replace(/[ &]+/g, "_")}.psd</div>`,
// ).join("");

/* ---------- works ---------- */
function art(c, i, h) {
  const C = CATS[c];
  const image = C.img && C.img[i] ? C.img[i] : "images/placeholder.svg";

  return `<div class="art work-image"><img src="${image}" alt="${C.n} — ${C.tx[i]}" loading="lazy"></div>`;
}
let cur = 0,
  mi = 0,
  tm = null,
  pr = null;
function render() {
  const C = CATS[cur];
  $("#pn").textContent = "0" + (cur + 1);
  $("#pt").textContent = C.n;
  $("#pd").textContent = C.d;
  $("#ps").innerHTML = C.s
    .map((s) => `<div><b>${s[0]}</b>${s[1]}</div>`)
    .join("");
  const mid = (C.tx.length - 1) / 2;
  $("#fan").innerHTML = C.tx
    .map((_, i) => {
      const w = C.w,
        h = w / C.r,
        a = (i - mid) * 6,
        y = Math.abs(i - mid) * 10;
      return `<div class="card" data-i="${i}" style="--i:${i};width:${w}px;height:${h}px;transform:rotate(${a}deg) translateY(${y}px)">${art(cur, i, h)}</div>`;
    })
    .join("");
  $$(".tabs button").forEach((b, i) => b.classList.toggle("on", i == cur));
  const info = $(".info");
  info.classList.remove("swap");
  void info.offsetWidth; // restart animation
  info.classList.add("swap");
}
$("#tabs").innerHTML = CATS.map(
  (c, i) => `<button><span>0${i + 1}</span>${c.n}</button>`,
).join("");
$$(".tabs button").forEach(
  (b, i) =>
  (b.onclick = () => {
    cur = i;
    render();
    const t = $("#tabs");
    if (t.scrollWidth > t.clientWidth)
      t.scrollTo({
        left: b.offsetLeft - (t.clientWidth - b.offsetWidth) / 2,
        behavior: "smooth",
      });
  }),
);
$("#fan").onclick = (e) => {
  const c = e.target.closest(".card");
  if (c) open(+c.dataset.i, false);
};
$("#pp").onclick = () => open(0, true);

const SW = {
  ps: { name: "Photoshop", icon: "images/photoshop.png" },
  ai: { name: "Illustrator", icon: "images/illustrator.png" },
  ae: { name: "After Effects", icon: "images/aftereffect.png" },
  pr: { name: "Premiere Pro", icon: "images/premiere.png" },
  id: { name: "InDesign", icon: "images/indesign.png" },
  fig: { name: "Figma", icon: "images/figma.png" },
  bl: { name: "Blender", icon: "images/blender.png", light: true },
  cc: { name: "CapCut", icon: "images/capcut.png", light: true },
};
const CAT_SW = {
  poster: ["ps", "ai"],
  story: ["ps", "ai"],
  motion: ["ae", "ai"],
  ui: ["fig"],
  book: ["id", "ps"],
  strip: ["ai", "ps"],
  logo: ["ai"],
  merch: ["ai", "ps"],
};
function swChipsHtml(keys) {
  return (keys || [])
    .map((k, idx) => {
      const s = SW[k];
      if (!s) return "";
      return `<span class="sw-chip" style="--si:${idx}" title="${s.name}"><img src="${s.icon}" alt="${s.name}"${s.light ? ' class="sw-light"' : ""}><span>${s.name}</span></span>`;
    })
    .join("");
}

// 3-page sets for each logo: [01 Logo, 02 Concept/Brief, 03 Mockup]
const LOGO_SETS = [
  [
    "images/logo/logo1.png",
    "images/logo/logo1brief.png",
    "images/logo/logo1mockup.jpeg",
  ],
  [
    "images/logo/logo2.png",
    "images/logo/logo2brief.png",
    "images/logo/logo2mockup.jpeg",
  ],
  [
    "images/logo/logo3.png",
    "images/logo/logo3brief.png",
    "images/logo/logo3mockup.jpeg",
  ],
];
const LOGO_PAGES = Object.fromEntries(
  LOGO_SETS.flatMap((pages) => pages.map((p) => [p, pages])),
);

/* ---------- modal / slideshow ---------- */
let modalItems = null; // null = current CATS[cur] cards; array = gallery items
let modalPage = 0; // 0 = Logo, 1 = Concept, 2 = Mockup
function activeModalCount() {
  return modalItems ? modalItems.length : CATS[cur].tx.length;
}
function activeLogoPages() {
  const src = modalItems ? modalItems[mi].img : CATS[cur].img[mi];
  return LOGO_PAGES[src] || null;
}
function sizeModalBox(ratio) {
  const maxH = Math.min(innerHeight * 0.68, 640),
    maxW = innerWidth - 40;
  let w = maxH * ratio,
    h = maxH;
  if (w > maxW) {
    w = maxW;
    h = w / ratio;
  }
  $("#big").style.cssText = `width:${w}px;height:${h}px`;
}
function fitModalImg(imgEl) {
  if (imgEl.naturalWidth && imgEl.naturalHeight) {
    sizeModalBox(imgEl.naturalWidth / imgEl.naturalHeight);
  }
}
function bindExtraPageImg(imgEl, rawSrc) {
  const base = rawSrc.replace(/\.(png|jpe?g|webp|gif)$/i, "");
  const alts = [
    `${base}.png`,
    `${base}.jpeg`,
    `${base}.jpg`,
    `${base}.webp`,
    "images/placeholder.svg",
  ].filter((u) => u !== rawSrc);
  let ai = 0;
  imgEl.onload = () => fitModalImg(imgEl);
  imgEl.onerror = () => {
    if (ai < alts.length) imgEl.src = alts[ai++];
  };
  if (imgEl.complete && imgEl.naturalWidth) fitModalImg(imgEl);
}
function show() {
  const swEl = $("#md-sw");
  const pagesEl = $("#md-pages");
  const pages = activeLogoPages();
  const totalPages = pages ? pages.length : 1;
  if (modalPage >= totalPages) modalPage = 0;
  if (pagesEl) {
    pagesEl.hidden = !pages;
    pagesEl.querySelectorAll("button").forEach((b) => {
      const p = +b.dataset.page;
      b.hidden = p >= totalPages;
      b.classList.toggle("on", p === modalPage);
    });
  }
  const pageSrc = pages ? pages[modalPage] : null;
  const pageFallbackRatio =
    modalPage === 0 ? 1 : modalPage === 1 ? 1200 / 892 : 16 / 9;

  if (modalItems) {
    const it = modalItems[mi],
      src = pageSrc || it.img;
    sizeModalBox(pages ? pageFallbackRatio : it.r);
    $("#big").innerHTML =
      `<div class="art work-image"><img src="${src}" alt="${it.title}"></div>`;
    if (pages) bindExtraPageImg($("#big").querySelector("img"), src);
    $("#cap").textContent =
      `${it.coName} · ${it.catName}${pages ? ` · Page ${modalPage + 1}/${totalPages}` : ""} · ${mi + 1}/${modalItems.length}`;
    $("#big").firstChild.classList.toggle("playing", !!tm);
    if (swEl) {
      const chips = swChipsHtml(it.sw);
      swEl.innerHTML = chips
        ? `<span class="md-sw-lbl">Made with</span>${chips}`
        : "";
      swEl.hidden = !chips;
    }
    return;
  }
  const C = CATS[cur],
    n = C.tx.length,
    src = pageSrc || C.img[mi];
  sizeModalBox(pages ? pageFallbackRatio : C.r);
  $("#big").innerHTML =
    `<div class="art work-image"><img src="${src}" alt="${C.n} — ${C.tx[mi]}"></div>`;
  if (pages) bindExtraPageImg($("#big").querySelector("img"), src);
  $("#cap").textContent =
    `${C.n}${pages ? ` · Page ${modalPage + 1}/${totalPages}` : ""} · ${mi + 1}/${n}`;
  $("#big").firstChild.classList.toggle("playing", !!tm);
  if (swEl) {
    const chips = swChipsHtml(C.sw || CAT_SW[C.k]);
    swEl.innerHTML = chips
      ? `<span class="md-sw-lbl">Made with</span>${chips}`
      : "";
    swEl.hidden = !chips;
  }
}
function open(i, play, customList = null) {
  modalItems = customList;
  mi = i;
  modalPage = 0;
  $("#md").classList.add("on");
  document.body.classList.add("lock");
  show();
  play ? go() : stop();
}
function go() {
  stop();
  $("#pl").textContent = "❚❚ Pause";
  let p = 0;
  $("#big").firstChild.classList.add("playing");
  tm = 1;
  pr = setInterval(() => {
    p += 2;
    $("#pg").style.width = p + "%";
    if (p >= 100) {
      p = 0;
      const pages = activeLogoPages();
      if (pages && modalPage < pages.length - 1) {
        modalPage++;
      } else {
        modalPage = 0;
        mi = (mi + 1) % activeModalCount();
      }
      show();
    }
  }, 60);
}
function stop() {
  clearInterval(pr);
  tm = null;
  $("#pl").textContent = "▶ Play";
  $("#pg").style.width = "0";
}
$("#md-pages").addEventListener("click", (e) => {
  const b = e.target.closest("button[data-page]");
  if (!b) return;
  modalPage = +b.dataset.page;
  show();
});
$("#pl").onclick = () => {
  tm ? (stop(), show()) : go();
};
$("#nx").onclick = () => {
  const n = activeModalCount();
  const pages = activeLogoPages();
  if (pages && modalPage < pages.length - 1) {
    modalPage++;
  } else {
    modalPage = 0;
    mi = (mi + 1) % n;
  }
  show();
};
$("#pv").onclick = () => {
  const n = activeModalCount();
  if (modalPage > 0) {
    modalPage--;
  } else {
    mi = (mi + n - 1) % n;
    const pages = activeLogoPages();
    modalPage = pages ? pages.length - 1 : 0;
  }
  show();
};
$("#cl").onclick = () => {
  stop();
  $("#md").classList.remove("on");
  if (!$("#mnav").classList.contains("on"))
    document.body.classList.remove("lock");
};
$("#md").onclick = (e) => {
  if (e.target.id == "md") $("#cl").click();
};
addEventListener("keydown", (e) => {
  if (e.key == "Escape") {
    $("#cl").click();
    if ($("#mnav").classList.contains("on")) $("#burger").click();
  }
  if (!$("#md").classList.contains("on")) return;
  if (e.key == "ArrowRight") $("#nx").click();
  if (e.key == "ArrowLeft") $("#pv").click();
  if (e.key == " ") {
    e.preventDefault();
    $("#pl").click();
  }
});

/* ---------- works gallery & fast navigation ---------- */
const WORKPLACES = [
  { id: "all", label: "All", full: "All workplaces" },
  { id: "findstory", label: "FindStory", full: "FindStory EO" },
  { id: "summarecon", label: "Summarecon", full: "PT Summarecon Agung" },
  { id: "pointerang", label: "Poin Terang", full: "PT Poin Terang Indonesia" },
  // { id: "primagraphia", label: "PrimaGraphia", full: "PT PrimaGraphia Printing" },
  { id: "personal", label: "Personal", full: "Independent" },
];
const CO_NAME = Object.fromEntries(WORKPLACES.map((w) => [w.id, w.full]));

// Gallery archive items: [workplace, categoryKey, aspectRatio, image, caption, optionalSoftwareKeys]
// Software keys: "ps" | "ai" | "ae" | "pr" | "id" | "fig" | "bl" | "cc" (defaults to CAT_SW[cat])
const GALLERY = [
  [
    "findstory",
    "motion",
    16 / 9,
    "images/motion/motion5.gif",
    "Mikayla Tjia Sweet 17th — Enchanted Blue Garden Stage Backdrop",
  ],
  [
    "personal",
    "poster",
    3 / 4,
    "images/poster/poster1.jpg",
    "Indonesian Champion A.S. Ginting — Sports Collage Tribute Poster",
  ],
  [
    "findstory",
    "motion",
    16 / 9,
    "images/motion/motion8.gif",
    "Jillian Sweet 17th — Blush Floral & Silk Bow Stage Visual",
  ],
  [
    "personal",
    "ui",
    16 / 10,
    "images/uiux/framerent1.png",
    "FrameRent — Camera & Film Gear Rental Landing Page UI",
  ],
  [
    "summarecon",
    "motion",
    16 / 9,
    "images/motion/motion2.gif",
    "Summarecon Learning — Employee NIK Login Guide Animation",
  ],
  [
    "pointerang",
    "story",
    9 / 16,
    "images/socialmedia/sosmed1.jpg",
    "PT Poin Terang Indonesia — Happy New Year 2026 Fireworks Story",
  ],
  [
    "pointerang",
    "book",
    3.2 / 2.2,
    "images/book/book1.jpg",
    "PT Hartadinata Abadi Tbk — Annual Report 2025 Cover",
  ],
  [
    "summarecon",
    "poster",
    4 / 5,
    "images/poster/poster3.gif",
    "Summarecon Learning — Mobile LMS Launch Motion Poster",
    ["ae", "ai", "ps"],
  ],
  [
    "findstory",
    "story",
    9 / 16,
    "images/motion/motion7.gif",
    "Global Prestasi School Prom '26 — Masquerade Teaser Story",
    ["ae", "ps"],
  ],
  [
    "personal",
    "ui",
    16 / 10,
    "images/uiux/konseling1.png",
    "Konseling Kampus — Campus Mental Health Platform Hero UI",
  ],
  [
    "personal",
    "poster",
    3 / 4,
    "images/poster/poster2.png",
    "Diversity — Geometric Typography & Inclusion Illustration Poster",
  ],
  [
    "findstory",
    "motion",
    16 / 9,
    "images/motion/motion9.gif",
    "Constella Night Sanur '26 — Starry Nebula Gathering Backdrop",
  ],
  [
    "personal",
    "story",
    9 / 16,
    "images/socialmedia/sosmed3.png",
    "Snack by Muter — Seblak & Packaged Snack Promo Poster",
  ],
  [
    "findstory",
    "motion",
    16 / 9,
    "images/motion/motion6.gif",
    "Stargazer Brighton JHS — Starry Red-Carpet Stage Motion",
  ],
  [
    "personal",
    "strip",
    3 / 4,
    "images/invitation/wedding.png",
    "Janette & Kevin — Digital Strip Wedding Invitation",
  ],
  [
    "summarecon",
    "motion",
    16 / 9,
    "images/motion/motion1.gif",
    "Summarecon Learning — Login Page & Mascot Motion Reveal",
  ],
  [
    "pointerang",
    "book",
    3.2 / 2.2,
    "images/book/book3.jpg",
    "PT Garuda Metalindo Tbk — 2025 Annual Report Cover",
  ],
  [
    "summarecon",
    "ui",
    16 / 10,
    "images/uiux/brochure3d.gif",
    "Summarecon Learning — Interactive 3D Folding Web Brochure",
    ["fig", "bl"],
  ],
  [
    "pointerang",
    "book",
    16 / 10,
    "images/book/layout1.png",
    "PT Garuda Metalindo Tbk — Annual Report Editorial Spread",
  ],
  [
    "summarecon",
    "poster",
    4 / 5,
    "images/poster/poster5.gif",
    "Summarecon Learning — Corporate Training Calendar July 2026",
    ["ae", "ai"],
  ],
  [
    "personal",
    "story",
    9 / 16,
    "images/socialmedia/sosmed2.jpg",
    "IMedia Merchandise 2024 — Coming Soon Silhouette Teaser",
  ],
  [
    "summarecon",
    "motion",
    16 / 9,
    "images/motion/motion4.gif",
    "Summarecon Learning — Interactive Platform Demo Overview",
  ],
  [
    "pointerang",
    "book",
    3.2 / 2.2,
    "images/book/book4.png",
    "PT BNI Life Insurance — 2025 Annual Report Cover",
  ],
  [
    "personal",
    "ui",
    16 / 10,
    "images/uiux/framerent2.png",
    "FrameRent — Equipment Catalog & Date Availability UI",
  ],
  [
    "pointerang",
    "book",
    3.2 / 2.2,
    "images/book/book2.jpg",
    "PT Wijaya Karya Industri & Konstruksi — Annual Report 2025 Cover",
  ],
  [
    "findstory",
    "motion",
    16 / 9,
    "images/motion/motion3.gif",
    "Spekta 11 Farewell Night — Art Deco Ballroom Motion Backdrop",
  ],
  [
    "summarecon",
    "poster",
    4 / 5,
    "images/poster/poster4.gif",
    "Summarecon Learning — Yuk! Level-Up Career Promo Poster",
    ["ae", "ps"],
  ],
  [
    "personal",
    "strip",
    3 / 4,
    "images/invitation/invitation1.png",
    "Clyra Agency Grand Opening — Neon 3D Event Invitation",
  ],
  [
    "personal",
    "story",
    9 / 16,
    "images/socialmedia/sosmed4.jpg",
    "Snack by Muter × IMedia — Snack & Merch Restock Promo",
  ],
  [
    "personal",
    "ui",
    16 / 10,
    "images/uiux/konseling2.png",
    "Konseling Kampus — Counselor & Session Analytics Dashboard",
  ],
  [
    "pointerang",
    "book",
    16 / 10,
    "images/book/layout3.png",
    "PT Adhi Commuter Properti Tbk — Vision & AKHLAK Values Spread",
  ],
  [
    "pointerang",
    "story",
    9 / 16,
    "images/socialmedia/sosmed5.jpg",
    "PT Poin Terang Indonesia — Merry Christmas 2025 Greeting",
  ],
  [
    "pointerang",
    "book",
    3.2 / 2.2,
    "images/book/book3.jpg",
    "PT Garuda Metalindo Tbk — Transforming Capacity Wraparound Cover",
  ],
  [
    "personal",
    "logo",
    1,
    "images/logo/logo1.png",
    "Celestiary — Crescent Moon & Star Luxury Brand Identity",
  ],
  [
    "personal",
    "logo",
    1,
    "images/logo/logo2.png",
    "Toko Terang — Concentric Blue Emblem & Serif Wordmark",
  ],
  [
    "personal",
    "logo",
    1,
    "images/logo/logo3.png",
    "Memopora — Geometric MP Monogram & Rose-Gold Identity",
  ],
  [
    "personal",
    "strip",
    3 / 4,
    "images/invitation/invitation2.png",
    "Stikograph Grand Opening — Retro Ticket Event Invitation",
  ],
].map(([co, cat, r, img, title, sw]) => {
  const cleanCo = co.replace(/,+$/, "");
  const found = CATS.find((c) => c.k === cat);
  const tools = sw || CAT_SW[cat] || ["ps"];
  return {
    co: cleanCo,
    coName: CO_NAME[cleanCo] || cleanCo,
    cat,
    catName: found ? found.n : cat,
    r,
    img,
    title,
    sw: tools,
    swNames: tools.map((k) => (SW[k] ? SW[k].name : k)).join(" "),
  };
});

const GAL_INITIAL = 12;
let galCo = "all",
  galCat = "all",
  galQ = "",
  galExpanded = false,
  galFiltered = [];

$("#gal-co").innerHTML = WORKPLACES.map(
  (w) =>
    `<button type="button" role="tab" data-co="${w.id}" class="${w.id === "all" ? "on" : ""}">${w.label}</button>`,
).join("");

const usedCats = new Set(GALLERY.map((g) => g.cat));
$("#gal-cat").innerHTML =
  `<option value="all">All categories</option>` +
  CATS.filter((c) => usedCats.has(c.k))
    .map((c) => `<option value="${c.k}">${c.n}</option>`)
    .join("");

function renderGallery() {
  const q = galQ.trim().toLowerCase();
  galFiltered = GALLERY.filter(
    (g) =>
      (galCo === "all" || g.co === galCo) &&
      (galCat === "all" || g.cat === galCat) &&
      (!q ||
        g.title.toLowerCase().includes(q) ||
        g.coName.toLowerCase().includes(q) ||
        g.catName.toLowerCase().includes(q) ||
        g.swNames.toLowerCase().includes(q)),
  );
  const isFiltering = galCo !== "all" || galCat !== "all" || !!q;
  const shown =
    galExpanded || isFiltering
      ? galFiltered
      : galFiltered.slice(0, GAL_INITIAL);

  $("#gal-n").textContent = galFiltered.length;
  $$("#gal-co button").forEach((b) =>
    b.classList.toggle("on", b.dataset.co === galCo),
  );
  $("#gal-cat").value = galCat;

  $("#gal-grid").innerHTML = shown.length
    ? shown
      .map(
        (g, i) =>
          `<article class="gcard" data-gi="${i}" style="--i:${i % 12}">` +
          `<div class="gcard-media" style="aspect-ratio:${g.r}">` +
          `<img src="${g.img}" alt="${g.title}" loading="lazy">` +
          `<span class="gcard-badge">${g.catName}</span>` +
          `<div class="gcard-sw">${swChipsHtml(g.sw)}</div>` +
          `</div>` +
          `<p class="gcard-t">${g.title}</p>` +
          `<div class="gcard-m">${g.coName} <b>·</b> ${g.catName}</div>` +
          `</article>`,
      )
      .join("")
    : `<div class="gal-empty">No works match that filter — click <b>All works</b> to reset.</div>`;

  const moreWrap = $("#gal-more-w");
  if (galFiltered.length > GAL_INITIAL && !isFiltering) {
    moreWrap.hidden = false;
    $("#gal-more").innerHTML = galExpanded
      ? `Show fewer works <i></i>`
      : `Show all works <i></i>`;
  } else {
    moreWrap.hidden = true;
  }
  if (layersReady) layoutLayers();
}

$("#gal-co").addEventListener("click", (e) => {
  const b = e.target.closest("button[data-co]");
  if (!b) return;
  galCo = b.dataset.co;
  renderGallery();
});
$("#gal-cat").addEventListener("change", (e) => {
  galCat = e.target.value;
  renderGallery();
});
$("#gal-q").addEventListener("input", (e) => {
  galQ = e.target.value;
  renderGallery();
});
$("#gal-reset").addEventListener("click", () => {
  galCo = "all";
  galCat = "all";
  galQ = "";
  $("#gal-q").value = "";
  renderGallery();
});
$("#gal-more").addEventListener("click", () => {
  galExpanded = !galExpanded;
  renderGallery();
});
$("#gal-grid").addEventListener("click", (e) => {
  const c = e.target.closest(".gcard");
  if (c) open(+c.dataset.gi, false, galFiltered);
});

// Experience "See my works" buttons jump straight to the gallery filtered by that company
$$(".acc-link[data-co]").forEach((a) =>
  a.addEventListener("click", () => {
    galCo = a.dataset.co;
    galCat = "all";
    galQ = "";
    $("#gal-q").value = "";
    renderGallery();
  }),
);
renderGallery();

/* ---------- clock (real-time Asia/Jakarta) ---------- */
const clkDateFmt = new Intl.DateTimeFormat("en-US", {
  timeZone: "Asia/Jakarta",
  weekday: "long",
  day: "numeric",
  month: "short",
});
const clkTimeFmt = new Intl.DateTimeFormat("en-US", {
  timeZone: "Asia/Jakarta",
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
});
let clkTimer = null;
function tick() {
  clearTimeout(clkTimer);
  const now = new Date();
  $("#clk").textContent =
    `${clkDateFmt.format(now)}, ${clkTimeFmt.format(now)} (GMT+7)`;
  clkTimer = setTimeout(tick, 1000 - (now.getTime() % 1000));
}
tick();
document.addEventListener("visibilitychange", () => {
  if (!document.hidden) tick();
});
render();

/* ---------- experience accordion (one open at a time) ---------- */
$$(".acc-item").forEach((item) => {
  const btn = item.querySelector(".acc-h");
  btn.addEventListener("click", () => {
    const wasOpen = item.classList.contains("open");
    $$(".acc-item.open").forEach((o) => {
      o.classList.remove("open");
      o.querySelector(".acc-h").setAttribute("aria-expanded", "false");
    });
    if (!wasOpen) {
      item.classList.add("open");
      btn.setAttribute("aria-expanded", "true");
    }
  });
});

/* ---------- theme toggle ---------- */
$("#theme").onclick = () => {
  const t = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
  root.setAttribute("data-theme", t);
  try {
    localStorage.setItem("theme", t);
  } catch (e) { }
};

/* ---------- mobile menu ---------- */
$("#burger").onclick = () => {
  const on = $("#mnav").classList.toggle("on");
  $("#burger").classList.toggle("on", on);
  $("#burger").setAttribute("aria-expanded", on);
  document.body.classList.toggle("lock", on);
};
$$("#mnav a").forEach((a) => a.addEventListener("click", () => $("#burger").click()));

/* ---------- scroll: progress bar, nav state, back-to-top ---------- */
function onScroll() {
  const d = document.documentElement,
    y = d.scrollTop || document.body.scrollTop,
    max = d.scrollHeight - d.clientHeight || 1;
  $("#progress").style.transform = `scaleX(${y / max})`;
  $("#nav").classList.toggle("scrolled", y > 20);
  $("#totop").classList.toggle("on", y > innerHeight);
}
addEventListener("scroll", onScroll, { passive: true });
onScroll();

/* ---------- layering effect: Education -> Contact ---------- */
var layersReady = false;
const layers = [...$$(".layer")]; // #pendidikan and #kontak
let stickTop = [];

layers.forEach((l) => {
  // invisible marker keeps the section's natural (non-sticky) position
  const mark = document.createElement("i");
  mark.className = "layer-mark";
  mark.setAttribute("aria-hidden", "true");
  l.before(mark);
  // darkening veil shown while the next section slides over
  const veil = document.createElement("div");
  veil.className = "veil";
  l.appendChild(veil);
});

// on-screen top of a section, ignoring the scale transform
function topOf(el) {
  const i = layers.indexOf(el);
  if (i < 0) return el.getBoundingClientRect().top;
  return Math.max(el.previousElementSibling.getBoundingClientRect().top, stickTop[i] ?? 0);
}

// a layer sticks only once its bottom reaches the bottom of the screen
function layoutLayers() {
  const vh = innerHeight;
  stickTop = layers.map((l) => {
    const t = Math.min(0, vh - l.offsetHeight);
    l.style.top = t + "px";
    return t;
  });
  updateLayers();
}

function updateLayers() {
  const vh = innerHeight;
  layers.forEach((l, i) => {
    const next = layers[i + 1];
    if (!next) return;
    const span = Math.min(l.offsetHeight, vh),
      nt = topOf(next),
      p = Math.min(Math.max(1 - nt / span, 0), 1);
    l.style.setProperty("--p", p.toFixed(4));
    l.style.transformOrigin = `50% ${Math.round(-stickTop[i] + span / 2)}px`;
    l.classList.toggle("lifted", p > 0.001);
    l.classList.toggle("covered", nt <= 0);
  });
  updateSpy();
}

/* ---------- scrollspy (active nav link) ---------- */
const navLinks = [...$$("#links a")];
const spyEls = ["top", "skill", "pengalaman", "karya", "pendidikan", "kontak"].map((id) =>
  document.getElementById(id),
);
function updateSpy() {
  let active = "top";
  spyEls.forEach((el) => {
    if (topOf(el) <= innerHeight * 0.5) active = el.id;
  });
  navLinks.forEach((a) =>
    a.classList.toggle("on", a.getAttribute("href") === "#" + active),
  );
}

let layerTick = false;
addEventListener(
  "scroll",
  () => {
    if (layerTick) return;
    layerTick = true;
    requestAnimationFrame(() => {
      updateLayers();
      layerTick = false;
    });
  },
  { passive: true },
);
addEventListener("resize", layoutLayers);
new ResizeObserver(layoutLayers).observe(document.body);
addEventListener("load", layoutLayers);
layersReady = true;
layoutLayers();

// links to a layered section: scroll to its natural position (sticky confuses native jumps)
document.addEventListener("click", (e) => {
  const a = e.target.closest('a[href^="#"]');
  if (!a) return;
  const href = a.getAttribute("href");
  if (href.length < 2) return;
  const t = document.querySelector(href);
  if (!t || !t.classList.contains("layer")) return;
  e.preventDefault();
  scrollTo({
    top: t.previousElementSibling.getBoundingClientRect().top + scrollY,
    behavior: reduceMotion ? "auto" : "smooth",
  });
});

/* ---------- reveal on scroll ---------- */
const rv = new IntersectionObserver(
  (es, o) =>
    es.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("in");
        o.unobserve(e.target);
      }
    }),
  { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
);
$$(".rv").forEach((el) => rv.observe(el));

/* ---------- custom cursor ---------- */
if (matchMedia("(hover: hover) and (pointer: fine)").matches && !reduceMotion) {
  const cz = $("#cursor");
  let x = -100,
    y = -100,
    cx = x,
    cy = y;
  addEventListener("pointermove", (e) => {
    x = e.clientX;
    y = e.clientY;
    cz.style.opacity = 1;
    const onCard = !!e.target.closest(".card, .gcard");
    cz.classList.toggle("view", onCard);
    cz.classList.toggle("hov", !onCard && !!e.target.closest("a, button"));
  });
  document.addEventListener("mouseleave", () => (cz.style.opacity = 0));
  (function loop() {
    cx += (x - cx) * 0.2;
    cy += (y - cy) * 0.2;
    cz.style.transform = `translate3d(${cx}px, ${cy}px, 0) translate(-50%, -50%)`;
    requestAnimationFrame(loop);
  })();
}

/* ---------- copy email ---------- */
function toast(msg) {
  const t = $("#toast");
  t.textContent = msg;
  t.classList.add("on");
  clearTimeout(t._t);
  t._t = setTimeout(() => t.classList.remove("on"), 2200);
}
$("#copy").onclick = async () => {
  try {
    await navigator.clipboard.writeText("christianpieterb@gmail.com");
    toast("Email copied ✓");
  } catch (e) {
    toast("christianpieterb@gmail.com");
  }
};

/* ---------- opening intro: big logo -> navbar logo ---------- */
(async function intro() {
  const body = document.body,
    ov = $("#intro"),
    il = $("#il"),
    logo = $("nav .logo");
  const finish = () => {
    root.classList.remove("intro-on");
    body.classList.remove("lock");
    body.classList.add("loaded");
    ov.remove();
  };
  if (reduceMotion || !ov || !il || !logo) return finish();

  body.classList.add("lock");
  scrollTo(0, 0);
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  // wait for the web font so the measured size is the final one
  await Promise.race([document.fonts ? document.fonts.ready : 0, sleep(1500)]);

  // size the big logo to ~84% of the screen width (never taller than half the screen)
  const place = () => {
    const vw = innerWidth,
      vh = innerHeight;
    il.style.fontSize = "100px";
    const w0 = il.getBoundingClientRect().width;
    il.style.fontSize =
      Math.min((100 * vw * 0.84) / w0, vh * 0.42, 260) + "px";
    const r = il.getBoundingClientRect();
    il.style.transform = `translate(${(vw - r.width) / 2}px, ${(vh - r.height) / 2}px)`;
    return r;
  };
  let big = place();
  const onResize = () => (big = place());
  addEventListener("resize", onResize);
  requestAnimationFrame(() => il.classList.add("ready"));

  await sleep(550);
  il.classList.add("circle"); // square -> circle
  await sleep(1450); // morph (0.9s) + a short pause on the circle

  removeEventListener("resize", onResize);
  const nr = logo.getBoundingClientRect(),
    s = nr.width / big.width,
    x = nr.left,
    y = nr.top + nr.height / 2 - (big.height * s) / 2;
  il.classList.add("go");
  il.style.transform = `translate(${x}px, ${y}px) scale(${s})`;
  ov.classList.add("fade");
  setTimeout(() => body.classList.add("loaded"), 750); // hero text starts
  await sleep(1150);
  finish();
})();
