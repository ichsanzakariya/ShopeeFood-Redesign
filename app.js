/* ShopeeFood UI Showcase - interactions */
(function () {
  "use strict";

  const SCREENS = Array.isArray(window.SCREENS) ? window.SCREENS : [];
  const bySlug = new Map(SCREENS.map((s) => [s.slug, s]));

  const CATS = {
    all: { label: "Semua layar", color: "#F15736" },
    home: { label: "Beranda & Jelajah", color: "#F15736" },
    restaurant: { label: "Restoran & Menu", color: "#FF8A3D" },
    cart: { label: "Keranjang & Alamat", color: "#E7A21C" },
    orders: { label: "Pesanan & Dukungan", color: "#2FA36B" },
    account: { label: "Akun", color: "#5B6CFF" }
  };

  const FLOWS = [
    {
      cat: "home", num: "01", title: "Beranda & Jelajah",
      desc: "Dari halaman utama aplikasi Shopee sampai pencarian, deretan pilihan, dan tombol pilihan selera. Semua pengalaman menjelajah tersedia dalam 14 layar.",
      picks: ["beranda-1", "beranda-2", "cari-makanan", "promo", "semua-kategori"],
      color: "#F15736"
    },
    {
      cat: "restaurant", num: "02", title: "Restoran & Menu",
      desc: "Enam halaman detail restoran dengan foto hidangan, rating, perkiraan waktu pengantaran, harga, dan label gratis ongkir.",
      picks: ["ayam-geprek-hilal-gacor", "mie-gacoan", "sate-ayam-madura", "kopi-kenangan"],
      color: "#FF8A3D"
    },
    {
      cat: "cart", num: "03", title: "Keranjang & Alamat",
      desc: "Ringkasan keranjang dan konfirmasi alamat pengantaran sebelum pesanan dibuat.",
      picks: ["keranjang", "alamat-pengantaran"],
      color: "#E7A21C"
    },
    {
      cat: "orders", num: "04", title: "Pesanan, Pelacakan & Bantuan",
      desc: "Pelacakan pesanan yang sedang berjalan, chat dengan kurir dan restoran, alasan pengembalian dana, serta riwayat pesanan lengkap.",
      picks: ["rincian-pesanan", "chat-resto", "isi-chat-resto", "pesanan-saya", "alasan-pengembalian"],
      color: "#2FA36B"
    },
    {
      cat: "account", num: "05", title: "Akun & Notifikasi",
      desc: "Halaman akun dan notifikasi yang dikelompokkan rapi, dengan menu bawah yang selalu tampil.",
      picks: ["saya", "notifikasi"],
      color: "#5B6CFF"
    }
  ];

  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));

  const imgUrl = (slug) => `assets/screens/${slug}.webp`;
  const catOf = (cat) => CATS[cat] || CATS.all;

  let activeCat = "all";
  let visible = [];

  /* ---------------- Ticker ---------------- */
  (function renderTicker() {
    const track = $("#tickerTrack");
    if (!track) return;
    const words = [
      "Beranda", "Cari makanan", "Promo", "Paling cepat", "Paling sering dipesan",
      "Pedas", "Kopi", "Sehat", "Ngemil", "Berat", "Semua kategori",
      "Keranjang", "Alamat pengantaran", "Rincian Pesanan", "Chat Resto",
      "Pesanan Saya", "Notifikasi", "Saya"
    ];
    const html = words.map((w) => `<span>${w}</span>`).join("");
    track.innerHTML = html + html;
  })();

  /* ---------------- Flow cards ---------------- */
  (function renderFlows() {
    const grid = $("#flowGrid");
    if (!grid) return;
    grid.innerHTML = FLOWS.map((f) => {
      const count = SCREENS.filter((s) => s.cat === f.cat).length;
      const mini = f.picks
        .map((slug) => bySlug.get(slug))
        .filter(Boolean)
        .map((s) => `<div class="mini"><img src="${imgUrl(s.slug)}" alt="" loading="lazy" width="${s.w}" height="${s.h}" /></div>`)
        .join("");
      return `
        <article class="flow-card reveal ${f.cat === "account" ? "wide" : ""}" style="--flow:${f.color}">
          <div class="flow-copy">
            <div class="flow-top">
              <span class="flow-num">${f.num}</span>
              <span class="flow-count">${count} layar</span>
            </div>
            <h3>${f.title}</h3>
            <p>${f.desc}</p>
            <button class="flow-link" type="button" data-flow="${f.cat}">
              Lihat alur ini
              <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>
            </button>
          </div>
          <div class="flow-strip" aria-hidden="true">${mini}</div>
        </article>`;
    }).join("");
  })();

  /* ---------------- Filters ---------------- */
  (function renderFilters() {
    const wrap = $("#filters");
    if (!wrap) return;
    const order = ["all", "home", "restaurant", "cart", "orders", "account"];
    wrap.innerHTML = order.map((key) => {
      const label = CATS[key].label;
      const count = key === "all" ? SCREENS.length : SCREENS.filter((s) => s.cat === key).length;
      return `<button class="filter-btn${key === "all" ? " active" : ""}" type="button" role="tab" aria-selected="${key === "all"}" data-filter="${key}">${label}<span class="count">${count}</span></button>`;
    }).join("");
    wrap.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-filter]");
      if (!btn) return;
      setFilter(btn.dataset.filter);
    });
  })();

  /* ---------------- Gallery ---------------- */
  function renderGallery() {
    const grid = $("#screenGrid");
    if (!grid) return;
    visible = activeCat === "all" ? SCREENS.slice() : SCREENS.filter((s) => s.cat === activeCat);
    grid.innerHTML = visible.map((s, i) => {
      const c = catOf(s.cat);
      const tall = s.h / s.w > 2.2;
      return `
        <button class="screen-card${tall ? " is-tall" : ""}" type="button" data-slug="${s.slug}" style="animation-delay:${Math.min(i * 35, 420)}ms" aria-label="Buka ${escapeHtml(s.title)} - ${escapeHtml(s.sub)}">
          <span class="screen-thumb">
            <img src="${imgUrl(s.slug)}" alt="${escapeHtml(s.title)} - ${escapeHtml(s.sub)}" loading="${i < 6 ? "eager" : "lazy"}" width="${s.w}" height="${s.h}" />
            <span class="screen-hover">
              <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 3h6v6M10 14L21 3M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/></svg>
              Lihat ukuran penuh
            </span>
          </span>
          <span class="screen-info">
            <span>
              <h3>${escapeHtml(s.title)}</h3>
              <p><span class="cat-dot" style="--dot:${c.color}"></span>${escapeHtml(s.sub)}</p>
            </span>
            <span class="screen-arrow" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17L17 7M8 7h9v9"/></svg>
            </span>
          </span>
        </button>`;
    }).join("");
    const empty = $("#emptyNote");
    if (empty) empty.hidden = visible.length > 0;
  }

  function setFilter(cat, opts) {
    if (!CATS[cat]) cat = "all";
    activeCat = cat;
    $$(".filter-btn").forEach((btn) => {
      const on = btn.dataset.filter === cat;
      btn.classList.toggle("active", on);
      btn.setAttribute("aria-selected", String(on));
    });
    renderGallery();
    if (opts && opts.scroll) {
      const target = $("#screens");
      if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  function escapeHtml(str) {
    return String(str).replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]));
  }

  renderGallery();

  /* ---------------- Gallery events ---------------- */
  const grid = $("#screenGrid");
  if (grid) {
    grid.addEventListener("click", (e) => {
      const card = e.target.closest("[data-slug]");
      if (!card) return;
      openLightbox(card.dataset.slug);
    });
  }

  const flowGrid = $("#flowGrid");
  if (flowGrid) {
    flowGrid.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-flow]");
      if (!btn) return;
      setFilter(btn.dataset.flow, { scroll: true });
    });
  }

  /* ---------------- Lightbox ---------------- */
  const lb = $("#lightbox");
  const lbImg = $("#lbImg");
  const lbScroll = $("#lbScroll");
  const lbTitle = $("#lbTitle");
  const lbSub = $("#lbSub");
  const lbDesc = $("#lbDesc");
  const lbTag = $("#lbTag");
  const lbCount = $("#lbCount");
  let lbIndex = 0;
  let lastFocus = null;

  function paintLightbox() {
    const list = visible.length ? visible : SCREENS;
    if (!list.length) return;
    lbIndex = ((lbIndex % list.length) + list.length) % list.length;
    const s = list[lbIndex];
    const c = catOf(s.cat);
    lbImg.src = imgUrl(s.slug);
    lbImg.alt = `${s.title} - ${s.sub}`;
    lbImg.width = s.w;
    lbImg.height = s.h;
    lbTitle.textContent = s.title;
    lbSub.textContent = s.sub;
    lbDesc.textContent = s.desc;
    lbTag.textContent = c.label;
    lbTag.style.background = c.color;
    lbCount.textContent = `${String(lbIndex + 1).padStart(2, "0")} / ${String(list.length).padStart(2, "0")}`;
    const tall = s.h / s.w > 2.2;
    lbScroll.classList.toggle("tall", tall);
    lbScroll.scrollTop = 0;
  }

  function openLightbox(slug) {
    const list = visible.length ? visible : SCREENS;
    const idx = list.findIndex((s) => s.slug === slug);
    if (idx === -1) return;
    lbIndex = idx;
    lastFocus = document.activeElement;
    paintLightbox();
    lb.hidden = false;
    document.body.classList.add("lb-open");
    const closeBtn = $("#lbClose");
    if (closeBtn) closeBtn.focus();
  }

  function closeLightbox() {
    if (lb.hidden) return;
    lb.hidden = true;
    document.body.classList.remove("lb-open");
    if (lastFocus && typeof lastFocus.focus === "function") lastFocus.focus();
  }

  function stepLightbox(delta) {
    lbIndex += delta;
    paintLightbox();
  }

  if (lb) {
    $("#lbClose").addEventListener("click", closeLightbox);
    $("#lbPrev").addEventListener("click", () => stepLightbox(-1));
    $("#lbNext").addEventListener("click", () => stepLightbox(1));
    lb.addEventListener("click", (e) => {
      if (e.target.hasAttribute("data-close")) closeLightbox();
    });
    document.addEventListener("keydown", (e) => {
      if (lb.hidden) return;
      if (e.key === "Escape") { e.preventDefault(); closeLightbox(); }
      else if (e.key === "ArrowLeft") { e.preventDefault(); stepLightbox(-1); }
      else if (e.key === "ArrowRight") { e.preventDefault(); stepLightbox(1); }
    });

    /* swipe on the stage */
    let touchX = null;
    let touchY = null;
    lbScroll.addEventListener("touchstart", (e) => {
      const t = e.changedTouches[0];
      touchX = t.clientX;
      touchY = t.clientY;
    }, { passive: true });
    lbScroll.addEventListener("touchend", (e) => {
      if (touchX === null) return;
      const t = e.changedTouches[0];
      const dx = t.clientX - touchX;
      const dy = t.clientY - touchY;
      if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.4) {
        stepLightbox(dx < 0 ? 1 : -1);
      }
      touchX = null;
      touchY = null;
    }, { passive: true });
  }

  /* ---------------- Prototype fullscreen ---------------- */
  const protoFull = $("#protoFull");
  const protoFrame = $("#protoFrame");
  if (protoFull && protoFrame) {
    const syncProtoLabel = () => {
      const on = !!document.fullscreenElement;
      protoFull.setAttribute("aria-label", on ? "Keluar dari layar penuh" : "Tampilkan prototipe layar penuh");
    };
    protoFull.addEventListener("click", async () => {
      try {
        if (document.fullscreenElement) await document.exitFullscreen();
        else if (protoFrame.requestFullscreen) await protoFrame.requestFullscreen();
      } catch (err) {
        showToast("Layar penuh tidak didukung browser ini");
      }
    });
    document.addEventListener("fullscreenchange", syncProtoLabel);
    syncProtoLabel();
  }

  /* ---------------- Nav shadow ---------------- */
  const nav = $(".nav");
  if (nav) {
    const onScroll = () => nav.classList.toggle("scrolled", window.scrollY > 8);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  /* ---------------- Home / brand ---------------- */
  const brand = $(".brand");
  if (brand) {
    brand.addEventListener("click", (e) => {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
      if (location.hash) {
        history.replaceState(null, "", location.pathname + location.search);
      }
    });
  }

  /* ---------------- Reveal on scroll ---------------- */
  const reveals = $$(".reveal");
  if ("IntersectionObserver" in window && reveals.length) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("in"));
  }

  /* ---------------- Share / copy link ---------------- */
  const toast = $("#toast");
  let toastTimer = null;
  function showToast(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2200);
  }

  const shareBtn = $("#shareBtn");
  if (shareBtn) {
    shareBtn.addEventListener("click", async () => {
      const url = window.location.href;
      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(url);
        } else {
          const ta = document.createElement("textarea");
          ta.value = url;
          ta.style.position = "fixed";
          ta.style.opacity = "0";
          document.body.appendChild(ta);
          ta.select();
          document.execCommand("copy");
          ta.remove();
        }
        showToast("Tautan berhasil disalin");
      } catch (err) {
        showToast("Salin tautan halaman ini dari bilah alamat");
      }
    });
  }
})();
