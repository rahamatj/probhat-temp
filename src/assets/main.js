/* Client-side behaviour for the news portal. No dependencies. */
(() => {
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
  const bn = (v) => String(v).replace(/\d/g, (d) => '০১২৩৪৫৬৭৮৯'[d]);
  const store = {
    get(key, fallback) { try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; } },
    set(key, value) { try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* storage unavailable */ } },
  };
  const escapeHtml = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  function toast(message) {
    const el = document.createElement('div');
    el.className = 'fixed bottom-6 left-1/2 z-[60] -translate-x-1/2 rounded bg-ink px-4 py-2 text-sm text-white shadow-lg';
    el.textContent = message;
    el.setAttribute('role', 'status');
    document.body.append(el);
    setTimeout(() => el.remove(), 2500);
  }

  /* ---------- Today's date in Bangla ---------- */
  $$('[data-today]').forEach((el) => {
    el.textContent = new Intl.DateTimeFormat('bn-BD', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }).format(new Date());
  });

  /* ---------- Overlays: drawer + search ---------- */
  function overlay(panel, openers, closers, focusEl) {
    if (!panel) return;
    let lastFocus;
    const open = () => {
      lastFocus = document.activeElement;
      panel.classList.remove('hidden');
      panel.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
      (focusEl ? $(focusEl, panel) : $('a,button,input', panel))?.focus();
    };
    const close = () => {
      panel.classList.add('hidden');
      panel.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
      lastFocus?.focus();
    };
    $$(openers).forEach((b) => b.addEventListener('click', open));
    $$(closers, panel).forEach((b) => b.addEventListener('click', close));
    panel.addEventListener('click', (e) => { if (e.target === panel) close(); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !panel.classList.contains('hidden')) close(); });
  }
  overlay($('[data-drawer]'), '[data-drawer-open]', '[data-drawer-close]');
  overlay($('[data-search-panel]'), '[data-search-open]', '[data-search-close]', 'input');

  /* ---------- Tabs ---------- */
  $$('[data-tabs]').forEach((box) => {
    const tabs = $$('[data-tab]', box);
    tabs.forEach((tab) => tab.addEventListener('click', () => {
      tabs.forEach((t) => t.setAttribute('aria-selected', String(t === tab)));
      $$('[data-panel]', box).forEach((p) => { p.hidden = p.dataset.panel !== tab.dataset.tab; });
    }));
  });

  /* ---------- Back to top ---------- */
  const topBtn = $('[data-back-to-top]');
  if (topBtn) {
    const onScroll = () => {
      const show = window.scrollY > 600;
      topBtn.classList.toggle('hidden', !show);
      topBtn.classList.toggle('grid', show);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    topBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  }

  /* ---------- Simple forms (newsletter, contact, login…) ---------- */
  $$('[data-newsletter], [data-validate-form]').forEach((form) => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const success = $('[data-success]', form) || form.parentElement.querySelector('[data-success]');
      success?.classList.remove('hidden');
      form.reset();
    });
  });

  $$('[data-toggle-password]').forEach((btn) => btn.addEventListener('click', () => {
    const input = document.getElementById(btn.dataset.togglePassword);
    const show = input.type === 'password';
    input.type = show ? 'text' : 'password';
    btn.textContent = show ? 'লুকান' : 'দেখুন';
  }));

  /* ---------- Poll ---------- */
  $$('[data-poll-form]').forEach((form) => form.addEventListener('submit', (e) => {
    e.preventDefault();
    $$('[data-bar]', form).forEach((bar) => { bar.style.width = bar.style.getPropertyValue('--pct'); });
    $$('[data-pct]', form).forEach((el) => el.classList.remove('hidden'));
    $$('input', form).forEach((i) => { i.disabled = true; });
    const btn = $('button', form);
    btn.disabled = true;
    btn.textContent = 'আপনার ভোট গ্রহণ করা হয়েছে';
    btn.classList.add('opacity-60');
  }));

  /* ---------- Load more ---------- */
  $$('[data-load-more]').forEach((btn) => {
    const list = btn.parentElement.previousElementSibling;
    btn.addEventListener('click', () => {
      const hidden = $$('[data-more][hidden]', list);
      hidden.slice(0, 6).forEach((el) => { el.hidden = false; });
      if (hidden.length <= 6) btn.parentElement.remove();
    });
  });

  /* ---------- Category filter chips ---------- */
  const filterList = $('[data-filter-list]');
  function applyFilter(value) {
    let visible = 0;
    $$('[data-category]', filterList).forEach((el) => {
      const show = !value || el.dataset.category === value;
      el.hidden = !show;
      if (show) visible++;
    });
    return visible;
  }
  $$('[data-filter-group]').forEach((group) => {
    const buttons = $$('[data-filter]', group);
    buttons.forEach((btn) => btn.addEventListener('click', () => {
      buttons.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
      applyFilter(btn.dataset.filter);
    }));
  });

  /* ---------- Division → district selects ---------- */
  const divisions = window.DIVISIONS || {};
  $$('[data-area-form]').forEach((form) => {
    const division = $('[data-division]', form);
    const district = $('[data-district]', form);
    const fill = () => {
      const list = divisions[division.value] || [];
      district.innerHTML = '<option value="">জেলা নির্বাচন করুন</option>' + list.map((d) => `<option>${d}</option>`).join('');
      district.disabled = !list.length;
    };
    division.addEventListener('change', fill);

    if (form.hasAttribute('data-area-page')) {
      const title = $('[data-area-title]');
      const render = () => {
        title.textContent = district.value ? `${district.value} জেলার খবর`
          : division.value ? `${division.value} বিভাগের খবর` : 'সারা দেশের খবর';
      };
      form.addEventListener('submit', (e) => { e.preventDefault(); render(); title.scrollIntoView({ behavior: 'smooth' }); });
      $$('[data-pick-division]').forEach((b) => b.addEventListener('click', () => {
        division.value = b.dataset.pickDivision; fill(); render();
        form.scrollIntoView({ behavior: 'smooth' });
      }));
      const params = new URLSearchParams(location.search);
      if (params.get('division')) {
        division.value = params.get('division'); fill();
        district.value = params.get('district') || '';
        render();
      }
    }
  });

  /* ---------- Article tools ---------- */
  const body = $('[data-article-body]');
  if (body) {
    let scale = store.get('fontScale', 1);
    const apply = () => body.style.setProperty('--scale', scale);
    apply();
    $$('[data-font]').forEach((b) => b.addEventListener('click', () => {
      scale = Math.min(1.4, Math.max(0.85, +(scale + Number(b.dataset.font) * 0.1).toFixed(2)));
      store.set('fontScale', scale);
      apply();
    }));
  }

  const bookmarks = new Set(store.get('bookmarks', []));
  $$('[data-bookmark]').forEach((b) => {
    const key = location.pathname;
    b.setAttribute('aria-pressed', String(bookmarks.has(key)));
    b.addEventListener('click', () => {
      bookmarks.has(key) ? bookmarks.delete(key) : bookmarks.add(key);
      store.set('bookmarks', [...bookmarks]);
      b.setAttribute('aria-pressed', String(bookmarks.has(key)));
      toast(bookmarks.has(key) ? 'খবরটি সংরক্ষণ করা হয়েছে' : 'সংরক্ষণ থেকে সরানো হয়েছে');
    });
  });
  $$('[data-print]').forEach((b) => b.addEventListener('click', () => window.print()));

  $$('[data-share]').forEach((box) => {
    const url = encodeURIComponent(location.href);
    const text = encodeURIComponent(box.dataset.title || document.title);
    const targets = {
      facebook: `https://www.facebook.com/sharer/sharer.php?u=${url}`,
      x: `https://twitter.com/intent/tweet?url=${url}&text=${text}`,
      whatsapp: `https://wa.me/?text=${text}%20${url}`,
      linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${url}`,
    };
    $$('[data-share-to]', box).forEach((a) => {
      a.href = targets[a.dataset.shareTo];
      a.target = '_blank';
      a.rel = 'noopener';
    });
    $$('[data-copy-link]', box).forEach((b) => b.addEventListener('click', async () => {
      try { await navigator.clipboard.writeText(location.href); } catch { /* clipboard blocked */ }
      const tip = $('[data-copied]', b);
      tip.classList.remove('hidden');
      setTimeout(() => tip.classList.add('hidden'), 1500);
    }));
  });

  /* ---------- Comments ---------- */
  $$('[data-comments]').forEach((section) => {
    const form = $('[data-comment-form]', section);
    const list = $('[data-comment-list]', section);
    const count = $('[data-comment-count]', section);
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const text = $('textarea', form).value.trim();
      if (!text) return;
      const li = document.createElement('li');
      li.className = 'flex gap-3 py-4';
      li.innerHTML = `<span class="inline-grid size-10 shrink-0 place-items-center rounded-full bg-brand-50 font-semibold text-brand-700">আ</span>
        <div class="flex-1"><div class="flex items-baseline gap-2"><span class="font-semibold">আপনি</span><span class="text-xs text-muted">এইমাত্র</span></div>
        <p class="mt-1 text-[0.95rem] text-ink/80">${escapeHtml(text)}</p></div>`;
      list.prepend(li);
      count.textContent = bn(list.children.length);
      form.reset();
    });
    list.addEventListener('click', (e) => {
      const like = e.target.closest('[data-like]');
      if (!like || like.dataset.liked) return;
      const span = $('span', like);
      const n = Number(span.textContent.replace(/[০-৯]/g, (d) => '০১২৩৪৫৬৭৮৯'.indexOf(d))) + 1;
      span.textContent = bn(n);
      like.dataset.liked = '1';
      like.classList.add('text-brand-600');
    });
  });

  $$('[data-refresh]').forEach((b) => b.addEventListener('click', () => toast('নতুন কোনো আপডেট নেই')));

  /* ---------- Photo lightbox ---------- */
  const lightbox = $('[data-lightbox]');
  if (lightbox) {
    const items = $$('[data-lightbox-index]');
    const imgEl = $('[data-lightbox-img]', lightbox);
    let index = 0;
    let lastFocus;
    const show = (i) => {
      index = (i + items.length) % items.length;
      imgEl.src = items[index].dataset.src;
      imgEl.alt = items[index].dataset.caption;
      $('[data-lightbox-caption]', lightbox).textContent = items[index].dataset.caption;
      $('[data-lightbox-counter]', lightbox).textContent = `${bn(index + 1)} / ${bn(items.length)}`;
    };
    const open = (i) => {
      lastFocus = document.activeElement;
      show(i);
      lightbox.classList.replace('hidden', 'flex');
      document.body.style.overflow = 'hidden';
      $('[data-lightbox-close]', lightbox).focus();
    };
    const close = () => {
      lightbox.classList.replace('flex', 'hidden');
      document.body.style.overflow = '';
      lastFocus?.focus();
    };
    items.forEach((b) => b.addEventListener('click', () => open(Number(b.dataset.lightboxIndex))));
    $('[data-lightbox-close]', lightbox).addEventListener('click', close);
    $('[data-lightbox-prev]', lightbox).addEventListener('click', () => show(index - 1));
    $('[data-lightbox-next]', lightbox).addEventListener('click', () => show(index + 1));
    document.addEventListener('keydown', (e) => {
      if (lightbox.classList.contains('hidden')) return;
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowLeft') show(index - 1);
      if (e.key === 'ArrowRight') show(index + 1);
    });
    let startX = 0;
    lightbox.addEventListener('touchstart', (e) => { startX = e.touches[0].clientX; }, { passive: true });
    lightbox.addEventListener('touchend', (e) => {
      const dx = e.changedTouches[0].clientX - startX;
      if (Math.abs(dx) > 50) show(index + (dx < 0 ? 1 : -1));
    });
  }

  /* ---------- Search page ---------- */
  const searchForm = $('[data-search-form]');
  if (searchForm && window.SEARCH_INDEX) {
    const input = $('[data-search-input]', searchForm);
    const catSel = $('[data-search-cat]', searchForm);
    const results = $('[data-search-results]');
    const summary = $('[data-search-summary]');
    const empty = $('[data-search-empty]');
    const mark = (text, q) => q ? escapeHtml(text).replace(new RegExp(escapeHtml(q).replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g'), '<mark class="bg-brand-100 text-ink">$&</mark>') : escapeHtml(text);

    const run = () => {
      const q = input.value.trim();
      const c = catSel.value;
      if (!q && !c) { results.innerHTML = ''; empty.classList.add('hidden'); summary.textContent = 'খোঁজার জন্য ওপরে শব্দ লিখুন।'; return; }
      const terms = q.split(/\s+/).filter(Boolean);
      const hits = window.SEARCH_INDEX.filter((a) => {
        if (c && a.cat !== c) return false;
        const hay = `${a.title} ${a.excerpt} ${a.tags.join(' ')} ${a.catName}`;
        return terms.every((t) => hay.includes(t));
      });
      summary.innerHTML = `${q ? `“<strong>${escapeHtml(q)}</strong>” ` : ''}খোঁজার ফল: ${bn(hits.length)}টি`;
      empty.classList.toggle('hidden', hits.length > 0);
      results.innerHTML = hits.map((a) => `
        <article class="grid gap-4 border-b border-line py-5 sm:grid-cols-[1fr_12rem]">
          <div class="order-2 sm:order-1">
            <span class="text-xs font-semibold text-brand-600">${a.catName}</span>
            <h2 class="mt-1 font-headline text-xl font-bold leading-snug"><a href="${a.url}" class="hover:text-brand-600">${mark(a.title, q)}</a></h2>
            <p class="mt-1 line-clamp-2 text-sm text-ink/70">${mark(a.excerpt, q)}</p>
            <p class="mt-2 text-xs text-muted">${a.time}</p>
          </div>
          <a href="${a.url}" class="order-1 block overflow-hidden rounded sm:order-2"><img src="${a.image}" alt="" loading="lazy" class="aspect-video w-full object-cover"></a>
        </article>`).join('');
    };

    const params = new URLSearchParams(location.search);
    input.value = params.get('q') || '';
    catSel.value = params.get('cat') || '';
    run();
    searchForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const next = new URLSearchParams();
      if (input.value.trim()) next.set('q', input.value.trim());
      if (catSel.value) next.set('cat', catSel.value);
      history.replaceState(null, '', `?${next}`);
      run();
    });
    let t;
    input.addEventListener('input', () => { clearTimeout(t); t = setTimeout(run, 200); });
    catSel.addEventListener('change', run);
  }

  /* ---------- Archive ---------- */
  const archiveForm = $('[data-archive-form]');
  if (archiveForm) {
    archiveForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const date = archiveForm.date.value ? new Date(archiveForm.date.value + 'T00:00:00') : new Date();
      $('[data-archive-title]').textContent = `${new Intl.DateTimeFormat('bn-BD', { day: 'numeric', month: 'long', year: 'numeric' }).format(date)}-এর খবর`;
      const visible = applyFilter(archiveForm.cat.value);
      $('[data-archive-empty]').classList.toggle('hidden', visible > 0);
    });
  }

  /* ---------- E-paper ---------- */
  const epaper = $('[data-epaper]');
  if (epaper) {
    const pages = $$('[data-paper-page]', epaper);
    const thumbs = $$('[data-paper-thumb]', epaper);
    let current = 1;
    const go = (n) => {
      current = Math.min(pages.length, Math.max(1, n));
      pages.forEach((p) => p.classList.toggle('hidden', Number(p.dataset.paperPage) !== current));
      thumbs.forEach((t) => t.setAttribute('aria-current', Number(t.dataset.paperThumb) === current ? 'page' : 'false'));
      $('[data-paper-label]', epaper).textContent = `পৃষ্ঠা ${bn(current)} / ${bn(pages.length)}`;
    };
    thumbs.forEach((t) => t.addEventListener('click', () => go(Number(t.dataset.paperThumb))));
    $('[data-paper-prev]', epaper).addEventListener('click', () => go(current - 1));
    $('[data-paper-next]', epaper).addEventListener('click', () => go(current + 1));
    document.addEventListener('keydown', (e) => {
      if (e.target.closest('input,select,textarea')) return;
      if (e.key === 'ArrowLeft') go(current - 1);
      if (e.key === 'ArrowRight') go(current + 1);
    });
  }
})();
