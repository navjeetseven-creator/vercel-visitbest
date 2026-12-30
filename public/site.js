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

  // Pack 755: CounterCrave left contents rail on ALL pages (owner:
  // "sab pages pe kro sidebar"). Server-TOC pages keep their rail; every
  // other page (homepage, search, archives, bus, tools, utility) gets an
  // auto rail from its H2s, falling back to H3s / quick links on thin
  // pages. Only a genuine 404 is excluded.
  (function buildAutoRail() {
    if (document.querySelector('.toc-mobile')) document.body.classList.add('vb-has-toc-mobile');
    if (document.querySelector('.toc-card')) return;
    var h1 = document.querySelector('main h1');
    if (h1 && /\b404\b|page not found|that page moved/i.test(h1.textContent)) return;
    var main = document.querySelector('main#content') || document.querySelector('main');
    if (!main) return;
    function usable(h) {
      return h.textContent.trim().length > 2 && !h.closest('.toc-card,.vb-notes,footer,.site-footer');
    }
    var heads = Array.from(main.querySelectorAll('h2')).filter(usable).slice(0, 18);
    if (heads.length < 3) {
      var extra = Array.from(main.querySelectorAll('h3')).filter(usable);
      heads = heads.concat(extra).slice(0, 18);
    }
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
    var links = heads.map(function (h) { return { href: '#' + h.id, text: h.textContent.trim() }; });
    if (location.pathname === '/') {
      var hero = main.querySelector('.hero');
      if (hero) { if (!hero.id) hero.id = 'explore'; hero.style.scrollMarginTop = '6rem';
        links.unshift({ href: '#explore', text: 'Explore' }); }
      links.push({ href: '/guest-post/', text: 'Get Listed' });
    }
    if (links.length < 3) {
      links = links.concat([
        { href: '/', text: 'Home' },
        { href: '/guest-post/', text: 'Get Listed' },
        { href: '/search/', text: 'Search guides' },
        { href: '/category/business/', text: 'Browse categories' }
      ]).slice(0, 8);
    }
    var aside = document.createElement('aside');
    aside.className = 'toc-card vb-rail-auto';
    aside.innerHTML = '<h2>In this guide</h2><nav aria-label="Table of contents">' + links.map(function () {
      return '<a href="#" data-level="2"></a>';
    }).join('') + '</nav>';
    Array.from(aside.querySelectorAll('a')).forEach(function (a, i) {
      a.setAttribute('href', links[i].href);
      a.textContent = links[i].text;
    });
    // Container: .container child if present; else first real element
    // child (calculator pages start with <style>, then .calc-page);
    // else wrap main's children so the grid has something to lay out.
    var container = main.querySelector(':scope > .container');
    if (!container) {
      var first = Array.from(main.children).filter(function (el) {
        return !/^(STYLE|SCRIPT|LINK)$/.test(el.tagName);
      })[0];
      if (first && main.children.length <= 3) {
        container = first;
      } else {
        container = document.createElement('div');
        container.className = 'container';
        Array.from(main.childNodes).forEach(function (node) { container.appendChild(node); });
        main.appendChild(container);
      }
    }
    container.classList.add('vb-rail-layout');
    container.insertBefore(aside, container.firstChild);
  })();


  // Pack 755: Quick Answer wall-of-bold-names -> framed use-case rows
  // (label chip + name pills), owner screenshot. Presentation only:
  // every name/label from the original paragraph is preserved.
  (function quickAnswerCards() {
    var heads = Array.from(document.querySelectorAll('main h2')).filter(function (h) {
      return /quick answer|verdict|which .* should you (pick|choose)/i.test(h.textContent);
    });
    heads.forEach(function (h) {
      var p = h.nextElementSibling;
      if (!p || p.tagName !== 'P' || p.closest('.vb-quick-card')) return;
      var html = p.innerHTML;
      // Split into sentences keeping <strong> names intact.
      var sentences = html.match(/[^.!?]+[.!?]+/g) || [];
      sentences = sentences.map(function (s) { return s.trim(); }).filter(function (s) { return s.length > 15; });
      if (sentences.length < 2) return;
      var rows = sentences.map(function (s) {
        var tmp = document.createElement('div'); tmp.innerHTML = s;
        var names = Array.from(tmp.querySelectorAll('strong')).map(function (b) { return b.textContent.trim(); }).filter(Boolean);
        var text = tmp.textContent.trim();
        var label = text;
        if (names.length) {
          label = text.slice(0, text.indexOf(names[0])).replace(/\b(start with|use|look at|choose|pick|try|consider|go with|shortlist)\b[:,]?\s*$/i, '').replace(/[:,\s]+$/, '').trim();
        } else {
          label = text.replace(/[.!?]$/, '');
        }
        if (!label) label = 'Best for';
        return { label: label, names: names, text: text };
      });
      if (!rows.some(function (r) { return r.names.length; })) return;
      var card = document.createElement('div');
      card.className = 'vb-quick-card';
      card.innerHTML = '<p class="vb-quick-eyebrow">Quick answer — pick by need</p>' + rows.map(function (r) {
        var pills = r.names.map(function (n) {
          var target = Array.from(document.querySelectorAll('main h3[id], main h2[id]')).find(function (x) {
            return x.textContent.toLowerCase().indexOf(n.toLowerCase().slice(0, 18)) > -1;
          });
          return target
            ? '<a class="vb-name-pill" href="#' + target.id + '"></a>'
            : '<span class="vb-name-pill"></span>';
        }).join('');
        return '<div class="vb-quick-row"><span class="vb-quick-label"></span><span class="vb-quick-names">' + pills + '</span></div>';
      }).join('');
      Array.from(card.querySelectorAll('.vb-quick-row')).forEach(function (row, i) {
        row.querySelector('.vb-quick-label').textContent = rows[i].label;
        Array.from(row.querySelectorAll('.vb-name-pill')).forEach(function (pill, j) { pill.textContent = rows[i].names[j]; });
      });
      p.replaceWith(card);
    });
  })();

  // Pack 755: subtle scroll reveal + hover lift (owner: animation har
  // section me). JS-gated so no-JS/reduced-motion users see everything.
  (function reveal() {
    if (!('IntersectionObserver' in window)) return;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var targets = document.querySelectorAll('.vb-quick-card,.vb-verdict,.vb-note,.vb-choose-card,.vb-good,.vb-watch,main h2,article figure,.category-card,.post-card');
    if (!targets.length) return;
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('vb-in'); io.unobserve(e.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });
    targets.forEach(function (el) { el.classList.add('vb-reveal'); io.observe(el); });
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

/* Pack 756: smart meta bulletin — pipe meta lines -> framed emoji chips */
(function(){
  var ICONS=[[/localit|location|area|based|address|city/i,'📍'],[/focus|special|best for|known for/i,'🎯'],[/founded|established|since|year/i,'📅'],[/rating|rated|stars|review/i,'⭐'],[/price|fee|cost|budget|₹/i,'💰'],[/phone|call|mobile|contact number/i,'📞'],[/website|web|site/i,'🌐'],[/email|mail/i,'✉️'],[/whatsapp/i,'💬'],[/hours|timing|open/i,'🕐'],[/services|treatments|offer/i,'🛎️'],[/strength/i,'💪'],[/watch out|caution|note/i,'⚠️'],[/category|type/i,'🏷️'],[/updated/i,'🗓️'],[/read/i,'⏱️'],[/company|brand|name/i,'🏢'],[/owner|founder/i,'👤'],[/experience/i,'🏆']];
  function icon(label){for(var i=0;i<ICONS.length;i++)if(ICONS[i][0].test(label))return ICONS[i][1];return '📌';}
  function esc(s){return s.replace(/&/g,'&amp;').replace(/</g,'&lt;');}
  function valueHtml(label,value){
    var v=esc(value);
    var email=value.match(/[\w.+-]+@[\w-]+\.[\w.]+/);
    if(email)return '<a href="mailto:'+email[0]+'">'+v+'</a>';
    if(/whatsapp/i.test(label)){var d=value.replace(/\D/g,'');if(d.length>=10)return '<a href="https://wa.me/'+(d.length===10?'91'+d:d)+'" target="_blank" rel="noopener">'+v+'</a>';}
    if(/phone|call|mobile/i.test(label)){var p=value.replace(/[^\d+]/g,'');if(p.replace(/\D/g,'').length>=10)return '<a href="tel:'+p+'">'+v+'</a>';}
    var url=value.match(/(?:https?:\/\/)?(?:www\.)?[\w-]+\.(?:com|in|co\.in|org|net)(?:\/\S*)?/i);
    if(/website|web/i.test(label)&&url)return '<a href="'+(/^https?:/.test(url[0])?url[0]:'https://'+url[0])+'" target="_blank" rel="noopener">'+v+'</a>';
    return v;
  }
  function chip(label,value){
    return '<span class="vb-meta-chip"><span class="vb-meta-emoji" aria-hidden="true">'+icon(label)+'</span><span class="vb-meta-label">'+esc(label)+'</span><span class="vb-meta-value">'+valueHtml(label,value)+'</span></span>';
  }
  function parseSegment(seg){
    seg=seg.trim();if(!seg)return null;
    var m=seg.match(/^([^:]{2,28}):\s*(.+)$/);
    if(m)return{label:m[1].trim(),value:m[2].trim()};
    m=seg.match(/^(Founded|Established|Since)\s+(.+)$/i);
    if(m)return{label:m[1],value:m[2].trim()};
    return{label:'Info',value:seg};
  }
  /* 1) p.vb-meta + any plain pipe meta paragraph in article */
  document.querySelectorAll('main p.vb-meta, main .prose p, main article p').forEach(function(p){
    if(p.closest('.poll,.debate,[class*=poll],[class*=debate],table,nav,footer,.vb-note,.vb-quick-card'))return;
    var text=p.textContent.trim();
    var isMeta=p.classList.contains('vb-meta');
    if(!isMeta&&!(text.indexOf(' | ')>=0&&/^[A-Z][^:]{1,28}:/.test(text)&&text.length<320))return;
    var segs=text.split(/\s*\|\s*/).map(parseSegment).filter(Boolean);
    if(segs.length<2&&!isMeta)return;
    var box=document.createElement('div');box.className='vb-meta-chips';box.setAttribute('aria-label','Quick facts');
    box.innerHTML=segs.map(function(s){return chip(s.label,s.value);}).join('');
    p.replaceWith(box);
  });
  /* 2) article-meta (Updated / read time) -> chips */
  document.querySelectorAll('.article-meta').forEach(function(el){
    var items=Array.from(el.querySelectorAll('span')).map(function(s){return s.textContent.trim();}).filter(Boolean);
    if(!items.length)return;
    el.classList.add('vb-meta-chips');
    el.innerHTML=items.map(function(t){
      var m=t.match(/^(Updated)\s+(.+)$/i);if(m)return chip(m[1],m[2]);
      m=t.match(/^(.+?)\s+(min read)$/i);if(m)return chip('Read',m[1]+' '+m[2]);
      return chip('Info',t);
    }).join('');
  });
  /* 3) Highlights / Full details / GOOD-WATCH label bullets -> emoji + bold label */
  document.querySelectorAll('.vb-good li, .vb-watch li, main h4 + ul li').forEach(function(li){
    if(li.querySelector('.vb-meta-emoji'))return;
    var strong=li.querySelector('strong');
    var label=strong?strong.textContent.replace(/:$/,'').trim():'';
    if(!label){var m=li.textContent.trim().match(/^([^:]{2,28}):/);if(m)label=m[1].trim();}
    if(!label||label.length>28)return;
    var s=document.createElement('span');s.className='vb-meta-emoji';s.setAttribute('aria-hidden','true');s.textContent=icon(label)+' ';
    li.insertBefore(s,li.firstChild);li.classList.add('vb-meta-bullet');
  });
  /* 4) detail-table label cells -> emoji prefix */
  document.querySelectorAll('table.vb-detail-table tr').forEach(function(r){
    var c=r.querySelectorAll('td,th');if(c.length!==2||c[0].querySelector('.vb-meta-emoji'))return;
    var label=c[0].textContent.trim();if(!label||label.length>32)return;
    var s=document.createElement('span');s.className='vb-meta-emoji';s.setAttribute('aria-hidden','true');s.textContent=icon(label)+' ';
    c[0].insertBefore(s,c[0].firstChild);
  });
})();
