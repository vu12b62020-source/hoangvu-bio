/* Dựng giao diện từ data.js — thường không cần sửa file này */
(function () {
  "use strict";
  var S = window.SITE || {};
  var PAGE = window.PAGE || {};
  var COURSE = "forex-co-ban.html";

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (v) {
    return String(v == null ? "" : v).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  };

  var UI = {
    eyebrow: "Sẵn sàng hỗ trợ bạn", hi: "Xin chào, mình là ",
    msg: function (l) { return "Nhắn " + l + " ngay"; },
    courseBtn: "Xem giáo trình Forex", join: "Tham gia ngay", start: "Bắt đầu học ngay", free: "Miễn phí",
    qrTitle: function (l) { return "Quét mã QR " + l; },
    qrHint: "Mở ứng dụng, chọn quét mã QR rồi quét hình này để kết nối với mình nhé.",
    fast: "Nhanh nhất", chat: "Kết nối ngay", scan: "Quét mã QR",
    qrBtn: "Mã QR", close: "Đóng", joinComm: "Vào cộng đồng", menu: "Menu chính"
  };

  /* ---------- Icon ---------- */
  var ICONS = {
    zalo: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="4.5" width="20" height="15" rx="5" fill="none" stroke="currentColor" stroke-width="1.8"/><text x="12" y="15" text-anchor="middle" font-size="7.4" font-weight="800" font-family="Arial,sans-serif" fill="currentColor">Zalo</text></svg>',
    telegram: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M21.9 4.1 2.7 11.5c-1.3.5-1.3 1.3-.2 1.6l4.9 1.5 1.9 5.8c.2.6.4.8.8.8.5 0 .7-.2 1-.5l2.4-2.3 4.9 3.6c.9.5 1.5.2 1.8-.8L22.8 5.5c.4-1.5-.6-2.2-.9-1.4zM9 13.8l8.7-5.5c.4-.3.8-.1.5.2L11 15l-.3 3.6z"/></svg>',
    whatsapp: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2.5a9.5 9.5 0 0 0-8.1 14.4L2.6 21.4l4.6-1.2A9.5 9.5 0 1 0 12 2.5z"/><path fill="currentColor" stroke="none" d="M8.6 7.6c-.4.4-.9 1.2-.6 2.3.5 1.7 2.1 3.7 3.9 4.7 1.2.7 2.2.6 2.7.2.5-.4.8-1 .6-1.3l-1.6-.8c-.3-.1-.5.1-.8.4-.2.3-.4.3-.7.2-1-.5-1.9-1.4-2.4-2.4-.1-.3 0-.4.2-.7.3-.3.4-.5.3-.8l-.7-1.6c-.2-.4-.6-.4-.9.2z"/></svg>',
    facebook: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M22 12a10 10 0 1 0-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.49-3.89 3.78-3.89 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.78l-.44 2.89h-2.34v6.99A10 10 0 0 0 22 12z"/></svg>',
    tiktok: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 3v11.2a3.7 3.7 0 1 1-3.7-3.7"/><path d="M14 3c.3 2.7 2.1 4.5 5 4.8"/></svg>',
    youtube: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="5" width="20" height="14" rx="4.5" fill="none" stroke="currentColor" stroke-width="1.9"/><path fill="currentColor" d="M10 9l5.5 3L10 15z"/></svg>',
    email: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="M4 7l8 6 8-6"/></svg>',
    link: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17L17 7M8 7h9v9"/></svg>',
    arrow: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    qr: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="3.5" width="6" height="6" rx="1"/><rect x="14.5" y="3.5" width="6" height="6" rx="1"/><rect x="3.5" y="14.5" width="6" height="6" rx="1"/><path d="M14.5 14.5h2.5v2.5M20.5 14.5v.01M14.5 20.5h.01M17.5 20.5h3v-3"/></svg>',
    book: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z"/><path d="M4 20.5A2.5 2.5 0 0 0 6.5 23H20v-5"/></svg>',
    trail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 17l5-5 4 3 8-9"/><path d="M15 6h5v5"/></svg>',
    indicator: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 4v3M7 17v3M17 7v3M17 20v-2"/><rect x="4.5" y="7" width="5" height="10" rx="1.2"/><rect x="14.5" y="10" width="5" height="8" rx="1.2"/></svg>',
    training: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4 2 9l10 5 10-5-10-5z"/><path d="M6 11.5V16c0 1.5 3 3 6 3s6-1.5 6-3v-4.5"/></svg>'
  };
  var icon = function (t) { return ICONS[t] || ICONS.link; };

  var isHome = !!$("#hero");
  var home = isHome ? "" : "index.html";

  var contacts = (S.contacts || []).filter(function (c) { return c.url || c.qr; });
  var communities = S.communities || [];
  var tools = S.tools || [];
  var faq = S.faq || [];
  var hasGold = !!((S.gold && S.gold.rows && S.gold.rows.length) || S.plan);
  var cidx = function (c) { return (S.contacts || []).indexOf(c); };

  /* Liên kết liên hệ: có url -> <a>, chỉ có QR -> nút mở cửa sổ QR */
  var openTag = function (c, cls, label) {
    if (c.url) {
      var ext = /^mailto:/.test(c.url) ? "" : ' target="_blank" rel="noopener"';
      return '<a class="' + cls + '" href="' + esc(c.url) + '"' + ext + ' aria-label="' + esc(label) + '">';
    }
    return '<button type="button" class="' + cls + '" data-qr="' + cidx(c) + '" aria-label="' + esc(label) + '">';
  };
  var closeTag = function (c) { return c.url ? "</a>" : "</button>"; };

  var initials = function () {
    var w = String(S.name || "?").trim().split(/\s+/);
    return esc((w.length > 1 ? w[w.length - 2][0] + w[w.length - 1][0] : w[0].slice(0, 2)).toUpperCase());
  };
  var avatar = function (cls) {
    return '<span class="avatar ' + cls + '"><b>' + initials() + '</b>' +
      '<img src="' + esc(S.avatar) + '" alt="' + esc(S.name) + '" onerror="this.remove()"></span>';
  };

  /* ---------- Header ---------- */
  var headerEl = $("#site-header");
  if (headerEl) {
    var btns = contacts.filter(function (c) { return c.header !== false; }).map(function (c) {
      return openTag(c, "tbtn c-" + esc(c.type), c.label) + icon(c.type) + "<span>" + esc(c.label) + "</span>" + closeTag(c);
    }).join("");
    var nav = '<a href="' + home + '#lien-he">Liên hệ</a>' +
      (hasGold ? '<a href="' + home + '#gia-vang">Vàng &amp; Plan</a>' : "") +
      (communities.length ? '<a href="' + home + '#cong-dong">Cộng đồng</a>' : "") +
      (tools.length ? '<a href="' + home + '#cong-cu">Công cụ</a>' : "") +
      '<a href="' + home + '#giao-trinh">Giáo trình</a>' +
      (faq.length ? '<a href="' + home + '#hoi-dap">Hỏi đáp</a>' : "");
    headerEl.className = "site-header";
    headerEl.innerHTML =
      '<div class="wrap bar">' +
        '<a class="brand" href="' + (isHome ? "#" : "index.html") + '">' + avatar("avatar-xs") + '<span class="t">' + esc(S.name) + "</span></a>" +
        '<nav class="nav" aria-label="' + UI.menu + '">' + nav + "</nav>" +
        '<div class="top-actions">' + btns + "</div>" +
      "</div>";
  }

  /* ---------- Trang chủ ---------- */
  var remove = function (id) { var e = $(id); if (e) e.remove(); };
  if (isHome) {
    document.title = (S.name || "") + " — " + (S.title || "");

    var stats = (S.stats || []).map(function (s) {
      return '<div class="stat"><b>' + esc(s.value) + "</b><span>" + esc(s.label) + "</span></div>";
    }).join("");
    var firstLink = (S.contacts || []).filter(function (c) { return c.url && c.type !== "email"; })[0];
    var chips = S.chips || ["Forex • Vàng", "Kỷ luật • Quản lý vốn"];

    $("#hero").innerHTML =
      '<div class="wrap hero-grid">' +
        "<div>" +
          '<span class="eyebrow"><i></i>' + UI.eyebrow + "</span>" +
          "<h1>" + UI.hi + "<em>" + esc(S.name) + "</em></h1>" +
          '<div class="role">' + esc(S.title) + "</div>" +
          '<p class="tagline">' + esc(S.tagline) + "</p>" +
          (S.bio ? '<p class="bio">' + esc(S.bio) + "</p>" : "") +
          '<div class="cta-row">' +
            (firstLink ? '<a class="btn btn-gold" href="' + esc(firstLink.url) + '" target="_blank" rel="noopener">' + icon(firstLink.type) + " " + esc(UI.msg(firstLink.label)) + "</a>" : "") +
            '<a class="btn btn-ghost" href="' + COURSE + '">' + icon("book") + " " + UI.courseBtn + "</a>" +
          "</div>" +
          (stats ? '<div class="stats">' + stats + "</div>" : "") +
        "</div>" +
        '<div class="hero-art">' +
          '<div class="ring' + (S.avatarShape ? " " + S.avatarShape : "") + '">' + avatar("") + "</div>" +
          '<div class="chip a"><span class="dot"></span>' + esc(chips[0]) + "</div>" +
          '<div class="chip b"><span class="dot"></span>' + esc(chips[1]) + "</div>" +
        "</div>" +
      "</div>";

    /* Liên hệ */
    $("#contact-grid").innerHTML = contacts.map(function (c) {
      var hasBoth = c.url && c.qr;
      return '<div class="card contact-card c-' + esc(c.type) + (c.featured ? " feat" : "") + '">' +
        (c.featured ? '<span class="fast"><i></i>' + UI.fast + "</span>" : "") +
        openTag(c, "cc-main", c.label) +
          '<span class="badge-ico">' + icon(c.type) + "</span>" +
          "<span><b>" + esc(c.label) + "</b><small>" + esc(c.note) + "</small></span>" +
          '<span class="go"><em>' + (c.url ? UI.chat : UI.scan) + "</em>" + (c.url ? ICONS.arrow : ICONS.qr) + "</span>" +
        closeTag(c) +
        (hasBoth ? '<button type="button" class="qr-btn" data-qr="' + cidx(c) + '" title="' + UI.qrBtn + '" aria-label="' + UI.qrBtn + '">' + ICONS.qr + "<span>" + UI.qrBtn + "</span></button>" : "") +
        "</div>";
    }).join("");

    /* Giá vàng + Plan */
    if (hasGold) {
      var g = S.gold, p = S.plan, gh = "";
      if (g && g.rows && g.rows.length) {
        gh += '<div class="card gprice"><h3>Giá vàng trong nước</h3>' +
          "<table><thead><tr><th>Loại vàng</th><th>Mua vào</th><th>Bán ra</th></tr></thead><tbody>" +
          g.rows.map(function (r) { return "<tr><td>" + esc(r.name) + '</td><td class="buy">' + esc(r.buy) + '</td><td class="sell">' + esc(r.sell) + "</td></tr>"; }).join("") +
          "</tbody></table>" +
          '<div class="world"><span>Vàng thế giới (XAU/USD)</span><span>' + esc(g.world) + "</span></div>" +
          '<p class="meta">Đơn vị: ' + esc(g.unit) + ". Cập nhật lúc " + esc(g.updated) + ". " + esc(g.source) + "</p></div>";
      }
      if (p) {
        gh += '<a class="card plan-teaser" href="' + esc(p.url) + '">' +
          (p.preview ? '<img class="cover" src="' + esc(p.preview) + '" alt="' + esc(p.title) + '" loading="lazy">' : "") +
          '<div class="body"><span class="pill">Plan SMC</span><h3>' + esc(p.title) + "</h3><p>" + esc(p.desc) + "</p>" +
          '<span class="link-go">Xem plan chi tiết ' + ICONS.arrow + "</span></div></a>";
      }
      $("#gold-box").innerHTML = gh;
    } else { remove("#gia-vang"); }

    /* Cộng đồng */
    if (communities.length) {
      var cg = $("#comm-grid");
      if (communities.length === 1) cg.classList.add("single");
      cg.innerHTML = communities.map(function (c) {
        return '<a class="card comm c-' + esc(c.type) + '" href="' + esc(c.url) + '" target="_blank" rel="noopener">' +
          (c.image ? '<img class="cover" src="' + esc(c.image) + '" alt="' + esc(c.name) + '" loading="lazy">' : "") +
          '<div class="body"><div class="row"><span class="badge-ico">' + icon(c.type) + "</span><h3>" + esc(c.name) + "</h3></div>" +
          "<p>" + esc(c.desc) + "</p>" +
          (c.members ? '<span class="pill">' + esc(c.members) + "</span>" : "") +
          '<span class="link-go">' + UI.join + " " + ICONS.arrow + "</span></div></a>";
      }).join("");
    } else { remove("#cong-dong"); }

    /* Công cụ */
    if (tools.length) {
      var tg = $("#tool-grid");
      if (tools.length === 1) tg.classList.add("single");
      tg.innerHTML = tools.map(function (t) {
        var feats = t.features || [], tags = t.tags || [], cta = t.cta || null;
        return '<article class="card tool' + (t.wide ? " wide" : "") + '">' +
          (t.image ? '<img class="cover" data-zoom="' + esc(t.image) + '" src="' + esc(t.image) + '" alt="' + esc(t.name) + '" loading="lazy">' : "") +
          '<div class="body">' +
            '<div class="t-ico">' + icon(t.icon) + "</div>" +
            '<div><div class="badge">' + esc(t.badge) + "</div><h3>" + esc(t.name) + "</h3></div>" +
            (tags.length ? '<div class="tags">' + tags.map(function (g2) { return "<span>" + esc(g2) + "</span>"; }).join("") + "</div>" : "") +
            "<p>" + esc(t.desc) + "</p>" +
            (feats.length ? "<ul>" + feats.map(function (f) { return "<li>" + esc(f) + "</li>"; }).join("") + "</ul>" : '<div style="flex:1"></div>') +
            (cta ? '<a class="btn btn-gold btn-sm" href="' + esc(cta.url) + '" target="_blank" rel="noopener">' + esc(cta.label) + " " + ICONS.arrow + "</a>" : "") +
          "</div></article>";
      }).join("");
    } else { remove("#cong-cu"); }

    /* Giáo trình */
    var c = S.course || {};
    var adv = c.advanced && c.advanced.url
      ? '<div class="adv"><b>' + esc(c.advanced.title) + "</b><p>" + esc(c.advanced.desc) + "</p>" +
        '<a class="btn btn-zalo" href="' + esc(c.advanced.url) + '" target="_blank" rel="noopener">' + ICONS.zalo + " " + esc(c.advanced.label) + "</a></div>"
      : "";
    $("#course-box").innerHTML =
      '<div><span class="pill">' + UI.free + "</span>" +
      "<h3>" + esc(c.title) + "</h3><p>" + esc(c.desc) + "</p>" +
      '<div class="cta-row"><a class="btn btn-gold" href="' + COURSE + '">' + UI.start + " " + ICONS.arrow + "</a></div>" + adv + "</div>" +
      '<div class="lessons">' + (c.lessons || []).map(function (l, i) {
        return '<a class="lesson-item" href="' + COURSE + "#" + esc(l.id) + '"><span class="n">' + (i + 1) + "</span>" +
          "<span><b>" + esc(l.title) + "</b><small>" + esc(l.desc) + "</small></span></a>";
      }).join("") + "</div>";

    /* Hỏi đáp */
    if (faq.length) {
      $("#faq-list").innerHTML = faq.map(function (f, i) {
        return '<details class="faq-item"' + (i === 0 ? " open" : "") + "><summary>" + esc(f.q) + "</summary><p>" + esc(f.a) + "</p></details>";
      }).join("");
    } else { remove("#hoi-dap"); }
  }

  /* ---------- Footer (mọi trang) ---------- */
  var foot = $("#site-footer");
  if (foot) {
    foot.className = "site-footer";
    foot.innerHTML = '<div class="wrap">' +
      '<div class="foot-top"><span>' + esc(S.footerNote) + "</span>" +
      '<span class="top-actions">' + contacts.map(function (c) {
        return openTag(c, "tbtn c-" + esc(c.type), c.label) + icon(c.type) + "<span>" + esc(c.label) + "</span>" + closeTag(c);
      }).join("") + "</span></div>" +
      '<p class="disc">' + esc(S.disclaimer) + "</p></div>";
  }

  /* ---------- Nút nổi ---------- */
  var floating = (S.floating || []).map(function (t) {
    return contacts.filter(function (c) { return c.type === t; })[0];
  }).filter(Boolean);
  if (floating.length) {
    var fl = document.createElement("div");
    fl.className = "float";
    fl.innerHTML = floating.map(function (c) {
      return openTag(c, "fab c-" + esc(c.type), c.label) + icon(c.type) + closeTag(c);
    }).join("");
    document.body.appendChild(fl);
  }

  /* ---------- Cửa sổ hiện mã QR ---------- */
  var modal = document.createElement("div");
  modal.className = "modal";
  modal.hidden = true;
  modal.innerHTML = '<div class="modal-card" role="dialog" aria-modal="true" aria-labelledby="qr-title">' +
    '<button type="button" class="modal-x" aria-label="' + UI.close + '">&times;</button>' +
    '<h3 id="qr-title"></h3><img alt=""><p class="muted"></p></div>';
  document.body.appendChild(modal);
  var lastFocus = null;
  var closeModal = function () { modal.hidden = true; if (lastFocus && lastFocus.focus) lastFocus.focus(); };
  document.addEventListener("click", function (e) {
    var z = e.target.closest ? e.target.closest("[data-zoom]") : null;
    if (z) {
      lastFocus = z;
      $(".modal-card", modal).classList.add("zoom");
      $("#qr-title", modal).textContent = z.getAttribute("alt") || "";
      var zi = $("img", modal); zi.src = z.getAttribute("data-zoom"); zi.alt = z.getAttribute("alt") || "";
      $("p", modal).textContent = "";
      modal.hidden = false;
      $(".modal-x", modal).focus();
      return;
    }
    var b = e.target.closest ? e.target.closest("[data-qr]") : null;
    if (b) {
      $(".modal-card", modal).classList.remove("zoom");
      var c = (S.contacts || [])[parseInt(b.getAttribute("data-qr"), 10)];
      if (!c || !c.qr) return;
      lastFocus = b;
      $("#qr-title", modal).textContent = UI.qrTitle(c.label);
      var im = $("img", modal); im.src = c.qr; im.alt = UI.qrTitle(c.label);
      $("p", modal).textContent = UI.qrHint;
      modal.hidden = false;
      $(".modal-x", modal).focus();
      return;
    }
    if (e.target === modal || (e.target.closest && e.target.closest(".modal-x"))) closeModal();
  });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !modal.hidden) closeModal(); });

  /* ---------- Trang Plan vàng: các tab khung giờ ---------- */
  var tabs = $("#tabs"), shot = $("#shot");
  if (tabs && shot) {
    var ch = S.planCharts || [];
    if (ch.length) {
      var pick = function (i) {
        shot.src = ch[i].src; shot.alt = "Biểu đồ XAU/USD khung " + ch[i].tf;
        $$(".tab", tabs).forEach(function (b, k) { b.setAttribute("aria-selected", k === i ? "true" : "false"); });
      };
      ch.forEach(function (c, i) {
        var b = document.createElement("button");
        b.className = "tab"; b.type = "button"; b.setAttribute("role", "tab"); b.textContent = c.tf;
        b.addEventListener("click", function () { pick(i); });
        tabs.appendChild(b);
      });
      pick(Math.min(2, ch.length - 1));
    } else { tabs.remove(); shot.remove(); }
  }

  /* ---------- Trang giáo trình ---------- */
  var endCta = $("#end-cta-actions");
  if (endCta) {
    endCta.innerHTML = contacts.filter(function (c) { return c.type !== "email"; }).slice(0, 2).map(function (c, i) {
      return openTag(c, "btn " + (i ? "btn-ghost" : "btn-gold"), c.label) + icon(c.type) + " " + esc(c.label) + closeTag(c);
    }).join("") + (communities.length ? '<a class="btn btn-ghost" href="index.html#cong-dong">' + UI.joinComm + "</a>" : "");
  }

  var bar = $("#progress");
  if (bar) {
    var onScroll = function () {
      var h = document.documentElement;
      var p = h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight);
      bar.style.width = Math.min(100, p * 100) + "%";
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }
  var links = $$(".toc a");
  if (links.length && "IntersectionObserver" in window) {
    var map = {};
    links.forEach(function (a) { map[a.getAttribute("href").slice(1)] = a; });
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting) {
          links.forEach(function (a) { a.classList.remove("active"); });
          var a = map[e.target.id];
          if (a) {
            a.classList.add("active");
            if (a.scrollIntoView && window.innerWidth <= 980) { a.scrollIntoView({ inline: "center", block: "nearest" }); }
          }
        }
      });
    }, { rootMargin: "-20% 0px -70% 0px" });
    $$(".article section[id]").forEach(function (s) { io.observe(s); });
  }

  /* ---------- Máy tính khối lượng lệnh ---------- */
  var calc = $("#calc");
  if (calc) {
    var f = function (id) { return parseFloat($("#" + id).value) || 0; };
    var fmt = function (n, d) { return n.toLocaleString("vi-VN", { maximumFractionDigits: d, minimumFractionDigits: d }); };
    var run = function () {
      var bal = f("c-balance"), risk = f("c-risk"), sl = f("c-sl"), pv = f("c-pv");
      var money = bal * risk / 100;
      var lot = (sl > 0 && pv > 0) ? money / (sl * pv) : 0;
      lot = Math.floor(lot * 100) / 100;
      $("#o-money").textContent = "$" + fmt(money, 2);
      $("#o-lot").textContent = fmt(lot, 2) + " lot";
      $("#o-tp").textContent = fmt(sl * 2, 0) + " pip";
    };
    $$("input", calc).forEach(function (i) { i.addEventListener("input", run); });
    run();
  }
})();
