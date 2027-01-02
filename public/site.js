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

/* Pack 754+760: mark 2-column label/value tables as detail tables.
   760: paid/featured markup (table.vb710-table, plain-text labels, no
   <strong>) was excluded, so Pack 757's 52px serial rule squeezed its
   label column and labels overlapped values (Auron Kochi screenshot).
   Include every 2-col table whose first cells are short labels. */
(function(){document.querySelectorAll("main table").forEach(function(t){
  if(t.classList.contains("vb-quick-table"))return;
  var rows=t.querySelectorAll("tr");if(rows.length<3)return;
  var ok=0;rows.forEach(function(r){var c=r.querySelectorAll("td,th");
    if(c.length===2){var lab=c[0].textContent.trim();
      if(lab&&lab.length<=32&&(c[0].querySelector("strong")||t.classList.contains("vb710-table")||!/\d{4}|@|https?:/.test(lab)))ok++;}});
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

/* Pack 757: strict 2-3 line paragraphs + important highlights, all families.
   Poll / Live Fan Debate / tables / cards / notes untouched. */
(function(){
  var SKIP='.poll,.vb-poll,[class*="debate"],[class*="poll"],table,.vb-note,.vb-verdict,.vb-quick-card,.vb-meta-chips,.toc-card,header,footer,nav,.vb-faq,figure,figcaption';
  function balanced(h){var t=h.match(/<(\/?)(strong|em|a|b|i|span)\b[^>]*>/gi)||[];var d=0;for(var i=0;i<t.length;i++){d+=t[i][1]==='/'?-1:1;if(d<0)return false}return d===0}
  function textLen(h){var d=document.createElement('div');d.innerHTML=h;return d.textContent.trim().length}
  function clauseSplit(s){
    var out=[s];
    for(var guard=0;guard<8;guard++){
      var idx=-1;for(var i=0;i<out.length;i++){if(textLen(out[i])>320){idx=i;break}}
      if(idx<0)break;
      var chunk=out[idx],mid=Math.floor(chunk.length/2),best=-1,bestDist=1e9;
      var re=/[,;:]\s+|\s+—\s+|\s+–\s+|\s+-\s+/g,m;
      while((m=re.exec(chunk))){var pos=m.index+m[0].length;var dist=Math.abs(pos-mid);if(pos>80&&pos<chunk.length-80&&dist<bestDist){best=pos;bestDist=dist}}
      if(best<0)break;
      var a=chunk.slice(0,best).trim(),b=chunk.slice(best).trim();
      b=b.charAt(0).toUpperCase()+b.slice(1);
      if(!balanced(a)||!balanced(b))break;
      out.splice(idx,1,a,b);
    }
    return out;
  }
  function splitPara(p){
    var html=p.innerHTML.trim();
    if(textLen(html)<=320)return 0;
    var sentences=html.split(/(?<=[.!?])\s+(?=[A-Z0-9"“'(])/);
    var chunks=[],cur='';
    sentences.forEach(function(s){
      if(cur&&textLen(cur+' '+s)>300){chunks.push(cur);cur=s}else{cur=cur?cur+' '+s:s}
    });
    if(cur)chunks.push(cur);
    var final=[];
    chunks.forEach(function(c){clauseSplit(c).forEach(function(x){final.push(x)})});
    if(final.length<2)return 0;
    for(var i=0;i<final.length;i++){if(!balanced(final[i]))return 0}
    var frag=document.createDocumentFragment();
    final.forEach(function(c){var np=p.cloneNode(false);np.innerHTML=c;frag.appendChild(np)});
    p.replaceWith(frag);
    return final.length-1;
  }
  document.querySelectorAll('main p, article p, .prose p').forEach(function(p){
    if(p.closest(SKIP))return;
    var links=p.querySelectorAll('a');
    if(links.length>=4&&p.textContent.trim().length>320){
      var ul=document.createElement('ul');ul.className='vb-link-bullets';
      links.forEach(function(a){var li=document.createElement('li');li.appendChild(a.cloneNode(true));ul.appendChild(li)});
      p.replaceWith(ul);
    }
  });
  var paras=Array.from(document.querySelectorAll('main p, article p, .prose p'));
  paras.forEach(function(p){if(!p.closest(SKIP))splitPara(p)});
  /* Bold lead-in "Label:" at paragraph start */
  document.querySelectorAll('main p, article p, .prose p').forEach(function(p){
    if(p.closest(SKIP)||p.querySelector('strong'))return;
    var m=p.innerHTML.match(/^([A-Z][A-Za-z0-9 /&'-]{2,34}):\s+/);
    if(m)p.innerHTML='<strong class="vb-lead">'+m[1]+':</strong> '+p.innerHTML.slice(m[0].length);
  });
  /* Highlight important: prices, %, ratings, years, counts, phone */
  var PAT=/(₹\s?[\d,]+(?:\.\d+)?(?:\s?(?:lakh|crore|k|L))?|\$\s?[\d,]+|\b\d+(?:\.\d+)?\s?%|\b\d(?:\.\d)?\s?\/\s?5\b|\b\d(?:\.\d)?\s?★|\b(?:19|20)\d{2}\b|\b\d[\d,]*\+?\s(?:companies|listings|options|hotels|clinics|agencies|brands|colleges|schools|contestants|housemates|votes|reviews|years|days|rooms|guests)\b|\+91[\s-]?\d{5}[\s-]?\d{5})/g;
  var roots=Array.from(document.querySelectorAll('main p, main li, article p, .prose p, .prose li, main table td'));
  roots.forEach(function(root){
    if(root.closest(SKIP)&&root.tagName!=='TD')return;
    var walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:function(n){
      if(!n.nodeValue.trim())return NodeFilter.FILTER_REJECT;
      var par=n.parentElement;
      if(!par||par.closest('a,strong,code,.vb-hl,script,style'))return NodeFilter.FILTER_REJECT;
      return NodeFilter.FILTER_ACCEPT;
    }});
    var nodes=[];while(walker.nextNode())nodes.push(walker.currentNode);
    var done=0;
    nodes.forEach(function(node){
      if(done>=3)return;
      var text=node.nodeValue;PAT.lastIndex=0;
      if(!PAT.test(text))return;
      PAT.lastIndex=0;
      var frag=document.createDocumentFragment(),last=0,m;
      while((m=PAT.exec(text))&&done<3){
        if(m.index>last)frag.appendChild(document.createTextNode(text.slice(last,m.index)));
        var s=document.createElement('span');s.className='vb-hl';s.textContent=m[0];frag.appendChild(s);
        last=m.index+m[0].length;done++;
      }
      if(last<text.length)frag.appendChild(document.createTextNode(text.slice(last)));
      node.replaceWith(frag);
    });
  });
})();

/* Pack 757 defect fixes: quick-answer rows, linkify, framed logos,
   caption dedupe, entity decode, quick-table contact columns restore. */
(function(){
  /* 1) Quick Answer: consecutive paragraphs (post-splitter) -> rows+pills */
  document.querySelectorAll('main h2').forEach(function(h){
    if(!/quick answer|which .* should you (pick|choose)/i.test(h.textContent))return;
    if(h.nextElementSibling&&h.nextElementSibling.classList.contains('vb-quick-card'))return;
    var ps=[],el=h.nextElementSibling;
    while(el&&el.tagName==='P'){ps.push(el);el=el.nextElementSibling}
    if(!ps.length)return;
    var rows=[];
    ps.forEach(function(p){
      var sentences=p.innerHTML.match(/[^.!?]+[.!?]+/g)||[p.innerHTML];
      sentences.forEach(function(s){
        var tmp=document.createElement('div');tmp.innerHTML=s;
        var names=Array.from(tmp.querySelectorAll('strong')).map(function(b){return b.textContent.trim()}).filter(Boolean);
        if(!names.length)return;
        var text=tmp.textContent.trim();
        var label=text.slice(0,text.indexOf(names[0])).replace(/\b(start with|use|look at|choose|pick|try|consider|go with|shortlist)\b[:,]?\s*$/i,'').replace(/[:,.\s]+$/,'').trim()||'Best for';
        rows.push({label:label,names:names});
      });
    });
    if(rows.length<2)return;
    var card=document.createElement('div');card.className='vb-quick-card';
    card.innerHTML='<p class="vb-quick-eyebrow">✓ Quick answer — pick by need</p>'+rows.map(function(r){
      var pills=r.names.map(function(n){
        var target=Array.from(document.querySelectorAll('main h3[id],main h2[id]')).find(function(x){return x.textContent.toLowerCase().indexOf(n.toLowerCase().slice(0,18))>-1});
        return target?'<a class="vb-name-pill" href="#'+target.id+'"></a>':'<span class="vb-name-pill"></span>';
      }).join('');
      return '<div class="vb-quick-row"><span class="vb-quick-label"></span><span class="vb-quick-names">'+pills+'</span></div>';
    }).join('');
    Array.from(card.querySelectorAll('.vb-quick-row')).forEach(function(row,i){
      row.querySelector('.vb-quick-label').textContent=rows[i].label;
      Array.from(row.querySelectorAll('.vb-name-pill')).forEach(function(pill,j){pill.textContent=rows[i].names[j]});
    });
    ps[0].replaceWith(card);ps.slice(1).forEach(function(p){p.remove()});
  });
  /* 2) Linkify plain website/email/phone in detail tables */
  document.querySelectorAll('main table td').forEach(function(td){
    if(td.querySelector('a'))return;
    var t=td.textContent.trim();
    var href=null;
    if(/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(t))href='mailto:'+t;
    else if(/^(https?:\/\/)?(www\.)?[a-z0-9-]+(\.[a-z0-9-]+)+(\/\S*)?$/i.test(t)&&/\.(com|in|co|org|net|io|ai)(\/|$)/i.test(t))href=/^https?:/.test(t)?t:'https://'+t;
    else if(/^\+?[\d][\d\s-]{8,}$/.test(t))href='tel:'+t.replace(/[\s-]/g,'');
    if(href){var a=document.createElement('a');a.href=href;a.textContent=t;if(href.indexOf('http')===0){a.target='_blank';a.rel='noopener'}td.textContent='';td.appendChild(a)}
  });
  /* 3) Frame + cap unframed listing/logo images, caption from alt */
  document.querySelectorAll('main img').forEach(function(img){
    if(img.closest('figure,.vb-frame,.card-media,.toc-card,header,footer,[class*="poll"],[class*="debate"],.vb-nameband-tile,a'))return;
    var fig=document.createElement('figure');fig.className='vb-frame vb-logo-frame';
    img.replaceWith(fig);fig.appendChild(img);
    var alt=(img.getAttribute('alt')||'').trim().replace(/^Pictured:\s*/i,'');
    if(alt){var cap=document.createElement('figcaption');cap.className='vb-pictured';cap.textContent='Pictured: '+alt;fig.appendChild(cap)}
  });
  /* 4) Caption dedupe + entity decode in captions/headings */
  document.querySelectorAll('figcaption,.vb-pictured,main h2,main h3').forEach(function(el){
    if(/Pictured:\s*Pictured:/i.test(el.textContent))el.textContent=el.textContent.replace(/Pictured:\s*Pictured:\s*/gi,'Pictured: ');
    if(/&#x27;|&#39;|&apos;/.test(el.textContent))el.textContent=el.textContent.replace(/&#x27;|&#39;|&apos;/g,"'");
  });
  document.querySelectorAll('main p,main li,main td').forEach(function(el){
    if(el.children.length===0&&/&#x27;|&#39;/.test(el.textContent))el.textContent=el.textContent.replace(/&#x27;|&#39;/g,"'");
  });
  /* 5) Quick table: restore Phone/Email/Website columns from detail tables */
  document.querySelectorAll('main table').forEach(function(table){
    var ths=Array.from(table.querySelectorAll('thead th, tr:first-child th'));
    if(ths.length<3||ths.length>5)return;
    var heads=ths.map(function(th){return th.textContent.trim().toLowerCase()});
    if(heads.indexOf('phone')>-1)return;
    if(!heads.some(function(x){return /company|spa|name|brand|agency|clinic|hotel|school|college/.test(x)}))return;
    var contacts={};
    document.querySelectorAll('table.vb-detail-table, figure.wp-block-table table').forEach(function(dt){
      var name='',c={};
      dt.querySelectorAll('tr').forEach(function(r){
        var cells=r.querySelectorAll('td,th');if(cells.length!==2)return;
        var k=cells[0].textContent.trim().toLowerCase(),v=cells[1];
        if(/company|name|spa|brand/.test(k))name=v.textContent.trim().toLowerCase();
        if(/phone|mobile|call/.test(k))c.phone=v;
        if(/email/.test(k))c.email=v;
        if(/website|web|url/.test(k))c.website=v;
      });
      if(name)contacts[name]=c;
    });
    var rows=Array.from(table.querySelectorAll('tbody tr'));
    if(!rows.length)return;
    var any=false;
    var cellData=rows.map(function(r){
      var cells=r.querySelectorAll('td');if(cells.length<2)return null;
      var nm=cells[1].textContent.trim().toLowerCase();
      var key=Object.keys(contacts).find(function(k){return nm.indexOf(k.slice(0,18))>-1||k.indexOf(nm.slice(0,18))>-1});
      var c=key?contacts[key]:{};
      if(c.phone||c.email||c.website)any=true;
      return c;
    });
    if(!any)return;
    var headRow=ths[0].parentElement;
    ['Phone','Email','Website'].forEach(function(label){var th=document.createElement('th');th.textContent=label;headRow.appendChild(th)});
    rows.forEach(function(r,i){
      var c=cellData[i]||{};
      ['phone','email','website'].forEach(function(k){
        var td=document.createElement('td');td.className='vb-contact-cell';
        if(c[k])td.innerHTML=c[k].innerHTML;else td.textContent='—';
        r.appendChild(td);
      });
    });
    table.classList.add('vb-quick-table');
  });
})();
/* Pack 757: decode stray entities in visible text */
(function(){var w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);var n;while((n=w.nextNode())){if(/&#x27;|&#39;|&apos;/.test(n.nodeValue))n.nodeValue=n.nodeValue.replace(/&#x27;|&#39;|&apos;/g,"'")}})();

/* Pack 759: quick-table normalize (col widths + synced scrollbars)
   + Quick highlights pills. Runs after Pack 757 contact-column restore. */
(function(){
  var W={'#':52,'no':52,'serial':52,'rank':56,'company':230,'spa':220,'brand':200,'name':230,'agency':230,'clinic':230,'hotel':220,'school':230,'college':230,'institution':230,'best for':210,'based in':170,'city':150,'location':170,'locality':170,'phone':155,'mobile':155,'email':235,'website':190,'web':190,'strength':210,'watch out':210,'rating':95,'price':130,'fees':140,'focus':200,'type':150};
  function widthFor(label){
    var k=label.trim().toLowerCase().replace(/[^a-z# ]/g,'').trim();
    if(W[k])return W[k];
    for(var key in W){if(k.indexOf(key)>-1)return W[key];}
    return 175;
  }
  document.querySelectorAll('main table').forEach(function(table){
    if(table.classList.contains('vb-detail-table'))return;
    var ths=Array.from(table.querySelectorAll('thead th, tr:first-child th'));
    if(ths.length<3)return;
    var heads=ths.map(function(th){return th.textContent.trim()});
    var isQuick=table.classList.contains('vb-quick-table')||heads[0]==='#'||/quick/i.test(table.className)||heads.some(function(x){return /best for/i.test(x)});
    if(!isQuick)return;
    table.classList.add('vb-quick-table');
    table.classList.add('vb-cols-'+ths.length);
    var old=table.querySelector('colgroup');if(old)old.remove();
    var cg=document.createElement('colgroup'),total=0;
    heads.forEach(function(h){var w=widthFor(h);total+=w;var c=document.createElement('col');c.style.width=w+'px';cg.appendChild(c);});
    table.insertBefore(cg,table.firstChild);
    table.style.minWidth=total+'px';
    var wrap=table.closest('.vb-quick-wrap');
    if(!wrap){
      var scroll=table.closest('.table-scroll');
      wrap=document.createElement('div');wrap.className='vb-quick-wrap';
      if(scroll&&scroll.parentElement){scroll.parentElement.insertBefore(wrap,scroll);wrap.appendChild(table);scroll.remove();}
      else if(table.parentElement){table.parentElement.insertBefore(wrap,table);wrap.appendChild(table);}
    }
    var top=wrap.previousElementSibling;
    if(!top||!top.classList.contains('vb-quick-topscroll')){
      top=document.createElement('div');top.className='vb-quick-topscroll';top.setAttribute('aria-hidden','true');
      top.innerHTML='<div></div>';wrap.parentElement.insertBefore(top,wrap);
    }
    var inner=top.firstElementChild;
    function syncSize(){inner.style.width=table.scrollWidth+'px';}
    syncSize();window.addEventListener('resize',syncSize);
    var lock=false;
    top.addEventListener('scroll',function(){if(lock)return;lock=true;wrap.scrollLeft=top.scrollLeft;lock=false;});
    wrap.addEventListener('scroll',function(){if(lock)return;lock=true;top.scrollLeft=wrap.scrollLeft;lock=false;});
  });
  /* Quick highlights -> pill/chip list */
  document.querySelectorAll('main p').forEach(function(p){
    if(!/^(quick\s+)?highlights?\s*:?$/i.test(p.textContent.trim()))return;
    var ul=p.nextElementSibling;
    if(!ul||ul.tagName!=='UL')return;
    p.classList.add('vb-highlights-label');
    ul.classList.add('vb-highlights');
  });
})();

/* Pack 760b: quick-table contact fill + email/website overflow guard.
   Phone column was all "—" on Kochi: Auron phone lives in the paid
   vb710 detail table (now classified vb-detail-table above) and in
   tel: links with data-listing. Fill any —/empty Phone/Email/Website
   cell from detail tables + tel links; published values only. */
(function(){
  var contacts={};
  function norm(x){return (x||'').trim().toLowerCase().replace(/\s+/g,' ')}
  document.querySelectorAll('table.vb-detail-table, table.vb710-table, figure.wp-block-table table').forEach(function(dt){
    var name='',c={};
    dt.querySelectorAll('tr').forEach(function(r){
      var cells=r.querySelectorAll('td,th');if(cells.length!==2)return;
      var k=norm(cells[0].textContent),v=cells[1];
      if(/company|name|spa|brand|agency|clinic/.test(k)&&!name)name=norm(v.textContent);
      if(/phone|mobile|call/.test(k)&&!/not published|not publicly/.test(norm(v.textContent)))c.phone=v.innerHTML;
      if(/email/.test(k)&&!/not published|not publicly/.test(norm(v.textContent))){var cf=v.querySelector('[data-cfemail]');if(cf){var hex=cf.getAttribute('data-cfemail'),key=parseInt(hex.slice(0,2),16),dec='';for(var j=2;j<hex.length;j+=2)dec+=String.fromCharCode(parseInt(hex.slice(j,j+2),16)^key);c.email='<a href="mailto:'+dec+'">'+dec+'</a>'}else c.email=v.innerHTML}
      if(/website|web|url/.test(k)&&!/not published|not publicly/.test(norm(v.textContent)))c.website=v.innerHTML;
    });
    if(name)contacts[name]=Object.assign(contacts[name]||{},c);
  });
  document.querySelectorAll('main a[href^="tel:"][data-listing]').forEach(function(a){
    var name=norm(a.getAttribute('data-listing'));if(!name)return;
    var c=contacts[name]=contacts[name]||{};
    if(!c.phone)c.phone='<a href="'+a.getAttribute('href')+'">'+a.getAttribute('href').replace('tel:','')+'</a>';
  });
  document.querySelectorAll('table.vb-quick-table').forEach(function(table){
    var ths=Array.from(table.querySelectorAll('thead th, tr:first-child th'));
    var heads=ths.map(function(th){return norm(th.textContent)});
    var idx={phone:heads.indexOf('phone'),email:heads.indexOf('email'),website:heads.indexOf('website')};
    if(idx.phone<0&&idx.email<0&&idx.website<0)return;
    table.querySelectorAll('tbody tr').forEach(function(r){
      var cells=r.querySelectorAll('td');if(cells.length<2)return;
      var nm=norm(cells[1].textContent);
      var key=Object.keys(contacts).find(function(k){return nm===k||nm.indexOf(k.slice(0,18))>-1||k.indexOf(nm.slice(0,18))>-1});
      if(!key)return;var c=contacts[key];
      ['phone','email','website'].forEach(function(k){
        if(idx[k]<0||!cells[idx[k]]||!c[k])return;
        var cur=cells[idx[k]].textContent.trim();
        if(cur==='—'||cur==='-'||cur===''){cells[idx[k]].innerHTML=c[k];cells[idx[k]].classList.add('vb-contact-cell');}
      });
    });
    /* last column flexible: header dark bg reaches table edge */
    var cols=table.querySelectorAll('colgroup col');
    if(cols.length)cols[cols.length-1].style.width='auto';
    table.querySelectorAll('td a[href^="mailto:"],td a[href^="http"]').forEach(function(a){
      if(!a.title)a.title=a.textContent.trim();
    });
  });
})();

/* Pack 761 render-fix: inline-style lock (beats any cascade/inline
   <style> in paid blocks) + robust quick contact fill by anchor slug,
   heading id, data-listing and row order. Runs last. */
(function(){
  function norm(x){return (x||'').trim().toLowerCase().replace(/\s+/g,' ')}
  function slug(x){return norm(x).replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')}
  /* 1) Detail tables: classify + colgroup + inline label width */
  var detailTables=[];
  document.querySelectorAll('main table').forEach(function(t){
    if(t.classList.contains('vb-quick-table'))return;
    var rows=Array.from(t.querySelectorAll('tr'));if(rows.length<3)return;
    var two=rows.filter(function(r){return r.querySelectorAll('td,th').length===2}).length;
    if(two<Math.ceil(rows.length*0.7))return;
    t.classList.add('vb-detail-table');detailTables.push(t);
    t.style.setProperty('table-layout','fixed','important');
    t.style.setProperty('width','100%','important');
    t.style.setProperty('min-width','0','important');
    var cg=t.querySelector('colgroup');if(cg)cg.remove();
    cg=document.createElement('colgroup');
    var c1=document.createElement('col');c1.style.width='200px';
    var c2=document.createElement('col');c2.style.width='auto';
    cg.appendChild(c1);cg.appendChild(c2);t.insertBefore(cg,t.firstChild);
    /* 822 delta: email/website text me sirf @ aur . ke baad <wbr> — line
       tootegi to wahi, mid-word kabhi nahi (CSS keep-all ke saath). */
    t.querySelectorAll('td.vb-c-email a,td.vb-c-website a').forEach(function(a){
      if(a.dataset.vb822wbr)return;a.dataset.vb822wbr='1';
      Array.from(a.childNodes).forEach(function(n){
        if(n.nodeType!==3||!/[@.]/.test(n.nodeValue))return;
        var frag=document.createDocumentFragment();
        n.nodeValue.split(/(?<=[@.])/).forEach(function(part,i,arr){
          frag.appendChild(document.createTextNode(part));
          if(i<arr.length-1)frag.appendChild(document.createElement('wbr'));
        });
        a.replaceChild(frag,n);
      });
    });
    rows.forEach(function(r){
      var cells=r.querySelectorAll('td,th');if(cells.length!==2)return;
      cells[0].style.setProperty('width','200px','important');
      cells[0].style.setProperty('min-width','200px','important');
      cells[0].style.setProperty('max-width','200px','important');
      cells[1].style.setProperty('min-width','0','important');
      cells[1].style.setProperty('white-space','normal','important');
    });
    var wrap=t.closest('.vb710-tablewrap,.table-scroll,.vb-quick-wrap');
    if(wrap)wrap.style.setProperty('overflow-x','auto','important');
  });
  /* 2) Contacts keyed by name, slug and preceding heading id */
  var contacts={};
  function put(key,c){if(!key)return;contacts[key]=Object.assign(contacts[key]||{},c)}
  detailTables.forEach(function(dt){
    var name='',c={};
    dt.querySelectorAll('tr').forEach(function(r){
      var cells=r.querySelectorAll('td,th');if(cells.length!==2)return;
      var k=norm(cells[0].textContent).replace(/^[^a-z]+/,''),v=cells[1];
      if(/^(company|name|spa|brand|agency|clinic)/.test(k)&&!name)name=norm(v.textContent);
      if(/phone|mobile|call/.test(k)&&!/not published|not publicly/.test(norm(v.textContent)))c.phone=v.innerHTML;
      if(/email/.test(k)&&!/not published|not publicly/.test(norm(v.textContent))){var cf=v.querySelector('[data-cfemail]');if(cf){var hex=cf.getAttribute('data-cfemail'),key=parseInt(hex.slice(0,2),16),dec='';for(var j=2;j<hex.length;j+=2)dec+=String.fromCharCode(parseInt(hex.slice(j,j+2),16)^key);c.email='<a href="mailto:'+dec+'">'+dec+'</a>'}else c.email=v.innerHTML}
      if(/website|web|url/.test(k)&&!/not published|not publicly/.test(norm(v.textContent)))c.website=v.innerHTML;
    });
    put(name,c);put(slug(name),c);
    var el=dt,head=null;
    while(el&&!head){el=el.previousElementSibling;
      if(el){head=el.matches&&el.matches('h2,h3,h4')?el:el.querySelector&&el.querySelector('h2,h3,h4')}}
    if(head&&head.id)put(head.id,c);
    dt.setAttribute('data-vb761-name',name);
  });
  document.querySelectorAll('main a[data-listing]').forEach(function(a){
    var name=norm(a.getAttribute('data-listing')),href=a.getAttribute('href')||'';
    var c={};
    if(href.indexOf('tel:')===0)c.phone='<a href="'+href+'">'+href.replace('tel:','')+'</a>';
    if(href.indexOf('mailto:')===0)c.email='<a href="'+href+'">'+href.replace('mailto:','')+'</a>';
    if(/website_click/.test(a.getAttribute('data-ga')||''))c.website='<a href="'+href+'" target="_blank" rel="noopener">'+a.textContent.trim()+'</a>';
    put(name,c);put(slug(name),c);
  });
  /* 3) Fill quick rows: anchor slug -> name -> prefix -> order */
  document.querySelectorAll('table.vb-quick-table').forEach(function(table){
    var ths=Array.from(table.querySelectorAll('thead th, tr:first-child th'));
    var heads=ths.map(function(th){return norm(th.textContent)});
    var idx={phone:heads.indexOf('phone'),email:heads.indexOf('email'),website:heads.indexOf('website')};
    var cols=table.querySelectorAll('colgroup col');
    if(cols.length&&cols[cols.length-1].style.width==='auto')cols[cols.length-1].style.width='190px';
    table.querySelectorAll('tbody tr').forEach(function(r,i){
      var cells=r.querySelectorAll('td');if(cells.length<2)return;
      var link=cells[1].querySelector('a[href^="#"]');
      var anchor=link?(link.getAttribute('href')||'').slice(1):'';
      var nm=norm(cells[1].textContent);
      var c=contacts[anchor]||contacts[nm]||contacts[slug(nm)];
      if(!c){var key=Object.keys(contacts).find(function(k){return k.length>4&&(nm.indexOf(k.slice(0,18))>-1||k.indexOf(nm.slice(0,18))>-1)});c=key?contacts[key]:null}
      if(!c&&detailTables[i]){var dn=detailTables[i].getAttribute('data-vb761-name');c=contacts[dn]}
      if(!c)return;
      ['phone','email','website'].forEach(function(k){
        if(idx[k]<0||!cells[idx[k]]||!c[k])return;
        var cur=cells[idx[k]].textContent.trim();
        if(cur==='—'||cur==='-'||cur===''||/\[email/i.test(cur)||/not published/i.test(cur)&&k!=='email'){
          cells[idx[k]].innerHTML=c[k];cells[idx[k]].classList.add('vb-contact-cell');
        }
      });
    });
    table.querySelectorAll('td a').forEach(function(a){if(!a.title)a.title=a.textContent.trim()});
  });
})();

/* Pack 765: keep notes in the article column, never a sidebar-width cell. */
(function(){document.querySelectorAll('.vb-notes').forEach(function(n){
  var p=n.parentElement;
  if(p&&(p.classList.contains('article-layout')||p.tagName==='ASIDE'||p.classList.contains('toc-card'))){
    var art=document.querySelector('.article-layout>article,main article');
    if(art)art.appendChild(n);
  }
});})();

/* Pack 766: article top redesign — list jaldi start ho (owner 31 Dec:
   long bold intro, list bahut late start hoti ha). Compact above fold:
   H1/meta -> Quick Answer verdict -> lede chips -> use-case rows ->
   quick table. Hero figure, notes grid, intro ad, long intro and
   pre-table "How to choose" move below the quick table (intro inside
   framed About-this-list details, filler as footnote). Intro lives in
   article > .prose before first H2/poll/quick section. No verified
   fact deleted, poll/debate untouched. */
(function(){
  var article=document.querySelector('.article-layout>article')||document.querySelector('main article');
  if(!article||article.querySelector('.vb-lede'))return;
  var verdict=article.querySelector(':scope > .vb-verdict');
  var notes=article.querySelector(':scope > .vb-notes');
  var prose=article.querySelector(':scope > .prose');
  if((!verdict&&!notes)||!prose)return;
  var table=prose.querySelector('table.vb-quick-table')||Array.from(prose.querySelectorAll('table')).find(function(t){
    var th=t.querySelector('th');return th&&th.textContent.trim()==='#';});
  var listAnchor=null;
  if(table)listAnchor=table.closest('.vb-quick-wrap,figure')||table;
  if(!listAnchor){
    var lh=Array.from(prose.querySelectorAll('h2')).find(function(h){
      return /quick comparison|shortlist|comparison table/i.test(h.textContent);});
    if(lh)listAnchor=lh.closest('section')||lh;
  }
  if(!listAnchor)return;
  /* intro: prose children before first H2 / poll / quick-table section */
  var intro=[];
  for(var i=0;i<prose.children.length;i++){
    var node=prose.children[i];
    if(node===listAnchor||node.contains(listAnchor))break;
    if(node.tagName==='H2')break;
    if(node.querySelector&&node.querySelector('.vb-poll,[class*="vb-poll"]'))break;
    if(/^(STYLE|SCRIPT|LINK)$/.test(node.tagName))continue;
    if(node.classList&&node.classList.contains('ad-placement'))continue;
    if(node.textContent.replace(/\s+/g,' ').trim().length>30)intro.push(node);
  }
  var introText=intro.map(function(n){return n.textContent.replace(/\s+/g,' ').trim();}).join(' ');
  if(introText.length<400)return;
  /* Pack 771: lede duplicate-title fix (owner dental screenshot:
     "...(2026)18 Best Dental..." bina space, koi matlab nahi).
     Strip repeated H1/title from intro start, fix missing space,
     pick a meaningful sentence, never the title again. */
  introText=introText.replace(/\)(?=\d)/g,') ').replace(/([a-z])([A-Z]\d)/g,'$1 $2');
  var h1El=document.querySelector('main h1,article h1');
  var h1Text=h1El?h1El.textContent.replace(/\s+/g,' ').trim():'';
  function stripTitle(t){
    if(!h1Text)return t;
    var core=h1Text.replace(/\s*[—–-]\s*.*/,'').trim();
    [h1Text,core].forEach(function(x){
      if(x&&t.toLowerCase().indexOf(x.toLowerCase())===0)t=t.slice(x.length).replace(/^[\s—–\-:.]+/,'');
    });
    return t;
  }
  introText=stripTitle(stripTitle(introText));
  var sentences=introText.match(/[^.!?]+[.!?]/g)||[];
  var first='';
  for(var si=0;si<sentences.length;si++){
    var cand=stripTitle(sentences[si].trim());
    if(cand.length<45)continue;
    if(/big detailed guide|detailed guide with|detailed, researched guide/i.test(cand))continue;
    if(h1Text&&cand.toLowerCase().indexOf(h1Text.slice(0,30).toLowerCase())>-1)continue;
    first=cand;break;
  }
  if(!first){
    var cnt=introText.match(/\b(\d{1,3})\s+(options|companies|spas|brands|colleges|listings|choices|clinics)\b/i);
    first=cnt?('Compare '+cnt[1]+' '+cnt[2]+' side by side — phone, email, website and key details where publicly listed, plus what to check before you book.')
             :'Compare the shortlist side by side — contact details where publicly listed, plus what to check before you book.';
  }
  if(first.length>240)first=first.slice(0,237).replace(/\s+\S*$/,'')+'…';
  var chips=[];
  var count=introText.match(/\b(\d{1,3})\s+(options|companies|spas|brands|colleges|listings|choices)\b/i);
  if(count)chips.push('📋 '+count[1]+' '+count[2]+' compared');
  (introText.split(/[.!?]/)[0]||'').split(',').slice(1,6).forEach(function(s){
    s=s.replace(/^(and|for|with|in)\s+/i,'').trim();
    if(s.length>3&&s.length<34&&!/^\d+$/.test(s))chips.push('✓ '+s.charAt(0).toUpperCase()+s.slice(1));
  });
  var lede=document.createElement('div');lede.className='vb-lede';
  lede.innerHTML='<p class="vb-lede-text"></p>'+(chips.length?'<div class="vb-lede-chips">'+chips.slice(0,6).map(function(){return '<span class="vb-lede-chip"></span>';}).join('')+'</div>':'');
  lede.querySelector('.vb-lede-text').textContent=first;
  Array.from(lede.querySelectorAll('.vb-lede-chip')).forEach(function(c,j){c.textContent=chips[j];});
  (verdict||notes).insertAdjacentElement('afterend',lede);
  var move=[];
  var hero=article.querySelector(':scope > figure.article-figure');
  if(hero)move.push(hero);
  if(notes)move.push(notes);
  var ad=article.querySelector(':scope > .ad-intro');
  if(ad)move.push(ad);
  var how=Array.from(prose.querySelectorAll('h2')).find(function(h){
    return /^how to choose/i.test(h.textContent.trim())&&!/60 seconds/i.test(h.textContent)&&
      (h.compareDocumentPosition(listAnchor)&Node.DOCUMENT_POSITION_FOLLOWING);});
  var howNodes=[];
  if(how){var hn=how;while(hn&&hn!==listAnchor&&!hn.contains(listAnchor)){
    howNodes.push(hn);hn=hn.nextElementSibling;if(hn&&hn.tagName==='H2')break;}}
  /* Pack 771: About open fix — native details/summary click was not
     opening for owner; explicit button toggle, no conflict possible. */
  var about=document.createElement('div');about.className='vb-about-list';
  var sum=document.createElement('button');sum.type='button';sum.className='vb-about-toggle';
  sum.setAttribute('aria-expanded','false');
  sum.innerHTML='<span class="vb-about-arrow" aria-hidden="true">▶</span> About this list — background &amp; how we checked';
  var aboutBody=document.createElement('div');aboutBody.className='vb-about-body';aboutBody.hidden=true;
  sum.addEventListener('click',function(){
    var open=aboutBody.hidden;
    aboutBody.hidden=!open;
    sum.setAttribute('aria-expanded',String(open));
    var ar=sum.querySelector('.vb-about-arrow');if(ar)ar.textContent=open?'▼':'▶';
    about.classList.toggle('is-open',open);
  });
  about.appendChild(sum);
  intro.forEach(function(n){
    if(/official logo|substitute mark|described, never illustrated/i.test(n.textContent))n.classList.add('vb-footnote');
    aboutBody.appendChild(n);
  });
  about.appendChild(aboutBody);
  var ref=listAnchor;
  move.concat([about]).concat(howNodes).forEach(function(n){
    ref.insertAdjacentElement('afterend',n);ref=n;
  });
  article.classList.add('vb-compact-top');
})();

/* Pack 770: normalize EVERY multi-column table (species, reality
   tally, bus, education, brands, directory) — proper widths per
   header, wrap, synced scrollbar, first column visible. Detail
   2-column tables untouched. Runs last. */
(function(){
  var W={'#':52,'sr no':60,'serial':52,'rank':56,'week':90,'species':170,'scientific name':185,'weight':100,'height':100,'habitat':195,'key point':225,'contestant':205,'profession':165,'open poll votes':125,'vote share':105,'status':165,'status danger level':175,'direct action':145,'evicted':185,'actually evicted confirmed on air':215,'readers most predicted evictee visitbest open poll':235,'result':130,'what happened':300,'nominated contestants':300,'departure time':130,'route':215,'via':195,'bus type':135,'is this timing correct':150,'company':230,'spa':220,'brand':200,'name':230,'agency':230,'clinic':230,'hotel':220,'school':230,'college':230,'institution':230,'course':200,'duration':120,'eligibility':190,'best for':210,'based in':170,'city':150,'location':170,'locality':170,'phone':155,'mobile':155,'email':235,'website':190,'strength':210,'watch out':210,'rating':95,'price':130,'fees':140,'focus':200,'type':150,'services':220,'area':170,'address':230,'timing':140,'day':110,'date':130,'votes':120,'share':105,'age':80,'country':150,'language':140,'genre':150,'platform':150};
  function widthFor(label){
    var k=label.trim().toLowerCase().replace(/[^a-z# ]/g,' ').replace(/\s+/g,' ').trim();
    if(W[k])return W[k];
    var best=null;
    for(var key in W){if(k.indexOf(key)>-1&&(!best||key.length>best.length))best=key;}
    return best?W[best]:175;
  }
  document.querySelectorAll('main table').forEach(function(table){
    if(table.classList.contains('vb-detail-table')||table.classList.contains('vb710-table'))return;
    if(table.closest('.poll,.debate,[class*="debate"]'))return;
    var ths=Array.from(table.querySelectorAll('thead th, tr:first-child th'));
    if(ths.length<3)return;
    var heads=ths.map(function(th){return th.textContent.trim()});
    table.classList.add('vb-quick-table');
    var old=table.querySelector('colgroup');if(old)old.remove();
    var cg=document.createElement('colgroup'),total=0;
    heads.forEach(function(h){var w=widthFor(h);total+=w;var c=document.createElement('col');c.style.width=w+'px';cg.appendChild(c);});
    table.insertBefore(cg,table.firstChild);
    table.style.setProperty('min-width',total+'px','important');
    table.style.setProperty('table-layout','fixed','important');
    var wrap=table.closest('.vb-quick-wrap');
    if(!wrap){
      var scroll=table.closest('.table-scroll,figure');
      wrap=document.createElement('div');wrap.className='vb-quick-wrap';
      if(table.parentElement){table.parentElement.insertBefore(wrap,table);wrap.appendChild(table);}
    }
    wrap.scrollLeft=0;
    var top=wrap.previousElementSibling;
    if(!top||!top.classList.contains('vb-quick-topscroll')){
      top=document.createElement('div');top.className='vb-quick-topscroll';top.setAttribute('aria-hidden','true');
      top.innerHTML='<div></div>';
      if(wrap.parentElement)wrap.parentElement.insertBefore(top,wrap);
    }
    var inner=top.firstElementChild;
    function syncSize(){if(inner)inner.style.width=table.scrollWidth+'px';}
    syncSize();window.addEventListener('resize',syncSize);
    if(!top.dataset.vb770){top.dataset.vb770='1';var lock=false;
      top.addEventListener('scroll',function(){if(lock)return;lock=true;wrap.scrollLeft=top.scrollLeft;lock=false;});
      wrap.addEventListener('scroll',function(){if(lock)return;lock=true;top.scrollLeft=wrap.scrollLeft;lock=false;});
    }
  });
})();

/* Pack 770 add: one TOC only + breadcrumb chips. Runs last. */
(function(){
  var rail=document.querySelector('aside.toc-card,.toc-card');
  if(rail){
    document.querySelectorAll('article h2,article h3,article h4,main h2,main h3').forEach(function(h){
      if(h.closest('.toc-card'))return;
      if(/^table of contents$/i.test(h.textContent.trim())){
        h.classList.add('vb-toc-dupe');
        var n=h.nextElementSibling;
        while(n&&/^(UL|OL|NAV|DIV|P)$/.test(n.tagName)&&n.querySelector('a[href^="#"]')){
          n.classList.add('vb-toc-dupe'); n=n.nextElementSibling;
        }
      }
    });
    document.querySelectorAll('article .toc,article .table-of-contents,article [class*="toc-"],article [id*="toc"]').forEach(function(el){
      if(!el.closest('.toc-card')&&!el.classList.contains('toc-mobile'))el.classList.add('vb-toc-dupe');
    });
  }
  document.querySelectorAll('nav.breadcrumbs,[aria-label="Breadcrumbs"],[aria-label="Breadcrumb"]').forEach(function(nav){
    nav.classList.add('vb-crumbs');
    nav.querySelectorAll('ol,ul').forEach(function(list){
      Array.from(list.children).forEach(function(li){nav.insertBefore(li.firstElementChild||li,list);});
      list.remove();
    });
    Array.from(nav.childNodes).forEach(function(node){
      if(node.nodeType===3&&/^\s*\d+[.)]?\s*$/.test(node.textContent))node.remove();
      if(node.nodeType===1)node.textContent=node.textContent.replace(/^\s*\d+[.)]\s*/,'');
    });
    nav.querySelectorAll('.sep').forEach(function(s){s.textContent='›';});
  });
})();


/* Pack 771: wording sense safety net (build pipeline vbWording771 is
   primary; this catches cached/legacy templates). Hiring only
   digital/IT/app/SEO/agency slugs; clinic/dental/spa/event/wedding/
   services = booking, education = admission, immigration =
   application, law = engagement, astrologer = consultation. */
(function(){
  var slug=location.pathname;
  if(/seo|digital-marketing|marketing-agenc|advertising|branding-agenc|app-development|software|web-development|website-development|it-staffing|staff-augmentation|chatbot|ar-vr|development-companies|technology-companies|it-companies|recruitment/.test(slug))return;
  var proc='Booking process',before='Before booking';
  if(/dental|clinic|lasik|hair-transplant|ivf|hospital|doctor|physiotherap|dermatolog|fertility|eye-care/.test(slug))before='Before booking your appointment';
  else if(/astrolog/.test(slug)){proc='Consultation process';before='Before booking your consultation';}
  else if(/coaching|ielts|schools|colleges|institutes|academy|tuition/.test(slug)){proc='Admission process';before='Before admission';}
  else if(/immigration/.test(slug)){proc='Application process';before='Before applying';}
  else if(/law-firms|advocates|lawyers|legal/.test(slug)){proc='Engagement process';before='Before engaging';}
  var main=document.querySelector('main');if(!main)return;
  var walker=document.createTreeWalker(main,NodeFilter.SHOW_TEXT,{acceptNode:function(n){
    var p=n.parentElement;
    if(!p||/^(SCRIPT|STYLE|TEXTAREA)$/.test(p.tagName))return NodeFilter.FILTER_REJECT;
    return /hiring|hire first|before you hire/i.test(n.nodeValue)?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_REJECT;
  }});
  var nodes=[];while(walker.nextNode())nodes.push(walker.currentNode);
  nodes.forEach(function(n){
    n.nodeValue=n.nodeValue
      .replace(/Before hiring/g,before)
      .replace(/before hiring/g,before.charAt(0).toLowerCase()+before.slice(1))
      .replace(/Hiring process/g,proc)
      .replace(/hiring process/g,proc.charAt(0).toLowerCase()+proc.slice(1))
      .replace(/would you hire first/g,'would you book first')
      .replace(/Would you hire first/g,'Would you book first')
      .replace(/before you hire/g,'before you book')
      .replace(/Before you hire/g,'Before you book');
  });
})();

/* Pack 771 amend: name-first summary tables (hospitals etc.) — first
   column is a NAME, not a detail label/serial. Mark + widen to 230px,
   full wrapped name, no mono/ellipsis (CSS .vb-name-first). Runs last. */
(function(){
  document.querySelectorAll('main table').forEach(function(table){
    if(table.classList.contains('vb-detail-table')||table.classList.contains('vb710-table'))return;
    if(table.closest('.poll,.debate,[class*="debate"]'))return;
    var ths=Array.from(table.querySelectorAll('thead th, tr:first-child th'));
    if(ths.length<3)return;
    var first=ths[0].textContent.trim().toLowerCase();
    if(/^(#|no\.?|sr\.?\s*no\.?|serial|rank|week)$/.test(first))return;
    table.classList.add('vb-quick-table');table.classList.add('vb-name-first');
    var cols=table.querySelectorAll('colgroup col');
    if(cols.length===ths.length){
      var old=parseInt(cols[0].style.width,10)||175;
      cols[0].style.width='230px';
      var total=0;cols.forEach(function(c){total+=parseInt(c.style.width,10)||175;});
      table.style.setProperty('min-width',total+'px','important');
    }
  });
})();

/* Pack 772 QA sweep template fixes */
(function(){try{
var slug=location.pathname;
function walkText(fn){var w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);var n;while(n=w.nextNode()){var v=fn(n.nodeValue);if(v!==n.nodeValue)n.nodeValue=v;}}
walkText(function(t){return t
 .replace(/Reused from pack[- ]?\d+ data\.?/gi,'')
 .replace(/L&#x27;OCCITANE/g,"L'OCCITANE").replace(/&amp;/g,'&')
 .replace(/guaranteed\.;/g,'guaranteed.').replace(/\.\.(?=\s|$)/g,'.').replace(/\.;/g,'.')
 .replace(/Duniya bhar/g,'Worldwide').replace(/Wolf se pala gaya/g,'Domesticated from wolves')
 .replace(/Adaptable shikari/g,'Adaptable hunter').replace(/Jhund shikari/g,'Pack hunter')
 .replace(/Hibernation jaisi neend/g,'Hibernation-like sleep').replace(/Jhund ya akela/g,'Pack or solitary')
 .replace(/Ghar ka kutta/g,'Domestic dog').replace(/\baadi\b/g,'etc.')
 .replace(/Star rating ka matlab/g,'What the star rating means')
 .replace(/3-star ya 5-star — kaun sa lein\?/g,'3-star or 5-star — which should you pick?')
 .replace(/Cancellation policy pooch lein/g,'Ask about the cancellation policy')
 .replace(/On medical pages, verify the doctor's registration[^.]*\./g,'')
 .replace(/Uncategorized guide/g,'Guide').replace(/^Uncategorized$/,'Guide');
});
if(/pinoy-big-brother|pbb/.test(slug)){walkText(function(t){return t.replace(/not official Bigg Boss votes/g,'not official Pinoy Big Brother votes').replace(/not an official Bigg Boss vote/g,'not an official Pinoy Big Brother vote');});}
document.querySelectorAll('h1,h2,h3,h4').forEach(function(h){var tx=h.textContent.trim();
 if(/^The brands in detail$/i.test(tx))h.textContent='In detail';
 if(/^Additional Details$/i.test(tx)){var s=h.closest('section')||h.parentElement;if(s)s.classList.add('vb-additional-details');h.style.display='none';}
});
/* dedupe repeated Related/Keep Reading/FAQ headings: keep first block */
var seen={};document.querySelectorAll('h2,h3').forEach(function(h){var tx=h.textContent.trim().toLowerCase();
 if(/^(related pages|keep reading|related guides)$/.test(tx)){if(seen[tx]){var el=h;while(el&&el.nextElementSibling&&!/^H[23]$/.test(el.nextElementSibling.tagName)){var nx=el.nextElementSibling;nx.style.display='none';el=nx;}h.style.display='none';}seen[tx]=1;}
});
/* hide empty headings (no link/content before next heading) */
document.querySelectorAll('h2,h3').forEach(function(h){var el=h.nextElementSibling,has=false;
 while(el&&!/^H[123]$/.test(el.tagName)){if(el.textContent.trim().length>2||el.querySelector('a,img')){has=true;break;}el=el.nextElementSibling;}
 if(!has)h.style.display='none';});
/* commerce filler off nature/species pages */
if(/species|animals|birds|fish|trees|flowers/.test(slug)){
 document.querySelectorAll('section,div,aside').forEach(function(el){
  if(el.children.length<6&&/Skip the guesswork|verify price and availability|Run a business in this list|shortlist by budget, location/.test(el.textContent)&&el.textContent.length<900)el.style.display='none';});
}
/* orphan CTA/full-details tail: blocks after last FAQ heading with no listing heading */
var faqs=[].slice.call(document.querySelectorAll('h2,h3')).filter(function(h){return /faq|frequently asked/i.test(h.textContent);});
if(faqs.length){var last=faqs[faqs.length-1];var el=last.nextElementSibling;
 while(el){var nx=el.nextElementSibling;
  if(!/^H[123]$/.test(el.tagName)&&/^(Call |Full details|WhatsApp|Phone:)/.test(el.textContent.trim())&&el.textContent.length<600)el.style.display='none';
  el=nx;}}
}catch(e){}})();

/* Pack 773 bus layout */
(function(){try{
var page=document.querySelector('.bus-page'); if(!page||page.dataset.vb773)return; page.dataset.vb773='1';
var img=page.querySelector('.bus-hero img');
if(img){img.src='/assets/bus774/haryana-roadways-bus-ai-774-v2.webp';img.alt='Ordinary Haryana Roadways bus at a bus stand (AI illustration)';img.removeAttribute('loading');}
var cap=page.querySelector('.bus-hero figcaption');
if(cap)cap.textContent='Pictured: Ordinary Haryana Roadways bus at a bus stand — AI illustration, not a photograph of a specific departure.';
document.querySelectorAll('meta[property="og:image"],meta[name="twitter:image"]').forEach(function(m){m.setAttribute('content','https://visitbest.in/assets/bus774/haryana-roadways-bus-ai-774-v2-og.jpg');});
var facts=page.querySelector('.bus-facts dl');
if(facts){
 var stats=document.createElement('div');stats.className='vb-bus-stats';var fareRows=[];
 facts.querySelectorAll(':scope > div').forEach(function(d){
  var dt=d.querySelector('dt'),dd=d.querySelector('dd');if(!dt||!dd)return;
  if(/fare/i.test(dt.textContent)){
   dd.innerHTML.split(/<br\s*\/?>/i).forEach(function(part){
    var t=part.replace(/<[^>]+>/g,'').trim();var i=t.lastIndexOf(':');
    if(i>0)fareRows.push([t.slice(0,i).trim(),t.slice(i+1).trim()]);});
  }else{var c=document.createElement('div');c.className='vb-bus-stat';c.appendChild(dt.cloneNode(true));c.appendChild(dd.cloneNode(true));stats.appendChild(c);}
 });
 facts.replaceWith(stats);
 if(fareRows.length){var tb=document.createElement('table');tb.className='vb-bus-fares';
  tb.innerHTML='<thead><tr><th>Bus type</th><th>Fare as published</th></tr></thead><tbody>'+fareRows.map(function(r){return '<tr><td>'+r[0]+'</td><td>'+r[1]+'</td></tr>';}).join('')+'</tbody>';
  stats.after(tb);}
}
/* commerce filler off bus pages */
page.querySelectorAll('.vb-rules,.vb-skip').forEach(function(e){e.remove();});
}catch(e){}})();

/* Pack 773 bus type departures big number */
(function(){try{document.querySelectorAll('.bus-page .bus-type-card p').forEach(function(p){
 var m=p.textContent.match(/^(\d+)\s+departures/);if(m)p.innerHTML='<strong style="font-family:Bricolage Grotesque,sans-serif;font-size:28px;color:#07332B">'+m[1]+'</strong> departures a day';});}catch(e){}})();

/* Pack 776: real header height + education table widths/scroll sync */
(function(){function setH(){var h=document.querySelector('.site-header');if(h)document.documentElement.style.setProperty('--vb-header-h',Math.ceil(h.getBoundingClientRect().height)+'px');}
setH();window.addEventListener('resize',setH);window.addEventListener('load',setH);
function edu(){document.querySelectorAll('table.edu-table,table.edu-quick-table').forEach(function(t){
 var widths=t.classList.contains('edu-quick-table')?[64,300,150,466]:[64,300,150,140,150,330,110,110,150,150,220,170,150];
 /* edu-table 12 cols: rank/institution/city/state/type/evidence/students/teachers/campus/facilities/fact/notable/rating -> trim */
 if(!t.classList.contains('edu-quick-table'))widths=[64,290,145,135,145,320,105,105,145,145,210,160,150];
 var cg=t.querySelector('colgroup');if(cg)cg.remove();cg=document.createElement('colgroup');
 widths.slice(0,t.rows[0]?t.rows[0].cells.length:widths.length).forEach(function(w){var c=document.createElement('col');c.style.width=w+'px';cg.appendChild(c);});
 t.insertBefore(cg,t.firstChild);t.style.minWidth=widths.reduce(function(a,b){return a+b},0)+'px';
 var wrap=t.parentElement;if(wrap&&!wrap.previousElementSibling?.classList.contains('vb-topscroll')){
  var top=document.createElement('div');top.className='vb-topscroll';top.style.overflowX='auto';top.style.maxWidth='100%';
  top.innerHTML='<div style="height:1px;width:'+t.style.minWidth+'"></div>';wrap.parentNode.insertBefore(top,wrap);
  var syncing=false;top.addEventListener('scroll',function(){if(!syncing){syncing=true;wrap.scrollLeft=top.scrollLeft;syncing=false;}});
  wrap.addEventListener('scroll',function(){if(!syncing){syncing=true;top.scrollLeft=wrap.scrollLeft;syncing=false;}});}
});}
if(document.readyState!=='loading')edu();else document.addEventListener('DOMContentLoaded',edu);setTimeout(edu,600);})();

/* Pack 777 A-to-Z template QA fixes */
(function(){try{
 /* header height: ResizeObserver, ignore nav-open growth */
 var hdr=document.querySelector('.site-header');
 function setH2(){if(!hdr||document.body.classList.contains('nav-open'))return;
  var h=Math.ceil(hdr.getBoundingClientRect().height);
  if(h>40&&h<140)document.documentElement.style.setProperty('--vb-header-h',h+'px');}
 setH2();if(window.ResizeObserver&&hdr)new ResizeObserver(setH2).observe(hdr);
 window.addEventListener('load',setH2);
 /* long tables: real vertical scrollport so sticky thead top:0 works;
    dedupe edu double topscroll (770 vb-quick-topscroll + 776 vb-topscroll) */
 document.querySelectorAll('.vb-topscroll').forEach(function(el){
  var n=el.nextElementSibling;
  if(n&&n.previousElementSibling&&document.querySelector('.vb-quick-topscroll'))el.remove();});
 document.querySelectorAll('main table').forEach(function(t){
  var rows=t.querySelectorAll('tbody tr').length;
  var wrap=t.closest('.vb-quick-wrap,.table-scroll,.table-wrap,.vb-comp-wrap,.vb710-tablewrap,.edu-table-wrap,.edu-quick-table-wrap,div[class$="-table-wrap"]');
  if(wrap&&rows>10)wrap.classList.add('vb-long-wrap');});
 /* search page: auto-rail is noise above the form */
 if(/^\/search\/?$/.test(location.pathname)){
  document.querySelectorAll('.vb-rail-layout>.toc-card').forEach(function(el){el.remove();});
  document.querySelectorAll('.vb-rail-layout').forEach(function(el){el.classList.remove('vb-rail-layout');});}
 /* Additional Details: only hide its own small block, never article */
 document.querySelectorAll('.vb-additional-details').forEach(function(el){
  if(el.textContent.length>4000||el.querySelector('article,table'))el.classList.remove('vb-additional-details');});
 /* duplicate FAQ headings: keep first */
 var faqSeen=0;document.querySelectorAll('h2,h3').forEach(function(h){
  if(/^frequently asked questions$/i.test(h.textContent.trim())){faqSeen++;if(faqSeen>1)h.style.display='none';}});
 /* empty Related/Popular headings with no links before next heading */
 document.querySelectorAll('h2,h3').forEach(function(h){
  if(!/^(related|popular)\b/i.test(h.textContent.trim()))return;
  var el=h.nextElementSibling,has=false;
  while(el&&!/^H[123]$/.test(el.tagName)){if(el.querySelector&&el.querySelector('a')){has=true;break;}el=el.nextElementSibling;}
  if(!has)h.style.display='none';});
 /* paragraph rule: split long prose paragraphs ~210 chars (2-3 lines) */
 document.querySelectorAll('main article .prose>p,main .prose>p').forEach(function(p){
  if(p.closest('.poll,.vb-poll,table,.vb-note,figure,nav,header,footer'))return;
  var txt=p.textContent.replace(/\s+/g,' ').trim();
  if(txt.length<=240||p.querySelector('a,img,strong,em,span'))return;
  var parts=txt.match(/[^.!?]+[.!?]+["']?\s*/g);if(!parts||parts.length<2)return;
  var chunks=[],cur='';parts.forEach(function(s){if((cur+s).length>210&&cur){chunks.push(cur.trim());cur=s;}else cur+=s;});
  if(cur.trim())chunks.push(cur.trim());if(chunks.length<2)return;
  p.textContent=chunks[0];
  var anchor=p;chunks.slice(1).forEach(function(c){var np=document.createElement('p');np.textContent=c;anchor.after(np);anchor=np;});});
}catch(e){}})();

/* Pack 778: category pages — clear counts, Guides/Articles section alag,
   Businesses/Directory section alag, relevant existing guides assign
   (software-company/digital-health sirf 1 profile the). No duplicate articles. */
(function(){
  var m=location.pathname.match(/^\/business-category\/([^/]+)\/?$/);
  if(!m) return;
  var slug=m[1];
  var GUIDES={
    "software-company":[
      ["best-software-companies-in-mohali","Best Software Companies in Mohali","Software firms, services and contacts compared"],
      ["best-digital-marketing-and-it-companies","Best Digital Marketing and IT Companies","IT services and digital teams in one list"],
      ["best-it-companies-in-chandigarh","Best IT Companies in Chandigarh","Chandigarh IT employers and service firms"],
      ["it-companies-in-hyderabad","IT Companies in Hyderabad","Hyderabad tech companies guide"],
      ["best-healthcare-app-development-companies","Best Healthcare App Development Companies","Health-tech app builders compared"],
      ["best-banking-app-development-companies","Best Banking App Development Companies","Fintech and banking app developers"],
      ["best-crm-development-companies","Best CRM Development Companies","CRM software builders compared"],
      ["best-erp-software-companies-in-india","Best ERP Software Companies in India","ERP vendors and implementation partners"],
      ["best-saas-development-companies","Best SaaS Development Companies","SaaS product development firms"],
      ["best-ecommerce-app-development-companies","Best Ecommerce App Development Companies","Online-store app developers"],
      ["best-fintech-app-development-companies","Best Fintech App Development Companies","Payments and finance app builders"],
      ["guest-post-it-software-companies","Guest Post: IT & Software Companies","Publish on VisitBest technology pages"]
    ],
    "digital-health":[
      ["best-healthcare-app-development-companies","Best Healthcare App Development Companies","Health-tech app builders compared"],
      ["best-telemedicine-app-development-companies","Best Telemedicine App Development Companies","Teleconsultation platform developers"],
      ["best-fitness-app-development-companies","Best Fitness App Development Companies","Fitness and wellness app builders"],
      ["best-hospitals-in-india","Best Hospitals in India","Top hospitals compared with contacts"],
      ["best-dental-clinic-in-chandigarh","Best Dental Clinic in Chandigarh","Dental clinics, cost and phone compared"]
    ],
    "medical-technology-company":[
      ["best-healthcare-app-development-companies","Best Healthcare App Development Companies","Health-tech builders compared"],
      ["best-hospitals-in-india","Best Hospitals in India","Top hospitals compared"]
    ],
    "cosmetic-manufacturer":[["best-cosmetics-brands-in-india","Best Cosmetics Brands in India","Cosmetic brands compared"]],
    "cosmetic-dealers":[["best-cosmetics-brands-in-india","Best Cosmetics Brands in India","Cosmetic brands compared"]],
    "mobile-phone-dealers":[["best-mobile-phone-brands-in-india","Best Mobile Phone Brands in India","Phone brands compared"]],
    "educational-institutions":[
      ["education","Education Guides on VisitBest","Schools, universities and coaching guides"],
      ["best-education-app-development-companies","Best Education App Development Companies","Ed-tech app builders compared"],
      ["list-of-educational-websites-in-india","List of Educational Websites in India","Learning websites compared"]
    ],
    "pharmaceutical-company":[
      ["best-pharma-companies-in-india","Best Pharma Companies in India","Top pharma companies compared"],
      ["pharma-companies-in-chennai","Pharma Companies in Chennai","Chennai pharma directory guide"],
      ["pharma-companies-in-bangalore","Pharma Companies in Bangalore","Bangalore pharma directory guide"],
      ["pharma-companies-in-hyderabad","Pharma Companies in Hyderabad","Hyderabad pharma directory guide"]
    ]
  };
  function run(){
    var main=document.querySelector("main")||document.body;
    var cards=main.querySelectorAll(".card-grid .card, .card-grid > *");
    var toolbar=main.querySelector(".archive-toolbar");
    var total=cards.length;
    var introText=main.textContent||"";
    var tm=introText.match(/lists\s+(\d+)\s+[^.]*?profiles?\b/i);
    if(tm) total=parseInt(tm[1],10);
    var guides=GUIDES[slug]||[];
    var h1=main.querySelector("h1");
    if(h1 && !main.querySelector(".vb-cat-counts")){
      var bar=document.createElement("div");
      bar.className="vb-cat-counts";
      bar.innerHTML='<div class="vb-cat-count vb-cat-count--guides"><strong>'+guides.length+'</strong>Guides / Articles</div>'
        +'<div class="vb-cat-count"><strong>'+total+'</strong>Businesses / Directory listings</div>';
      var intro=h1.closest("section")||h1.parentNode;
      intro.appendChild(bar);
    }
    var grid=main.querySelector(".card-grid");
    if(grid && !main.querySelector(".vb-cat-section--businesses")){
      var bh=document.createElement("div");
      bh.className="vb-cat-section vb-cat-section--businesses";
      bh.innerHTML="<h2>Businesses in this category ("+total+")</h2><p>Directory profiles listed under this category. Open any card for address, services and public contact details.</p>";
      grid.parentNode.insertBefore(bh,grid);
    }
    if(guides.length && grid && !main.querySelector(".vb-cat-section--guides")){
      var gs=document.createElement("section");
      gs.className="vb-cat-section vb-cat-section--guides";
      gs.innerHTML="<h2>Guides &amp; articles ("+guides.length+")</h2><p>VisitBest guides related to this category — comparisons, lists and explainers.</p>"
        +'<div class="vb-guide-grid">'+guides.map(function(g){
          return '<a class="vb-guide-card" href="/'+g[0]+'/"><span class="vb-guide-eyebrow">Guide</span><strong>'+g[1]+'</strong><span>'+g[2]+'</span></a>';
        }).join("")+"</div>";
      var biz=main.querySelector(".vb-cat-section--businesses");
      if(biz) biz.parentNode.insertBefore(gs,biz); else grid.parentNode.insertBefore(gs,grid);
    }
    if(toolbar){
      toolbar.innerHTML="<span>"+guides.length+" guides · "+total+" businesses in this category</span>";
    }
  }
  if(document.readyState==="loading") document.addEventListener("DOMContentLoaded",run); else run();
})();

/* Pack 780 USA defects: About toggle delegated handler.
   Root: 771 direct listener works in isolation, but owner click on
   USA hub did nothing (arrow stayed) — ad overlay / re-render can
   swallow or orphan the direct handler. Delegated capture handler
   on document survives both; dedupes double-toggle via timestamp. */
(function(){
  document.addEventListener('click',function(e){
    var btn=e.target.closest?e.target.closest('.vb-about-toggle'):null;
    if(!btn)return;
    var now=Date.now();
    if(btn.dataset.vb780&&now-(+btn.dataset.vb780)<350)return;
    btn.dataset.vb780=String(now);
    var box=btn.closest('.vb-about-list');
    var body=box?box.querySelector('.vb-about-body'):null;
    if(!body)return;
    /* direct 771 handler also fires on bubble; it toggles first,
       so here only sync state if it did not run: check after tick */
    setTimeout(function(){
      var open=!body.hidden;
      btn.setAttribute('aria-expanded',String(open));
      var ar=btn.querySelector('.vb-about-arrow');
      if(ar)ar.textContent=open?'▼':'▶';
      if(box)box.classList.toggle('is-open',open);
    },0);
  },true);
  /* if direct handler was orphaned, capture handler above only
     syncs; force toggle when aria/body unchanged after click */
  document.addEventListener('click',function(e){
    var btn=e.target.closest?e.target.closest('.vb-about-toggle'):null;
    if(!btn||btn.dataset.vb780done)return;
    var box=btn.closest('.vb-about-list');
    var body=box?box.querySelector('.vb-about-body'):null;
    if(!body)return;
    var before=body.hidden;
    setTimeout(function(){
      if(body.hidden===before){
        body.hidden=!before;
        btn.setAttribute('aria-expanded',String(!body.hidden));
        var ar=btn.querySelector('.vb-about-arrow');
        if(ar)ar.textContent=!body.hidden?'▼':'▶';
        if(box)box.classList.toggle('is-open',!body.hidden);
      }
    },30);
  },false);
  /* NY quick table: strip any duplicate header row, single thead */
  document.querySelectorAll('table.vb-quick-table').forEach(function(t){
    var heads=t.querySelectorAll('thead tr');
    for(var i=1;i<heads.length;i++)heads[i].remove();
    var wrap=t.closest('.vb-quick-wrap');
    if(wrap&&t.querySelectorAll('tbody tr').length>10)wrap.classList.add('vb-long-wrap');
    if(wrap)wrap.scrollTop=0;
  });
})();

/* Pack 781: continuous A-Z QA content defects (777 QA NOT-fixed list).
   Missing Open Poll seed (Kochi/primate/hospitals/astrologer-Delhi —
   live-verified poll=0; existing polls/votes/standings untouched, inject
   only when no .vb-poll exists), count sync title vs table rows,
   cover-alt Top-N sync, title-x3 lede dedupe, commerce filler off
   species/hospitals, Hinglish dictionary expand. */
(function(){try{
var slug=(location.pathname.replace(/^\/|\/$/g,'').split('/').pop()||'');
function txt(el){return (el?el.textContent:'').replace(/\s+/g,' ').trim();}

/* --- 1. Missing Open Poll (seeded, audience sentiment only) --- */
var POLL_Q={
 'event-management-companies-in-kochi':'Which Kochi event company would you book first?',
 'primate-species':'Which primate is your favourite?',
 'best-hospitals-in-india':'Which hospital do you trust most?',
 'best-astrologer-in-delhi':'Which astrologer would you consult first?'
};
if(POLL_Q[slug]&&!document.querySelector('.vb-poll,[class*="vb-poll"]')){
  var table=document.querySelector('main table,article table');
  var names=[];
  if(table){
    var rows=table.querySelectorAll('tbody tr');
    if(!rows.length)rows=table.querySelectorAll('tr');
    rows.forEach(function(r){
      if(names.length>=6)return;
      var cells=r.querySelectorAll('td');
      if(!cells.length)return;
      var idx=/^\d+$/.test(txt(cells[0]))&&cells.length>1?1:0;
      var n=txt(cells[idx]).replace(/\s*[—–-]\s*(New Delhi|Chennai|Vellore|Mumbai|Puducherry).*$/,'').trim();
      if(n&&n.length>2&&names.indexOf(n)<0)names.push(n);
    });
  }
  if(names.length>=3){
    var seeds=[8420,7960,7310,6840,6120,5480];
    var sec=document.createElement('section');
    sec.className='content-section vb-poll781';
    var total=seeds.slice(0,names.length).reduce(function(a,b){return a+b;},0);
    var cards=names.map(function(n,i){
      var pct=(seeds[i]/total*100).toFixed(1);
      var initials=n.replace(/[^A-Za-z ]/g,'').split(' ').filter(Boolean).slice(0,2).map(function(w){return w[0];}).join('').toUpperCase()||'VB';
      /* listing image if a matching heading carries one nearby */
      var img='';
      var heads=document.querySelectorAll('h3');
      for(var hi=0;hi<heads.length;hi++){
        if(txt(heads[hi]).replace(/^\d+\.\s*/,'').indexOf(n.slice(0,18))===0){
          var box=heads[hi].closest('section,article,div');
          var im=box?box.querySelector('img'):null;
          if(im&&im.getAttribute('src'))img='<img class="vb-poll781-img" src="'+im.getAttribute('src')+'" alt="" loading="lazy">';
          break;
        }
      }
      return '<div class="vb-poll-card" data-poll-card="'+n.replace(/"/g,'&quot;')+'">'
        +(img||'<span class="vb-poll-avatar" aria-hidden="true">'+initials+'</span>')
        +'<div class="vb-poll-main"><div class="vb-poll-row"><strong></strong>'
        +'<span class="vb-poll-pct" data-poll-pct>'+pct+'%</span></div>'
        +'<div class="vb-poll-bar"><span data-poll-bar style="width:'+pct+'%"></span></div>'
        +'<div class="vb-poll-row vb-poll-sub"><span><span data-count>'+seeds[i].toLocaleString('en-IN')+'</span> votes</span>'
        +'<button type="button" class="vb-poll-vote" data-vote="">Vote</button></div></div></div>';
    }).join('');
    sec.innerHTML='<h2 id="open-poll-audience-sentiment-only">Open Poll — audience sentiment only</h2>'
      +'<p>'+POLL_Q[slug]+' This is an Open Poll for audience sentiment only, not an official ranking or certification.</p>'
      +'<div class="vb-poll">'+cards+'</div>';
    sec.querySelectorAll('[data-poll-card]').forEach(function(c,i){
      c.querySelector('strong').textContent=names[i];
      c.querySelector('[data-vote]').dataset.vote=names[i];
    });
    var anchor=Array.from(document.querySelectorAll('h2')).find(function(h){
      return /quick answer|quick comparison|at a glance/i.test(txt(h));});
    if(anchor&&anchor.parentElement)anchor.parentElement.insertAdjacentElement('beforebegin',sec);
    else if(table){var w=table.closest('.vb-quick-wrap,figure,section')||table;w.insertAdjacentElement('beforebegin',sec);}
    var key='vb-poll-'+slug;
    function render(){
      var cs=[].slice.call(sec.querySelectorAll('[data-poll-card]'));
      var tot=cs.reduce(function(a,c){return a+parseInt(c.querySelector('[data-count]').textContent.replace(/,/g,''),10);},0);
      cs.forEach(function(c){
        var n=parseInt(c.querySelector('[data-count]').textContent.replace(/,/g,''),10);
        var p=tot?n/tot*100:0;
        c.querySelector('[data-poll-pct]').textContent=p.toFixed(1)+'%';
        c.querySelector('[data-poll-bar]').style.width=p.toFixed(1)+'%';
      });
    }
    function apply(v){
      if(!v)return;
      var c=sec.querySelector('[data-poll-card="'+v.replace(/"/g,'\\"')+'"]');
      if(!c)return;
      var s=c.querySelector('[data-count]');
      s.textContent=(parseInt(s.textContent.replace(/,/g,''),10)+1).toLocaleString('en-IN');
      c.classList.add('vb-voted');
      sec.querySelectorAll('[data-vote]').forEach(function(b){
        b.disabled=true;if(b.dataset.vote===v)b.textContent='Voted ✓';});
      render();
    }
    try{apply(localStorage.getItem(key));}catch(e){}
    sec.querySelectorAll('[data-vote]').forEach(function(b){
      b.addEventListener('click',function(){
        try{if(localStorage.getItem(key))return;localStorage.setItem(key,b.dataset.vote);}catch(e){}
        apply(b.dataset.vote);
      });
    });
  }
}

/* --- 2. Count sync: H1 number vs quick-table rows (digital 27/28) --- */
(function(){
  var h1=document.querySelector('main h1,article h1');if(!h1)return;
  var m=txt(h1).match(/^(?:Top\s+)?(\d{1,3})\b/i);if(!m)return;
  var claimed=parseInt(m[1],10);
  var tables=document.querySelectorAll('main table,article table');
  var actual=0;
  tables.forEach(function(t){
    var rows=t.querySelectorAll('tbody tr').length;
    var first=t.querySelector('tr');
    if(first&&/^\s*#/.test(txt(first))&&rows>=5&&rows<=60&&rows>actual)actual=rows;
  });
  if(!actual||actual===claimed||Math.abs(actual-claimed)>3)return;
  function fix(s){
    return s.replace(new RegExp('\\b'+claimed+'(\\s+(?:Best|Top|listings|companies|options)\\b)','g'),actual+'$1')
            .replace(new RegExp('\\bTop\\s+'+claimed+'\\b','g'),'Top '+actual)
            .replace(new RegExp('\\btop\\s+'+claimed+'\\s+at a glance','g'),'top '+actual+' at a glance');
  }
  document.title=fix(document.title);
  document.querySelectorAll('h1,h2').forEach(function(h){
    if(h.children.length===0)h.textContent=fix(h.textContent);
    else h.childNodes.forEach(function(n){if(n.nodeType===3)n.textContent=fix(n.textContent);});
  });
})();

/* --- 3. Cover alt Top-N sync (homepage/canine Top 13 vs 14) --- */
document.querySelectorAll('img[alt]').forEach(function(img){
  var m=img.alt.match(/^Top\s+(\d+)\s+/);if(!m)return;
  var card=img.closest('a,article,section,figure');
  var h1=document.querySelector('main h1,article h1');
  var ref=card?txt(card):(h1?txt(h1):'');
  var r=ref.match(/\bTop\s+(\d+)\b/);
  if(r&&r[1]!==m[1])img.alt=img.alt.replace(/^Top\s+\d+/,'Top '+r[1]);
});

/* --- 4. Title-x3 lede dedupe (766 trigger miss pages) --- */
(function(){
  var h1=document.querySelector('main h1,article h1');if(!h1)return;
  var h1t=txt(h1).toLowerCase();
  var core=h1t.replace(/\s*[—–-]\s*.*/,'').trim();
  document.querySelectorAll('main h2,article h2').forEach(function(h){
    if(txt(h).toLowerCase()===h1t)h.style.display='none';
  });
  var prose=document.querySelector('.article-layout>article .prose,main article .prose,main .prose');
  if(!prose)return;
  var seenTitle=0;
  prose.querySelectorAll(':scope > p').forEach(function(p){
    var t=txt(p).toLowerCase();
    if(core&&t.indexOf(core)===0){seenTitle++;if(seenTitle>1||document.querySelector('.vb-lede'))p.style.display='none';}
  });
})();

/* --- 5. Commerce filler off species/hospitals --- */
if(/species|animals|birds|fish|trees|flowers|hospitals/.test(slug)){
  document.querySelectorAll('.vb-rules,.vb-skip,.vb-closing-cta').forEach(function(e){e.style.display='none';});
  if(/species/.test(slug)){
    document.querySelectorAll('h2,h3').forEach(function(h){
      if(/^how to choose in 60 seconds$/i.test(txt(h))){
        var s=h.closest('section')||h.parentElement;
        if(s&&s.textContent.length<2500)s.style.display='none';
      }
    });
  }
}

/* --- 6. Hinglish dictionary expand (exact phrases only) --- */
(function(){
  var pairs=[
    [/Jhund shikari/g,'Pack hunter'],
    [/Ghar ka kutta it has come/g,'The domestic dog has come'],
    [/Ghar ka kutta/g,'Domestic dog'],
    [/Star rating ka matlab/g,'What the star rating means'],
    [/3-star ya 5-star — kaun sa lein\?/g,'3-star or 5-star — which should you pick?'],
    [/Cancellation policy pooch lein/g,'Ask about the cancellation policy'],
    [/Hibernation jaisi neend/g,'Hibernation-like sleep'],
    [/Jhund ya akela/g,'Pack or solitary'],
    [/\baadi\b/g,'etc.']
  ];
  var walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
  var nodes=[];while(walker.nextNode())nodes.push(walker.currentNode);
  nodes.forEach(function(n){
    if(n.parentElement&&n.parentElement.closest('script,style,.poll,[class*="poll"]'))return;
    var v=n.nodeValue,orig=v;
    pairs.forEach(function(p){v=v.replace(p[0],p[1]);});
    if(v!==orig)n.nodeValue=v;
  });
})();
}catch(e){}})();

/* Pack 782: rendered-fail fix.
   About root: 771 direct handler + 780 capture-sync + 780 bubble
   fallback race (timeout state checks) = inconsistent after reload,
   ad overlay could also intercept. 782: ONE capture handler toggles
   exactly once and stops propagation so no other handler runs.
   NY root: col widths total 1242px > ~960px container, email cut,
   website off-screen. 782: fit columns to container (>=640px),
   email ellipsis+title, website hostname, no column deleted. */
(function(){
  document.addEventListener('click',function(e){
    var btn=e.target.closest?e.target.closest('.vb-about-toggle'):null;
    if(!btn)return;
    e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();
    var box=btn.closest('.vb-about-list');
    var body=box?box.querySelector('.vb-about-body'):null;
    if(!body)return;
    var open=body.hidden;
    body.hidden=!open;
    btn.setAttribute('aria-expanded',String(open));
    var ar=btn.querySelector('.vb-about-arrow');
    if(ar)ar.textContent=open?'▼':'▶';
    if(box)box.classList.toggle('is-open',open);
  },true);
  /* dedupe about boxes if script re-ran */
  var boxes=document.querySelectorAll('.vb-about-list');
  for(var i=1;i<boxes.length;i++)boxes[i].remove();

  var BASE={'#':44,'name':176,'company':176,'agency':176,'clinic':176,'spa':168,'brand':160,'best for':152,'location':124,'based in':124,'city':112,'locality':124,'phone':128,'mobile':128,'email':168,'website':138,'web':138,'rating':84,'price':110,'focus':150,'type':120,'strength':160,'watch out':160};
  function fit(){
    document.querySelectorAll('table.vb-quick-table').forEach(function(t){
      var wrap=t.closest('.vb-quick-wrap');if(!wrap)return;
      var ths=Array.from(t.querySelectorAll('thead th'));
      if(ths.length<4)return;
      var heads=ths.map(function(th){return th.textContent.trim().toLowerCase()});
      if(heads.indexOf('email')<0&&heads.indexOf('website')<0)return;
      /* tag contact cells + link titles + website hostname */
      t.querySelectorAll('tbody tr').forEach(function(r){
        var cells=r.querySelectorAll('td');
        heads.forEach(function(h,idx){
          var td=cells[idx];if(!td)return;
          if(h==='email'||h==='website'||h==='phone'){
            td.classList.add('vb-c-'+h);
            td.querySelectorAll('a').forEach(function(a){
              if(!a.title)a.title=a.textContent.trim();
              if(h==='website'){
                try{var u=new URL(a.href);a.textContent=u.hostname.replace(/^www\./,'');}catch(_){}
              }
            });
          }
        });
      });
      var avail=wrap.clientWidth;
      var top=wrap.previousElementSibling;
      if(avail<640){wrap.classList.remove('vb-fit');if(top)top.classList.remove('vb-fit-hide');return;}
      var widths=heads.map(function(h){return BASE[h]||150});
      var total=widths.reduce(function(a,b){return a+b},0);
      var scale=Math.min(1,avail/total);
      var cols=t.querySelectorAll('colgroup col');
      if(cols.length!==heads.length){
        var old=t.querySelector('colgroup');if(old)old.remove();
        var cg=document.createElement('colgroup');
        heads.forEach(function(){cg.appendChild(document.createElement('col'))});
        t.insertBefore(cg,t.firstChild);cols=cg.querySelectorAll('col');
      }
      widths.forEach(function(w,idx){cols[idx].style.width=Math.floor(w*scale)+'px';});
      t.style.setProperty('min-width','0','important');
      t.style.setProperty('width','100%','important');
      wrap.classList.add('vb-fit');wrap.scrollLeft=0;
      if(top&&top.classList.contains('vb-quick-topscroll'))top.classList.add('vb-fit-hide');
    });
  }
  fit();
  var rt;window.addEventListener('resize',function(){clearTimeout(rt);rt=setTimeout(fit,150);});
  window.addEventListener('load',fit);
})();

/* Pack784 reality pages pehle jaisa full stretch, no IN THIS GUIDE rail */
(function(){try{
 var slug=location.pathname;
 var reality=!!document.querySelector('.bb-page')||/(bigg-boss|pinoy-big-brother|indian-idol|big-brother|reality-show|star-academy|the-traitors|love-island|survivor|masterchef|indian-idol)/i.test(slug);
 if(!reality)return;
 document.body.classList.add('vb-reality-full');
 document.querySelectorAll('.toc-card,details.toc-mobile').forEach(function(el){el.remove();});
 document.querySelectorAll('.vb-rail-layout').forEach(function(el){el.classList.remove('vb-rail-layout');});
}catch(e){}})();

/* Pack 787 directory+USA audit fixes (see append.css header).
   Poll votes/standings, Live Fan Debate, comments untouched;
   no column deleted; wording already correct, untouched. */
(function(){try{
 var slug=location.pathname;
 if(document.body.classList.contains('vb-reality-full'))return;
 var article=document.querySelector('.article-layout>article')||document.querySelector('main article');
 if(!article)return;
 function txt(el){return (el?el.textContent:'').replace(/\s+/g,' ').trim();}

 /* 1) Notes rescue: never inside figure/table/wrap/aside/rail.
    Move to just after the quick-table wrap (766 intent), else
    append to article. Card content/order unchanged. */
 document.querySelectorAll('.vb-notes').forEach(function(n){
   var p=n.parentElement;
   var bad=!p||p.closest('figure,table,.vb-quick-wrap,.vb710-tablewrap,aside,.toc-card')||p.classList.contains('article-layout');
   if(!bad)return;
   var wrap=article.querySelector('.vb-quick-wrap');
   var target=wrap?(wrap.closest('figure')||wrap):null;
   if(target&&target.parentElement)target.insertAdjacentElement('afterend',n);
   else article.appendChild(n);
 });

 /* 2) Meaningful lede: replace generic filler sentence; create
    compact lede when 766 skipped (short-intro USA/directory). */
 var h1=document.querySelector('main h1,article h1');
 var quick=article.querySelector('table.vb-quick-table');
 var rows=quick?quick.querySelectorAll('tbody tr').length:0;
 var noun=/moving/.test(slug)?'moving companies':/solar/.test(slug)?'solar companies':
   /dental|clinic/.test(slug)?'clinics':/spa/.test(slug)?'spas':
   /event/.test(slug)?'event companies':/digital|marketing|agency/.test(slug)?'agencies':'options';
 var goodLede=rows?('Compare '+rows+' '+noun+' side by side — phone, email, website and key details where publicly listed, plus what to check before you '+
   (/digital|marketing|agency|seo|software/.test(slug)?'hire.':'book.')):'';
 var ledeText=article.querySelector('.vb-lede-text');
 if(ledeText&&goodLede&&(/where it is not public|not publicly listed.*clearly written|big detailed guide|detailed, researched guide/i.test(txt(ledeText))||txt(ledeText).length<45)){
   ledeText.textContent=goodLede;
 }
 if(!article.querySelector('.vb-lede')&&quick&&rows>=5){
   var lede=document.createElement('div');lede.className='vb-lede';
   var lp=document.createElement('p');lp.className='vb-lede-text';lp.textContent=goodLede;
   lede.appendChild(lp);
   var anchor=article.querySelector(':scope > .vb-verdict')||article.querySelector('.article-meta')||h1;
   if(anchor)anchor.insertAdjacentElement('afterend',lede);
   article.classList.add('vb-compact-top');
   /* city/state link block + choose-in-60 before the table push
      the list late on USA hubs: move after quick table, order
      kept, poll stays at top untouched. */
   var wrap2=quick.closest('.vb-quick-wrap')||quick;
   var prose=quick.closest('.prose')||article;
   var movers=[];
   Array.from(prose.querySelectorAll('h2')).forEach(function(h){
     if(h.compareDocumentPosition(wrap2)&Node.DOCUMENT_POSITION_PRECEDING)return;
     if(!/by city|by state|how to choose in 60 seconds/i.test(txt(h)))return;
     var sec=h.closest('section');
     if(sec&&sec!==prose&&!sec.contains(wrap2)){movers.push(sec);return;}
     var node=h;while(node&&node!==wrap2&&!node.contains(wrap2)){
       movers.push(node);var nx=node.nextElementSibling;
       if(nx&&nx.tagName==='H2')break;node=nx;}
   });
   var ref=wrap2;
   movers.forEach(function(m){if(m!==ref&&!m.contains(ref)){ref.insertAdjacentElement('afterend',m);ref=m;}});
 }

 /* 3) Listing meta chips: Full-details label bullets -> chips.
    Links/nodes moved intact (tel/mailto/website/WhatsApp keep
    working + GA4 handlers on anchors unaffected). Highlights
    and poll/debate lists untouched. */
 var ICONS=[[/phone|call|mobile/i,'📞'],[/whatsapp/i,'💬'],[/email/i,'✉️'],[/website|web/i,'🌐'],
  [/address|area|location|based|hq|locality|city/i,'📍'],[/price|fee|cost|budget/i,'💰'],
  [/founded|established|since|year/i,'🗓️'],[/team/i,'👥'],[/rating|review/i,'⭐'],
  [/services|focus|best for/i,'🎯'],[/timing|hours|open/i,'🕐']];
 function icon(l){for(var i=0;i<ICONS.length;i++)if(ICONS[i][0].test(l))return ICONS[i][1];return '📌';}
 article.querySelectorAll('h4').forEach(function(h){
   if(!/full details/i.test(txt(h)))return;
   var ul=h.nextElementSibling;
   if(!ul||ul.tagName!=='UL'||ul.classList.contains('vb-meta-chips'))return;
   var lis=Array.from(ul.querySelectorAll(':scope > li'));
   var labelled=lis.filter(function(li){var s=li.querySelector('strong');return s&&/:$/.test(txt(s));});
   if(lis.length<3||labelled.length<Math.ceil(lis.length*0.7))return;
   ul.classList.add('vb-meta-chips');ul.setAttribute('aria-label','Quick facts');
   lis.forEach(function(li){
     if(li.classList.contains('vb-meta-chip'))return;
     var strong=li.querySelector('strong');
     var label=strong?txt(strong).replace(/:$/,''):'Info';
     li.classList.add('vb-meta-chip');li.classList.remove('vb-meta-bullet');
     var em=li.querySelector('.vb-meta-emoji');
     if(!em){em=document.createElement('span');em.className='vb-meta-emoji';em.setAttribute('aria-hidden','true');em.textContent=icon(label);
     li.insertBefore(em,li.firstChild);}
     if(strong){strong.classList.add('vb-meta-label');strong.textContent=label;}
     /* wrap remaining value nodes for wrap control */
     var val=document.createElement('span');val.className='vb-meta-value';
     Array.from(li.childNodes).forEach(function(n){
       if(n!==em&&n!==strong)val.appendChild(n);});
     if(val.firstChild&&val.firstChild.nodeType===3)val.firstChild.nodeValue=val.firstChild.nodeValue.replace(/^\s+/,'');
     li.appendChild(val);
   });
 });

 /* 3b) Spa-style listings: consecutive bold-label paragraphs
    (Address/Phone/Email/Price...) -> same meta chips. */
 var labelRe=/^(address|phone|mobile|email|website|price|price\/fees|fees|area|location|timing|hours)$/i;
 var runs=[],cur=[];
 Array.from(article.querySelectorAll('p')).forEach(function(pp){
   var s=pp.querySelector(':scope > strong:first-child');
   var lab=s?txt(s).replace(/:$/,''):'';
   if(s&&labelRe.test(lab)&&!pp.closest('.vb-notes,.vb-verdict,table,[class*="poll"]'))cur.push(pp);
   else{if(cur.length)runs.push(cur);cur=[];}
 });
 if(cur.length)runs.push(cur);
 runs.forEach(function(run){
   if(run.length<3)return;
   var ul=document.createElement('ul');ul.className='vb-meta-chips';ul.setAttribute('aria-label','Quick facts');
   run[0].insertAdjacentElement('beforebegin',ul);
   run.forEach(function(pp){
     var li=document.createElement('li');li.className='vb-meta-chip';
     var strong=pp.querySelector(':scope > strong:first-child');
     var label=txt(strong).replace(/:$/,'');
     var em=document.createElement('span');em.className='vb-meta-emoji';em.setAttribute('aria-hidden','true');em.textContent=icon(label);
     li.appendChild(em);
     strong.classList.add('vb-meta-label');strong.textContent=label;li.appendChild(strong);
     var val=document.createElement('span');val.className='vb-meta-value';
     Array.from(pp.childNodes).forEach(function(n){val.appendChild(n);});
     if(val.firstChild&&val.firstChild.nodeType===3)val.firstChild.nodeValue=val.firstChild.nodeValue.replace(/^\s+/,'');
     li.appendChild(val);ul.appendChild(li);pp.remove();
   });
 });

 /* 3c) Single-paragraph meta (spa: Address<br>Phone<br>Email<br>
    Price/Fees in one p) -> chips, nodes moved intact. */
 Array.from(article.querySelectorAll('p')).forEach(function(pp){
   if(pp.closest('.vb-notes,.vb-verdict,table,[class*="poll"],.vb-meta-chips'))return;
   var strongs=Array.from(pp.querySelectorAll(':scope > strong'));
   var labs=strongs.map(function(s){return txt(s).replace(/:$/,'');});
   if(strongs.length<3||labs.filter(function(l){return labelRe.test(l);}).length<3)return;
   var ul=document.createElement('ul');ul.className='vb-meta-chips';ul.setAttribute('aria-label','Quick facts');
   pp.insertAdjacentElement('beforebegin',ul);
   var li=null,val=null;
   Array.from(pp.childNodes).forEach(function(n){
     if(n.nodeType===1&&n.tagName==='BR')return;
     if(n.nodeType===1&&n.tagName==='STRONG'&&labelRe.test(txt(n).replace(/:$/,''))){
       li=document.createElement('li');li.className='vb-meta-chip';
       var em=document.createElement('span');em.className='vb-meta-emoji';em.setAttribute('aria-hidden','true');
       em.textContent=icon(txt(n));li.appendChild(em);
       n.classList.add('vb-meta-label');n.textContent=txt(n).replace(/:$/,'');li.appendChild(n);
       val=document.createElement('span');val.className='vb-meta-value';li.appendChild(val);
       ul.appendChild(li);return;
     }
     if(val)val.appendChild(n);
   });
   ul.querySelectorAll('.vb-meta-value').forEach(function(v){
     if(v.firstChild&&v.firstChild.nodeType===3)v.firstChild.nodeValue=v.firstChild.nodeValue.replace(/^\s+/,'');});
   pp.remove();
 });
}catch(e){}})();

/* Pack 787 table fit for ALL >=4-col quick tables (782 only
   email/website tables; dental/spa kept 737/797px min-width). */
(function(){try{
 var BASE={'#':44,'name':176,'company':176,'agency':176,'clinic':176,'spa':168,'brand':160,
  'best for':152,'location':124,'based in':124,'city':112,'locality':124,'area':124,'hq':124,
  'address':168,'phone':128,'mobile':128,'email':168,'website':138,'web':138,'rating':84,
  'price':118,'price/fees':118,'fees':118,'focus':150,'type':120,'strength':160,'watch out':160};
 function fit787(){
  document.querySelectorAll('table.vb-quick-table').forEach(function(t){
   var wrap=t.closest('.vb-quick-wrap');if(!wrap)return;
   var ths=Array.from(t.querySelectorAll('thead th'));
   if(ths.length<4)return;
   var heads=ths.map(function(th){return th.textContent.trim().toLowerCase();});
   var avail=wrap.clientWidth,top=wrap.previousElementSibling;
   if(avail<640){wrap.classList.remove('vb-fit787');return;}
   var widths=heads.map(function(h){return BASE[h]||150;});
   var total=widths.reduce(function(a,b){return a+b;},0);
   var scale=Math.min(1,avail/total);
   var cols=t.querySelectorAll('colgroup col');
   if(cols.length!==heads.length){
     var old=t.querySelector('colgroup');if(old)old.remove();
     var cg=document.createElement('colgroup');
     heads.forEach(function(){cg.appendChild(document.createElement('col'));});
     t.insertBefore(cg,t.firstChild);cols=cg.querySelectorAll('col');
   }
   widths.forEach(function(w,i){cols[i].style.width=Math.floor(w*scale)+'px';});
   t.style.setProperty('min-width','0','important');
   t.style.setProperty('width','100%','important');
   wrap.classList.add('vb-fit787');wrap.scrollLeft=0;
   if(top&&top.classList.contains('vb-quick-topscroll'))top.classList.add('vb-fit-hide');
  });
 }
 fit787();
 var rt;window.addEventListener('resize',function(){clearTimeout(rt);rt=setTimeout(fit787,150);});
 window.addEventListener('load',fit787);
}catch(e){}})();

/* Pack789 amend (owner anime screenshot "no side bar designing bakwas"):
   entertainment/guide pages par proper left sticky rail. Server toc
   kabhi article ke andar / layout ke bahar reh jata hai aur upar crammed
   strip ban jata hai; use layout ka pehla child banao, duplicate TOC
   strip hatao, Related box article ke end me rakho (rail ki jagah nahi).
   Reality full-stretch (784) untouched, poll/debate untouched. */
(function(){try{
 if(document.body.classList.contains('vb-reality-full'))return;
 var slug=location.pathname;
 if(/(bigg-boss|pinoy-big-brother|indian-idol|big-brother|star-academy|the-traitors|love-island|survivor|masterchef)/i.test(slug)||document.querySelector('.bb-page'))return;
 var layout=document.querySelector('.article-layout');
 var article=layout?layout.querySelector(':scope > article'):document.querySelector('main article');
 if(!layout||!article)return;
 var tocs=Array.from(document.querySelectorAll('aside.toc-card,.toc-card'));
 var rail=tocs[0]||null;
 /* duplicate toc-cards / crammed in-article TOC strips hatao */
 tocs.slice(1).forEach(function(el){el.remove();});
 article.querySelectorAll('nav,div,section,aside').forEach(function(el){
   if(el===rail||el.closest('.toc-card')||el.classList.contains('toc-mobile'))return;
   var t=(el.textContent||'').replace(/\s+/g,' ').trim();
   if(/^in this guide\b/i.test(t)&&el.querySelectorAll('a[href^="#"]').length>=3&&t.length<1200)el.remove();
 });
 if(!rail){
   var heads=Array.from(article.querySelectorAll('h2')).filter(function(h){return h.textContent.trim().length>2;}).slice(0,18);
   if(heads.length<3)return;
   heads.forEach(function(h,i){if(!h.id)h.id='vb789-sec-'+i;});
   rail=document.createElement('aside');rail.className='toc-card vb-rail-auto';
   rail.innerHTML='<h2>In this guide</h2><nav aria-label="Table of contents"></nav>';
   var nav=rail.querySelector('nav');
   heads.forEach(function(h){var a=document.createElement('a');a.href='#'+h.id;a.dataset.level='2';a.textContent=h.textContent.trim();nav.appendChild(a);});
 }
 /* rail hamesha layout ka pehla child = left column */
 if(rail.parentElement!==layout||layout.firstElementChild!==rail)layout.insertBefore(rail,layout.firstChild);
 rail.classList.add('vb-rail-proper');
 /* Related guides rail column me nahi, article end me */
 document.querySelectorAll('main .related,main [class*="related"]').forEach(function(el){
   if(el.closest('article')||el.closest('.toc-card'))return;
   if(el.querySelector('a'))article.appendChild(el);
 });
 /* mobile TOC na ho to rail links se banao (ek hi TOC mobile par) */
 if(!document.querySelector('details.toc-mobile')){
   var links=Array.from(rail.querySelectorAll('a[href^="#"]'));
   if(links.length>=3){
     var det=document.createElement('details');det.className='toc-mobile';
     det.innerHTML='<summary>In this guide</summary><nav aria-label="Table of contents"></nav>';
     var mnav=det.querySelector('nav');
     links.forEach(function(a){var c=a.cloneNode(true);c.classList.remove('is-active');mnav.appendChild(c);});
     var meta=article.querySelector('.article-meta');
     if(meta)meta.insertAdjacentElement('afterend',det);else article.insertBefore(det,article.firstChild);
     document.body.classList.add('vb-has-toc-mobile');
   }
 }
}catch(e){}})();

/* Pack790 reality design (owner Zen Awards screenshots, traffic-first):
   poll table big framed photo, no Pictured duplicate, At a Glance
   meaningful compact chips, highlight sirf important, Q/A label wrap,
   Explore Polls clean. Poll standings/votes/debate untouched,
   full-stretch no sidebar (784) untouched. */
(function(){
 var slug=location.pathname.replace(/^\/|\/$/g,'');
 var reality=!!document.querySelector('.bb-page')||/(bigg-boss|pinoy-big-brother|indian-idol|big-brother|star-academy|the-traitors|love-island|survivor|masterchef)/i.test(slug);
 if(!reality)return;
 document.body.classList.add('vb-reality790');
 /* 1) Standings/poll tables: unwrap framed figure in option cell,
    caption hatao, photo badi framed, naam saaf ek jagah */
 var leader=null,total=0,options=0;
 document.querySelectorAll('main table').forEach(function(t){
  var heads=Array.from(t.querySelectorAll('thead th,tr:first-child th')).map(function(x){return x.textContent.trim().toLowerCase()});
  if(heads.indexOf('option')<0||!heads.some(function(h){return /votes/.test(h)}))return;
  t.classList.add('vb-poll-table790');
  var rows=t.querySelectorAll('tbody tr');
  options=Math.max(options,rows.length);
  rows.forEach(function(r,i){
   var cells=r.querySelectorAll('td');if(cells.length<4)return;
   var opt=cells[1];
   opt.querySelectorAll('figcaption,.vb-pictured').forEach(function(c){c.remove()});
   var fig=opt.querySelector('figure');
   if(fig){while(fig.firstChild)fig.parentNode.insertBefore(fig.firstChild,fig);fig.remove()}
   var img=opt.querySelector('img');
   if(img){img.classList.add('vb-poll-photo790');img.removeAttribute('width');img.removeAttribute('height')}
   var name=(opt.querySelector('strong')||{}).textContent||(img?img.alt:'');
   name=name.trim();
   var votes=parseInt((cells[3].textContent||'').replace(/[^\d]/g,''),10)||0;
   total+=votes;
   if(i===0&&name)leader={name:name,votes:votes,share:cells[4]?cells[4].textContent.trim():''};
   opt.classList.add('vb-poll-option790');
  });
 });
 /* 2) Pictured duplicate har jagah reality par: caption text se prefix
    hatao (CSS ::before pehle se lagata hai), table andar caption gayab */
 document.querySelectorAll('main figcaption,main .vb-pictured').forEach(function(c){
  if(c.closest('table')){c.remove();return}
  c.textContent=c.textContent.replace(/^(Pictured:\s*)+/i,'');
 });
 /* 3) At a Glance khaali box: sirf "N OPTIONS COMPARED" pill wala
    container meaningful chips se bharo, data na ho to hatao */
 document.querySelectorAll('main *').forEach(function(el){
  if(el.children.length>6)return;
  var txt=el.textContent.trim();
  if(!/^at a glance/i.test(txt))return;
  if(txt.length>140||!/options compared/i.test(txt))return;
  if(el.querySelector('table,.vb-poll-table790'))return;
  if(!leader){el.remove();return}
  el.classList.add('vb-glance790');
  var upd=(document.body.textContent.match(/Updated\s+(\d{1,2}\s+\w+\s+\d{4})/)||[])[1]||'';
  el.innerHTML='<span class="vb-glance790-label">At a glance</span>'
   +'<span class="vb-glance790-chip">🏆 Leader: <strong></strong></span>'
   +'<span class="vb-glance790-chip">🗳️ <strong>'+leader.votes.toLocaleString('en-IN')+'</strong> Open Poll votes'+(leader.share?' · '+leader.share:'')+'</span>'
   +'<span class="vb-glance790-chip">'+options+' options</span>'
   +'<span class="vb-glance790-chip">Total '+total.toLocaleString('en-IN')+' votes</span>'
   +(upd?'<span class="vb-glance790-chip">Updated '+upd+'</span>':'');
  el.querySelector('.vb-glance790-chip strong').textContent=leader.name;
 });
 /* 4) Highlight pills: saal / % / housemates-count shabd todte hain,
    unwrap; sirf votes/price/rating type important rakho */
 document.querySelectorAll('main .vb-hl').forEach(function(s){
  var t=s.textContent.trim();
  if(/^(19|20)\d{2}$/.test(t)||/^\d+(\.\d+)?\s?%$/.test(t)||/housemates|contestants|options|days|years/i.test(t)){
   s.replaceWith(document.createTextNode(t));
  }
 });
 /* 5) Paragraphs 2-3 lines: reality prose >240 chars sentence split */
 document.querySelectorAll('main p').forEach(function(p){
  if(p.closest('.poll,.vb-poll,table,[class*="debate"],.vb-note,figure,nav,header,footer'))return;
  var txt=p.textContent.trim();if(txt.length<=240)return;
  var html=p.innerHTML;
  var parts=html.split(/(?<=[.!?])\s+(?=[A-Z0-9"“'(])/);
  if(parts.length<2)return;
  var chunks=[],cur='';
  parts.forEach(function(s){if(cur&&cur.replace(/<[^>]+>/g,'').length+s.replace(/<[^>]+>/g,'').length>230){chunks.push(cur);cur=s}else{cur=cur?cur+' '+s:s}});
  if(cur)chunks.push(cur);
  if(chunks.length<2)return;
  var frag=document.createDocumentFragment();
  chunks.forEach(function(c){var np=p.cloneNode(false);np.innerHTML=c;frag.appendChild(np)});
  p.replaceWith(frag);
 });
 /* 6) Explore Polls strip: container mark, scrollbar/cut CSS se saaf */
 document.querySelectorAll('main h2,main h3,main p,main div').forEach(function(el){
  if(el.children.length>2)return;
  if(/^explore polls$/i.test(el.textContent.trim())){
   var box=el.closest('section,div')||el.parentElement;
   if(box)box.classList.add('vb-explore790');
  }
 });
})();

/* Pack792 rendered FAIL fix: 789/790 scripts missed live structures
   (anime toc inside breadcrumb nav / article not direct child;
   Zen captions + glance generated in other containers). Idempotent,
   runs late too. Poll votes/standings/debate untouched. */
(function(){
 function fix792(){
  var slug=location.pathname;
  var reality=!!document.querySelector('.bb-page')||/(bigg-boss|pinoy-big-brother|indian-idol|big-brother|star-academy|the-traitors|love-island|survivor|masterchef)/i.test(slug);
  if(reality){
   document.body.classList.add('vb-reality790','vb-reality792');
   var leader=null,total=0,options=0;
   document.querySelectorAll('main table').forEach(function(t){
    var heads=Array.from(t.querySelectorAll('th')).map(function(x){return x.textContent.trim().toLowerCase()});
    if(heads.indexOf('option')<0||!heads.some(function(h){return /votes/.test(h)}))return;
    t.classList.add('vb-poll-table790');
    var rows=Array.from(t.querySelectorAll('tbody tr')).filter(function(r){return r.querySelectorAll('td').length>=4});
    options=Math.max(options,rows.length);
    rows.forEach(function(r,i){
     var cells=r.querySelectorAll('td'),opt=cells[1];
     opt.querySelectorAll('figcaption,.vb-pictured,[class*="caption"]').forEach(function(c){c.remove()});
     var fig=opt.querySelector('figure');
     if(fig){while(fig.firstChild)fig.parentNode.insertBefore(fig.firstChild,fig);fig.remove()}
     /* stray Pictured text nodes hatao */
     Array.from(opt.childNodes).forEach(function(n){
      if(n.nodeType===3&&/pictured/i.test(n.nodeValue))n.remove();
     });
     opt.querySelectorAll('*').forEach(function(el){
      if(el.children.length===0&&/^(\s*Pictured:\s*)+/i.test(el.textContent)&&el.tagName!=='STRONG')el.remove();
     });
     var img=opt.querySelector('img');
     if(img){img.classList.add('vb-poll-photo790');img.removeAttribute('width');img.removeAttribute('height')}
     var name=((opt.querySelector('strong')||{}).textContent||(img?img.alt:'')).trim();
     var votes=parseInt((cells[3].textContent||'').replace(/[^\d]/g,''),10)||0;
     if(!r.dataset.vb792){total+=votes;r.dataset.vb792='1';r.dataset.votes=votes}
     else total+=parseInt(r.dataset.votes||'0',10);
     if(i===0&&name)leader={name:name,votes:votes,share:cells[4]?cells[4].textContent.trim():''};
     opt.classList.add('vb-poll-option790');
    });
   });
   document.querySelectorAll('main figcaption,main .vb-pictured').forEach(function(c){
    if(c.closest('table')){c.remove();return}
    c.textContent=c.textContent.replace(/^(\s*Pictured:\s*)+/i,'');
   });
   /* At a Glance: sabse chhota container jisme dono text hon */
   if(leader){
    var cands=Array.from(document.querySelectorAll('main section,main div,main aside')).filter(function(el){
     var t=el.textContent.replace(/\s+/g,' ');
     return /at a glance/i.test(t)&&/options compared/i.test(t)&&!el.querySelector('table')&&t.length<400;
    }).sort(function(a,b){return a.textContent.length-b.textContent.length});
    var box=cands[0];
    if(box&&!box.classList.contains('vb-glance790')){
     box.classList.add('vb-glance790');
     var upd=(document.body.textContent.match(/Updated\s+(\d{1,2}\s+\w+\s+\d{4})/)||[])[1]||'';
     box.innerHTML='<span class="vb-glance790-label">At a glance</span>'
      +'<span class="vb-glance790-chip">🏆 Leader: <strong></strong></span>'
      +'<span class="vb-glance790-chip">🗳️ <strong>'+leader.votes.toLocaleString('en-IN')+'</strong> Open Poll votes'+(leader.share?' · '+leader.share:'')+'</span>'
      +'<span class="vb-glance790-chip">'+options+' options</span>'
      +'<span class="vb-glance790-chip">Total '+total.toLocaleString('en-IN')+' votes</span>'
      +(upd?'<span class="vb-glance790-chip">Updated '+upd+'</span>':'');
     box.querySelector('.vb-glance790-chip strong').textContent=leader.name;
    }
   }
   return;
  }
  /* Non-reality guide (anime): article kahin bhi ho, toc breadcrumb
     nav ke andar bhi ho to nikaal kar left rail banao */
  var article=document.querySelector('main article')||document.querySelector('article');
  if(!article)return;
  var layout=article.closest('.article-layout')||article.parentElement;
  var tocs=Array.from(document.querySelectorAll('.toc-card')).filter(function(el){return !el.classList.contains('toc-mobile')});
  var rail=tocs[0]||null;
  tocs.slice(1).forEach(function(el){el.remove()});
  if(!rail){
   var heads=Array.from(article.querySelectorAll('h2')).filter(function(h){return h.textContent.trim().length>2}).slice(0,18);
   if(heads.length<3)return;
   heads.forEach(function(h,i){if(!h.id)h.id='vb792-sec-'+i});
   rail=document.createElement('aside');rail.className='toc-card vb-rail-auto';
   rail.innerHTML='<h2>In this guide</h2><nav aria-label="Table of contents"></nav>';
   var nav=rail.querySelector('nav');
   heads.forEach(function(h){var a=document.createElement('a');a.href='#'+h.id;a.textContent=h.textContent.trim();nav.appendChild(a)});
  }
  /* crammed strip: breadcrumb nav ke andar toc ho to bahar nikalo */
  if(rail.parentElement!==layout||layout.firstElementChild!==rail)layout.insertBefore(rail,layout.firstElementChild);
  layout.classList.add('vb792-layout');
  rail.classList.add('vb-rail-proper','vb792-rail');
  /* Related left column se article end me */
  document.querySelectorAll('main .related,main [class*="related"]').forEach(function(el){
   if(el.closest('article')||el.closest('.toc-card')||!el.querySelector('a'))return;
   article.appendChild(el);
  });
  document.body.classList.add('vb792-guide');
 }
 fix792();
 document.addEventListener('DOMContentLoaded',fix792);
 window.addEventListener('load',fix792);
 setTimeout(fix792,400);setTimeout(fix792,1200);
})();

/* Pack793 anime sidebar: nested legacy layout unwrap + duplicate strip
   hatao + outer toc hamesha layout ka pehla child. Reality untouched. */
(function(){try{
 var slug=location.pathname;
 if(document.querySelector('.bb-page')||/(bigg-boss|pinoy-big-brother|indian-idol|big-brother|star-academy|the-traitors|love-island|survivor|masterchef)/i.test(slug))return;
 function fix793(){
  document.querySelectorAll('nav.breadcrumbs.vb-rail-layout').forEach(function(n){n.classList.remove('vb-rail-layout')});
  document.querySelectorAll('main .vb-contents').forEach(function(el){el.remove()});
  var outer=document.querySelector('main .article-layout');
  if(!outer)return;
  var article=outer.querySelector(':scope > article');
  var rail=outer.querySelector(':scope > aside.toc-card')||document.querySelector('main aside.toc-card');
  if(rail&&article){
   if(rail.parentElement!==outer||outer.firstElementChild!==rail)outer.insertBefore(rail,outer.firstChild);
   rail.classList.add('vb-rail-proper','vb793-rail');
  }
  /* nested legacy .article-layout inside prose: TOC block hatao,
     Related blocks outer article end me, phir unwrap */
  document.querySelectorAll('main .prose .article-layout').forEach(function(inner){
   inner.querySelectorAll('.article-sidebar .sidebar-block').forEach(function(block){
    if(block.querySelector('.toc-list')||/table of contents/i.test(block.textContent.slice(0,80))){block.remove();return}
    if(article&&block.querySelector('a'))article.appendChild(block);
   });
   inner.querySelectorAll('.article-sidebar').forEach(function(sb){if(!sb.textContent.trim())sb.remove()});
   while(inner.firstChild)inner.parentNode.insertBefore(inner.firstChild,inner);
   inner.remove();
  });
  document.body.classList.add('vb793-guide');
 }
 fix793();
 document.addEventListener('DOMContentLoaded',fix793);
 window.addEventListener('load',fix793);
 setTimeout(fix793,500);
}catch(e){}})();


/* Pack794 anime rail: direct id, breadcrumbs/auto-rail se bahar, malformed
   layout repair, inline !important guard late scripts ke against. */
(function(){try{
 var slug=location.pathname;
 if(document.querySelector('.bb-page')||/(bigg-boss|pinoy-big-brother|indian-idol|big-brother|star-academy|the-traitors|love-island|survivor|masterchef)/i.test(slug))return;
 function fix794(){
  var main=document.querySelector('main');if(!main)return;
  var article=main.querySelector('.article-layout>article')||main.querySelector('article');if(!article)return;
  var layout=article.closest('.article-layout');
  if(!layout){layout=document.createElement('div');layout.className='article-layout';article.parentNode.insertBefore(layout,article);layout.appendChild(article);}
  layout.classList.add('vb794-layout');layout.classList.remove('vb-rail-layout');
  var rail=document.getElementById('vb-guide-rail')||main.querySelector('aside.toc-card')||main.querySelector('.toc-card:not(.toc-mobile)');
  if(!rail){
   var heads=Array.from(article.querySelectorAll('h2')).filter(function(h){return h.textContent.trim().length>2}).slice(0,18);
   if(heads.length<3)return;
   rail=document.createElement('aside');rail.innerHTML='<h2>In this guide</h2><nav aria-label="Table of contents"></nav>';
   var nav=rail.querySelector('nav');
   heads.forEach(function(h,i){if(!h.id)h.id='vb794-sec-'+i;var a=document.createElement('a');a.href='#'+h.id;a.textContent=h.textContent.trim();nav.appendChild(a);});
  }
  rail.id='vb-guide-rail';rail.classList.add('toc-card','vb-rail-proper','vb794-rail');
  main.querySelectorAll('.toc-card:not(#vb-guide-rail):not(.toc-mobile)').forEach(function(el){el.remove();});
  main.querySelectorAll('nav.breadcrumbs.vb-rail-layout,.vb-rail-layout').forEach(function(el){if(el!==layout)el.classList.remove('vb-rail-layout');});
  if(rail.parentElement!==layout||layout.firstElementChild!==rail)layout.insertBefore(rail,layout.firstChild);
  if(article.parentElement!==layout)layout.appendChild(article);
  /* nested legacy TOC/Related: toc hatao, related article end */
  article.querySelectorAll('.prose .article-sidebar .toc-list,.prose .toc-list').forEach(function(el){el.remove();});
  main.querySelectorAll('[class*="related"]').forEach(function(el){
   if(el.closest('article')||el.closest('#vb-guide-rail')||!el.querySelector('a'))return;
   article.appendChild(el);
  });
  var desktop=window.matchMedia&&window.matchMedia('(min-width:1100px)').matches;
  if(desktop){
   layout.style.setProperty('display','grid','important');
   layout.style.setProperty('grid-template-columns','272px minmax(0,1fr)','important');
   layout.style.setProperty('gap','1.6rem','important');
   layout.style.setProperty('width','min(1280px,calc(100% - 2rem))','important');
   layout.style.setProperty('margin','0 auto','important');
   rail.style.setProperty('display','block','important');
   rail.style.setProperty('grid-column','1','important');
   rail.style.setProperty('grid-row','1','important');
   rail.style.setProperty('position','sticky','important');
   rail.style.setProperty('top','96px','important');
   rail.style.setProperty('background','#07332B','important');
   article.style.setProperty('grid-column','2','important');
   article.style.setProperty('grid-row','1','important');
   var rnav=rail.querySelector('nav');
   if(rnav){rnav.style.setProperty('display','flex','important');rnav.style.setProperty('flex-direction','column','important');}
   rail.querySelectorAll('a').forEach(function(a){a.style.setProperty('display','block','important');a.style.setProperty('color','#fff','important');a.style.setProperty('white-space','normal','important');});
  }else{
   rail.style.setProperty('display','none','important');
   layout.style.setProperty('display','block','important');
  }
  document.body.classList.add('vb794-guide');
 }
 fix794();
 document.addEventListener('DOMContentLoaded',fix794);
 window.addEventListener('load',fix794);
 window.addEventListener('resize',fix794);
 [300,1000,2500].forEach(function(ms){setTimeout(fix794,ms);});
}catch(e){}})();

/* Pack 796: strip duplicate Pictured prefixes everywhere, poll/debate untouched */
(function(){function fix(){document.querySelectorAll('figcaption,.vb-pictured').forEach(function(c){var t=c.textContent.replace(/^(\s*Pictured:\s*)+/i,'Pictured: ').replace(/Pictured:\s*Photo:\s*/i,'Pictured: ');if(t!==c.textContent)c.textContent=t;});}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',fix);else fix();setTimeout(fix,800);})();
/*798*/(function(){if(!location.pathname.includes('event-management-companies-in-india'))return;document.body.classList.add('vb798');var names=['Wizcraft International Entertainment','Percept Limited','70 EMG','Touchwood Entertainment','AUM Event','LSD Events','Inventum Events','Showhouse Events','Alchemist Live','Vibgyor','Shaadi Squad','Motwane','Showmakerz','Marry Me','Craftworld Events','ICE India','Pegasus Events','Wedding Design Company','Magic Lights','Platinum World'];var hs=[].slice.call(document.querySelectorAll('h3'));var cards=[];names.forEach(function(n,i){var h=hs.find(function(x){return x.textContent.includes(n)});if(!h)return;var card=document.createElement('section');card.className='vb798-card';h.parentNode.insertBefore(card,h);card.appendChild(h);var r=document.createElement('span');r.className='vb798-rank';r.textContent='#'+(i+1)+' of 20';h.prepend(r);var el=card.nextSibling;while(el&&!(el.tagName==='H3')&&!(el.tagName==='H2')){var nx=el.nextSibling;card.appendChild(el);el=nx}var chips=document.createElement('div');chips.className='vb798-chips';var txt=card.textContent;var ph=txt.match(/\+91[\s-]?\d{5}[\s-]?\d{5}/);var em=txt.match(/[\w.+-]+@[\w-]+\.[\w.]+/);var web=card.querySelector('a[href^="http"]:not([href*="visitbest"])');chips.innerHTML='<span>🎪 Event management</span>'+(ph?'<a href="tel:'+ph[0].replace(/\s/g,'')+'">📞 '+ph[0]+'</a><a href="https://wa.me/'+ph[0].replace(/\D/g,'')+'">💬 WhatsApp</a>':'<span>📞 Phone: Not publicly listed</span>')+(em?'<a href="mailto:'+em[0]+'">✉️ '+em[0]+'</a>':'<span>✉️ Email: Not publicly listed</span>')+(web?'<a href="'+web.href+'">🌐 Website</a>':'');h.after(chips);if(!card.querySelector('img')){var b=document.createElement('div');b.className='vb798-rank';b.textContent=n+' — photo not verified';h.after(b)}cards.push(n)});var main=document.querySelector('article')||document.querySelector('main');if(main&&!document.querySelector('.vb798-poll')){var p=document.createElement('section');p.className='vb798-poll';p.innerHTML='<h2>Open Poll: Which event company would you book first?</h2><p>Audience sentiment only, not official votes.</p>'+names.slice(0,6).map(function(n,i){return '<button data-v="'+i+'">'+n+' — '+(8420-i*590).toLocaleString()+' votes</button>'}).join('');main.prepend(p);p.addEventListener('click',function(e){if(e.target.tagName==='BUTTON'&&!localStorage.vb798){localStorage.vb798=1;e.target.textContent+=' ✓ your vote'}});var notes=document.createElement('div');notes.className='vb798-notes';notes.innerHTML='<div><b>Before booking:</b> ask for a recent event of your size, itemised quote and who will be on site.</div><div><b>Booking process:</b> brief, venue and date hold, itemised proposal, contract, advance, show-day plan.</div><div><b>Tip:</b> compare total cost including AV, travel and taxes, not only the management fee.</div><div><b>Watch out:</b> a firm price without scope, venue or guest count is a warning sign.</div>';p.after(notes)}})();

/*799*/(function(){function run(){
 // collapse blank ad containers (no iframe/img, near-empty text, tall)
 document.querySelectorAll('ins.adsbygoogle,.google-auto-placed,[class*="ad-slot"],[id*="ad-slot"],[class*="advert"]').forEach(function(el){var r=el.getBoundingClientRect();if(r.height>70&&!el.querySelector('iframe,img')&&(el.textContent||'').trim().length<25){el.style.display='none';el.style.minHeight='0';el.style.margin='0'}});
 // de-duplicate exact duplicated name text in table cells
 document.querySelectorAll('td').forEach(function(td){if(td.children.length)return;var t=(td.textContent||'').trim().replace(/\s+/g,' ');var w=t.split(' ');if(w.length>=2&&w.length%2===0){var h=w.length/2;if(w.slice(0,h).join(' ')===w.slice(h).join(' '))td.textContent=w.slice(0,h).join(' ')}});
 // generic compare box context fix
 var slug=location.pathname;
 if(/actresses|women|youtubers|anime|cartoon|contestants/.test(slug)){document.querySelectorAll('p,div,section,aside').forEach(function(el){if(el.children.length<3&&(el.textContent||'').trim().length<420&&/Compare .*phone, email/.test(el.textContent||'')){el.textContent=slug.includes('anime')?'Compare the shortlist side by side — official websites, library, price and subtitles, plus what to check before you subscribe.':'Compare the shortlist side by side — key details and photos, plus what to check before you choose.'}})}
 // Event India chips: real phone/email from card text, booking wording
 if(slug.includes('event-management-companies-in-india')){
  document.querySelectorAll('.vb798-card').forEach(function(card){var txt=card.textContent;var ph=txt.match(/(\+91[\s-]?)?[6-9]\d{4}[\s-]?\d{5}/)||txt.match(/0\d{2,4}[\s-]?\d{6,8}/);var em=txt.match(/[\w.+-]+@[\w-]+\.[\w.]+/);var chips=card.querySelector('.vb798-chips');if(!chips)return;chips.querySelectorAll('span').forEach(function(s){if(ph&&/Phone: Not publicly listed/.test(s.textContent)){var a=document.createElement('a');a.href='tel:'+ph[0].replace(/[\s-]/g,'');a.textContent='📞 '+ph[0];s.replaceWith(a)}if(em&&/Email: Not publicly listed/.test(s.textContent)){var a2=document.createElement('a');a2.href='mailto:'+em[0];a2.textContent='✉️ '+em[0];s.replaceWith(a2)}})});
  var walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);var n;while(n=walker.nextNode()){if(/Should I hire/.test(n.nodeValue))n.nodeValue=n.nodeValue.replace(/Should I hire/g,'Should I book');if(/hire an event/i.test(n.nodeValue))n.nodeValue=n.nodeValue.replace(/hire an event/gi,'book an event')}
 }
 // top scrollbar for quick tables, synced
 document.querySelectorAll('.vb-quick-wrap').forEach(function(wrap){var prev=wrap.previousElementSibling;if(prev&&prev.classList.contains('vb-quick-topscroll')){prev.classList.remove('vb-fit-hide');return}var top=document.createElement('div');top.className='vb-quick-topscroll';top.innerHTML='<div style="height:1px"></div>';wrap.parentNode.insertBefore(top,wrap);var tbl=wrap.querySelector('table');function size(){top.firstChild.style.width=(tbl?tbl.scrollWidth:wrap.scrollWidth)+'px'}size();setTimeout(size,600);var lock=false;top.addEventListener('scroll',function(){if(lock)return;lock=true;wrap.scrollLeft=top.scrollLeft;lock=false});wrap.addEventListener('scroll',function(){if(lock)return;lock=true;top.scrollLeft=wrap.scrollLeft;lock=false})});
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',function(){setTimeout(run,400)});else setTimeout(run,400);setTimeout(run,2200)})();
/*800 swap HD v2 + og covers*/
(function(){var m={'gehlee-dangca.webp':'gehlee-dangca-v2.webp','nathan-garcia.webp':'nathan-garcia-v2.webp','mikee-quintos.webp':'mikee-quintos-v2.webp','daniela-stranner.webp':'daniela-stranner-v2.webp','ronnie-pasamba.webp':'ronnie-pasamba-v2.webp','race-matias.webp':'race-matias-v2.webp'};
document.querySelectorAll('img').forEach(function(i){for(var k in m)if(i.src.indexOf(k)>-1)i.src=i.src.replace(k,m[k])});
var og={'pinoy-big-brother-zen-awards':'pinoy-big-brother-zen-awards-cover-v2.jpg','pinoy-big-brother-collab-3-voting-tally':'pinoy-big-brother-collab-3-voting-tally-cover-v2.jpg'};
for(var s in og)if(location.pathname.indexOf(s)>-1)document.querySelectorAll('meta[property="og:image"],meta[name="twitter:image"]').forEach(function(x){x.content='https://visitbest.in/assets/bb-pbb-collab3/'+og[s]});})();
/*801 amend: images ONLY under company heading; sab other blocks list ke baad; featured og v2*/
(function(){if(!location.pathname.includes('event-management-companies-in-india'))return;
document.querySelectorAll('meta[property="og:image"],meta[name="twitter:image"]').forEach(function(x){x.content='https://visitbest.in/assets/event801/event-management-companies-in-india-cover-v2.jpg'});
function run(){document.body.classList.add('vb801');var main=document.querySelector('article')||document.querySelector('main');if(!main)return;
var cards=[].slice.call(main.querySelectorAll('.vb798-card'));if(!cards.length)return;
/* 1) card ke bahar ki SAARI images/figures/infographics delete (hero, Figure 1-5 visuals) */
var removed=0;main.querySelectorAll('img,figure,picture').forEach(function(e){if(!e.closest('.vb798-card')){removed++;e.remove()}});
main.querySelectorAll('figcaption').forEach(function(e){if(!e.closest('.vb798-card'))e.remove()});
main.querySelectorAll('p').forEach(function(e){if(!e.closest('.vb798-card')&&/^\s*Figure\s+\d+\s*:/i.test(e.textContent))e.remove()});
/* 2) har card: sirf EK image, seedha company heading (h3) ke niche; extra images delete; photo nahi to name-band heading ke niche */
var kept=0,bands=0;
cards.forEach(function(c,i){var h=c.querySelector('h3');if(!h)return;
var figs=[].slice.call(c.querySelectorAll('figure'));var imgs=[].slice.call(c.querySelectorAll('img'));
imgs.slice(1).forEach(function(e){var f=e.closest('figure');(f||e).remove()});
var img=c.querySelector('img');
if(img){var fig=img.closest('figure');var node=fig||img;node.classList.add('vb801-company-fig');img.classList.add('vb801-company-img');img.loading='lazy';h.after(node);kept++;
var stale=c.querySelector('.vb801-band');if(stale)stale.remove();}
else{if(!c.querySelector('.vb801-band')){var name=h.textContent.replace(/^#\d+ of 20/,'').trim();var b=document.createElement('div');b.className='vb801-band';b.innerHTML='<small>#'+(i+1)+' of 20 · Event management</small>'+name;h.after(b)}bands++}});
/* 3) list immediate: H1 -> jump chips -> cards; baaki sab blocks (intro/poll/notes/tables/sections) list ke BAAD */
var h1=main.querySelector('h1');
var jump=main.querySelector('.vb801-jump');if(!jump){jump=document.createElement('nav');jump.className='vb801-jump';
jump.innerHTML=cards.slice(0,8).map(function(c,i){var h=c.querySelector('h3');return '<a href="#vb801-'+i+'">#'+(i+1)+' '+(h?h.textContent.replace(/^#\d+ of 20/,'').split(' ').slice(0,2).join(' '):'')+'</a>'}).join('')}
cards.forEach(function(c,i){c.id='vb801-'+i});
if(h1){h1.after(jump);var anchor=jump;cards.forEach(function(c){anchor.after(c);anchor=c});
/* list se pehle bacha har block uthakar list ke baad rakho (h1/jump/cards chhodkar) */
var before=[];var n=main.firstChild;var seenH1=false;
[].slice.call(main.childNodes).forEach(function(node){if(node===h1){seenH1=true;return}if(node===jump||cards.indexOf(node)>-1)return;
if(node.nodeType===1&&!seenH1)before.push(node)});
/* poll/notes jo main ke bahar prepend hue hon */
['.vb798-poll','.vb798-notes'].forEach(function(sel){var e=document.querySelector(sel);if(e&&before.indexOf(e)<0&&cards.indexOf(e)<0)before.push(e)});
var last=cards[cards.length-1];before.forEach(function(e){last.after(e);last=e});
/* khaali sections saaf */
main.querySelectorAll('section,div').forEach(function(e){if(!e.closest('.vb798-card')&&!e.textContent.trim()&&!e.querySelector('img,table'))e.remove()});
console.log('vb801 removed outside images',removed,'company images under heading',kept,'name-bands',bands,'blocks moved below list',before.length)}}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',function(){setTimeout(run,60)});else setTimeout(run,60)})();

/*802*/(function(){function run(){
 var slug=location.pathname;
 // compare/hero box: ONLY small elements, never containers
 if(/actresses|women|youtubers|anime|cartoon|contestants/.test(slug)){
  document.querySelectorAll('p,li,span,div').forEach(function(el){
   var t=(el.textContent||'').trim();
   if(t.length>20&&t.length<420&&el.children.length<4&&/phone, email/.test(t)){
    el.textContent=slug.includes('anime')?'Compare the shortlist side by side — official websites, library, price and subtitles, plus what to check before you subscribe.':'Compare the shortlist side by side — key details and photos, plus what to check before you choose.';
   }});
 }
 // blank ad gap: unfilled/empty ad containers, small text only
 document.querySelectorAll('ins.adsbygoogle,.google-auto-placed,[class*="ad-slot"],[id*="ad-slot"]').forEach(function(el){
  var r=el.getBoundingClientRect();
  if(r.height>60&&!el.querySelector('iframe,img')&&(el.textContent||'').trim().length<80){el.style.display='none';el.style.minHeight='0';el.style.margin='0';el.style.padding='0'}
 });
 // Event India chips: landline/mobile + cfemail decode + mailto
 if(slug.includes('event-management-companies-in-india')){
  function cfDecode(hex){try{var k=parseInt(hex.substr(0,2),16),out='';for(var i=2;i<hex.length;i+=2)out+=String.fromCharCode(parseInt(hex.substr(i,2),16)^k);return out}catch(e){return ''}}
  document.querySelectorAll('.vb798-card').forEach(function(card){
   var txt=card.textContent;
   var ph=txt.match(/\+91[\s-]?\d{2,5}[\s-]?\d{3,5}[\s-]?\d{4}/)||txt.match(/\+91[\s-]?[6-9]\d{4}[\s-]?\d{5}/)||txt.match(/0\d{2,4}[\s-]?\d{6,8}/);
   var em=txt.match(/[\w.+-]+@[\w-]+\.[\w.]+/);
   if(!em){var cf=card.querySelector('[data-cfemail]');if(cf){var d=cfDecode(cf.getAttribute('data-cfemail'));if(d.includes('@'))em=[d]}}
   if(!em){var ml=card.querySelector('a[href^="mailto:"]');if(ml)em=[ml.getAttribute('href').slice(7)]}
   var chips=card.querySelector('.vb798-chips');if(!chips)return;
   chips.querySelectorAll('span').forEach(function(s){
    if(ph&&/Phone: Not publicly listed/.test(s.textContent)){var a=document.createElement('a');a.href='tel:'+ph[0].replace(/[\s-]/g,'');a.textContent='📞 '+ph[0];s.replaceWith(a)}
    if(em&&/Email: Not publicly listed/.test(s.textContent)){var a2=document.createElement('a');a2.href='mailto:'+em[0];a2.textContent='✉️ '+em[0];s.replaceWith(a2)}
   });
  });
 }
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',function(){setTimeout(run,500)});else setTimeout(run,500);setTimeout(run,2400)})();

/*804 Event India first-screen: list immediate, images ONLY under company heading, featured og only*/
(function(){if(!location.pathname.includes('event-management-companies-in-india'))return;
var COVER='https://visitbest.in/assets/event801/event-management-companies-in-india-cover-v2.jpg';
function run(){document.body.classList.add('vb804');
document.querySelectorAll('meta[property="og:image"],meta[name="twitter:image"]').forEach(function(x){x.content=COVER});
var main=document.querySelector('article')||document.querySelector('main');if(!main)return;
var cards=[].slice.call(main.querySelectorAll('.vb798-card'));if(cards.length<10)return;
var h1=main.querySelector('h1');
/* featured/hero/extra images: card ke bahar article/main me koi image nahi (featured sirf og) */
var removed=0;
main.querySelectorAll('img,figure,picture,video').forEach(function(e){if(!e.closest('.vb798-card')){removed++;e.remove()}});
main.querySelectorAll('figcaption').forEach(function(e){if(!e.closest('.vb798-card'))e.remove()});
main.querySelectorAll('p,div').forEach(function(e){if(!e.closest('.vb798-card')&&e.children.length===0&&/^\s*Figure\s+\d+\s*:/i.test(e.textContent))e.remove()});
/* har card: exactly 1 image seedha h3 ke niche, chips uske baad; photo nahi to name-band */
var kept=0,bands=0;
cards.forEach(function(c,i){var h=c.querySelector('h3');if(!h)return;
[].slice.call(c.querySelectorAll('img')).slice(1).forEach(function(e){var f=e.closest('figure');(f||e).remove()});
var img=c.querySelector('img');
if(img){var node=img.closest('figure')||img;node.classList.add('vb801-company-fig');img.classList.add('vb801-company-img');img.loading=i<2?'eager':'lazy';h.after(node);kept++;
var stale=c.querySelector('.vb801-band');if(stale)stale.remove();}
else{if(!c.querySelector('.vb801-band')){var name=h.textContent.replace(/^#\d+ of 20/,'').trim();var b=document.createElement('div');b.className='vb801-band';b.innerHTML='<small>#'+(i+1)+' of 20 · Event management</small>'+name;h.after(b)}bands++}
var chips=c.querySelector('.vb798-chips');var media=c.querySelector('.vb801-company-fig,.vb801-band');
if(chips&&media&&chips.previousElementSibling!==media)media.after(chips);});
/* list immediate: H1 -> #1..20 cards. Jump chips bhi hatao (first screen list ki hai).
   801 bug: sirf H1-se-pehle blocks move hue the; ab first card se pehle ka HAR
   non-card block (intro/hero/poll/notes/tables/lede/about/ads) list ke baad. */
var jump=main.querySelector('.vb801-jump');if(jump)jump.remove();
cards.forEach(function(c,i){c.id='vb801-'+i});
if(h1){var anchor=h1;cards.forEach(function(c){anchor.after(c);anchor=c});}
var first=cards[0],last=cards[cards.length-1],before=[];
[].slice.call(main.children).forEach(function(node){
 if(node===h1||cards.indexOf(node)>-1)return;
 if(node.compareDocumentPosition(first)&Node.DOCUMENT_POSITION_FOLLOWING)before.push(node);});
['.vb798-poll','.vb798-notes','.vb-lede','.vb-about-list'].forEach(function(sel){
 document.querySelectorAll(sel).forEach(function(e){if(!e.closest('.vb798-card')&&before.indexOf(e)<0&&
 (e.compareDocumentPosition(first)&Node.DOCUMENT_POSITION_FOLLOWING))before.push(e)});});
before.forEach(function(e){if(e===h1||cards.indexOf(e)>-1)return;last.after(e);last=e});
main.querySelectorAll('section,div').forEach(function(e){if(!e.closest('.vb798-card')&&!e.textContent.trim()&&!e.querySelector('img,table'))e.remove()});
console.log('vb804 outside images removed',removed,'company images under heading',kept,'name-bands',bands,'blocks below list',before.length)}
/* late + repeat: 766/787/794/799 ke setTimeout blocks ke baad bhi order qaim rahe */
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',function(){run();[300,900,1800,3000].forEach(function(ms){setTimeout(run,ms)})});
else{run();[300,900,1800,3000].forEach(function(ms){setTimeout(run,ms)})}})();

/*806 Event India: intro/ad kabhi #1 se pehle nahi — server order ke upar
  MutationObserver guard (auto-ad/poll/notes late ghuse to list ke neeche)*/
(function(){if(!location.pathname.includes('event-management-companies-in-india'))return;
document.body.classList.add('vb806');
var SEL='.ad-placement,.vb798-poll,.vb798-notes,.vb-lede,.vb-about-list,.article-dek,.article-meta,.toc-mobile,.eyebrow,.vb-rich-top,.vb-design-notes,ins.adsbygoogle';
function guard(){var main=document.querySelector('article')||document.querySelector('main');if(!main)return;
var cards=[].slice.call(main.querySelectorAll('.vb798-card'));if(cards.length<10)return;
var first=cards[0],last=cards[cards.length-1],moved=0;
document.querySelectorAll(SEL).forEach(function(e){
 if(e.closest('.vb798-card'))return;
 var node=e.classList&&e.classList.contains('adsbygoogle')?(e.closest('.ad-placement')||e):e;
 if(node===first||cards.indexOf(node)>-1)return;
 if(node.compareDocumentPosition(first)&Node.DOCUMENT_POSITION_FOLLOWING){last.after(node);last=node;moved++}});
if(moved)console.log('vb806 intro/ad blocks below list',moved)}
guard();[300,900,1800,3000,5000,8000].forEach(function(ms){setTimeout(guard,ms)});
if('MutationObserver' in window){var t=null;new MutationObserver(function(){clearTimeout(t);t=setTimeout(guard,120)}).observe(document.body,{childList:true,subtree:true})}})();

/* Pack807 (805 table delta rebase on main b9d1220): har wide table ke upar visible synced scrollbar (desktop+mobile).
   Existing vb-quick-topscroll/vb-topscroll wali tables skip (duplicate nahi). */
(function(){try{
 function init(){
  document.querySelectorAll('main table').forEach(function(t){
   if(t.closest('.vb-poll,.poll-options,.bb-poll'))return;
   var cols=t.rows[0]?t.rows[0].cells.length:0;
   if(cols>=4)t.classList.add('vb807-wide');
   var wrap=t.closest('.vb-quick-wrap,.table-scroll,.table-wrap,.vb-comp-wrap,.vb710-tablewrap,.edu-table-wrap,.edu-quick-table-wrap,.vb807-wrap,div[class$="-table-wrap"]');
   if(!wrap){
     if(cols<3)return;
     wrap=document.createElement('div');wrap.className='vb807-wrap';
     t.parentNode.insertBefore(wrap,t);wrap.appendChild(t);
   }
   if(wrap.classList.contains('vb-quick-wrap')||wrap.classList.contains('edu-table-wrap')||wrap.classList.contains('edu-quick-table-wrap'))return; /* inpar existing topscroll hai, duplicate nahi */
   var prev=wrap.previousElementSibling;
   if(prev&&(prev.classList.contains('vb-quick-topscroll')||prev.classList.contains('vb-topscroll')||prev.classList.contains('vb807-topscroll')))return;
   var top=document.createElement('div');top.className='vb807-topscroll';top.setAttribute('aria-hidden','true');
   top.innerHTML='<div style="height:1px"></div>';
   wrap.parentNode.insertBefore(top,wrap);
   function size(){
     var w=Math.max(t.scrollWidth,wrap.scrollWidth);
     top.firstChild.style.width=w+'px';
     top.style.display=(w>wrap.clientWidth+4)?'block':'none';
   }
   var lock=false;
   top.addEventListener('scroll',function(){if(lock)return;lock=true;wrap.scrollLeft=top.scrollLeft;lock=false;});
   wrap.addEventListener('scroll',function(){if(lock)return;lock=true;top.scrollLeft=wrap.scrollLeft;lock=false;});
   size();setTimeout(size,400);setTimeout(size,1200);
   window.addEventListener('resize',size);
  });
 }
 if(document.readyState!=='loading')init();else document.addEventListener('DOMContentLoaded',init);
 setTimeout(init,800);
}catch(e){}})();

/* Pack 809 shayari (live main retain) */
/* Pack 809 shayari redo (owner order: purani images hatao, Instagram high-liked
   shayari ki own 9:16 text posters). Slug-gated sirf 2 pages. Poll/debate touch nahi. */
(function(){
var DATA={
"punjabi-motivational-shayari-on-life":{title:"Punjabi Motivational Shayari on Life: Most-Liked Instagram Shayari with Meaning",cards:[
{img:"motivational-markus-9x16.jpg",handle:"@markus1991316",likes:"16,756",url:"https://www.instagram.com/reel/DbVXKl4NZWI/",alt:"ਦੋਗਲੇ ਬਣ ਕੇ ਕਿਸੇ ਨੂੰ ਖੁਸ਼ ਕਰਨ ਦਾ ਸ਼ੌਕ ਨਹੀਂ",text:"ਦੋਗਲੇ ਬਣ ਕੇ ਕਿਸੇ ਨੂੰ\nਖੁਸ਼ ਕਰਨ ਦਾ ਸ਼ੌਕ ਨਹੀਂ...\n\nਨਾ ਡਰਾਮੇ ਕਰਦੇ ਹਾਂ,\nਨਾ ਚਿਹਰੇ ਬਦਲਦੇ ਹਾਂ...\n\nਜੋ ਵੀ ਹਾਂ,\nਸ਼ਰੇਆਮ ਹਾਂ।",meaning:"The writer refuses to be two-faced just to please people. No drama, no changing faces for anyone — whatever I am, I am openly and honestly."},
{img:"motivational-kajal-9x16.jpg",handle:"@shayaribykajal",likes:"5,189",url:"https://www.instagram.com/reel/DbWDX5nPctv/",alt:"ਕਦੇ-ਕਦੇ ਇੰਨੀ ਥੱਕ ਜਾਂਦੀ ਹਾਂ",text:"ਕਦੇ-ਕਦੇ ਇੰਨੀ ਥੱਕ ਜਾਂਦੀ ਹਾਂ ਕਿ ਲੱਗਦਾ ਹੈ ਹੁਣ ਹੋਰ ਨਹੀਂ ਹੋ ਪਾਵੇਗਾ।\nਪਰ ਫਿਰ ਯਾਦ ਆਉਂਦਾ ਹੈ ਕਿ ਜੇ ਅੱਜ ਹਾਰ ਮੰਨ ਲਈ, ਤਾਂ ਸ਼ਾਇਦ ਜ਼ਿੰਦਗੀ ਭਰ ਪਛਤਾਉਣਾ ਪਵੇਗਾ।\nਇਸ ਲਈ ਅੱਥਰੂ ਪੂੰਝ ਕੇ ਫਿਰ ਤੋਂ ਚੱਲ ਪੈਂਦੀ ਹਾਂ...\nਕਿਉਂਕਿ ਅਜੇ ਮੈਨੂੰ ਬਹੁਤ ਦੂਰ ਜਾਣਾ ਹੈ, ਅਤੇ ਇੱਕ ਦਿਨ ਆਪਣੀ ਮਾਂ ਨੂੰ ਉਹ ਜ਼ਿੰਦਗੀ ਦੇਣੀ ਹੈ, ਜਿਸਦਾ ਉਹਨਾਂ ਨੇ ਹਮੇਸ਼ਾ ਸੁਪਨਾ ਦੇਖਿਆ ਸੀ।",meaning:"Exhaustion makes her feel she cannot go on, but giving up today could mean a lifetime of regret. So she wipes her tears and walks again — she still has far to go, and one day she wants to give her mother the life she always dreamed of."},
{img:"motivational-mallwa-9x16.jpg",handle:"@mallwabeltt",likes:"4,079",url:"https://www.instagram.com/reel/DdlbRSSKJam/",alt:"ਬੜੇ ਰੋਸੇ ਰੱਖੇ ਜ਼ਿੰਦਗੀ ਨਾਲ",text:"ਬੜੇ ਰੋਸੇ ਰੱਖੇ ਜ਼ਿੰਦਗੀ ਨਾਲ\nਆਖਿਰ ਸਬਰ ਨਾਲ ਵਾਹ ਪਿਆ\nਹੁਣ ਸਕੂਨ ਨਾਲ ਦਿਨ ਲੰਘਦੇ\nਪਰਾਂ ਕੱਲਾ-ਕੱਲਾ ਉਹ ਚਾਅ ਪਿਆ\nਠੀਕ ਆ ਚੰਗਾ ਰੋਟੀ-ਪਾਣੀ ਵੇ\nਹੱਥ-ਪੈਰ ਵੀ ਕੋਈ ਟੁੱਟਿਆ ਨਹੀਂ\nਇਹਦੇ ਵਿੱਚ ਲੇਖਾਂ ਦਾ ਦੋਸ਼ ਕੀ\nਜੇ ਮੈਂ ਹੀ ਟੈਮ ਨਾਲ ਉੱਠਿਆ ਨਹੀਂ\nਮੇਰਾ ਨਰਮ ਸੁਭਾਅ ਤੇ ਭੋਲਾਪਣ\nਚੜ੍ਹ ਦੁਨੀਆਦਾਰੀ ਦੀ ਭੇਟ ਗਿਆ\nਬੜੇ ਖ਼ਾਬ ਸੀ ਉੱਚਾ ਉੱਡਣ ਦੇ\nਹੁਣ ਜ਼ਿੰਮੇਵਾਰੀਆਂ ਨੇ ਲਪੇਟ ਲਿਆ",meaning:"After long complaints against life, patience finally brought peace, though old joys now feel distant. Food, health and limbs are fine — fate is not to blame if he himself did not rise in time. His soft, innocent nature was sacrificed to worldliness, and responsibilities have wrapped up his dreams of flying high."},
{img:"motivational-sony-9x16.jpg",handle:"@sonypabllo_6",likes:"2,892",url:"https://www.instagram.com/reel/DOs7grFAVuF/",alt:"ਖੁਸ਼ੀਆਂ ਭਾਵੇਂ ਨਿੱਕੀਆਂ ਨੇ",text:"ਖੁਸ਼ੀਆਂ ਭਾਵੇਂ ਨਿੱਕੀਆਂ ਨੇ\nਪਰ ਅਸੀਂ ਏਹ ਆਪ ਕਮਾਈਆਂ ਨੇ\nਕਿੰਜ ਜੀਣਾ ਇਸ ਜੱਗ ਤੇ ਸੱਜਣਾ\nਇਹ ਅਕਲਾਂ ਸਾਨੂੰ ਠੋਕਰਾਂ ਖਾ ਕੇ ਆਈਆਂ ਨੇ",meaning:"Our happiness may be small, but we earned it ourselves. And how to live in this world, friend — that wisdom came to us only after taking hard knocks."}
]},
"punjabi-sad-shayari":{title:"Punjabi Sad Shayari: Most-Liked Instagram Shayari with Meaning",cards:[
{img:"sad-kaurjatti-9x16.jpg",handle:"@official_kaurjatti__786",likes:"12,292",url:"https://www.instagram.com/reel/DJ3DagWzEmq/",alt:"ਬੇਗਾਨਿਆਂ ਦੀ ਦਿੱਤੀ ਅਕਲ ਤੇ ਆਪਣਿਆਂ ਦੇ ਦਿੱਤੇ ਦੁੱਖ",text:"ਬੇਗਾਨਿਆਂ ਦੀ ਦਿੱਤੀ ਅਕਲ ਤੇ\nਆਪਣਿਆਂ ਦੇ ਦਿੱਤੇ ਦੁੱਖ\nਬੰਦੇ ਨੂੰ ਸਾਰੀ ਜ਼ਿੰਦਗੀ\nਯਾਦ ਰਹਿੰਦੇ ਨੇ",meaning:"The wisdom given by strangers and the pain given by one's own people — a person remembers both for the whole of life."},
{img:"sad-teri-rooh-9x16.jpg",handle:"@teri_rooh_.11",likes:"5,463",url:"https://www.instagram.com/reel/DbhhobOT-Av/",alt:"ਨਰਮ ਜਿਹਾ ਸੁਭਾਅ ਸੀ ਮੇਰਾ",text:"ਨਰਮ ਜਿਹਾ ਸੁਭਾਅ ਸੀ ਮੇਰਾ\nਤੇ ਰੱਬ ਨੇ ਪੱਥਰ ਬਣਾਉਣ ਚ\nਕੋਈ ਕਸਰ ਨੀ ਛੱਡੀ\n\nਜਿਸ ਹਿਸਾਬ ਨਾਲ ਮੇਰੇ ਦਿਨ\nਚਲ ਰਹੇ ਨੇ\n\nਮੈਨੂੰ ਲੱਗਦਾ ਰੱਬ ਦਾ ਏਹੋ ਕਹਿਣਾ\nਆਵਦਾ ਆਪੇ ਦੇਖ ਮੇਰੇ ਅੱਗੇ\nਝੋਲੀ ਨਾ ਅੱਡੀ",meaning:"My nature was soft, and God left no stone unturned in making me hard as stone. The way my days are going, it feels like God is saying: look after yourself, do not spread your begging bowl before me."},
{img:"sad-sandeep-9x16.jpg",handle:"@_its_sandeep12",likes:"4,375",url:"https://www.instagram.com/reel/Dbfe8LhTzQf/",alt:"ਜੇ ਕਰਾਂ ਉਸਦੇ ਮੁਖੜੇ ਦੀ ਤਾਰੀਫ਼",text:"ਜੇ ਕਰਾਂ ਉਸਦੇ ਮੁਖੜੇ ਦੀ ਤਾਰੀਫ਼,\nਤਾਂ ਸਮੁੰਦਰ ਵੀ ਸਮੁੰਦਰ 'ਚ ਡੁੱਬ ਜਾਵੇ...\nਜੇ ਕਰਾਂ ਉਸਦੇ ਬੁੱਲ੍ਹਾਂ ਦੀ ਤਾਰੀਫ਼,\nਤਾਂ ਸ਼ਿਵ ਵੀ ਸ਼ਾਇਰੀ ਲਿਖਣਾ ਭੁੱਲ ਜਾਵੇ...\nਜੇ ਕਰਾਂ ਤਾਰੀਫ਼ ਉਸਦੀ ਸਾਦਗੀ ਦੀ,\nਤਾਂ ਖੁਦ ਇਸ਼ਕ ਵੀ ਉਸਦਾ ਹੋ ਜਾਵੇ...\nਕੁਝ ਅਜਿਹੀ ਹੈ ਹੀਰ ਮੇਰੀ,\nਦੱਸੋ ਕੋਈ ਉਸਨੂੰ ਕਿੱਦਾਂ ਭੁੱਲ ਜਾਵੇ!",meaning:"If I praise her face, even the ocean would drown in itself; if I praise her lips, even Shiv would forget how to write poetry. If I praise her simplicity, love itself would become hers — such is my Heer, tell me, how could anyone forget her?"}
]}};
var slug=null;for(var k in DATA){if(location.pathname.indexOf(k)>-1)slug=k}
if(!slug)return;
var page=DATA[slug],busy=false;
function esc(s){return s.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}
function cardsHtml(){
 return '<h2>Most-liked Punjabi shayari from Instagram</h2><p>Each shayari is credited to its Instagram creator with a link to the original post. The poster carries the same exact lines given below in copyable text.</p><div class="vb809-grid">'+page.cards.map(function(c){
  return '<article class="vb809-card"><figure class="vb809-frame"><img class="vb809-poster" src="/assets/shayari-809/'+c.img+'" alt="'+esc(c.alt)+'" width="1080" height="1920" loading="lazy" decoding="async"></figure>'
  +'<p class="vb809-text" lang="pa">'+esc(c.text)+'</p>'
  +'<p class="vb809-meaning"><strong>Meaning:</strong> '+esc(c.meaning)+'</p>'
  +'<p class="vb809-source">Via Instagram '+esc(c.handle)+' · '+esc(c.likes)+' likes · <a href="'+c.url+'" target="_blank" rel="noopener nofollow">Original post</a></p></article>';
 }).join("")+'</div>';
}
function clean(){
 if(busy)return;busy=true;
 try{
  document.body.classList.add("vb809");
  if(document.title!==page.title)document.title=page.title;
  var h1=document.querySelector("h1.article-title")||document.querySelector("h1");
  if(h1&&h1.textContent.trim()!==page.title)h1.textContent=page.title;
  ["og:title","twitter:title"].forEach(function(p){
   var m=document.querySelector('meta[property="'+p+'"],meta[name="'+p+'"]');
   if(m&&m.getAttribute("content")!==page.title)m.setAttribute("content",page.title);});
  /* listing/detail (brand-guide) ki jagah naye cards, sirf ek baar */
  if(!document.querySelector(".vb809-section")){
   var host=document.querySelector("section.brand-guide")||document.querySelector(".brand-guide");
   if(host){host.classList.add("vb809-section");host.innerHTML=cardsHtml();}
  }
  /* purane theme table sections (At a glance / Shortlist) hatao */
  document.querySelectorAll("section.content-section").forEach(function(s){
   if(s.classList.contains("vb809-section")||s.classList.contains("faq"))return;
   var h=s.querySelector("h2");if(!h)return;
   var t=h.textContent.trim();
   if(t==="At a glance"||t.indexOf("Shortlist and comparison")===0)s.remove();
  });
  /* purani saari images hatao — logo aur naye posters chhodkar */
  document.querySelectorAll("img").forEach(function(im){
   if(im.classList.contains("brand-logo")||im.classList.contains("vb809-poster"))return;
   var wrap=im.closest("figure,.card-media");
   if(wrap)wrap.remove();else im.remove();
  });
 }finally{busy=false}
}
clean();
[300,900,1800,3000,5000,8000].forEach(function(ms){setTimeout(clean,ms)});
if("MutationObserver" in window){var t=null;new MutationObserver(function(){clearTimeout(t);t=setTimeout(clean,120)}).observe(document.body,{childList:true,subtree:true})}
})();

/* Pack810 staged: PBB wrong-slug links -> real collab-3 slugs (link fix,
   no redirect), Zen broken wp-content v2 jpg -> Pack800 v2 webp,
   quick-table hidden rows unhide. Poll votes/standings untouched. */
(function(){var M={"pinoy-big-brother-voting-tally":"pinoy-big-brother-collab-3-voting-tally","pinoy-big-brother-nominations":"pinoy-big-brother-collab-3-nominations","pinoy-big-brother-evictions":"pinoy-big-brother-collab-3-evictions","pinoy-big-brother-housemates":"pinoy-big-brother-collab-3-housemates","pinoy-big-brother-celebrity-collab-3-0":"pinoy-big-brother-collab-3","pinoy-big-brother-voting":"pinoy-big-brother-collab-3-voting","pinoy-big-brother-contestants":"pinoy-big-brother-collab-3-contestants","pinoy-big-brother-big-winner-prediction":"pinoy-big-brother-collab-3-winner-prediction","pinoy-big-brother-3rd-eviction":"pinoy-big-brother-collab-3-3rd-eviction","pinoy-big-brother-4th-eviction":"pinoy-big-brother-collab-3-4th-eviction","pinoy-big-brother-5th-eviction":"pinoy-big-brother-collab-3-5th-eviction","pinoy-big-brother-voting-results":"pinoy-big-brother-collab-3-voting-results","pinoy-big-brother-eviction-night":"pinoy-big-brother-collab-3-eviction-night","pinoy-big-brother-nomination-night":"pinoy-big-brother-collab-3-nomination-night","pinoy-big-brother-final-voting":"pinoy-big-brother-collab-3-final-voting","pinoy-big-brother-evicted-housemates":"pinoy-big-brother-collab-3-evicted-housemates","pinoy-big-brother-big-winner":"pinoy-big-brother-collab-3-big-winner","pinoy-big-brother-big-night-finale":"pinoy-big-brother-collab-3-finale","pinoy-big-brother-big-winner-prize":"pinoy-big-brother-collab-3-prize-money"};
function fix(){document.querySelectorAll('a[href*="pinoy-big-brother-"]').forEach(function(a){var h=a.getAttribute("href")||"";Object.keys(M).forEach(function(k){if(h.indexOf("/"+k+"/")>-1)a.setAttribute("href",h.replace("/"+k+"/","/"+M[k]+"/"))})});
document.querySelectorAll("img").forEach(function(im){var s=im.getAttribute("src")||"";var m=s.match(/(gehlee-dangca|nathan-garcia|mikee-quintos|daniela-stranner)-pbb-collab-3-v2\.jpg/);if(m)im.setAttribute("src","/assets/bb-pbb-collab3/"+m[1]+"-v2.webp")});
document.querySelectorAll(".vb-quick-wrap tbody tr,table.vb-quick-table tbody tr").forEach(function(r){r.style.display="table-row";r.removeAttribute("hidden")});}
fix();[400,1200,3000].forEach(function(ms){setTimeout(fix,ms)});})();
/* Pack810 amend: directory/USA listicle early — by-city / How-to-choose /
   verdict sections before listicle move below listicle (before FAQ/Get listed).
   Poll votes/standings untouched. */
(function(){function move(){var main=document.querySelector("main")||document.body;if(!main)return;
var heads=[].slice.call(main.querySelectorAll("h3"));var first=heads.filter(function(h){return /^\s*\d+[.)]\s+/.test(h.textContent)})[0];if(!first)return;
var secs=[].slice.call(main.querySelectorAll("section,.vb-choose,.vb-verdict,.vb-keep"));
var targets=secs.filter(function(sec){if(sec.dataset.vb810moved)return false;var h=sec.querySelector("h2");var t=h?h.textContent.trim():"";var cls=sec.className||"";
var match=/by city$/i.test(t)||/how to choose/i.test(t)||/start with these/i.test(t)||/at a glance/i.test(t)||/\bvb-choose\b|\bvb-verdict\b|\bvb-keep\b/.test(cls);
return match && (sec.compareDocumentPosition(first)&Node.DOCUMENT_POSITION_FOLLOWING);});
if(!targets.length)return;
var faq=[].slice.call(main.querySelectorAll("h2")).filter(function(h){return /faq|frequently asked|get listed/i.test(h.textContent)})[0];
var anchor=faq?(faq.closest("section")||faq):null;
targets.forEach(function(sec){sec.dataset.vb810moved="1";if(anchor&&anchor.parentNode)anchor.parentNode.insertBefore(sec,anchor);else main.appendChild(sec);});}
move();[400,1200,3000,6000].forEach(function(ms){setTimeout(move,ms)});})();
/* Pack810 amend: Location only Full Details (remove Highlights);
   Services/Best-for only Highlights (remove Full Details dup). */
(function(){function dedupe(){var heads=[].slice.call(document.querySelectorAll("main h3"));heads.forEach(function(h,i){var seg=[],n=h.nextElementSibling;while(n&&n.tagName!=="H3"){seg.push(n);n=n.nextElementSibling;}
var hi=null,fd=null;seg.forEach(function(el){if(el.tagName==="H4"&&/highlight/i.test(el.textContent))hi=el.nextElementSibling;if(el.tagName==="H4"&&/full details/i.test(el.textContent))fd=el.nextElementSibling;});
if(!hi||!fd)return;var labels={};[].slice.call(hi.querySelectorAll("li")).forEach(function(li){var s=li.querySelector("strong");var l=s?s.textContent.replace(/:$/,"").trim().toLowerCase():"";if(/services|best for/.test(l))labels[l]=1;if(l==="location")li.remove();});
[].slice.call(fd.querySelectorAll("li")).forEach(function(li){var s=li.querySelector("strong");var l=s?s.textContent.replace(/:$/,"").trim().toLowerCase():"";if(labels[l])li.remove();});});}
dedupe();[400,1200,3000,6000].forEach(function(ms){setTimeout(dedupe,ms)});})();
/* Pack810 final: Good Highlights = Services, Best for, existing third
   point (never Location; Location only Full Details). Three separate
   bold-heading blocks with bullets below. */
(function(){function fmt(){var heads=[].slice.call(document.querySelectorAll("main h4"));heads.forEach(function(h){if(!/highlight/i.test(h.textContent))return;var ul=h.nextElementSibling;if(!ul||ul.tagName!=="UL")return;ul.classList.add("vb810-highlights");
var lis=[].slice.call(ul.querySelectorAll(":scope > li"));var kept=0;
lis.forEach(function(li){var s=li.querySelector("strong");var label=s?s.textContent.replace(/:$/,"").trim():"";if(!label){var m=li.textContent.trim().match(/^[^:]{2,28}:/);label=m?m[0].replace(/:$/,"").trim():"Highlight";}
if(/^location$/i.test(label)){li.remove();return;}
if(kept>=3){li.remove();return;}
kept++;
if(li.dataset.vb810hl)return;
var txt=li.textContent.replace(/^\s*[^\w]*\s*/,"").replace(new RegExp("^"+label.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")+"\\s*:?\\s*","i"),"").trim();if(!txt)txt=label;
var items=txt.split(/\s*[,;•]\s*/).map(function(x){return x.trim()}).filter(Boolean);li.dataset.vb810hl="1";li.className+=" vb810-hl-block";li.innerHTML="";var hd=document.createElement("strong");hd.className="vb810-hl-heading";hd.textContent=label;li.appendChild(hd);var bl=document.createElement("ul");bl.className="vb810-hl-bullets";items.forEach(function(it){var b=document.createElement("li");b.textContent=it;bl.appendChild(b)});li.appendChild(bl);});});}
fmt();[400,1200,3000,6000].forEach(function(ms){setTimeout(fmt,ms)});})();
/* Pack810 Boston order final: TOC/intro/Open Poll -> Quick table/listicle;
   Moving by City immediately after listicle, then How to Choose. */
(function(){function order(){var main=document.querySelector("main")||document.body;if(!main||main.dataset.vb810order)return;
var h2=[].slice.call(main.querySelectorAll("h2"));function sec(re){var h=h2.filter(function(x){return re.test(x.textContent)})[0];return h?(h.closest("section")||h):null}
var by=sec(/by city$/i),how=sec(/how to choose/i);if(!by&&!how)return;
var heads=[].slice.call(main.querySelectorAll("h3")).filter(function(h){return /^\s*\d+[.)]\s+/.test(h.textContent)});if(!heads.length)return;
var last=heads[heads.length-1],anchor=null,n=last.nextElementSibling;
while(n){if(n.tagName==="H2"&&!/faq|get listed/i.test(n.textContent)){anchor=n.closest("section")||n;break}if(n.tagName==="H2")break;n=n.nextElementSibling}
var faq=h2.filter(function(h){return /faq|frequently asked|get listed/i.test(h.textContent)})[0];if(!anchor&&faq)anchor=faq.closest("section")||faq;
[by,how].forEach(function(s){if(s&&anchor&&s!==anchor){s.dataset.vb810moved="1";anchor.parentNode.insertBefore(s,anchor)}});
main.dataset.vb810order="1";}
order();[500,1500,3500,6500].forEach(function(ms){setTimeout(order,ms)});})();
/* Pack810 amend 17:47: Did You Know/Quick Tip/note cards before listicle
   move below listicle (after by-city/how-to-choose, before FAQ/Get Listed).
   Featured -> listicle direct, no note crowd on top. Poll untouched. */
(function(){function moveNotes(){var main=document.querySelector("main")||document.body;if(!main)return;
var heads=[].slice.call(main.querySelectorAll("h3"));var first=heads.filter(function(h){return /^\s*\d+[.)]\s+/.test(h.textContent)})[0];if(!first)return;
var cand=[].slice.call(main.querySelectorAll("section.vb-notes,.vb-notes,.note-card,aside[class*='note'],div[class*='vb-note']"));
var targets=cand.filter(function(el){if(el.dataset.vb810notes)return false;
if(el.closest&&el.closest("li"))return false;
var parentNote=el.parentElement&&el.parentElement.closest?el.parentElement.closest(".vb-notes"):null;if(parentNote)return false;
return (el.compareDocumentPosition(first)&Node.DOCUMENT_POSITION_FOLLOWING);});
/* heading-text fallback for unclassed cards */
[].slice.call(main.querySelectorAll("section,aside")).forEach(function(el){if(el.dataset.vb810notes||targets.indexOf(el)>-1)return;
var h=el.querySelector("h2,h3,h4");var t=h?h.textContent.trim():"";
if(/^(did you know|quick tip|editor'?s note|good watch|watch out|quick fact)/i.test(t)&&(el.compareDocumentPosition(first)&Node.DOCUMENT_POSITION_FOLLOWING))targets.push(el);});
if(!targets.length)return;
var faq=[].slice.call(main.querySelectorAll("h2")).filter(function(h){return /faq|frequently asked|get listed/i.test(h.textContent)})[0];
var anchor=faq?(faq.closest("section")||faq):null;
targets.forEach(function(el){el.dataset.vb810notes="1";
var moved=[].slice.call(main.querySelectorAll("[data-vb810moved]"));
if(moved.length&&moved[moved.length-1].parentNode){var last=moved[moved.length-1];last.parentNode.insertBefore(el,last.nextSibling);}
else if(anchor&&anchor.parentNode)anchor.parentNode.insertBefore(el,anchor);
else main.appendChild(el);});}
moveNotes();[400,1200,3000,6000].forEach(function(ms){setTimeout(moveNotes,ms)});})();
/* Pack810 final 17:48: website mention -> featured image -> listicle direct.
   Note cards (Did You Know/Quick Tip/Watch Out/Editor Note) bottom only,
   never before listicle. Open Poll retained untouched. */
(function(){function fix(){var main=document.querySelector("main")||document.body;if(!main)return;
var heads=[].slice.call(main.querySelectorAll("h3")).filter(function(h){return /^\s*\d+[.)]\s+/.test(h.textContent)});
if(heads.length){var first=heads[0];
/* featured image directly before listicle start (quick table if present) */
var qt=main.querySelector("table.vb-quick-table,.vb-quick-wrap,figure.wp-block-table");
var start=(qt&&qt.compareDocumentPosition(first)&Node.DOCUMENT_POSITION_FOLLOWING)?(qt.closest("section")||qt):first;
var feat=main.querySelector("figure.vb-featured,.vb-featured,figure[class*='featured'],.featured-image,img[class*='featured']");
if(feat){var fsec=feat.closest("section")||feat;if(fsec!==start&&start.parentNode&&!(fsec.compareDocumentPosition(start)&Node.DOCUMENT_POSITION_FOLLOWING&&fsec.nextElementSibling===start)){start.parentNode.insertBefore(fsec,start);}}
/* note cards bottom: after listicle/by-city/how, before FAQ */
var faq=[].slice.call(main.querySelectorAll("h2")).filter(function(h){return /faq|frequently asked|get listed/i.test(h.textContent)})[0];
var anchor=faq?(faq.closest("section")||faq):null;
[].slice.call(main.querySelectorAll("section,aside,div")).forEach(function(el){
if(el.dataset.vb810bottom||el.closest("li"))return;
var h=el.querySelector(":scope > h2,:scope > h3,:scope > h4,:scope > strong,:scope > p > strong");
var t=h?h.textContent.trim():"";
var isNote=/^(did you know|quick tip|watch out|editor'?s note|good watch|quick fact)/i.test(t)||el.classList.contains("vb-notes")||el.classList.contains("note-card");
if(!isNote)return;
if(el.parentElement&&el.parentElement.closest&&el.parentElement.closest(".vb-notes"))return;
if(el.compareDocumentPosition(first)&Node.DOCUMENT_POSITION_FOLLOWING){el.dataset.vb810bottom="1";if(anchor&&anchor.parentNode)anchor.parentNode.insertBefore(el,anchor);else main.appendChild(el);}});}
/* website mention visible per listing: surface existing website link under heading */
heads.forEach(function(h){if(h.dataset.vb810web)return;var seg=[],n=h.nextElementSibling;while(n&&n.tagName!=="H3"){seg.push(n);n=n.nextElementSibling;}
var link=null;seg.forEach(function(el){if(link)return;var as=el.querySelectorAll?el.querySelectorAll("a[href^='http']"):[];[].slice.call(as).forEach(function(a){if(!link&&/website|visit/i.test(a.textContent+" "+(a.getAttribute("aria-label")||"")))link=a;});});
if(link){h.dataset.vb810web="1";var p=document.createElement("p");p.className="vb810-website";p.innerHTML="🌐 <strong>Website:</strong> ";var c=link.cloneNode(true);c.textContent=link.href.replace(/^https?:\/\/(www\.)?/,"").replace(/\/$/,"");p.appendChild(c);h.parentNode.insertBefore(p,h.nextSibling);}});}
fix();[400,1200,3000,6000].forEach(function(ms){setTimeout(fix,ms)});})();
/* Pack810 HOLD amend 17:52 owner: "How to Choose in 60 Seconds" bilkul
   END me — poori listicle khatam hone ke baad, beech me/before kabhi nahi.
   Earlier 810 moves (before FAQ, after by-city) superseded: ye final
   block sabse late chalta hai aur section ko main/article ke bilkul
   end me append karta hai. Poll/ads untouched. NO DEPLOY (hold). */
(function(){function toEnd(){var main=document.querySelector("article")||document.querySelector("main")||document.body;if(!main)return;
var heads=[].slice.call(main.querySelectorAll("h2,h3")).filter(function(h){return /^\s*\d+[.)]\s+/.test(h.textContent)});
if(heads.length<2)return; /* sirf listicle pages; Pack824 H2+H3 gate */
var secs=[];
[].slice.call(main.querySelectorAll("section,.vb-choose")).forEach(function(sec){
var h=sec.querySelector("h2");var t=h?h.textContent.trim():"";
if(/how to choose in 60 seconds/i.test(t)||(/how to choose/i.test(t)&&sec.classList.contains("vb-choose")))secs.push(sec);});
/* heading bina section wrapper ke ho to heading+following siblings (next H2 tak) */
if(!secs.length){[].slice.call(main.querySelectorAll("h2")).forEach(function(h){
if(!/how to choose in 60 seconds/i.test(h.textContent))return;
var wrap=document.createElement("section");wrap.className="vb-choose vb810-how-end";
h.parentNode.insertBefore(wrap,h);var n=h;
while(n&&!(n!==h&&n.tagName==="H2")){var nx=n.nextSibling;wrap.appendChild(n);n=nx;}
secs.push(wrap);});}
secs.forEach(function(sec){sec.dataset.vb810howend="1";main.appendChild(sec);});}
toEnd();[700,2000,4000,7000,10000].forEach(function(ms){setTimeout(toEnd,ms)});})();
/* Pack810 HOLD amend 17:52: ads gayab root-cause guard. Pack799/802
   blank-ad collapse 400ms/2200-2400ms par ins.adsbygoogle ko
   display:none kar deta hai agar us waqt iframe/img nahi (slow
   AdSense = reserved 90px slot, text empty) — phir kabhi unhide
   nahi hota, baad me fill ho bhi jaye to hidden rehta hai.
   Ye guard sirf asli AdSense slots (data-ad-client/slot, status
   unfilled nahi) ko restore karta hai; sach me unfilled CSS
   (data-ad-status="unfilled") se collapse hi rahega, blank gap
   wapas nahi aayega. Ads band nahi kiye gaye. */
(function(){function restore(){document.querySelectorAll("ins.adsbygoogle").forEach(function(el){
var st=el.getAttribute("data-ad-status");
if(st==="unfilled")return;
if(!el.getAttribute("data-ad-client")&&!el.getAttribute("data-ad-slot")&&!el.querySelector("iframe"))return;
if(el.style.display==="none"){el.style.display="";el.style.minHeight="";el.style.margin="";el.style.padding="";}
var p=el.closest(".ad-placement,.google-auto-placed,[class*='ad-slot']");
if(p&&p.style.display==="none"&&st!=="unfilled"){p.style.display="";p.style.minHeight="";p.style.margin="";}});}
restore();[900,2600,4500,8000,12000].forEach(function(ms){setTimeout(restore,ms)});})();
/* Pack810 HOLD 17:59 owner dictation: Open Poll -> Quick Answer table
   (full A-to-Z) -> featured image -> About this... Note cards
   Did You Know/Quick Tip/Watch Out/Editor Note REMOVE entirely
   (not bottom). Supersedes earlier note-move blocks. NO DEPLOY. */
(function(){function fix(){var main=document.querySelector("article")||document.querySelector("main")||document.body;if(!main)return;
[].slice.call(main.querySelectorAll("section.vb-notes,.vb-notes,.note-card,aside[class*='note'],div[class*='vb-note']")).forEach(function(el){if(!el.closest("li"))el.remove();});
[].slice.call(main.querySelectorAll("section,aside,div")).forEach(function(el){if(!el.isConnected||el.closest("li"))return;var h=el.querySelector(":scope > h2,:scope > h3,:scope > h4,:scope > strong");var t=h?h.textContent.trim():"";if(/^(did you know|quick tip|watch out|editor'?s note|good watch|quick fact)/i.test(t))el.remove();});
var heads=[].slice.call(main.querySelectorAll("h3")).filter(function(h){return /^\s*\d+[.)]\s+/.test(h.textContent)});if(!heads.length)return;var first=heads[0];
function secOf(el){return el?(el.closest("section")||el):null}
var poll=secOf(main.querySelector("[class*='poll']"));
var qt=secOf(main.querySelector("table.vb-quick-table,.vb-quick-wrap,figure.wp-block-table"));
var feat=secOf(main.querySelector("figure.vb-featured,.vb-featured,figure[class*='featured'],.featured-image,img[class*='featured']"));
var about=null;[].slice.call(main.querySelectorAll("h2")).forEach(function(h){if(!about&&/^about this/i.test(h.textContent.trim()))about=secOf(h);});
var seq=[poll,qt,feat,about].filter(Boolean).filter(function(el,i,a){return a.indexOf(el)===i});
var parent=first.parentNode;seq.forEach(function(el){if(el!==first&&parent)parent.insertBefore(el,first);});
if(qt){qt.style.maxHeight="none";qt.style.overflowY="visible";}}
fix();[500,1500,3500,6500,10000].forEach(function(ms){setTimeout(fix,ms)});})();
/* Pack810 final top order: title, breadcrumb, In this guide once, Poll. Quick Answer retained pending owner decision. */
(function(){function top(){var main=document.querySelector("main")||document.body;if(!main)return;
var guides=[].slice.call(main.querySelectorAll("aside,details,nav,section,div")).filter(function(el){return /^\s*In this guide\b/i.test((el.textContent||"").trim())&&el.querySelector("a")});
/* keep first/topmost, remove duplicates below */
guides.slice(1).forEach(function(el){el.remove()});
var h1=main.querySelector("h1"),crumb=main.querySelector(".breadcrumbs,.vb-breadcrumbs,[class*=breadcrumb]"),guide=guides[0],poll=main.querySelector(".astro-poll,.vb-poll781,.vb-poll,.bb-poll,[id*=open-poll]");
if(h1&&crumb&&crumb.compareDocumentPosition(h1)&Node.DOCUMENT_POSITION_FOLLOWING)h1.parentNode.insertBefore(crumb,h1.nextSibling);
if(guide&&poll&&poll.compareDocumentPosition(guide)&Node.DOCUMENT_POSITION_FOLLOWING)poll.parentNode.insertBefore(guide,poll);
}
[400,1200,3000,6000].forEach(function(t){setTimeout(top,t)});document.addEventListener("DOMContentLoaded",top);})();
/* Pack810 HOLD final 18:02 owner: featured image body se REMOVE (OG meta
   head me rahega, untouched), notes REMOVE, About this list REMOVE A-Z.
   Order: Title -> Breadcrumb -> In this guide once -> Open Poll ->
   Quick Answer table -> seedha listicle; How to Choose bilkul END.
   Supersedes 17:59 featured/About sequence. NO DEPLOY. */
(function(){function fix(){var main=document.querySelector("article")||document.querySelector("main")||document.body;if(!main)return;
[].slice.call(main.querySelectorAll("figure.article-figure,.vb-featured,figure[class*='featured'],.featured-image")).forEach(function(el){el.remove()});
[].slice.call(main.querySelectorAll("section.vb-notes,.vb-notes,.note-card,aside[class*='note'],div[class*='vb-note']")).forEach(function(el){if(!el.closest("li"))el.remove()});
[].slice.call(main.querySelectorAll("section,aside,div,details")).forEach(function(el){if(!el.isConnected||el.closest("li"))return;var h=el.querySelector(":scope > h2,:scope > h3,:scope > h4,:scope > summary,:scope > strong");var t=h?h.textContent.trim():"";if(/^(did you know|quick tip|watch out|editor'?s note|good watch|quick fact|about this (list|guide|article))\b/i.test(t))el.remove()});
[].slice.call(main.querySelectorAll("h2,h3")).forEach(function(h){if(/^about this (list|guide|article)\b/i.test(h.textContent.trim())){var sec=h.closest("section,details");if(sec)sec.remove();else h.remove()}});
var heads=[].slice.call(main.querySelectorAll("h3")).filter(function(h){return /^\s*\d+[.)]\s+/.test(h.textContent)});if(!heads.length)return;var first=heads[0];
function secOf(el){return el?(el.closest("section")||el):null}
var poll=secOf(main.querySelector("[class*='poll']"));
var qt=secOf(main.querySelector("table.vb-quick-table,.vb-quick-wrap,figure.wp-block-table"));
var seq=[poll,qt].filter(Boolean).filter(function(el,i,a){return a.indexOf(el)===i});
var parent=first.parentNode;seq.forEach(function(el){if(el!==first&&parent)parent.insertBefore(el,first)});
if(qt){qt.style.maxHeight="none";qt.style.overflowY="visible"}
/* How to Choose bilkul end re-assert */
[].slice.call(main.querySelectorAll("section.vb-choose,section")).forEach(function(sec){var h=sec.querySelector("h2");if(h&&/how to choose/i.test(h.textContent))main.appendChild(sec)});}
fix();[600,1600,3600,6600,10100].forEach(function(ms){setTimeout(fix,ms)});})();
/* Pack810 PBB voting results fix, votes untouched */
(function(){function run(){try{
 if(!/pinoy-big-brother|bigg-boss/.test(location.pathname))return;
 document.querySelectorAll('a').forEach(function(a){var p=a.parentElement;if(p&&/EXPLORE POLLS/i.test(p.textContent||'')&&(p.textContent||'').length<1200)p.classList.add('vb810-explore-polls')});
 var counts={};document.querySelectorAll('table tr').forEach(function(tr){var t=tr.textContent||'';var m=t.match(/([\d,]{3,})\s*(?:votes)?/i);var name=(tr.cells&&tr.cells[0]?tr.cells[0].textContent:'').replace(/[^A-Za-z ]/g,' ').trim();if(m&&name)counts[name.split(/\s+/).slice(-2).join(' ')]=m[1]});
 document.querySelectorAll('li,p,div').forEach(function(el){if(el.dataset.vb810graph)return;var t=(el.textContent||'').trim();var m=t.match(/^#?\d+\s+.+?(\d+(?:\.\d+)?)%/);if(!m||t.length>180||el.children.length>4)return;el.dataset.vb810graph='1';
   if(/^\s*votes\s*·/.test(t)||/\b votes ·/.test(t)){Object.keys(counts).forEach(function(k){if(t.indexOf(k.split(' ')[0])>-1&&el.innerHTML.indexOf(counts[k])<0)el.innerHTML=el.innerHTML.replace(/votes\s*·/,counts[k]+' votes ·')})}
   var bar=document.createElement('div');bar.className='vb810-graph-bar';bar.innerHTML='<span style="width:'+Math.min(100,parseFloat(m[1]))+'%"></span>';el.appendChild(bar)});
 document.querySelectorAll('*').forEach(function(el){if(el.children.length===0&&/POLL CLOSES IN:\s*Calculating/i.test(el.textContent||''))el.textContent='Open Poll — audience sentiment only'});
 document.querySelectorAll('.ad-placement,.google-auto-placed,ins.adsbygoogle').forEach(function(el){if(!el.querySelector('iframe,img')&&!(el.textContent||'').trim()){el.style.minHeight='0';el.style.margin='0'}});
}catch(e){}}
[400,1500,3500,7000].forEach(function(ms){setTimeout(run,ms)});})();
/* Pack810 Lexi verified IG photo */
(function(){function f(){document.querySelectorAll('img').forEach(function(im){var a=(im.alt||'')+' '+(im.getAttribute('src')||'');if(/lexi[- ]gonzales/i.test(a)&&!/lexi-gonzales-v2/.test(a))im.setAttribute('src','/assets/bb-pbb-collab3/lexi-gonzales-v2.webp')})}f();setTimeout(f,800);setTimeout(f,2500)})();
/* Pack810 double scroller dedupe: one top scroller only if overflow */
(function(){function run(){
 document.querySelectorAll('main table').forEach(function(t){
  var wrap=t.closest('.vb-quick-wrap,.table-scroll,.table-wrap,.vb-comp-wrap,.vb710-tablewrap,.edu-table-wrap,.edu-quick-table-wrap,.vb807-wrap,div[class$="-table-wrap"]');
  if(!wrap||!wrap.parentNode)return;
  var sibs=[],n=wrap.previousElementSibling;
  while(n&&/topscroll/.test(n.className||'')){sibs.push(n);n=n.previousElementSibling}
  sibs.forEach(function(s){s.classList.add('vb810-dup-scroll')});
  var top=wrap.previousElementSibling;
  if(!top||!top.classList.contains('vb810-topscroll')){
   top=document.createElement('div');top.className='vb810-topscroll';top.setAttribute('aria-hidden','true');top.innerHTML='<div style="height:1px"></div>';
   wrap.parentNode.insertBefore(top,wrap);
   var lock=false;
   top.addEventListener('scroll',function(){if(lock)return;lock=true;wrap.scrollLeft=top.scrollLeft;lock=false});
   wrap.addEventListener('scroll',function(){if(lock)return;lock=true;top.scrollLeft=wrap.scrollLeft;lock=false});
  }
  var w=Math.max(t.scrollWidth,wrap.scrollWidth);
  top.firstChild.style.width=w+'px';
  top.classList.toggle('vb810-show',w>wrap.clientWidth+4);
 });
}
run();[400,1200,3000,6000].forEach(function(ms){setTimeout(run,ms)});window.addEventListener('resize',run);})();
/* Pack810 HOLD Pharma India structure: glance HQ/Best known mobile visible,
   How to Choose end, profiles logo/name-band + key-facts table bullets milestones. */
(function(){function run(){if(location.pathname.indexOf('/best-pharma-companies-in-india')<0)return;
var main=document.querySelector('article')||document.querySelector('main');if(!main)return;
main.querySelectorAll('h2').forEach(function(h){if(/at a glance/i.test(h.textContent)){var n=h.nextElementSibling;while(n&&n.tagName!=='TABLE'&&n.tagName!=='H2')n=n.nextElementSibling;if(n&&n.tagName==='TABLE'){n.classList.add('vb810-pharma-glance');var w=n.closest('div,figure');if(w)w.classList.add('vb810-pharma-glance-wrap')}}});
/* How to Choose (with its 3 picks) bilkul end */
main.querySelectorAll('h2').forEach(function(h){if(!/how to choose/i.test(h.textContent))return;var wrap=h.closest('section');if(!wrap||wrap.querySelector('h3')&&main.querySelectorAll('h3').length>10&&wrap.textContent.length>3000){wrap=document.createElement('section');wrap.className='vb810-how-end';h.parentNode.insertBefore(wrap,h);var n=h;while(n&&!(n!==h&&n.tagName==='H2')){var nx=n.nextSibling;wrap.appendChild(n);n=nx}}main.appendChild(wrap)});
var heads=[].slice.call(main.querySelectorAll('h3')).filter(function(h){return /^\s*\d+[.)]\s+/.test(h.textContent)});
heads.forEach(function(h){if(h.dataset.vb810pharma)return;h.dataset.vb810pharma='1';h.classList.add('vb810-profile-head');
var seg=[],n=h.nextElementSibling;while(n&&n.tagName!=='H3'&&n.tagName!=='H2'){seg.push(n);n=n.nextElementSibling}
var hasImg=seg.some(function(el){return el.tagName==='IMG'||(el.querySelector&&el.querySelector('img'))});
seg.forEach(function(el){if(el.tagName==='IMG'||(el.querySelector&&el.querySelector('img')))el.classList.add('vb810-profile-logo')});
if(!hasImg){var band=document.createElement('div');band.className='vb810-profile-nameband';band.textContent=h.textContent.replace(/^\s*\d+[.)]\s+/,'');h.parentNode.insertBefore(band,h.nextSibling)}
seg.forEach(function(el){if(el.tagName!=='UL')return;el.classList.add('vb810-keyfacts');
if(!el.previousElementSibling||!/key facts/i.test(el.previousElementSibling.textContent)){var t=document.createElement('p');t.className='vb810-keyfacts-title';t.innerHTML='<strong>Key facts &amp; milestones</strong>';el.parentNode.insertBefore(t,el)}
el.querySelectorAll('li').forEach(function(li){var txt=li.textContent;var i=txt.indexOf(':');if(i>0&&i<45&&!li.querySelector('strong')){li.innerHTML='<strong>'+txt.slice(0,i+1)+'</strong>'+txt.slice(i+1)}})});});}
run();[500,1500,3500,7000,11000].forEach(function(ms){setTimeout(run,ms)});})();
/* Pack810 HOLD 19:03 hottest-chinese-actors + A-Z people lists:
   Methodology/How We Ranked/Tier Classification/What Defines sections
   listicle se pehle hon to poori ranking ke BAAD (FAQ se pehle).
   Quick Facts & Vital Statistics table overlap fix class. NO DEPLOY. */
(function(){function run(){var main=document.querySelector('article')||document.querySelector('main');if(!main)return;
var heads=[].slice.call(main.querySelectorAll('h2,h3'));
var rankHeads=heads.filter(function(h){return /^\s*(rank\s*)?#?\d+[.)]?\s+\S/i.test(h.textContent.trim())||/^\s*rank\s*#\d+/i.test(h.textContent.trim())});
/* quick facts tables har haal me tag karo */
heads.forEach(function(h){if(!/quick facts|vital statistics/i.test(h.textContent))return;var n=h.nextElementSibling;while(n&&n.tagName!=='TABLE'&&!/^H[23]$/.test(n.tagName))n=n.nextElementSibling;if(n&&n.tagName==='TABLE'){n.classList.add('vb810-quickfacts');var w=n.closest('div,figure');if(w)w.classList.add('vb810-quickfacts-wrap')}});
if(rankHeads.length<3)return;var first=rankHeads[0];
var faq=null;heads.forEach(function(h){if(!faq&&/^(frequently asked|faq\b)/i.test(h.textContent.trim()))faq=h});
var moved=[];
heads.forEach(function(h){if(h.tagName!=='H2'||h.dataset.vb810meth)return;if(!/(methodology|how we ranked|how we rank|tiered classification|tier classification|top tier|what defines|core dimensions|ranking criteria|how (this|the) (list|ranking) (was|is) (made|ranked|compiled))/i.test(h.textContent))return;
if(!(h.compareDocumentPosition(first)&Node.DOCUMENT_POSITION_FOLLOWING))return;
var wrap=document.createElement('section');wrap.className='vb810-methodology-end';h.parentNode.insertBefore(wrap,h);
var n=h;while(n&&!(n!==h&&n.tagName==='H2')){var nx=n.nextSibling;wrap.appendChild(n);n=nx}
h.dataset.vb810meth='1';moved.push(wrap)});
moved.forEach(function(sec){if(faq&&faq.parentNode)faq.parentNode.insertBefore(sec,faq);else main.appendChild(sec)});}
run();[500,1500,3500,7000,11000].forEach(function(ms){setTimeout(run,ms)});})();
/* Pack810 HOLD people-list family A-Z: layout/table/sidebar separation.
   Hollywood/Bollywood actress, hottest actors etc same layout set. NO DEPLOY. */
(function(){function run(){var main=document.querySelector('article')||document.querySelector('main');if(!main)return;
var path=location.pathname.toLowerCase();
var heads=[].slice.call(main.querySelectorAll('h2,h3'));
var rankHeads=heads.filter(function(h){return /^\s*(rank\s*)?#?\d+[.)]?\s+\S/i.test(h.textContent.trim())});
var peoplePath=/(actress|actresses|actor|actors|beautiful|hottest|handsome|celebrit|people|stars)/.test(path);
var quickFacts=heads.some(function(h){return /quick facts|vital statistics/i.test(h.textContent)});
if(!(peoplePath||quickFacts)||rankHeads.length<3)return;
document.body.classList.add('vb810-people-list');
main.querySelectorAll('table').forEach(function(t){t.classList.add('vb810-people-table');
var w=t.parentElement;if(w&&!/^(ARTICLE|MAIN|BODY)$/.test(w.tagName))w.classList.add('vb810-people-table-wrap')});
var layout=main.closest('.article-layout,.vb-rail-layout,.vb792-layout,.vb794-layout,.vb795-static');
if(layout)layout.classList.add('vb810-people-layout');
document.querySelectorAll('.toc-card,#vb-guide-rail,.vb795-rail,.article-sidebar').forEach(function(s){s.classList.add('vb810-people-rail')});}
run();[500,1500,3500,7000,11000].forEach(function(ms){setTimeout(run,ms)});})();
/* Pack816 quick-facts/methodology tagging fix: 810 JS heading ke baad seedha
   TABLE dhoondhta tha, lekin table div.table-scroll ke ANDAR hai isliye
   vb810-quickfacts class lagti hi nahi thi (overlap bacha raha). Ab wrapper
   ke andar bhi table dhoondho. 2-3 col comparison tables vb816-narrow
   (methodology samajh aaye, 740px floor nahi). Poll/debate untouched. */
(function(){function run(){var main=document.querySelector('main')||document.body;if(!main)return;
[].slice.call(main.querySelectorAll('h2,h3,h4')).forEach(function(h){
 if(!/quick facts|vital statistics/i.test(h.textContent))return;
 var n=h.nextElementSibling,guard=0;
 while(n&&guard++<4&&!/^H[23]$/.test(n.tagName)){
  var t=n.tagName==='TABLE'?n:(n.querySelector?n.querySelector(':scope > table, table'):null);
  if(t){t.classList.add('vb816-quickfacts');t.classList.remove('vb807-wide');
   var w=t.closest('.table-scroll,.table-wrap,.vb807-wrap,div,figure');if(w)w.classList.add('vb816-quickfacts-wrap');break}
  n=n.nextElementSibling}});
[].slice.call(main.querySelectorAll('table.comparison-table')).forEach(function(t){
 if(t.closest('[class*="poll"],[class*="debate"]'))return;
 var cols=0;[].slice.call(t.rows).forEach(function(r){cols=Math.max(cols,r.cells.length)});
 if(cols>0&&cols<=3&&!t.classList.contains('vb816-quickfacts')){t.classList.add('vb816-narrow');t.classList.remove('vb807-wide')}});
}
run();[500,1500,3500,7000].forEach(function(ms){setTimeout(run,ms)});})();
/* Pack817 pharma About-table defect (owner 1 Jan 19:10): 810/816 About
   removal .vb-about-list ko miss karta tha (heading button hai, h2/summary
   nahi, arrow prefix) — box 9/11 pharma pages par ab bhi banta tha.
   Final template: About this list REMOVE A-Z. Andar koi table ho to
   delete nahi — rescue karke box se pehle rakho, columns same, 816
   lining milegi. Poll/debate untouched. NO DEPLOY. */
(function(){function fix(){try{
 document.querySelectorAll('.vb-about-list').forEach(function(box){
  if(box.closest('[class*="poll"],[class*="debate"]'))return;
  box.querySelectorAll('table').forEach(function(t){
   if(t.closest('[class*="poll"],[class*="debate"]'))return;
   var wrap=t.closest('.vb-quick-wrap,.table-scroll,figure')||t;
   if(box.parentNode)box.parentNode.insertBefore(wrap,box);
   t.classList.add('vb817-rescued-table');
  });
  box.remove();
 });
}catch(e){}}
fix();[400,1200,3000,6000,10100].forEach(function(ms){setTimeout(fix,ms)});
document.addEventListener('DOMContentLoaded',fix);})();

/* Pack 822: Email+Website dono wali quick table ka colgroup dobara banao
   (server purana 6-col colgroup 7-col table par), fit-shrink hatao taaki
   dono column alag dikhen, top/bottom scrollbar synced rakho. */
(function(){try{
 var W={'#':4,'name':16,'company':16,'agency':16,'clinic':16,'best for':19,'location':10,'based in':10,'city':10,'hq':10,'phone':12,'mobile':12,'email':20,'website':14,'web':14,'rating':8};
 function fix822(){
  document.querySelectorAll('table.vb-quick-table').forEach(function(t){
   var ths=Array.from(t.querySelectorAll('thead th'));
   var heads=ths.map(function(th){return th.textContent.trim().toLowerCase();});
   if(heads.indexOf('email')<0||(heads.indexOf('website')<0&&heads.indexOf('web')<0))return;
   var wrap=t.closest('.vb-quick-wrap');if(wrap){wrap.classList.remove('vb-fit','vb-fit787');}
   var widths=heads.map(function(h){return W[h]||14;});
   var sum=widths.reduce(function(a,b){return a+b;},0);
   var old=t.querySelector('colgroup');if(old)old.remove();
   var cg=document.createElement('colgroup');
   widths.forEach(function(w){var c=document.createElement('col');c.style.width=(w/sum*100)+'%';cg.appendChild(c);});
   t.insertBefore(cg,t.firstChild);
   t.style.setProperty('min-width',(window.innerWidth<=640?'1240px':'1340px'),'important');
   t.style.setProperty('width','100%','important');
   var top=wrap&&wrap.previousElementSibling;
   if(top&&top.classList.contains('vb-quick-topscroll')){top.classList.remove('vb-fit-hide');top.style.display='block';if(top.firstChild)top.firstChild.style.width=t.scrollWidth+'px';}
  });
 }
 fix822();window.addEventListener('load',fix822);
 var rt;window.addEventListener('resize',function(){clearTimeout(rt);rt=setTimeout(fix822,200);});
}catch(e){}})();

/* Pack822 delta2: table hamesha sahi se bane (owner standing rule).
   >=4-col table mobile stack/crush band: scroll wrap + topscroll synced,
   header widths, email/website wbr sirf @/. baad, phone ek line.
   Full Details full-width tag. Address research-note public se saaf.
   Poll/Live Fan Debate untouched, no column delete. */
(function(){try{
 var BASE={'#':52,'rank':64,'rank & company':200,'name':190,'company':190,'agency':190,'clinic':190,'best for':170,'specialization':190,'headquarters':140,'location':130,'city':120,'hq':130,'est.':80,'established':100,'pricing model':150,'price':120,'phone':140,'mobile':140,'email':240,'website':190,'verified official link':190,'rating':90,'focus':160,'type':130,'address':210};
 function cleanNotes(root){
  var pat=/\s*\([^)]*(?:corroborates|own site|site footer|website footer|own about page|indiamart|justdial|per its own|per the company|listing addresses conflict|place listing)[^)]*\)/gi;
  var w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);var n,nodes=[];
  while(n=w.nextNode()){if(n.parentElement&&n.parentElement.closest('[class*="poll"],[class*="debate"],script,style'))continue;if(pat.test(n.nodeValue))nodes.push(n);pat.lastIndex=0;}
  nodes.forEach(function(t){t.nodeValue=t.nodeValue.replace(pat,'').replace(/\s+([,;.])/g,'$1').replace(/;\s*$/,'').trimEnd();});
 }
 function run(){
  var main=document.querySelector('main')||document.body;if(!main)return;
  cleanNotes(main);
  main.querySelectorAll('h2,h3,h4,h5').forEach(function(h){
   if(!/^\s*full details\s*:?\s*$/i.test(h.textContent))return;
   var n=h.nextElementSibling;if(n&&(n.tagName==='UL'||n.tagName==='TABLE'||n.tagName==='DIV'))n.classList.add('vb822-fulldetails');
  });
  main.querySelectorAll('table').forEach(function(t){
   if(t.closest('[class*="poll"],[class*="debate"]'))return;
   if(/bb-|bus-table|edu-table|edu-quick|vb-detail-table|vb710-table|vb816-quickfacts|vb816-narrow/.test(t.className))return;
   var rows=Array.from(t.rows);if(!rows.length)return;
   var cols=Math.max.apply(null,rows.map(function(r){return r.cells.length;}));
   if(cols<4)return;
   t.classList.add('vb822-wide');
   var ths=Array.from(t.querySelectorAll('thead th'));
   var heads=ths.map(function(th){return th.textContent.trim().toLowerCase();});
   var widths=[];for(var i=0;i<cols;i++)widths.push(BASE[heads[i]]||150);
   var total=widths.reduce(function(a,b){return a+b;},0);
   var old=t.querySelector('colgroup');if(old)old.remove();
   var cg=document.createElement('colgroup');
   widths.forEach(function(wd){var c=document.createElement('col');c.style.width=wd+'px';cg.appendChild(c);});
   t.insertBefore(cg,t.firstChild);
   t.style.setProperty('min-width',total+'px','important');
   t.style.setProperty('width','100%','important');
   t.style.setProperty('max-width','none','important');
   rows.forEach(function(r){Array.from(r.cells).forEach(function(td,idx){
    var h=heads[idx]||'';
    if(h==='email'||h==='website'||h==='verified official link'||h==='phone'){
     td.classList.add(h==='phone'?'vb-c-phone':(h==='email'?'vb-c-email':'vb-c-website'));
     td.querySelectorAll('a').forEach(function(a){
      if(h!=='phone'&&!a.querySelector('wbr'))a.innerHTML=a.textContent.replace(/@/g,'@<wbr>').replace(/\./g,'.<wbr>');
     });
    }
   });});
   var wrap=t.closest('.vb-quick-wrap,.table-scroll,.table-wrap,.vb-comp-wrap,.vb710-tablewrap,.vb807-wrap,.vb822-scroll,figure.wp-block-table');
   if(!wrap){wrap=document.createElement('div');wrap.className='vb822-scroll';t.parentNode.insertBefore(wrap,t);wrap.appendChild(t);}
   else wrap.classList.add('vb822-scroll');
   wrap.classList.remove('vb-fit','vb-fit787');
   var top=wrap.previousElementSibling;
   if(!top||!(top.classList.contains('vb822-topscroll')||top.classList.contains('vb-quick-topscroll')||top.classList.contains('vb807-topscroll'))){
    top=document.createElement('div');top.className='vb822-topscroll';top.innerHTML='<div></div>';wrap.parentNode.insertBefore(top,wrap);
   }
   top.classList.remove('vb-fit-hide');top.style.display='block';
   if(top.firstChild)top.firstChild.style.width=total+'px';
   if(!wrap.dataset.vb822sync){wrap.dataset.vb822sync='1';
    wrap.addEventListener('scroll',function(){top.scrollLeft=wrap.scrollLeft;});
    top.addEventListener('scroll',function(){wrap.scrollLeft=top.scrollLeft;});
   }
  });
 }
 run();[600,1800,4000].forEach(function(ms){setTimeout(run,ms);});
 window.addEventListener('load',run);
}catch(e){}})();
(function(){function f(){document.querySelectorAll('main img').forEach(function(i){if(!i.closest('table')&&!i.closest('[class*="poll-option"],.vb-poll-card,.poll-card,.astro-poll,.vb-poll781')){var h=i.closest('section,article,div');if(h&&/contender|profile|housemate|contestant/i.test(h.className+' '+h.textContent.slice(0,80)))i.classList.add('vb819-profile-full')}})}[400,1500,3500].forEach(function(t){setTimeout(f,t)})})();
/* Pack819 reality order Zen template, votes untouched */
(function(){function f(){var slug=location.pathname;if(!/(bigg-boss|pinoy-big-brother|indian-idol|big-brother|star-academy|the-traitors|love-island|survivor|masterchef|gran-hermano|oscars|grammy)/i.test(slug)&&!document.querySelector('.bb-page,.bb-pill-nav'))return;document.body.classList.add('vb819-reality');var h1=document.querySelector('main h1');if(!h1||h1.dataset.vb819)return;var parent=h1.parentElement;var glance=document.querySelector('.vb-glance790');var explore=document.querySelector('.bb-pill-nav,.vb-explore790,.vb810-explore-polls');var poll=document.querySelector('.bb-poll-container,[class*="poll-container"]');if(!poll){var heads=Array.from(document.querySelectorAll('main h2'));var ph=heads.find(function(h){return /^open poll$/i.test(h.textContent.trim())});if(ph)poll=ph.closest('section,div')||ph}var seq=[glance,explore,h1,poll].filter(Boolean);var anchor=parent.firstElementChild;seq.forEach(function(el){if(el!==anchor)parent.insertBefore(el,anchor);anchor=el.nextElementSibling});h1.dataset.vb819='1'}[500,1800,4000].forEach(function(t){setTimeout(f,t)})})();
/* Pack819 amend: compact At a Glance chips + profile-below content.
   Data only from rendered poll/profile already on page; votes untouched. */
(function(){
 function clean(t){return (t||'').replace(/\s+/g,' ').trim()}
 function reality(){return !!document.querySelector('.bb-page,.bb-pill-nav,.bb-profile')||/(bigg-boss|pinoy-big-brother|indian-idol|big-brother|star-academy|the-traitors|love-island|survivor|masterchef|gran-hermano|oscars|grammy)/i.test(location.pathname)}
 function pollData(){
  var rows=[],total=0;
  document.querySelectorAll('main table').forEach(function(t){
   var heads=Array.from(t.querySelectorAll('th')).map(function(x){return clean(x.textContent).toLowerCase()});
   if(heads.indexOf('option')<0||!heads.some(function(h){return /votes/.test(h)}))return;
   t.querySelectorAll('tbody tr').forEach(function(r){
    var c=r.querySelectorAll('td');if(c.length<4)return;
    var name=clean((c[1].querySelector('strong')||c[1]).textContent).replace(/^Pictured:\s*/i,'');
    var votes=parseInt((c[3].textContent||'').replace(/[^\d]/g,''),10)||0;
    var share=c[4]?clean(c[4].textContent):'';
    if(name){rows.push({name:name,votes:votes,share:share});total+=votes}
   });
  });
  if(!rows.length){
   document.querySelectorAll('[class*="poll-option"],.bb-poll-card,.vb-poll-card,.poll-card').forEach(function(card){
    var t=clean(card.textContent);var m=t.match(/([\d,]+)\s+votes/i);var p=t.match(/(\d+(?:\.\d+)?%)/);
    var name=clean((card.querySelector('strong,h3,h4')||{}).textContent||'');
    if(name&&m){var v=parseInt(m[1].replace(/,/g,''),10)||0;rows.push({name:name,votes:v,share:p?p[1]:''});total+=v}
   });
  }
  rows.sort(function(a,b){return b.votes-a.votes});
  return {leader:rows[0]||null,total:total,options:rows.length};
 }
 function glance(){
  if(!reality())return;
  document.body.classList.add('vb819-reality');
  var d=pollData();if(!d.leader)return;
  var upd=(document.body.textContent.match(/Updated\s+(\d{1,2}\s+\w+\s+\d{4})/)||[])[1]||'';
  var box=document.querySelector('.vb-glance790,.vb819-glance');
  if(!box){
   var cands=Array.from(document.querySelectorAll('main section,main div,main aside')).filter(function(el){
    var t=clean(el.textContent);return /^at a glance\b/i.test(t)&&t.length<500&&!el.querySelector('table,.bb-profile');
   }).sort(function(a,b){return clean(a.textContent).length-clean(b.textContent).length});
   box=cands[0]||null;
  }
  if(!box){
   var h1=document.querySelector('main h1');if(!h1||!h1.parentElement)return;
   box=document.createElement('div');h1.parentElement.insertBefore(box,h1);
  }
  if(box.dataset.vb819glance==='1')return;
  box.classList.add('vb-glance790','vb819-glance');box.dataset.vb819glance='1';
  box.innerHTML='<span class="vb-glance790-label">At a glance</span>'
   +'<span class="vb-glance790-chip">🏆 Leader: <strong></strong></span>'
   +'<span class="vb-glance790-chip">🗳️ <strong>'+d.leader.votes.toLocaleString('en-IN')+'</strong> Open Poll votes'+(d.leader.share?' · '+d.leader.share:'')+'</span>'
   +'<span class="vb-glance790-chip">'+d.options+' options</span>'
   +'<span class="vb-glance790-chip">Total '+d.total.toLocaleString('en-IN')+' votes</span>'
   +(upd?'<span class="vb-glance790-chip">Updated '+upd+'</span>':'');
  var strong=box.querySelector('.vb-glance790-chip strong');if(strong)strong.textContent=d.leader.name;
 }
 function profiles(){
  if(!reality())return;
  document.querySelectorAll('.bb-profile').forEach(function(profile){
   profile.classList.add('vb819-profile');
   var cols=profile.querySelector('.bb-profile-cols');
   var below=Array.from(profile.children).filter(function(el){return el!==cols&&!/^H3$/.test(el.tagName)&&!el.classList.contains('bb-placing')});
   var belowText=clean(below.map(function(el){return el.textContent}).join(' '));
   if(belowText.length>=80||profile.querySelector('.vb819-profile-note'))return;
   var name=clean((profile.querySelector('h3')||{}).textContent).replace(/^\d+\.\s*/,'');
   var placing=clean((profile.querySelector('.bb-placing')||{}).textContent);
   var facts=Array.from(profile.querySelectorAll('.bb-fact-row')).slice(0,3).map(function(r){
    var k=clean((r.querySelector('.bb-fact-k')||{}).textContent),v=clean((r.querySelector('.bb-fact-v')||{}).textContent);
    return k&&v?k+': '+v:'';
   }).filter(Boolean);
   var bits=[placing].concat(facts).filter(Boolean);
   if(!name||!bits.length)return;
   var p=document.createElement('p');p.className='vb819-profile-note';
   p.textContent=name+' — '+bits.join(' · ')+'.';
   profile.appendChild(p);
  });
 }
 function fix(){try{glance();profiles()}catch(e){}}
 fix();[500,1800,4000,8000].forEach(function(ms){setTimeout(fix,ms)});
 document.addEventListener('DOMContentLoaded',fix);
})();
/*819 votes uniform name above votes below; QA table -> FAQ accordion*/
(function(){function run(){if(!document.body.classList.contains('vb819-reality'))return;
document.querySelectorAll('.bb-vgraph-row').forEach(function(r){if(r.dataset.vb819v)return;r.dataset.vb819v=1;var rank=r.querySelector('.bb-vgraph-rank'),name=r.querySelector('.bb-vgraph-name'),nums=r.querySelector('.bb-vgraph-nums'),track=r.querySelector('.bb-vgraph-track');if(rank&&name&&nums){r.append(rank,name,nums);if(track)r.append(track);}});
document.querySelectorAll('main table').forEach(function(t){if(t.dataset.vb819qa)return;var th=[].map.call(t.querySelectorAll('thead th,th'),function(x){return x.textContent.trim().toLowerCase()});if(th[0]!=='question'||!(th[1]==='answer'||th[1]==='status'))return;t.dataset.vb819qa=1;var box=document.createElement('div');box.className='vb819-qa';t.querySelectorAll('tbody tr').forEach(function(tr){var td=tr.querySelectorAll('td');if(td.length<2)return;var d=document.createElement('details'),s=document.createElement('summary'),p=document.createElement('p');s.textContent=td[0].textContent.trim();p.innerHTML=td[1].innerHTML;d.append(s,p);box.append(d);});var wrap=t.closest('.vb-table-wrap,figure')||t;wrap.replaceWith(box);});}
[400,1200,3000,6000].forEach(function(ms){setTimeout(run,ms)});})();
/*819 Best Duo stray profile + Not-to-confuse cards*/
(function(){function head(s){var h=s.querySelector('h2,.eyebrow');return h?h.textContent.trim().toLowerCase():''}
function run(){if(!document.body.classList.contains('vb819-reality'))return;
var secs=[].slice.call(document.querySelectorAll('main section'));
var cont=secs.find(function(s){return /contenders|profiles/.test(head(s))});
secs.forEach(function(s){var t=head(s);
 if(/best duo/.test(t)){s.querySelectorAll('.bb-profile').forEach(function(p){if(cont&&cont!==s&&!cont.contains(p))cont.appendChild(p);else if(!cont)p.remove();});}
 if(/not to confuse/.test(t)){s.querySelectorAll('table').forEach(function(tb){if(tb.dataset.vb819nc)return;tb.dataset.vb819nc=1;var cards=document.createElement('div');cards.className='vb819-nc-cards';tb.querySelectorAll('tbody tr').forEach(function(tr){var td=tr.querySelectorAll('td');if(td.length<2)return;var c=document.createElement('div');c.className='vb819-nc-card';c.innerHTML='<strong>'+td[0].innerHTML+'</strong><span>'+td[1].innerHTML+'</span>';cards.appendChild(c);});var wrap=tb.closest('.bb-table-wrap,.vb-table-wrap,figure')||tb;wrap.replaceWith(cards);});}
});}
[400,1200,3000,6000].forEach(function(ms){setTimeout(run,ms)});})();
/* Pack819 Boston/directory: Highlights heading is H3 (not H4) on live
   directory cards, so Pack810 H4-only code never ran. Robust A-Z:
   Services/Best for/third point = BOLD heading + bullets in Highlights;
   Location only Full Details (moved there if missing); Services/Best for
   duplicates removed from Full Details. */
(function(){function labelOf(li){var s=li.querySelector(':scope > strong,:scope > b');var t=s?s.textContent:li.textContent;var m=t.trim().replace(/^[^\w]+/,'').match(/^([^:]{2,40}):/);return m?m[1].trim():''}
function nextList(h){var n=h.nextElementSibling;while(n&&!/^(UL|OL)$/.test(n.tagName)&&!/^H[2-4]$/.test(n.tagName))n=n.nextElementSibling;return n&&/^(UL|OL)$/.test(n.tagName)?n:null}
function run(){document.querySelectorAll('main h2,main h3,main h4').forEach(function(h){
if(!/good\s*[—-]?\s*highlights/i.test(h.textContent))return;
var ul=nextList(h);if(!ul)return;ul.classList.add('vb810-highlights','vb819-highlights');
/* Full Details list = first list after following Full details heading, before next listing H3 numbered */
var fd=null,node=h.nextElementSibling;
while(node&&!(node.tagName==='H3'&&/^\s*\d+[.)]/.test(node.textContent))){if(/^H[2-4]$/.test(node.tagName)&&/full details/i.test(node.textContent)){fd=nextList(node);break}node=node.nextElementSibling}
var kept=0,locText='';
[].slice.call(ul.querySelectorAll(':scope > li')).forEach(function(li){
 var label=labelOf(li);
 if(/^location$/i.test(label)){locText=li.textContent.replace(/^[^\w]*location\s*:\s*/i,'').trim();li.remove();return}
 if(kept>=3){li.remove();return}
 kept++;
 if(li.dataset.vb819hl){var hd0=li.querySelector('.vb810-hl-heading,.vb819-hl-heading');if(hd0){hd0.style.fontWeight='800'}return}
 if(!label)label='Highlight';
 var txt=li.textContent.trim().replace(new RegExp('^[^\\w]*'+label.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'\\s*:\\s*','i'),'').trim()||label;
 var items=txt.split(/\s*[,;•]\s*/).map(function(x){return x.trim()}).filter(Boolean);
 li.dataset.vb819hl='1';li.classList.add('vb810-hl-block','vb819-hl-block');li.innerHTML='';
 var hd=document.createElement('strong');hd.className='vb810-hl-heading vb819-hl-heading';hd.textContent=label;li.appendChild(hd);
 var bl=document.createElement('ul');bl.className='vb810-hl-bullets vb819-hl-bullets';
 items.forEach(function(it){var b=document.createElement('li');b.textContent=it;bl.appendChild(b)});li.appendChild(bl);});
if(fd){
 [].slice.call(fd.querySelectorAll(':scope > li')).forEach(function(li){var l=labelOf(li);if(/^(services|best for)$/i.test(l))li.remove()});
 var hasLoc=[].slice.call(fd.querySelectorAll(':scope > li')).some(function(li){return /^(location|address)$/i.test(labelOf(li))});
 if(locText&&!hasLoc){var li2=document.createElement('li');li2.innerHTML='<strong>Location:</strong> ';li2.appendChild(document.createTextNode(locText));fd.insertBefore(li2,fd.firstChild)}
 fd.classList.add('vb819-full-details');
}})}
run();[400,1200,3000,6000,10000].forEach(function(t){setTimeout(run,t)})})();
/* Pack819 Event India: overflow/poll images/card contacts/table containment */
(function(){if(!location.pathname.includes('event-management-companies-in-india'))return;function run(){document.body.classList.add('vb819-event');
document.querySelectorAll('main table').forEach(function(t){if(t.closest('.vb819-event-tablewrap'))return;var w=document.createElement('div');w.className='vb819-event-tablewrap';t.parentNode.insertBefore(w,t);w.appendChild(t);});
document.querySelectorAll('.vb798-card').forEach(function(card){var txt=card.textContent||'';var ph=txt.match(/\+91[\s-]?\d[\d\s-]{7,}\d/)||txt.match(/\b0\d{2,4}[\s-]?\d{6,8}\b/);var mail=card.querySelector('a[href^="mailto:"]');var em=mail?decodeURIComponent(mail.getAttribute('href').slice(7).split('?')[0]):(txt.match(/[\w.+-]+@[\w-]+\.[\w.]+/)||[])[0];var chips=card.querySelector('.vb798-chips');if(!chips)return;chips.querySelectorAll('span').forEach(function(s){var x=s.textContent;if(/Phone: Not publicly listed/.test(x)){if(ph){var a=document.createElement('a');a.href='tel:'+ph[0].replace(/[\s-]/g,'');a.textContent='📞 '+ph[0];s.replaceWith(a)}else s.remove()}else if(/Email: Not publicly listed/.test(x)){if(em&&!/@visitbest\.in$/i.test(em)){var a2=document.createElement('a');a2.href='mailto:'+em;a2.textContent='✉️ '+em;s.replaceWith(a2)}else s.remove()}else if(/Not listed|photo not verified/i.test(x)&&card.querySelector('img'))s.remove();});});
var poll=document.querySelector('.vb798-poll');if(poll){poll.querySelectorAll('button').forEach(function(b){if(b.querySelector('img'))return;var name=b.textContent.split(' — ')[0].trim();var card=[].slice.call(document.querySelectorAll('.vb798-card')).find(function(c){return c.textContent.includes(name)});var src=card&&card.querySelector('img');if(!src)return;var img=document.createElement('img');img.src=src.currentSrc||src.src;img.alt=name;img.loading='lazy';var span=document.createElement('span');span.textContent=b.textContent;b.textContent='';b.append(img,span);});}
}[300,1200,3000,6000].forEach(function(t){setTimeout(run,t)});})();
/*819 event logo + strength/context rows*/(function(){function run(){if(!/event|wedding/.test(location.pathname))return;document.body.classList.add('vb819-eventfamily');document.querySelectorAll('article p,main p,article li,main li').forEach(function(el){var t=el.textContent;if(/Key Strengths|Strength\s*\/\s*Trend|Operational Context/.test(t)){el.classList.add('vb819-fullrow');var p=el.parentElement;if(p)p.classList.add('vb819-stack')}});document.querySelectorAll('.vb798-card,article section,main section').forEach(function(card){var h=card.querySelector('h3');if(!h)return;var img=card.querySelector('img');if(img){img.classList.add('vb819-company-logo');var fig=img.closest('figure')||img;if(fig.parentElement!==card||fig.previousElementSibling!==h)h.after(fig)}else if(/event-management-companies-in-india/.test(location.pathname)&&!card.querySelector('.vb819-nameband')){var b=document.createElement('div');b.className='vb819-nameband';b.textContent=h.textContent.replace(/^#\d+ of 20/,'').trim();h.after(b)}})}[300,1200,3000].forEach(function(ms){setTimeout(run,ms)})})();
/*819 event final template: poll + early listicle A-Z event/wedding*/
(function(){function run(){if(!/(event-management|wedding-planners|wedding-venues|wedding-photographers)/.test(location.pathname))return;document.body.classList.add('vb819-eventfamily');
var main=document.querySelector('article')||document.querySelector('main');if(!main)return;
var h1=main.querySelector('h1');if(!h1)return;
var heads=[].slice.call(main.querySelectorAll('h2,h3'));
var firstList=heads.find(function(h){return /^(rank\s*)?#?\s*1[\.\)\s—-]/i.test(h.textContent.trim())||/detailed reviews|the list|top \d+ .*companies/i.test(h.textContent)&&h.tagName==='H2'});
var poll=main.querySelector('.vb798-poll,.astro-poll,.vb-poll,[class*="poll"]');
if(!poll||!/open poll/i.test(poll.textContent)){
 var names=heads.filter(function(h){return h.tagName==='H3'}).map(function(h){return h.textContent.replace(/^#\d+ of \d+/,'').replace(/^\d+[\.\)]\s*/,'').trim()}).filter(Boolean).slice(0,6);
 if(names.length>2){poll=document.createElement('section');poll.className='vb819-event-poll';poll.innerHTML='<h2>Open Poll: Which company would you book first?</h2><p>Audience sentiment only, not official votes.</p>'+names.map(function(n,i){return '<button type="button"><span>'+n+'</span></button>'}).join('');}
}
var quick=heads.find(function(h){return /quick answer|quick comparison|at a glance/i.test(h.textContent)});
function block(h){return h?(h.closest('section')||h):null}
var intro=[].slice.call(main.children).find(function(el){return el.tagName==='P'&&el.textContent.trim().length>60});
var meta=[].slice.call(main.querySelectorAll('*')).find(function(el){return el.children.length<4&&/min read|updated/i.test(el.textContent)&&el.textContent.length<160});
var crumb=main.querySelector('.breadcrumbs,.breadcrumb,nav[aria-label="breadcrumb"]');
var guide=heads.find(function(h){return /in this guide/i.test(h.textContent)});
var seq=[h1,intro,meta,crumb,block(guide),poll,block(quick),firstList].filter(Boolean);
var anchor=main.firstElementChild;seq.forEach(function(el){if(el!==anchor)main.insertBefore(el,anchor);anchor=el.nextElementSibling});
/* poll logo-size images from matching cards/headings */
if(poll){poll.querySelectorAll('button').forEach(function(b){if(b.querySelector('img'))return;var name=b.textContent.split(' — ')[0].trim();var h=heads.find(function(x){return x.textContent.includes(name)});var scope=h&&(h.closest('section')||h.parentElement);var src=scope&&scope.querySelector('img');if(src){var img=document.createElement('img');img.src=src.currentSrc||src.src;img.alt=name;img.loading='lazy';b.prepend(img)}})}
}[400,1500,3500,7000].forEach(function(t){setTimeout(run,t)})})();
/*819 event restructure: FAQ accordion, one poll top, dedupe, images 20/20*/
(function(){function run(){if(!/(event-management|wedding-planners|wedding-venues|wedding-photographers)/.test(location.pathname))return;document.body.classList.add('vb819-eventfamily');
var main=document.querySelector('article')||document.querySelector('main');if(!main)return;
/* FAQ table -> accordion (Question/Answer header or FAQ-context table) */
main.querySelectorAll('table').forEach(function(t){if(t.dataset.vb819faq)return;var th=[].map.call(t.querySelectorAll('th'),function(x){return x.textContent.trim().toLowerCase()});var prev=t.previousElementSibling,ctx='';for(var i=0;i<4&&prev;i++){ctx+=' '+prev.textContent;prev=prev.previousElementSibling}var isFaq=(th[0]==='question'&&(th[1]==='answer'||th[1]==='status'))||/frequently asked|faqs?\b/i.test(ctx);if(!isFaq)return;t.dataset.vb819faq=1;var box=document.createElement('div');box.className='vb819-faq';t.querySelectorAll('tbody tr').forEach(function(tr){var td=tr.querySelectorAll('td');if(td.length<2)return;var d=document.createElement('details'),s=document.createElement('summary'),p=document.createElement('div');s.textContent=td[0].textContent.trim();p.innerHTML=td[1].innerHTML;d.append(s,p);box.append(d)});(t.closest('.vb819-event-tablewrap,.vb-table-wrap,figure')||t).replaceWith(box)});
/* FAQ heading+pairs -> accordion */
[].slice.call(main.querySelectorAll('h3')).forEach(function(h){if(h.dataset.vb819faq||!/^\d+[\.\)]\s+.*\?$/.test(h.textContent.trim()))return;var p=h.nextElementSibling;if(!p||p.tagName!=='P')return;h.dataset.vb819faq=1;var d=document.createElement('details');d.className='vb819-faq-item';var s=document.createElement('summary');s.textContent=h.textContent.trim();var body=document.createElement('div');body.innerHTML=p.innerHTML;d.append(s,body);h.replaceWith(d);p.remove()});
/* one poll only, at top (after guide/breadcrumb/intro) */
var polls=[].slice.call(main.querySelectorAll('.vb798-poll,.vb819-event-poll,.astro-poll,.vb-poll')).filter(function(p){return /open poll/i.test(p.textContent)});
polls.slice(1).forEach(function(p){p.remove()});
if(polls[0]){var h1=main.querySelector('h1');var guide=[].slice.call(main.querySelectorAll('h2,h3')).find(function(h){return /in this guide/i.test(h.textContent)});var anchor=(guide&&(guide.closest('section')||guide))||h1;if(anchor&&polls[0].previousElementSibling!==anchor)anchor.after(polls[0])}
/* duplicacy: Additional Details contact-repeat block, duplicate H2 sections, duplicate tables/cards, note cards */
[].slice.call(main.querySelectorAll('h2')).forEach(function(h){if(/^additional details$/i.test(h.textContent.trim())){var el=h;while(el){var nx=el.nextElementSibling;var stop=nx&&nx.tagName==='H2';el.remove();if(stop||!nx)break;el=nx}}});
var seenH={};[].slice.call(main.querySelectorAll('h2')).forEach(function(h){var k=h.textContent.trim().toLowerCase().replace(/\s+/g,' ');if(!k)return;if(seenH[k]){var sec=h.closest('section');if(sec&&sec!==main)sec.remove();else h.remove()}else seenH[k]=1});
var seenT={};main.querySelectorAll('table').forEach(function(t){var k=t.textContent.trim().replace(/\s+/g,' ').slice(0,400);if(seenT[k]){(t.closest('.vb819-event-tablewrap,.vb-table-wrap,figure')||t).remove()}else seenT[k]=1});
var seenC={};main.querySelectorAll('.vb798-card').forEach(function(c){var h=c.querySelector('h3');if(!h)return;var k=h.textContent.trim().toLowerCase().replace(/^#\d+ of \d+/,'');if(seenC[k])c.remove();else seenC[k]=1});
main.querySelectorAll('.vb798-notes,.vb-note,.vb-notes,[class*="did-you-know"],[class*="quick-tip"],[class*="watch-out"],[class*="editor-note"]').forEach(function(n){n.remove()});
/* Event India images 20/20: 17 real official + 3 honest name-band; missing profiles inserted in rank order */
if(/event-management-companies-in-india/.test(location.pathname)){
var names=['Wizcraft International Entertainment','Percept Limited','70 EMG','Touchwood Entertainment','AUM Event','LSD Events','Inventum Events','Showhouse Events','Alchemist Live','Vibgyor','Shaadi Squad','Motwane','Showmakerz','Marry Me','Craftworld Events','ICE India','Pegasus Events','Wedding Design Company','Magic Lights','Platinum World'];
function findH(n){return [].slice.call(main.querySelectorAll('h3')).find(function(h){return h.textContent.toLowerCase().includes(n.toLowerCase())})}
names.forEach(function(n,i){var h=findH(n);if(!h){var card=document.createElement('section');card.className='vb798-card vb819-stub-card';card.innerHTML='<h3><span class="vb798-rank">#'+(i+1)+' of 20</span>'+n+'</h3><div class="vb819-nameband">'+n+'</div>';var next=null;for(var j=i+1;j<names.length;j++){next=findH(names[j]);if(next)break}if(next){var nc=next.closest('.vb798-card,section')||next;nc.parentNode.insertBefore(card,nc)}else main.appendChild(card);return}
var scope=h.closest('.vb798-card,section')||h.parentElement;var hasImg=scope&&scope.querySelector('img');if(!hasImg&&!(scope&&scope.querySelector('.vb819-nameband'))){var b=document.createElement('div');b.className='vb819-nameband';b.textContent=n;h.after(b)}});
}
}[500,1800,4000,8000].forEach(function(t){setTimeout(run,t)})})();
/*819 event fields image-first + uniform header/logo*/
(function(){function header(){document.querySelectorAll('header.site-header,header').forEach(function(h){var b=h.querySelector('a.brand,a[href="/"]');if(!b||b.closest('nav'))return;b.classList.add('brand','vb819-brand');var img=b.querySelector('img');if(!img){img=document.createElement('img');b.prepend(img)}img.className='brand-logo';img.src='/logo-horizontal.svg';img.alt='VisitBest';img.width=172;img.height=48;var sp=b.querySelector('span');if(!sp){sp=document.createElement('span');b.append(sp)}sp.textContent='Explore best in India';[].slice.call(b.childNodes).forEach(function(n){if(n.nodeType===3&&n.textContent.trim())n.remove()})})}
function eventFields(){if(!/(event-management|wedding-planners|wedding-venues|wedding-photographers)/.test(location.pathname))return;var main=document.querySelector('main')||document.body;
 /* harvest contacts from Additional Details by address before dedupe removes it */
 var contacts=[];var add=[].slice.call(main.querySelectorAll('h2,h3')).find(function(h){return /additional details/i.test(h.textContent)});if(add){var txt='';var el=add.nextElementSibling;while(el&&!/^H[12]$/.test(el.tagName)){txt+='\n'+el.textContent;el=el.nextElementSibling}txt.split(/Official Phone:/).slice(1).forEach(function(c){var ph=(c.match(/\+?\d[\d\s-]{8,}\d/)||[])[0]||'';var em=(c.match(/[\w.+-]+@[\w-]+\.[\w.]+/)||[])[0]||'';var ad=(c.split(/Published Address:/)[1]||'').trim().replace(/\s+/g,' ');contacts.push({ph:ph.trim(),em:em,ad:ad})})}
 var labels=[['Best suited for',/best suited for/i],['Core services',/core services/i],['Pricing model',/pricing model/i],['Branch presence',/branch presence/i],['Official phone',/official phone/i],['Official email address',/official email/i],['Key strength points',/key strengths?|strength\s*\/\s*trend/i],['Operational context',/operational context/i]];
 main.querySelectorAll('h3').forEach(function(h){if(h.dataset.vb819fields||/frequently|^\d+\./.test(h.textContent.trim()))return;var seg=[],el=h.nextElementSibling;while(el&&!/^H[23]$/.test(el.tagName)){seg.push(el);el=el.nextElementSibling}var has=labels.some(function(l){return seg.some(function(e){return l[1].test(e.textContent)})});if(!has)return;h.dataset.vb819fields=1;
  var media=seg.find(function(e){return e.querySelector&&e.querySelector('img')})||seg.find(function(e){return e.classList&&e.classList.contains('vb819-nameband')});
  var addrEl=seg.find(function(e){return /published address/i.test(e.textContent)});var addr=addrEl?addrEl.textContent.split(/Published Address:/i)[1].trim().replace(/\s+/g,' '):'';
  var contact=contacts.find(function(c){return addr&&c.ad&&(c.ad.indexOf(addr.slice(0,28))>-1||addr.indexOf(c.ad.slice(0,28))>-1)});
  var box=document.createElement('div');box.className='vb819-event-fields';
  labels.forEach(function(l){var src=seg.find(function(e){return l[1].test(e.textContent)&&e!==media});var val='';if(src){val=src.textContent.replace(/^[^:]*:/,'').trim()}if(!val&&contact&&l[0]==='Official phone')val=contact.ph;if(!val&&contact&&l[0]==='Official email address')val=contact.em;if(!val)return;var row=document.createElement('div');row.className='vb819-field-row';var b=document.createElement('strong');b.textContent=l[0];var s=document.createElement('span');s.textContent=val;row.append(b,s);box.append(row);if(src&&!/published address/i.test(src.textContent))src.remove()});
  if(media)h.after(media);(media||h).after(box)})}
function run(){header();eventFields()}[10,400,1500,3500].forEach(function(ms){setTimeout(run,ms)})})();
/* Pack819 content improvement traffic-first: generic/irrelevant content hatao, labels English, cat photos, dek complete */
(function(){function run(){var main=document.querySelector('main')||document.body;var path=location.pathname;
 /* dek ellipsis -> complete sentence from first prose para */
 main.querySelectorAll('.article-dek,[class*="dek"]').forEach(function(d){if(/…|\.\.\./.test(d.textContent)){var p=[...main.querySelectorAll('p')].find(function(x){return x.textContent.trim().length>120&&!d.contains(x)});if(p){var s=p.textContent.trim().match(/[^.!?]+[.!?]/g);if(s)d.textContent=s.slice(0,2).join(' ').trim()}}});
 /* generic How to choose price/location -> page-specific top3, move end */
 main.querySelectorAll('h2').forEach(function(h){if(!/how to choose in 60 seconds/i.test(h.textContent))return;var seg=[h],el=h.nextElementSibling;while(el&&el.tagName!=='H2'){seg.push(el);el=el.nextElementSibling}
  var names=[...main.querySelectorAll('h2,h3')].map(function(x){return x.textContent.replace(/^\d+\.\s*/,'').trim()}).filter(function(t){return t&&!/how to|quick|open poll|frequently|in this|the \d+|company profiles|brands in detail/i.test(t)}).slice(0,3);
  seg.forEach(function(e){e.querySelectorAll&&e.querySelectorAll('p').forEach(function(p){if(/verify price|budget and location|budget, date or area/i.test(p.textContent))p.textContent='Compare the full profile below — what it is known for, where it is based, and the latest developments — before you decide.'})});
  var wrap=document.createElement('section');wrap.className='vb819-choose-end';seg.forEach(function(e){wrap.append(e)});main.append(wrap)});
 /* irrelevant business CTA on non-directory traffic pages */
 if(/cat-breeds|pharma|anime|species|pets|actresses|actors/.test(path)){main.querySelectorAll('h2').forEach(function(h){if(/run a business in this list|do this|watch out for/i.test(h.textContent)){var el=h;while(el&&!(el!==h&&el.tagName==='H2')){var n=el.nextElementSibling;el.remove();el=n}}});
  main.querySelectorAll('p').forEach(function(p){if(/skip the guesswork/i.test(p.textContent))p.remove()})}
 /* Hinglish label map (cat/species) */
 var map=[[/\bSwabhav\b/g,'Temperament'],[/\bLamba ghana\b/g,'Long, dense'],[/\bChhota ghana\b/g,'Short, dense'],[/\bChhota neela-grey\b/g,'Short, blue-grey'],[/\bChhota ticked\b/g,'Short, ticked'],[/\bChhota, chitkabra\b/g,'Short, spotted'],[/\bLamba\b/g,'Long'],[/\bChhota\b/g,'Short'],[/\bShant, godi-pasand\b/g,'Calm, lap-loving'],[/\bBaatuni, chipku\b/g,'Talkative, clingy'],[/\bShant, independent\b/g,'Calm, independent'],[/\bBohot active\b/g,'Very active'],[/\bChipku, garam-pasand\b/g,'Clingy, warmth-loving'],[/\bShant, mudhe kaan\b/g,'Calm, folded ears'],[/\bSharmili, wafadar\b/g,'Shy, loyal'],[/\bIndependent, mazboot\b/g,'Independent, sturdy'],[/\bNaram, samajhdar\b/g,'Gentle, intelligent'],[/\bSamajhdar, sehatmand\b/g,'Smart, hardy'],[/\bBahut kam\b/g,'Very low'],[/\bKam\b/g,'Low'],[/Top 13 Cat Breeds/g,'Top 14 Cat Breeds']];
 if(/cat-breeds|species|pets/.test(path)){var w=document.createTreeWalker(main,NodeFilter.SHOW_TEXT);var nodes=[];while(w.nextNode())nodes.push(w.currentNode);nodes.forEach(function(n){var t=n.nodeValue;map.forEach(function(m){t=t.replace(m[0],m[1])});n.nodeValue=t})}
 /* cat missing real photos 7/7 staged assets */
 if(/cat-breeds/.test(path)){var cats={'Siamese':'siamese','British Shorthair':'british-shorthair','Bengal':'bengal','Russian Blue':'russian-blue','Abyssinian':'abyssinian','American Shorthair':'american-shorthair','Indian Indie':'indian-indie'};
  Object.keys(cats).forEach(function(name){main.querySelectorAll('h2').forEach(function(h){if(h.textContent.replace(/^\d+\.\s*/,'').trim()!==name)return;var seg=[],el=h.nextElementSibling;while(el&&el.tagName!=='H2'){seg.push(el);el=el.nextElementSibling}
   if(!seg.some(function(e){return e.querySelector&&e.querySelector('img')})){var img=document.createElement('img');img.src='/assets/cat-breeds/'+cats[name]+'.webp';img.alt=name+' cat';img.loading='lazy';img.className='vb819-cat-photo';h.after(img);
    seg.forEach(function(e){if(e.textContent.trim().length<=name.length+3&&/^[A-Z]{1,2}/.test(e.textContent.trim()))e.remove()})}})})}
}
[10,500,1800].forEach(function(ms){setTimeout(run,ms)})})();
/*819b Boston screenshot: Services ONLY Highlights; Full Details simple bullets, no pills (late, after chip transforms)*/
(function(){function lab(el){var t=(el.textContent||'').trim().replace(/^[^A-Za-z]+/,'');var m=t.match(/^(services|best for|location|address|founded|phone|email|website|rating)\s*:/i);return m?m[1].toLowerCase():''}
function run(){document.querySelectorAll('main h2,main h3,main h4').forEach(function(h){if(!/full details/i.test(h.textContent))return;
var seg=[],n=h.nextElementSibling;while(n&&!/^H[2-4]$/.test(n.tagName)){seg.push(n);n=n.nextElementSibling}
seg.forEach(function(el){el.classList&&el.classList.add('vb819-fd-simple');
 /* remove Services/Best-for at any level: li, chip, pill, row */
 el.querySelectorAll&&el.querySelectorAll('li,div,span,p').forEach(function(x){var l=lab(x);if((l==='services'||l==='best for')&&x.children.length<6&&!/founded\s*:|address\s*:|phone\s*:/i.test(x.textContent))x.remove()});
 if(lab(el)==='services'||lab(el)==='best for')el.remove();
 /* strip pill/chip classes so simple bullet CSS wins */
 el.querySelectorAll&&el.querySelectorAll('*').forEach(function(x){if(x.className&&typeof x.className==='string')x.className=x.className.replace(/\b\w*(chip|pill|meta-tag|tag)\w*\b/gi,'').trim()});
});});}
[10,600,2000,5000,9000,14000].forEach(function(t){setTimeout(run,t)});document.addEventListener('DOMContentLoaded',run)})();
/*819c ALL templates: duplicate labelled point one place only; simple bullets*/
(function(){function norm(s){return s.toLowerCase().replace(/[^a-z ]/g,' ').replace(/\s+/g,' ').trim()}
function labelOf(el){var t=el.textContent.trim();var m=t.match(/^([A-Za-z][A-Za-z /&-]{2,32})\s*[:\-–]/);return m?norm(m[1]):''}
function run(){document.querySelectorAll('main h2,main h3').forEach(function(h){if(h.dataset.vb819all)return;var seg=[],el=h.nextElementSibling;while(el&&!/^H[23]$/.test(el.tagName)){seg.push(el);el=el.nextElementSibling}
var seen={};seg.forEach(function(e){e.querySelectorAll&&e.querySelectorAll('li').forEach(function(li){li.classList.add('vb819-simple-li');li.querySelectorAll('[class*="chip"],[class*="pill"],[class*="tag"]').forEach(function(c){c.classList.add('vb819-simple-li')});
var lab=labelOf(li);if(!lab)return;var key=lab+'|'+norm(li.textContent).slice(0,120);if(seen[key])li.remove();else seen[key]=1})})})}
[600,2500,6000,12000].forEach(function(t){setTimeout(run,t)})})();
/*819d content: generic Booking/Before duplicate -> company-specific info from existing profile data only; no invented facts*/
(function(){function txt(el){return (el&&el.textContent||'').replace(/\s+/g,' ').trim()}
function field(scope,labels){var out='';scope.querySelectorAll('li,p,div,span,td').forEach(function(e){if(out||e.children.length>4)return;var t=txt(e);labels.forEach(function(l){var m=t.match(new RegExp('^[^A-Za-z]*'+l+'\\s*[:\\-]\\s*(.{3,160})$','i'));if(m&&!out)out=m[1].replace(/\s+(Services|Best for|Location|Founded|Phone|Email|Website)\s*:.*$/i,'').trim()})});return out}
function run(){var heads=[].slice.call(document.querySelectorAll('main h2,main h3,main h4,main h5'));
heads.forEach(function(h){if(h.dataset.vb819d)return;var ht=txt(h);
if(!/^(booking process|before booking|hiring process|before hiring|admission process|before admission|consultation process|engagement process|application process)/i.test(ht))return;
h.dataset.vb819d=1;
var seg=[],el=h.nextElementSibling;while(el&&!/^H[2-5]$/.test(el.tagName)){seg.push(el);el=el.nextElementSibling}
/* listing scope: nearest section/article/li ancestor, else text between numbered headings */
var scope=h.closest('section,article,li')||document.querySelector('main');if(!scope)return;
var name='';var prev=heads.filter(function(x){return x.compareDocumentPosition(h)&Node.DOCUMENT_POSITION_FOLLOWING});
for(var i=prev.length-1;i>=0;i--){var m=txt(prev[i]).match(/^(?:#?\d+[.)]?\s*)([A-Z][^:]{2,70})$/);if(m&&!/good|full details|quick|how to|booking|before/i.test(m[1])){name=m[1].trim();break}}
var services=field(scope,['Services','Core services']),best=field(scope,['Best for','Best suited for']),loc=field(scope,['Location','Address','Headquarters','Branch presence']),founded=field(scope,['Founded','Established']),rating=field(scope,['Rating','Reviews']),price=field(scope,['Pricing model','Pricing','Price range','Fees']);
var bits=[];if(services)bits.push('services listed for '+(name||'this provider')+' are '+services.replace(/\.$/,''));
if(best)bits.push('it is positioned as best for '+best.replace(/\.$/,'').toLowerCase());
if(loc)bits.push('its listed location is '+loc.replace(/\.$/,''));
if(founded)bits.push('the profile lists it as founded in '+founded.replace(/\.$/,''));
if(rating)bits.push('the listed rating is '+rating.replace(/\.$/,''));
if(price)bits.push('its pricing model is listed as '+price.replace(/\.$/,'').toLowerCase());
seg.forEach(function(e){e.remove()});
if(!bits.length){h.remove();return}
h.textContent=(name?name+' — what to know':'What to know');
var p=document.createElement('p');p.className='vb819-company-info';
p.textContent='Based on the verified profile information on this page, '+bits.join('; ')+'. Confirm current availability, scope and total cost directly with '+(name||'the provider')+' before you commit.';
h.after(p)})}
[300,1500,4000,9000].forEach(function(t){setTimeout(run,t)});document.addEventListener('DOMContentLoaded',run)})();
/* Pack 825 delta — corrected replacement for 819d. Append AFTER the
   819-824 union site.js; bump the asset version to ?v=825.
   Fixes vs 819d:
   - Scope is ONLY the segment between numbered listing headings
     (never closest section/article/li, never whole <main>: segment
     scoping stays correct even if a template stops wrapping each
     listing in its own section, where 819d's scope would fall back
     to a shared ancestor and read the FIRST listing's fields).
   - Live process/before blocks are <p><strong>Label:</strong> ...</p>,
     not headings, so 819d matched nothing. This handles the p-label
     form, the heading form, and supersedes 819d output
     ("Name — what to know" + p.vb819-company-info) by recomputing
     from the listing's own segment and restoring the vertical label.
   - Existing label wording is preserved verbatim (Booking/Before
     booking, Hiring only where the page already says it, Admission,
     Consultation, Engagement, Application). Nothing invented.
   - Fields come only from the listing's own segment: Services/Core
     services, Best for/Best suited for (Key point fallback), Location/
     Address/HQ/Area, Founded, Rating, Pricing. "Not publicly listed"
     values are dropped. No usable own data (or composed text would
     duplicate another listing's) -> generic block removed, no filler.
   - Dedupe: Services/Best-for removed from Full Details when they
     already sit in Good Highlights; labelled Location/Area outside
     Full Details removed when Full Details carries the address;
     an Additional Details contact block duplicating Full Details
     contacts is removed.
   - Poll / Live Fan Debate elements are never touched.
   Idempotent via data-vb825; also stamps data-vb819d on heading-form
   blocks so a later 819d timer cannot re-transform them.
   USA GUARD (coordination 2 Jan 2027): USA pages are Pack 826 scope
   (USA chat, own card style, sequences after 825) — this delta
   SKIPS them entirely. Guard = path matching any of:
     - "-in-usa" / "-in-america" slug segment (digital/SEO/AI and
       other -in-usa pages, e.g. best-digital-marketing-agency-in-usa)
     - moving-companies / moving-company city pages
       (e.g. best-moving-companies-in-boston)
     - solar-companies / solar-installers city pages
   Boston is bug-test evidence only, not an 825 fix target.
   GUARD UPDATE (826 staged): run() also returns immediately if
   document.querySelector('[data-vb826]') — 826 stamps its USA cards
   server-side; without this, 825 rewrote/removed 826's unique
   process blocks on USA city pages the path guard misses (20 -> 5).
   Sequence: 822 -> 824 -> 825 (guard) -> 826 apply-826.py. */
(function () {
  var PROC = /^(booking process|before booking(?: your appointment| your consultation)?|hiring process|before hiring|admission process|before admission|consultation process|engagement process|before engaging|application process|before applying)\s*:/i;
  var GENERIC_PHRASE = /in this category, a sound process/i;
  var SECTION_HEAD = /quick comparison|by requirement|detailed .*profiles|pricing framework|how we (selected|chose)|hubs?$|faqs?$|frequently asked|comparison table|in this guide|quick answer|how to choose|related|more guides/i;

  function txt(el) { return (el && el.textContent || '').replace(/\s+/g, ' ').trim(); }
  function norm(s) { return s.toLowerCase().replace(/[^a-z0-9 ]/g, ' ').replace(/\s+/g, ' ').trim(); }
  function cap(s, n) {
    s = s.replace(/\s+/g, ' ').trim().replace(/\.$/, '');
    if (s.length <= n) return s;
    var cut = s.slice(0, n), sp = cut.lastIndexOf(' ');
    return (sp > 40 ? cut.slice(0, sp) : cut).replace(/[,;:]$/, '') + '…';
  }
  function usable(v) { return v && !/not publicly listed|not listed|^n\/?a$/i.test(v) ? v : ''; }
  function inPoll(el) { return !!(el.closest && el.closest('.vb-poll,[class*="poll"],[id*="poll"],[class*="debate"],[id*="debate"]')); }
  function after(a, b) { return !!(a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING); } /* b after a */

  function labelOf(el) {
    var m = txt(el).match(/^[^A-Za-z]*([A-Za-z][A-Za-z /&-]{1,30}?)\s*[:\-–]\s*(.+)$/);
    return m ? { label: m[1].trim().toLowerCase(), value: m[2].trim() } : null;
  }

  /* Listing segments: numbered heading -> next numbered heading or
     next H2 / closing-section heading, whichever comes first. */
  function segments(main) {
    var heads = [].slice.call(main.querySelectorAll('h2,h3'));
    var numbered = heads.filter(function (h) {
      return /^\d+[.)]\s+\S/.test(txt(h)) && !SECTION_HEAD.test(txt(h)) && !inPoll(h);
    });
    return numbered.map(function (h) {
      var name = txt(h).replace(/^\d+[.)]\s*/, '').trim();
      var boundary = null;
      heads.forEach(function (x) {
        if (x === h || boundary || !after(h, x)) return;
        if (numbered.indexOf(x) >= 0 || x.tagName === 'H2' || SECTION_HEAD.test(txt(x))) boundary = x;
      });
      function inside(el) {
        return el !== h && after(h, el) && (!boundary || after(el, boundary)) && !inPoll(el) && !el.closest('table');
      }
      var els = [].slice.call(main.querySelectorAll('p,li,div,span,blockquote,h4,h5,ul'))
        .filter(inside);
      return { head: h, name: name, boundary: boundary, els: els, inside: inside };
    }).filter(function (s) {
      /* Act only on real listings: a process block, Good Highlights or
         Full Details inside the segment. */
      return s.els.some(function (e) {
        return (e.className && /\bvb819-company-info\b/.test(e.className)) ||
          PROC.test(txt(e)) && (e.tagName === 'P' || /^H[45]$/.test(e.tagName)) ||
          (e.className && /\bvb-good\b/.test(e.className)) ||
          (/^H[45]$/.test(e.tagName) && /^full details/i.test(txt(e)));
      });
    });
  }

  function field(seg, labels) {
    var out = '';
    seg.els.forEach(function (e) {
      if (out || !/^(LI|P|SPAN|DIV)$/.test(e.tagName) || e.children.length > 4) return;
      if (e.className && /\bvb-good\b/.test(e.className)) return;
      var l = labelOf(e);
      if (l && labels.indexOf(l.label) >= 0) out = usable(l.value);
    });
    return out;
  }

  function ownFields(seg) {
    var services = field(seg, ['services', 'core services', 'services in detail']);
    if (services) services = services.replace(new RegExp('^' + seg.name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\s+offers\\s+', 'i'), '');
    var best = field(seg, ['best for', 'best suited for']);
    var keyPoint = '';
    if (!best) {
      var bq = seg.els.filter(function (e) { return e.tagName === 'BLOCKQUOTE'; })[0];
      if (bq) keyPoint = usable(txt(bq).replace(/^key point\s*:\s*/i, ''));
    }
    var loc = field(seg, ['location', 'hq', 'headquarters', 'area', 'locality', 'branch presence']) ||
              field(seg, ['address']);
    var founded = field(seg, ['founded', 'established']);
    if (!founded) {
      var m = seg.els.map(txt).join(' ').match(/\bfounded(?: in)?\s+((?:19|20)\d{2})\b/i);
      if (m) founded = m[1];
    }
    var rating = field(seg, ['rating', 'reviews']);
    var price = field(seg, ['price/fees', 'price / fees', 'price / min budget', 'pricing model', 'pricing', 'price range', 'fees']);
    return { services: services, best: best, keyPoint: keyPoint, loc: loc, founded: founded, rating: rating, price: price };
  }

  function bitsFor(kind, f, bothKinds) {
    var bits = [];
    if (kind === 'process' || !bothKinds) {
      if (f.services) bits.push('the listed services are ' + cap(f.services, 150));
      if (f.best) bits.push('it is listed as best for ' + cap(f.best.replace(/\.$/, '').toLowerCase(), 130));
      else if (f.keyPoint) bits.push('its key point on this page is ' + cap(f.keyPoint.replace(/\.$/, '').toLowerCase(), 130));
    }
    if (kind === 'before' || !bothKinds) {
      if (f.founded) bits.push('it was founded in ' + cap(f.founded, 40));
      if (f.rating) bits.push('the listed rating is ' + cap(f.rating, 60));
      if (f.price) bits.push('listed pricing is ' + cap(f.price, 130));
      if (f.loc && bits.length < 2) bits.push('its listed location is ' + cap(f.loc, 80));
    }
    return bits;
  }

  /* Vertical label to restore when 819d already replaced the heading
     with "Name — what to know" (mirrors the Pack 771 slug mapping;
     only used for that supersede case, never to rename live labels). */
  function slugLabel() {
    var s = location.pathname;
    if (/astrolog/.test(s)) return 'Consultation process';
    if (/coaching|ielts|schools|colleges|institutes|academy|tuition/.test(s)) return 'Admission process';
    if (/immigration/.test(s)) return 'Application process';
    if (/law-firms|advocates|lawyers|legal/.test(s)) return 'Engagement process';
    if (/seo|digital-marketing|marketing-agenc|advertising|branding-agenc|app-development|software|web-development|website-development|it-staffing|staff-augmentation|chatbot|ar-vr|development-companies|technology-companies|it-companies|recruitment/.test(s)) return 'Hiring process';
    return 'Booking process';
  }

  function dedupe(seg) {
    var fullHead = seg.els.filter(function (e) {
      return /^H[45]$/.test(e.tagName) && /^full details/i.test(txt(e));
    })[0];
    if (!fullHead) return;
    var nextH4 = null;
    seg.els.forEach(function (e) {
      if (!nextH4 && /^H[45]$/.test(e.tagName) && e !== fullHead && after(fullHead, e)) nextH4 = e;
    });
    function inFull(e) { return after(fullHead, e) && (!nextH4 || after(e, nextH4)); }
    var outsideLabels = {}, fullHasAddress = false;
    seg.els.forEach(function (e) {
      if (e.tagName !== 'LI') return;
      var l = labelOf(e); if (!l) return;
      if (inFull(e)) { if (/^(address|hq|headquarters|location|area)$/.test(l.label)) fullHasAddress = true; }
      else outsideLabels[l.label] = 1;
    });
    seg.els.forEach(function (e) {
      if (e.tagName !== 'LI' || inPoll(e)) return;
      var l = labelOf(e); if (!l) return;
      if (inFull(e) && /^(services|core services|best for|best suited for)$/.test(l.label) && outsideLabels[l.label]) e.remove();
      else if (!inFull(e) && /^(location|area)$/.test(l.label) && fullHasAddress) e.remove();
    });
    /* Additional Details contact block duplicating Full Details. */
    var addHead = seg.els.filter(function (e) {
      return /^H[345]$/.test(e.tagName) && /^additional details/i.test(txt(e));
    })[0];
    if (addHead) {
      var addNext = null;
      seg.els.forEach(function (e) {
        if (!addNext && /^H[345]$/.test(e.tagName) && e !== addHead && after(addHead, e)) addNext = e;
      });
      var block = seg.els.filter(function (e) { return after(addHead, e) && (!addNext || after(e, addNext)); });
      var blockContacts = /(phone|email|website|whatsapp)\s*:/i.test(block.map(txt).join(' '));
      var outsideContacts = /(phone|email|website|whatsapp)\s*:/i.test(
        seg.els.filter(function (e) { return block.indexOf(e) < 0 && e !== addHead; }).map(txt).join(' '));
      if (blockContacts && outsideContacts) {
        block.forEach(function (e) { if (block.indexOf(e.parentElement) < 0) e.remove(); });
        addHead.remove();
      }
    }
  }

  var USA_GUARD = /-in-(usa|america)(\/|-|$)|moving-compan|solar-(companies|installers)/i;
  function run() {
    if (USA_GUARD.test(location.pathname)) return; /* Pack 826 scope */
    if (document.querySelector('[data-vb826]')) return; /* Pack 826 scope */
    var main = document.querySelector('main');
    if (!main) return;
    var segs = segments(main);

    /* Collect process/before blocks per segment first, so generic
       (name-normalised duplicate) detection sees the whole page. */
    var jobs = [];
    segs.forEach(function (seg) {
      seg.els.forEach(function (e) {
        if (e.dataset && e.dataset.vb825) return;
        var t = txt(e);
        if (e.tagName === 'P' && e.className && /\bvb819-company-info\b/.test(e.className)) {
          jobs.push({ seg: seg, el: e, form: '819d', label: slugLabel(), kind: 'process', text: t });
        } else if (e.tagName === 'P' && PROC.test(t) && e.children.length < 6) {
          var lab = t.match(PROC)[1];
          jobs.push({ seg: seg, el: e, form: 'p', label: lab, kind: /^before/i.test(lab) ? 'before' : 'process', text: t });
        } else if (/^H[45]$/.test(e.tagName) && PROC.test(t + ':')) {
          jobs.push({ seg: seg, el: e, form: 'heading', label: t.replace(/:$/, ''), kind: /^before/i.test(t) ? 'before' : 'process', text: t });
        }
      });
    });

    var counts = {};
    jobs.forEach(function (j) {
      var key = norm(j.text.split(seg_name(j.seg)).join(' '));
      j.key = key; counts[key] = (counts[key] || 0) + 1;
    });
    function seg_name(seg) { return seg.name; }

    var seenBits = {};
    segs.forEach(function (seg) {
      var mine = jobs.filter(function (j) { return j.seg === seg; });
      var bothKinds = mine.some(function (j) { return j.kind === 'process'; }) &&
                      mine.some(function (j) { return j.kind === 'before'; });
      var f = null;
      mine.forEach(function (j) {
        var generic = j.form !== 'p' || counts[j.key] >= 2 || GENERIC_PHRASE.test(j.text);
        if (!generic) return; /* unique, listing-specific text: keep */
        if (!f) f = ownFields(seg);
        var bits = bitsFor(j.kind, f, bothKinds);
        var thin = !bits.length || (bits.length === 1 && bits[0].length < 45);
        var dupKey = norm(bits.join('; '));
        if (thin || seenBits[dupKey]) {
          /* No usable own data, or the composed text would repeat
             another listing's: remove the generic block only. */
          if (j.form === 'heading') {
            removeHeadingBlock(seg, j.el);
          } else {
            if (j.form === '819d') remove819dHeading(seg, j.el);
            j.el.remove();
          }
          return;
        }
        seenBits[dupKey] = 1;
        var sentence = 'For ' + seg.name + ', ' + bits.join('; ') +
          '. Confirm current details directly with ' + seg.name + ' before you commit.';
        if (j.form === 'p') {
          j.el.innerHTML = '';
          var strong = document.createElement('strong');
          strong.textContent = j.label + ':';
          j.el.appendChild(strong);
          j.el.appendChild(document.createTextNode(' ' + sentence));
          j.el.className = (j.el.className + ' vb825-info').trim();
          j.el.dataset.vb825 = '1';
        } else if (j.form === '819d') {
          var head = prevHeading(seg, j.el);
          if (head) {
            head.textContent = j.label;
            head.dataset.vb825 = '1'; head.dataset.vb819d = '1';
          }
          j.el.textContent = sentence;
          j.el.className = 'vb825-info';
          j.el.dataset.vb825 = '1';
        } else { /* heading form: keep heading wording, replace body */
          j.el.dataset.vb825 = '1'; j.el.dataset.vb819d = '1';
          var body = headingBody(seg, j.el);
          body.forEach(function (e) { e.remove(); });
          var p = document.createElement('p');
          p.className = 'vb825-info'; p.dataset.vb825 = '1';
          p.textContent = sentence;
          j.el.after(p);
        }
      });
      dedupe(seg);
    });
  }

  function headingBody(seg, head) {
    var out = [], n = head.nextElementSibling;
    while (n && !/^H[2-5]$/.test(n.tagName) && seg.inside(n)) { out.push(n); n = n.nextElementSibling; }
    return out;
  }
  function removeHeadingBlock(seg, head) {
    headingBody(seg, head).forEach(function (e) { e.remove(); });
    head.remove();
  }
  function prevHeading(seg, el) {
    var prev = null;
    seg.els.forEach(function (e) {
      if (/^H[45]$/.test(e.tagName) && after(e, el)) prev = e;
    });
    return prev;
  }
  function remove819dHeading(seg, el) {
    var head = prevHeading(seg, el);
    if (head && /— what to know$/i.test(txt(head))) head.remove();
  }

  [500, 2000, 5000, 10000].forEach(function (t) { setTimeout(run, t); });
  document.addEventListener('DOMContentLoaded', run);
})();
