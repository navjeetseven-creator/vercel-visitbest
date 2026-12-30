(function () {
  const menuButton = document.querySelector('[data-menu-toggle]');
  const nav = document.querySelector('[data-primary-nav]');
  if (menuButton && nav) {
    menuButton.addEventListener('click', function () {
      const open = nav.classList.toggle('is-open');
      document.body.classList.toggle('nav-open', open);
      menuButton.setAttribute('aria-expanded', String(open));
    });
  }

// Pack 753: repair server rail when malformed article body HTML (stray
  // </section>/extra </div> in old posts) closes .article-layout early and
  // leaves aside.toc-card as a sibling below the article (Kochi event guide).
  (function repairServerRail() {
    var layout = document.querySelector('.article-layout');
    var aside = document.querySelector('aside.toc-card');
    if (!layout || !aside || layout.contains(aside)) return;
    var article = layout.querySelector(':scope > article');
    // Move stray siblings between layout and aside (closing CTA, ad outro,
    // related guides) back inside the article so they keep article width.
    if (article) {
      var node = layout.nextElementSibling;
      while (node && node !== aside) {
        var next = node.nextElementSibling;
        article.appendChild(node);
        node = next;
      }
    }
    layout.appendChild(aside);
  })();

  // Pack 751: auto left contents rail for pages without a server TOC
  // (reality/poll, category archives, hubs). Homepage/search skipped.
  (function buildAutoRail() {
    if (document.querySelector('.toc-card')) return;
    var path = location.pathname;
    if (path === '/' || path.indexOf('/search') === 0) return;
    var main = document.querySelector('main#content') || document.querySelector('main');
    if (!main) return;
    var heads = Array.from(main.querySelectorAll('h2')).filter(function (h) {
      return h.textContent.trim().length > 2 && !h.closest('.toc-card,.vb-notes,footer');
    }).slice(0, 18);
    if (heads.length < 3) return;
    var used = {};
    heads.forEach(function (h, i) {
      if (!h.id) {
        var slug = h.textContent.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 60) || ('section-' + i);
        var base = slug, n = 2;
        while (used[slug] || document.getElementById(slug)) { slug = base + '-' + n; n += 1; }
        h.id = slug;
      }
      used[h.id] = 1;
      h.style.scrollMarginTop = '6rem';
    });
    var aside = document.createElement('aside');
    aside.className = 'toc-card vb-rail-auto';
    aside.innerHTML = '<h2>In this guide</h2><nav aria-label="Table of contents">' + heads.map(function (h) {
      return '<a href="#' + h.id + '" data-level="2"></a>';
    }).join('') + '</nav>';
    Array.from(aside.querySelectorAll('a')).forEach(function (a, i) { a.textContent = heads[i].textContent.trim(); });
    var container = main.querySelector(':scope > .container') || main.firstElementChild;
    if (!container) return;
    container.classList.add('vb-rail-layout');
    container.insertBefore(aside, container.firstChild);
  })();

  const headings = Array.from(document.querySelectorAll('main h2[id], main h3[id]')).filter(function (h) { return !h.closest('.toc-card'); });
  const tocLinks = new Map(Array.from(document.querySelectorAll('.toc-card a[href^="#"]')).map(function (link) {
    return [link.getAttribute('href').slice(1), link];
  }));
  if (headings.length && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        tocLinks.forEach(function (link) { link.classList.remove('is-active'); link.removeAttribute('aria-current'); });
        const active = tocLinks.get(entry.target.id);
        if (active) { active.classList.add('is-active'); active.setAttribute('aria-current', 'location'); }
      });
    }, { rootMargin: '-18% 0px -70% 0px', threshold: 0 });
    headings.forEach(function (heading) { observer.observe(heading); });
  }

  document.querySelectorAll('.toc-card a').forEach(function (link) {
    link.addEventListener('click', function () {
      const target = document.getElementById(link.getAttribute('href').slice(1));
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  document.querySelectorAll('.toc-mobile a').forEach(function (link) {
    link.addEventListener('click', function () {
      const box = link.closest('details.toc-mobile');
      if (box) box.removeAttribute('open');
    });
  });

  const filter = document.querySelector('[data-directory-filter]');
  if (filter) {
    const cards = Array.from(document.querySelectorAll('[data-directory-card]'));
    const count = document.querySelector('[data-directory-count]');
    filter.addEventListener('input', function () {
      const term = filter.value.trim().toLowerCase();
      let visible = 0;
      cards.forEach(function (card) {
        const match = !term || card.textContent.toLowerCase().includes(term);
        card.hidden = !match;
        if (match) visible += 1;
      });
      if (count) count.textContent = visible + ' shown';
    });
  }

  const searchForm = document.getElementById('search-form');
  if (searchForm) {
    const input = document.getElementById('search-query');
    const count = document.getElementById('search-count');
    const results = document.getElementById('search-results');
    const index = Array.isArray(window.__VISITBEST_SEARCH__) ? window.__VISITBEST_SEARCH__ : [];
    const params = new URLSearchParams(window.location.search);
    const renderResults = function (value) {
      const term = value.trim().toLowerCase();
      const tokens = term.split(/\s+/).filter(Boolean);
      const matches = term ? index.filter(function (item) {
        const haystack = [item.title, item.summary, item.category, item.href].join(' ').toLowerCase();
        return haystack.includes(term) || tokens.every(function (token) { return haystack.includes(token); });
      }).slice(0, 80) : index.slice(0, 12);
      if (count) count.textContent = term ? (matches.length + ' result' + (matches.length === 1 ? '' : 's')) : 'Showing the latest 12 guides';
      if (!results) return;
      results.replaceChildren();
      if (!matches.length) {
        const empty = document.createElement('p');
        empty.className = 'takeaway';
        empty.textContent = 'No matching guides yet. Try a broader phrase or browse the categories.';
        results.appendChild(empty);
        return;
      }
      matches.forEach(function (item) {
        const article = document.createElement('article');
        article.className = 'search-result';
        const link = document.createElement('a');
        link.href = item.href;
        const heading = document.createElement('h2');
        heading.textContent = item.title || 'VisitBest guide';
        const meta = document.createElement('p');
        meta.className = 'search-result-meta';
        meta.textContent = item.category || 'Guide';
        const summary = document.createElement('p');
        summary.textContent = item.summary || 'Explore this VisitBest guide.';
        link.append(heading, meta, summary);
        article.appendChild(link);
        results.appendChild(article);
      });
    };
    if (input) {
      input.value = params.get('q') || '';
      input.addEventListener('input', function () { renderResults(input.value); });
    }
    searchForm.addEventListener('submit', function (event) {
      event.preventDefault();
      const value = input ? input.value.trim() : '';
      const next = value ? '/search/?q=' + encodeURIComponent(value) : '/search/';
      window.history.replaceState({}, '', next);
      renderResults(value);
    });
    renderResults(input ? input.value : '');
  }

  const backTop = document.querySelector('[data-back-top]');
  if (backTop) {
    window.addEventListener('scroll', function () { backTop.classList.toggle('is-visible', window.scrollY > 520); }, { passive: true });
    backTop.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: 'smooth' }); });
  }

  document.querySelectorAll('a[href^="#"]').forEach(function (link) {
    if (link.closest('.toc-card')) return;
    link.addEventListener('click', function (event) {
      const target = document.getElementById(link.getAttribute('href').slice(1));
      if (target) { event.preventDefault(); target.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
    });
  });
})();

/* Pack 746 header mega-menu behaviour (owner-approved 30 Dec 2026).
   Generated pages carry the menu markup from build.mjs; older static pages
   with the previous header get the same menu injected here so the header is
   consistent sitewide. */
(function () {
  var MENU_HTML = null; /* filled below for static-page fallback */
  function buildMenu() {
    var groups = [
      ["Reality Shows", "/bigg-boss-20-guide/", [["/bigg-boss-20-guide/","Bigg Boss 20"],["/bigg-boss-20-voting/","BB20 Voting & Polls"],["/bigg-boss-20-contestants/","BB20 Contestants"],["/pinoy-big-brother-collab-3-voting-tally/","Pinoy Big Brother"],["/big-brother-vip-kosova-5-voting-tally/","Big Brother Global"],["/american-idol-25-voting/","American Idol"],["/category/entertainment/","Entertainment"]]],
      ["Education", "/education/", [["/education/","Education Hub"],["/education/schools/","Top Schools"],["/education/universities/","Universities"],["/education/medical-colleges/","Medical Colleges"],["/category/education/","Education Guides"]]],
      ["Pharma", "/best-pharma-companies-in-india/", [["/best-pharma-companies-in-india/","Best Pharma Companies"],["/business-category/pharmaceutical-company/","Pharmaceutical Companies"],["/business-category/pharmaceutical-manufacturers/","Manufacturers"],["/business-category/pharmaceutical-dealers/","Dealers & Distributors"],["/business-category/pharmaceutical-consultants/","Consultants"],["/business-category/pharmaceutical-packaging-solutions/","Packaging"],["/business-category/pharmacy-institutes/","Pharmacy Institutes"],["/business-category/ayurvedic-medicine-manufacturers/","Ayurvedic"],["/business-category/biotechnology-companies/","Biotech"],["/business-category/nutraceutical-manufacturing-company/","Nutraceutical"],["/business-category/cosmetic-manufacturer/","Cosmetics"],["/business-category/chemical-dealers/","Chemical Dealers"],["/business-category/lab-instruments-supplies/","Lab Instruments"]], " sub-menu--wide"],
      ["Technology", "/category/technology/", [["/category/technology/","Technology Guides"],["/business-category/software-company/","Software Companies"],["/business-category/digital-health/","Digital Health"],["/business-category/medical-technology-company/","Medical Technology"],["/category/brands/","Brands"],["/category/corporates/","Corporates"]]],
      ["Lifestyle", "/category/lifestyle/", [["/category/travel/","Travel"],["/bus-time-table/","Bus Time Table"],["/category/sports/","Sports"],["/category/lifestyle/","Lifestyle"],["/category/actress/","Celebrity & Cinema"],["/category/nature/","Nature"],["/category/science/","Science"]]]
    ];
    var megaCols = [
      ["Digital & IT", [["/best-digital-marketing-and-it-companies/","Digital Marketing"],["/best-seo-companies-in-india/","SEO Companies"],["/best-digital-marketing-agency-in-india/","Digital Agencies in India"],["/business-category/software-company/","Software Companies"]]],
      ["Events & Wedding", [["/event-management-companies-in-india/","Event Management"],["/wedding-planners-in-delhi/","Wedding Planners Delhi"],["/best-wedding-venues-in-chandigarh/","Wedding Venues"],["/best-wedding-photographers-in-chandigarh/","Wedding Photographers"]]],
      ["Health & Wellness", [["/best-dental-clinic-in-chandigarh/","Dental Clinics"],["/best-hospitals-in-india/","Hospitals"],["/tag/spa/","Spa & Wellness"],["/astrologers-in-india/","Astrologers"]]],
      ["Directory", [["/business/","All Businesses"],["/category/business/","Business Categories"],["/guest-post/","Guest Post"],["/advertise-with-us/","Advertise With Us"]]]
    ];
    var moreCols = [["VisitBest", [["/about/","About"],["/contact-us/","Contact Us"],["/guest-post/","Guest Post"],["/write-for-us/","Write for Us"],["/advertise-with-us/","Advertise With Us"],["/search/","Search"]]]];
    function id(label) { return "nav-" + label.toLowerCase().replace(/[^a-z0-9]+/g, "-"); }
    function links(items) { return items.map(function (i) { return '<li><a href="' + i[0] + '">' + i[1] + "</a></li>"; }).join(""); }
    function group(label, href, items, cls) {
      return '<li class="nav-item has-sub"><a class="nav-top" href="' + href + '">' + label + '</a><button class="nav-caret" type="button" data-nav-toggle aria-expanded="false" aria-controls="' + id(label) + '" aria-label="' + label + ' menu"><span class="caret" aria-hidden="true"></span></button><ul class="sub-menu' + (cls || "") + '" id="' + id(label) + '">' + links(items) + "</ul></li>";
    }
    function mega(label, href, cols, cls) {
      return '<li class="nav-item has-sub has-mega"><a class="nav-top" href="' + href + '">' + label + '</a><button class="nav-caret" type="button" data-nav-toggle aria-expanded="false" aria-controls="' + id(label) + '" aria-label="' + label + ' menu"><span class="caret" aria-hidden="true"></span></button><div class="sub-menu' + (cls || " sub-menu--mega") + '" id="' + id(label) + '">' + cols.map(function (c) { return '<div class="mega-col"><span class="mega-heading">' + c[0] + "</span><ul>" + links(c[1]) + "</ul></div>"; }).join("") + "</div></li>";
    }
    return group(groups[0][0], groups[0][1], groups[0][2]) +
      group(groups[1][0], groups[1][1], groups[1][2]) +
      mega("Businesses", "/business/", megaCols) +
      group(groups[2][0], groups[2][1], groups[2][2], groups[2][3]) +
      group(groups[3][0], groups[3][1], groups[3][2]) +
      group(groups[4][0], groups[4][1], groups[4][2]) +
      mega("More", "/about/", moreCols, " sub-menu--mega sub-menu--more");
  }

  var nav = document.querySelector("[data-primary-nav]");
  if (nav && !nav.querySelector('[data-vb-menu="746"]')) {
    nav.innerHTML = '<ul class="nav-list" data-vb-menu="746">' + buildMenu() + "</ul>";
  }
  var headerInner = document.querySelector(".header-inner");
  if (headerInner && !headerInner.querySelector("[data-search-toggle]")) {
    var form = headerInner.querySelector(".header-search");
    if (form) {
      form.id = form.id || "header-search";
      var btn = document.createElement("button");
      btn.className = "header-search-toggle";
      btn.type = "button";
      btn.setAttribute("data-search-toggle", "");
      btn.setAttribute("aria-expanded", "false");
      btn.setAttribute("aria-controls", form.id);
      btn.setAttribute("aria-label", "Search");
      btn.innerHTML = '<span aria-hidden="true">⌕</span>';
      form.parentNode.insertBefore(btn, form);
    }
    if (!headerInner.querySelector(".header-cta")) {
      var cta = document.createElement("a");
      cta.className = "button button-primary header-cta";
      cta.href = "/guest-post/";
      cta.textContent = "Get Listed";
      headerInner.appendChild(cta);
    }
  }

  function closeAll(except) {
    document.querySelectorAll(".nav-item.is-open").forEach(function (item) {
      if (item === except) return;
      item.classList.remove("is-open");
      var t = item.querySelector("[data-nav-toggle]");
      if (t) t.setAttribute("aria-expanded", "false");
    });
  }
  document.querySelectorAll("[data-nav-toggle]").forEach(function (toggle) {
    toggle.addEventListener("click", function (event) {
      event.stopPropagation();
      var item = toggle.closest(".nav-item");
      var open = item.classList.contains("is-open");
      closeAll(item);
      item.classList.toggle("is-open", !open);
      toggle.setAttribute("aria-expanded", String(!open));
    });
  });
  document.addEventListener("click", function (event) {
    if (!event.target.closest(".nav-item")) closeAll(null);
    var searchForm = document.getElementById("header-search");
    if (searchForm && searchForm.classList.contains("is-open") &&
        !event.target.closest("#header-search") && !event.target.closest("[data-search-toggle]")) {
      searchForm.classList.remove("is-open");
      var st = document.querySelector("[data-search-toggle]");
      if (st) st.setAttribute("aria-expanded", "false");
    }
  });
  document.addEventListener("keydown", function (event) {
    if (event.key !== "Escape") return;
    closeAll(null);
    var searchForm = document.getElementById("header-search");
    if (searchForm) searchForm.classList.remove("is-open");
    var st = document.querySelector("[data-search-toggle]");
    if (st) st.setAttribute("aria-expanded", "false");
  });
  var searchToggle = document.querySelector("[data-search-toggle]");
  if (searchToggle) {
    searchToggle.addEventListener("click", function () {
      var searchForm = document.getElementById("header-search");
      if (!searchForm) return;
      var open = searchForm.classList.toggle("is-open");
      searchToggle.setAttribute("aria-expanded", String(open));
      if (open) {
        var input = searchForm.querySelector('input[name="q"]');
        if (input) input.focus();
      }
    });
  }
})();

/* Pack 754: mark 2-column label/value tables as detail tables */
(function(){document.querySelectorAll("table:not(.vb710-table)").forEach(function(t){
  var rows=t.querySelectorAll("tr");if(rows.length<3)return;
  var ok=0;rows.forEach(function(r){var c=r.querySelectorAll("td,th");if(c.length===2&&c[0].querySelector("strong"))ok++;});
  if(ok>=Math.ceil(rows.length*0.7))t.classList.add("vb-detail-table");
});})();

/* Pack 754: frame listing/section images with caption band (no text over image) */
(function(){
  document.querySelectorAll(".prose img, .brand-block img, .article-card img").forEach(function(img){
    if(img.closest("figure,.vb-frame,.vb-listing-media,.card-media,header,nav,button,[data-vote]"))return;
    if(img.closest(".poll,.debate,[class*=poll],[class*=debate]"))return;
    var w=img.getAttribute("width");if(w&&parseInt(w,10)<80)return;
    var fig=document.createElement("figure");fig.className="vb-frame";
    img.parentNode.insertBefore(fig,img);fig.appendChild(img);
    var alt=(img.getAttribute("alt")||"").trim();
    if(alt&&!/logo/i.test(alt)){var cap=document.createElement("figcaption");cap.className="vb-pictured";cap.textContent="Pictured: "+alt;fig.appendChild(cap);}
  });
})();
