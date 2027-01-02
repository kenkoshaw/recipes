(() => {
  const view = document.getElementById('view');
  const tabbar = document.getElementById('tabbar');

  const ICONS = {
    home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 10.5 12 4l8 6.5V19a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 19z"/><path d="M9 15.5c1.6 1.3 4.4 1.3 6 0"/></svg>',
    search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
    heart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.3a4.3 4.3 0 0 1 7.5 2.5C19.5 15.4 12 20 12 20z"/></svg>',
    back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M15 18l-6-6 6-6"/></svg>',
    share: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="5.5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="18.5" r="2.5"/><path d="m8.2 10.8 7.6-4.1M8.2 13.2l7.6 4.1"/></svg>',
    clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2M9 2.5h6"/></svg>',
    flame: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M12 21c-3.9 0-7-2.8-7-6.6 0-4.4 4.2-6.6 4.6-11.4 2.6 1.6 4.7 4.4 5 7.4.8-.6 1.4-1.6 1.6-2.7 1.8 1.6 2.8 3.8 2.8 6.7 0 3.8-3.1 6.6-7 6.6z"/><path d="M12 21c-1.6 0-3-1.2-3-3 0-2 2-3 2.3-5 1.6 1 3.7 2.7 3.7 5 0 1.8-1.4 3-3 3z"/></svg>',
    bowl: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3.5 11h17a8.5 8.5 0 0 1-17 0z"/><path d="M9 7c0-1.2 1-1.4 1-2.6M14 7c0-1.2 1-1.4 1-2.6"/></svg>',
    chevron: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>',
    reset: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/></svg>',
    sun: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
    moon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/></svg>',
    close: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg>',
  };
  const EMOJI = { breakfast: '🥞', dinner: '🍲', dessert: '🍰', bread: '🍞' };
  const LABEL = { breakfast: 'Breakfast', dinner: 'Dinner', dessert: 'Dessert', bread: 'Bread' };

  tabbar.querySelector('[data-tab="home"]').innerHTML = `${ICONS.home}<span>Home</span>`;
  tabbar.querySelector('[data-tab="search"]').innerHTML = `${ICONS.search}<span>Search</span>`;
  tabbar.querySelector('[data-tab="favourites"]').innerHTML = `${ICONS.heart}<span>Favourites</span>`;

  // ---------- Persistent per-device state ----------
  const store = {
    get(key, fallback) {
      try { const v = localStorage.getItem(key); return v ? JSON.parse(v) : fallback; } catch { return fallback; }
    },
    set(key, value) {
      try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* private mode */ }
    },
  };
  let favourites = new Set(store.get('favourites', []));
  const toggleFav = (slug) => {
    favourites.has(slug) ? favourites.delete(slug) : favourites.add(slug);
    store.set('favourites', [...favourites]);
    return favourites.has(slug);
  };

  // ---------- Theme ----------
  const darkQuery = window.matchMedia('(prefers-color-scheme: dark)');
  const currentTheme = () => document.documentElement.dataset.theme || (darkQuery.matches ? 'dark' : 'light');
  function setTheme(t) {
    document.documentElement.dataset.theme = t;
    document.querySelector('meta[name="theme-color"]').content = t === 'dark' ? '#0f0f11' : '#ffffff';
    store.set('theme', t);
  }
  const themeButton = () => {
    const dark = currentTheme() === 'dark';
    return `<button class="icon-btn" id="theme" aria-label="Switch to ${dark ? 'light' : 'dark'} mode">${dark ? ICONS.sun : ICONS.moon}</button>`;
  };

  // ---------- Data ----------
  let data = null;
  const state = { query: '', category: 'all', time: 'any', sort: store.get('sort', 'az'), homeScroll: 0 };
  const TIMES = [['any', 'Any time'], ['30', '30 min or less'], ['60', '1 hr or less'], ['120', '2 hr or less'], ['long', 'Over 2 hr']];
  const SORTS = [['az', 'A–Z'], ['quick', 'Quickest first'], ['long', 'Longest first']];

  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const stripTags = (s) => s.replace(/<[^>]+>/g, ' ');

  function thumb(r, cls = '') {
    const inner = r.image
      ? `<img src="${esc(r.image)}" alt="" loading="lazy">`
      : `<div class="placeholder ${esc(r.category)}"><span>${EMOJI[r.category] || '🍽️'}</span></div>`;
    return `<div class="thumb ${cls}">${inner}</div>`;
  }

  function favButton(r) {
    const on = favourites.has(r.slug);
    return `<button class="fav ${on ? 'on' : ''}" data-fav="${esc(r.slug)}" aria-label="${on ? 'Remove from' : 'Add to'} favourites" aria-pressed="${on}">${ICONS.heart}</button>`;
  }

  const fmtMins = (m) => (m < 60 ? `${m} min` : `${Math.floor(m / 60)} hr${m % 60 ? ` ${m % 60}` : ''}`);
  function timeLabel(r) {
    const [lo, hi] = r.timeRange || [];
    if (!lo) return '';
    if (lo === hi) return fmtMins(lo);
    return hi < 60 ? `${lo}–${hi} min` : `${fmtMins(lo)}–${fmtMins(hi)}`;
  }

  const card = (r) => `
    <a class="card" href="#/r/${esc(r.slug)}">
      ${thumb(r)}
      ${favButton(r)}
      ${timeLabel(r) ? `<span class="time">${ICONS.clock}${esc(timeLabel(r))}</span>` : ''}
      <h3>${esc(r.title)}</h3>
      <p>${esc(r.blurb)}</p>
    </a>`;

  function matches(r, q) {
    if (!q) return true;
    if (!r._search) {
      const vs = r.versions.length ? r.versions : [r];
      const items = vs.flatMap((v) => [...v.ingredients, ...v.bowls.flatMap((b) => b.items)]);
      r._search = [r.title, r.blurb, r.category, r.tags.join(' '), items.map((i) => stripTags(i.name)).join(' ')]
        .join(' ').toLowerCase();
    }
    return q.toLowerCase().split(/\s+/).every((w) => r._search.includes(w));
  }

  // A recipe with versions fits a time filter if any version does.
  function fitsTime(r) {
    if (state.time === 'any') return true;
    const [lo, hi] = r.timeRange || [];
    if (!lo) return false;
    return state.time === 'long' ? hi > 120 : lo <= Number(state.time);
  }

  function byTime(a, b) {
    const key = (r) => (state.sort === 'quick' ? r.timeRange[0] : r.timeRange[1]);
    const ka = key(a), kb = key(b);
    if (ka == null || kb == null) return (ka == null) - (kb == null);
    return state.sort === 'quick' ? ka - kb : kb - ka;
  }

  function filtered() {
    return data.recipes
      .filter((r) => state.category === 'all' || r.category === state.category)
      .filter((r) => matches(r, state.query))
      .filter(fitsTime)
      .sort((a, b) => (state.sort === 'az' ? 0 : byTime(a, b)) || a.title.localeCompare(b.title));
  }

  // ---------- Views ----------
  function greeting() {
    const h = new Date().getHours();
    if (h < 11) return 'Good morning';
    if (h < 17) return 'Good afternoon';
    return 'Good evening';
  }

  function renderHome({ focusSearch = false } = {}) {
    const chips = ['all', ...data.categories].map((c) =>
      `<button class="chip ${state.category === c ? 'active' : ''}" data-cat="${c}">${c === 'all' ? 'All' : LABEL[c] || c}</button>`).join('');

    view.innerHTML = `
      <div class="page">
        <div class="greeting">
          <div class="badge"><img src="icon.svg" alt="" style="width:52px;height:52px;border-radius:50%"></div>
          <div><h1>${greeting()}</h1><p>What are we cooking today?</p></div>
          ${themeButton()}
        </div>
        <label class="search">
          ${ICONS.search}
          <input id="q" type="search" placeholder="Find recipes or ingredients" value="${esc(state.query)}" autocomplete="off" enterkeyhint="search">
          <button class="clear" id="clear" aria-label="Clear search" ${state.query ? '' : 'hidden'}>${ICONS.close}</button>
        </label>
        <div class="chips">${chips}</div>
        <div class="chips time-chips">${TIMES.map(([k, l]) =>
          `<button class="chip ${state.time === k ? 'active' : ''}" data-time="${k}">${k === 'any' ? '' : ICONS.clock}${l}</button>`).join('')}</div>
        <div id="results"></div>
      </div>`;

    const resultsEl = view.querySelector('#results');
    const input = view.querySelector('#q');
    const clear = view.querySelector('#clear');

    const paint = () => {
      const list = filtered();
      const heading = state.query ? 'Results' : state.category === 'all' ? 'All recipes' : LABEL[state.category];
      resultsEl.innerHTML = `<div class="results-head"><h2 class="section-title">${esc(heading)} <small>${list.length}</small></h2>
        <label class="sort">Sort <select id="sort">${SORTS.map(([k, l]) => `<option value="${k}" ${state.sort === k ? 'selected' : ''}>${l}</option>`).join('')}</select></label></div>` +
        (list.length
          ? `<div class="grid">${list.map(card).join('')}</div>`
          : `<div class="empty">${ICONS.search}<p>${state.query ? `No recipes match “${esc(state.query)}”.` : 'No recipes fit this time.'}</p></div>`);
    };
    paint();

    resultsEl.addEventListener('change', (e) => {
      if (e.target.id !== 'sort') return;
      state.sort = e.target.value;
      store.set('sort', state.sort);
      paint();
    });
    view.querySelectorAll('[data-time]').forEach((b) => b.addEventListener('click', () => {
      state.time = b.dataset.time;
      view.querySelectorAll('[data-time]').forEach((c) => c.classList.toggle('active', c === b));
      paint();
    }));

    input.addEventListener('input', () => {
      state.query = input.value.trim();
      clear.hidden = !state.query;
      paint();
    });
    clear.addEventListener('click', (e) => {
      e.preventDefault();
      input.value = '';
      state.query = '';
      clear.hidden = true;
      paint();
      input.focus();
    });
    view.querySelectorAll('[data-cat]').forEach((b) => b.addEventListener('click', () => {
      state.category = b.dataset.cat;
      // Keep the address shareable (#/c/bread) without adding a history entry.
      history.replaceState(null, '', state.category === 'all' ? '#/' : `#/c/${state.category}`);
      view.querySelectorAll('[data-cat]').forEach((c) => c.classList.toggle('active', c === b));
      paint();
    }));

    view.querySelector('#theme').addEventListener('click', () => {
      setTheme(currentTheme() === 'dark' ? 'light' : 'dark');
      renderHome();
    });

    if (focusSearch) {
      input.focus();
      input.scrollIntoView({ block: 'center' });
    }
  }

  function renderFavourites() {
    const list = data.recipes.filter((r) => favourites.has(r.slug)).sort((a, b) => a.title.localeCompare(b.title));
    view.innerHTML = `
      <div class="page">
        <h1 class="page-title">Favourite Recipes</h1>
        ${list.length
          ? `<div class="grid">${list.map(card).join('')}</div>`
          : `<div class="empty">${ICONS.heart}<p>No favourites yet.</p><p>Tap the heart on a recipe to save it here.</p></div>`}
      </div>`;
  }

  let wakeLock = null;
  async function setWake(on, btn) {
    try {
      if (on) {
        wakeLock = await navigator.wakeLock.request('screen');
        wakeLock.addEventListener('release', () => { wakeLock = null; btn && btn.setAttribute('aria-checked', 'false'); });
      } else if (wakeLock) {
        await wakeLock.release();
        wakeLock = null;
      }
      btn && btn.setAttribute('aria-checked', String(!!wakeLock));
    } catch {
      toast('Screen lock not available on this device');
    }
  }

  function renderRecipe(slug) {
    const r = data.recipes.find((x) => x.slug === slug) || data.recipes.find((x) => x.aliases.includes(slug));
    if (!r) { location.hash = '#/'; return; }
    slug = r.slug;

    // Recipes with versions show tabs; everything below the tabs comes from the chosen version.
    const versions = r.versions.length > 1 ? r.versions : null;
    const vi = versions ? Math.min(Number(store.get(`version:${slug}`, 0)) || 0, versions.length - 1) : 0;
    const v = versions ? versions[vi] : r;
    const scope = versions ? `${slug}~${v.name}` : slug;
    timerScope = scope;

    const schedule = makeSchedule(scope, v.steps);

    const progressKey = `progress:${scope}`;
    const progress = store.get(progressKey, { ing: [], steps: [] });
    progress.bowls = progress.bowls || [];
    const meta = [
      v.total && `<span>${ICONS.clock}${esc(v.total)}</span>`,
      v.active && `<span>${ICONS.flame}${esc(v.active)} active</span>`,
      v.makes && `<span>${ICONS.bowl}${esc(v.makes)}</span>`,
    ].filter(Boolean).join('');
    const fav = favourites.has(slug);
    const anyProgress = progress.ing.length || progress.steps.length || progress.bowls.length;
    const gramsText = (g) => (/^[\d.~+\s–-]+$/.test(g) ? `${g} g` : g);

    view.innerHTML = `
      <div class="recipe">
      <div class="hero">
        ${thumb(r)}
        <div class="hero-bar">
          <button class="glass" id="back" aria-label="Back">${ICONS.back}</button>
          <span class="spacer"></span>
          <button class="glass ${fav ? 'on' : ''}" id="fav" aria-label="Favourite" aria-pressed="${fav}">${ICONS.heart}</button>
          <button class="glass" id="share" aria-label="Share">${ICONS.share}</button>
        </div>
      </div>
      <article class="sheet">
        <div class="recipe-aside">
        ${versions ? `
          <div class="version-tabs" role="tablist" aria-label="Versions">
            ${versions.map((x, i) => `<button role="tab" class="vtab ${i === vi ? 'active' : ''}" aria-selected="${i === vi}" data-version="${i}">${esc(x.name)}</button>`).join('')}
          </div>` : ''}
        <div class="title-row">
          <h1>${esc(r.title)}</h1>
          <span class="cat-tag">${esc(LABEL[r.category] || r.category)}</span>
        </div>
        ${meta ? `<div class="meta">${meta}</div>` : ''}
        ${r.intro ? `
          <section class="desc">
            <h2>Description</h2>
            <div class="text clamped" id="intro">${r.intro}</div>
            <button class="more" id="more" hidden>Show more</button>
          </section>` : ''}

        ${'wakeLock' in navigator ? `
          <div class="wake">
            <div>Keep screen on<small>Stops your phone locking while you cook</small></div>
            <button class="switch" role="switch" aria-checked="${!!wakeLock}" id="wake" aria-label="Keep screen on"></button>
          </div>` : ''}

        <div class="recipe-tools">
          <button class="reset-btn" id="reset" ${anyProgress ? '' : 'disabled'}>${ICONS.reset}Untick everything</button>
        </div>

        ${v.shopping && v.shopping.length ? `
        <details class="block">
          <summary>Shopping list ${ICONS.chevron}</summary>
          <div class="block-body">
            <ul class="shopping">
              ${v.shopping.map((i) => `<li><span class="name">${i.name}</span><span class="grams">${esc(i.grams)}</span></li>`).join('')}
            </ul>
          </div>
        </details>` : ''}

        <details class="block" open>
          <summary>Ingredients ${ICONS.chevron}</summary>
          <div class="block-body">
            <ul class="ingredients" ${v.ingredients.length ? '' : 'hidden'}>
              ${v.ingredients.map((i, n) => `
                <li data-ing="${n}" class="${progress.ing.includes(n) ? 'done' : ''}">
                  <span class="tick">${ICONS.check}</span>
                  <span class="name">${i.name}</span>
                  <span class="grams">${esc(gramsText(i.grams))}</span>
                </li>`).join('')}
            </ul>
            ${v.bowls.length ? `
              <h3 class="bowls-title">Prepare bowls</h3>
              ${v.bowls.map((b, n) => `
                <div class="bowl ${progress.bowls.includes(n) ? 'done' : ''}" data-bowl="${n}">
                  <div class="bowl-head">
                    <span class="tick">${ICONS.check}</span>
                    <span class="bowl-title">${b.title}</span>
                    ${b.step ? `<em>step ${esc(b.step)}</em>` : ''}
                  </div>
                  <ul class="bowl-items">
                    ${b.items.map((i) => `<li><span class="name">${i.name}</span><span class="grams">${esc(gramsText(i.grams))}</span></li>`).join('')}
                  </ul>
                </div>`).join('')}` : ''}
          </div>
        </details>
        </div>

        <div class="recipe-main">
        <details class="block" open>
          <summary>How to make it ${ICONS.chevron}</summary>
          <div class="block-body">
            ${schedule ? `
              <div class="start">
                <div>Start time<small>Moves every step. Tap a step’s time to move it and the steps after it.</small></div>
                <label class="at"><span></span><input id="start" type="datetime-local" required data-at="0" aria-label="Start time"></label>
              </div>` : ''}
            <ol class="steps">
              ${v.steps.map((s, n) => `
                <li class="step ${progress.steps.includes(n) ? 'done' : ''}" data-step="${n}">
                  <span class="num">${n + 1}</span>
                  <div class="content">
                    <h3><span>${s.title}</span>${s.time ? `<em>${esc(s.time)}</em>` : ''}</h3>
                    ${s.clock ? `<label class="at"><span></span><input type="datetime-local" required data-at="${schedule.indexOf(s)}" aria-label="Time for step ${n + 1}"></label>` : ''}
                    <div class="body">${withTimers(s.html, n)}</div>
                  </div>
                </li>`).join('')}
            </ol>
          </div>
        </details>

        ${v.tips || (versions && r.tips) ? `<details class="block"><summary>Tips ${ICONS.chevron}</summary><div class="block-body prose">${v.tips}${versions ? r.tips : ''}</div></details>` : ''}
        ${r.extra.map((x) => `<details class="block"><summary style="text-transform:capitalize">${esc(x.title)} ${ICONS.chevron}</summary><div class="block-body prose">${x.html}</div></details>`).join('')}
        ${r.log ? `<details class="block"><summary>Adjustment log ${ICONS.chevron}</summary><div class="block-body prose">${r.log}</div></details>` : ''}

        <div class="block footer-links">
          ${r.tags.length ? `<div class="tags" style="margin-top:18px">${r.tags.map((t) => `<span>${esc(t)}</span>`).join('')}</div>` : ''}
          ${r.lastMade ? `Last made ${esc(formatDate(r.lastMade))}<br>` : ''}
          ${/^https?:\/\//.test(r.source) ? `Source: <a href="${esc(r.source)}" target="_blank" rel="noopener">${esc(r.source.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, ''))}</a>` : r.source ? `Source: ${esc(r.source)}` : ''}
        </div>
        </div>
      </article>
      </div>`;

    window.scrollTo(0, 0);

    if (schedule) {
      const inputs = [...view.querySelectorAll('[data-at]')];
      const paintTimes = () => inputs.forEach((el) => {
        const i = Number(el.dataset.at);
        if (el !== document.activeElement) el.value = schedule.inputValue(i);
        el.previousElementSibling.textContent = schedule.label(i);
      });
      inputs.forEach((el) => {
        const i = Number(el.dataset.at);
        const picked = () => new Date(el.value).getTime();
        // iPhone pickers report every value they scroll past, so one that doesn't fit is only refused on leaving.
        el.addEventListener('change', () => { if (schedule.fits(i, picked())) { schedule.set(i, picked()); paintTimes(); } });
        el.addEventListener('blur', () => {
          if (el.value && !schedule.fits(i, picked())) toast('That’s before the previous step');
          el.value = schedule.inputValue(i);
        });
        el.addEventListener('click', () => { try { el.showPicker(); } catch { /* opens by itself */ } });
      });
      paintTimes();
    }

    const intro = view.querySelector('#intro');
    const more = view.querySelector('#more');
    if (intro && more) {
      requestAnimationFrame(() => {
        if (intro.scrollHeight > intro.clientHeight + 2) more.hidden = false;
      });
      more.addEventListener('click', () => {
        const clamped = intro.classList.toggle('clamped');
        more.textContent = clamped ? 'Show more' : 'Show less';
      });
    }

    view.querySelector('#back').addEventListener('click', () => {
      if (sessionStorageSafe('navigated')) history.back();
      else location.hash = '#/';
    });
    view.querySelector('#fav').addEventListener('click', (e) => {
      const on = toggleFav(slug);
      e.currentTarget.classList.toggle('on', on);
      e.currentTarget.setAttribute('aria-pressed', on);
      toast(on ? 'Added to favourites' : 'Removed from favourites');
    });
    view.querySelector('#share').addEventListener('click', async () => {
      const url = location.href;
      if (navigator.share) {
        try { await navigator.share({ title: r.title, url }); } catch { /* cancelled */ }
      } else {
        try { await navigator.clipboard.writeText(url); toast('Link copied'); } catch { toast(url); }
      }
    });
    const wake = view.querySelector('#wake');
    if (wake) wake.addEventListener('click', () => setWake(!wakeLock, wake));

    const resetBtn = view.querySelector('#reset');
    const save = () => {
      store.set(progressKey, progress);
      resetBtn.disabled = !(progress.ing.length || progress.steps.length || progress.bowls.length);
    };
    view.querySelectorAll('[data-ing]').forEach((li) => li.addEventListener('click', () => {
      const n = Number(li.dataset.ing);
      const done = li.classList.toggle('done');
      progress.ing = done ? [...progress.ing, n] : progress.ing.filter((x) => x !== n);
      save();
    }));
    view.querySelectorAll('[data-bowl]').forEach((el) => el.addEventListener('click', () => {
      const n = Number(el.dataset.bowl);
      const done = el.classList.toggle('done');
      progress.bowls = done ? [...progress.bowls, n] : progress.bowls.filter((x) => x !== n);
      save();
    }));
    view.querySelectorAll('[data-timer]').forEach((btn) => btn.addEventListener('click', () => {
      const n = Number(btn.dataset.timer.split(':')[0]);
      const label = `Step ${n + 1} · ${v.steps[n].title.replace(/<[^>]+>/g, '')}`;
      tapTimer(`${scope}:${btn.dataset.timer}`, Number(btn.dataset.secs), label, r.title);
    }));
    paintTimers();
    view.querySelectorAll('[data-step]').forEach((li) => li.addEventListener('click', (e) => {
      if (e.target.closest('a, .timer, .at')) return;
      const n = Number(li.dataset.step);
      const done = li.classList.toggle('done');
      progress.steps = done ? [...progress.steps, n] : progress.steps.filter((x) => x !== n);
      if (schedule && done) schedule.keep();
      save();
    }));
    view.querySelectorAll('[data-version]').forEach((btn) => btn.addEventListener('click', () => {
      store.set(`version:${slug}`, Number(btn.dataset.version));
      const y = window.scrollY;
      renderRecipe(slug);
      window.scrollTo(0, y);
    }));
    resetBtn.addEventListener('click', () => {
      try { localStorage.removeItem(progressKey); } catch { /* ignore */ }
      const y = window.scrollY;
      renderRecipe(slug);
      window.scrollTo(0, y);
      toast('Everything unticked');
    });
  }

  function formatDate(iso) {
    const d = new Date(`${iso}T00:00:00`);
    return isNaN(d) ? iso : d.toLocaleDateString(undefined, { day: 'numeric', month: 'long', year: 'numeric' });
  }

  function sessionStorageSafe(key) {
    try { return sessionStorage.getItem(key); } catch { return null; }
  }

  let toastTimer;
  function toast(msg) {
    document.querySelectorAll('.toast').forEach((t) => t.remove());
    const t = document.createElement('div');
    t.className = 'toast';
    t.textContent = msg;
    document.body.appendChild(t);
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.remove(), 1800);
  }

  // ---------- Step schedule ----------
  // For recipes whose steps carry a clock time. Starts today at the recipe's own time until one is picked.
  // Times are kept until a day after the last step, so the next bake starts fresh.
  function makeSchedule(scope, steps) {
    const timed = steps.filter((s) => s.clock);
    if (!timed.length) return null;
    const key = `start:${scope}`;
    const from = (start) => timed.map((s) => start + s.offset * 60000);
    const saved = store.get(key, null);
    // Also reads the older format, which kept the start alone.
    let times = Array.isArray(saved) ? (saved.length === timed.length ? saved : from(saved[0])) : saved && from(saved);
    if (!times || Date.now() > times[times.length - 1] + 86400000) {
      const [h, m] = timed[0].clock.split(':').map(Number);
      times = from(new Date().setHours(h, m, 0, 0));
    }
    const keep = () => store.set(key, times);
    const pad = (n) => String(n).padStart(2, '0');
    const hhmm = (d) => `${pad(d.getHours())}:${pad(d.getMinutes())}`;
    return {
      keep, // ticking a step fixes the times, so an overnight recipe doesn't move to the next day at midnight
      indexOf: (s) => timed.indexOf(s),
      fits: (i, ms) => !isNaN(ms) && (i === 0 || ms >= times[i - 1]),
      // Moves step i and everything after it by the same amount.
      set(i, ms) {
        const by = ms - times[i];
        times = times.map((t, j) => (j < i ? t : t + by));
        keep();
      },
      inputValue(i) {
        const d = new Date(times[i]);
        return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${hhmm(d)}`;
      },
      // Weekdays, not "today": a page left open overnight stays right.
      label(i) {
        const d = new Date(times[i]);
        return `${d.toLocaleDateString('en-GB', { weekday: 'short' })} ${hhmm(d)}`;
      },
    };
  }

  // ---------- Step timers ----------
  // Waits written in a step ("rest for 20 min", "bake 25–30 min", "cook for 1 hr 45") become timer
  // buttons set to the top of the range. Cues and asides ("every 30 seconds", "20 minutes before
  // cooking", "no more than 24 hours") and anything over 6 hours stay plain text.
  const DURATION = /(\d+(?:\.\d+)?)(?:\s*(?:[–-]|to)\s*(\d+(?:\.\d+)?))?\s*(hours?|hrs?|minutes?|mins?|seconds?|secs?)\b(?:\s+(\d+)\b(?!\s*(?:hours?|hrs?|minutes?|mins?|seconds?|secs?|[–-])))?/gi;
  const NOT_A_WAIT_BEFORE = /\b(every|in about|in|more than|towards)\s+$/i;
  const NOT_A_WAIT_AFTER = /^\s*(before|from|under|short|less)\b/i;
  function withTimers(html, n) {
    let i = 0;
    return html.replace(/(<[^>]+>)|([^<]+)/g, (all, tag, text) => tag || text.replace(DURATION, (m, a, b, unit, extra, at, str) => {
      if (NOT_A_WAIT_BEFORE.test(str.slice(0, at)) || NOT_A_WAIT_AFTER.test(str.slice(at + m.length))) return m;
      const per = /^h/i.test(unit) ? 3600 : /^m/i.test(unit) ? 60 : 1;
      const secs = Math.round(Number(b || a) * per + (per === 3600 ? Number(extra || 0) * 60 : 0));
      if (!secs || secs > 6 * 3600) return m;
      return `<button class="timer" data-timer="${n}:${i++}" data-secs="${secs}" aria-label="Start ${m} timer">${ICONS.clock}<span>${m}</span></button>`;
    }));
  }

  // key "slug:step" -> { end (ms epoch), secs, label, recipe }; kept in storage so a reload doesn't lose a running timer.
  const timers = store.get('timers', {});
  const saveTimers = () => store.set('timers', timers);
  const isDue = (t) => t.end <= Date.now();
  let timerScope = '';

  // The alarm is one audio track: SILENCE seconds of nothing, then ALARM seconds of beeping. It plays for as
  // long as a timer runs, positioned so the beeping starts when the next timer ends. Playing audio is what
  // stops the phone suspending the app when it's in the background or locked.
  const SILENCE = 300;
  const ALARM = 60;
  const RATE = 8000;
  let player = null;
  let playerStarted = false;

  function alarmTrack() {
    const samples = new Uint8Array((SILENCE + ALARM) * RATE).fill(128);
    for (let i = 0; i < ALARM * RATE; i++) {
      const t = (i / RATE) % 1.5; // three beeps, then a pause
      if (t >= 0.75 || t % 0.25 >= 0.17) continue;
      const fade = Math.min(1, (t % 0.25) / 0.005, (0.17 - (t % 0.25)) / 0.005);
      const wave = Math.sin(2 * Math.PI * 1000 * t) + 0.5 * Math.sin(2 * Math.PI * 3000 * t);
      samples[SILENCE * RATE + i] = 128 + Math.round(127 * fade * Math.max(-1, Math.min(1, wave)));
    }
    const head = new DataView(new ArrayBuffer(44));
    const text = (at, str) => [...str].forEach((c, i) => head.setUint8(at + i, c.charCodeAt(0)));
    text(0, 'RIFF'); head.setUint32(4, 36 + samples.length, true); text(8, 'WAVEfmt ');
    head.setUint32(16, 16, true); head.setUint16(20, 1, true); head.setUint16(22, 1, true);
    head.setUint32(24, RATE, true); head.setUint32(28, RATE, true); head.setUint16(32, 1, true); head.setUint16(34, 8, true);
    text(36, 'data'); head.setUint32(40, samples.length, true);
    return URL.createObjectURL(new Blob([head, samples], { type: 'audio/wav' }));
  }

  // "playback" audio isn't muted by the iPhone's ring/silent switch (Safari 17+).
  function setAudioSession(type) {
    try { if (navigator.audioSession) navigator.audioSession.type = type; } catch { /* unsupported */ }
  }

  function playAlarmTrack() {
    if (!player) {
      player = new Audio(alarmTrack());
      player.addEventListener('ended', syncAlarm);
    }
    setAudioSession('playback');
    syncPosition();
    player.play().then(() => { playerStarted = true; }).catch(() => { /* needs a tap first */ });
  }

  // Seeks only when the track has drifted, so normal playback runs into the beeping by itself.
  function syncPosition() {
    const left = (Math.min(...Object.values(timers).map((t) => t.end)) - Date.now()) / 1000;
    const at = player.currentTime;
    if (left <= 0) {
      if (at < SILENCE || at > SILENCE + ALARM - 3) player.currentTime = SILENCE;
    } else if (left < SILENCE - 5) {
      if (Math.abs(at - (SILENCE - left)) > 1) player.currentTime = SILENCE - left;
    } else if (at > 5) player.currentTime = 0;
  }

  function syncAlarm() {
    const all = Object.values(timers);
    if (!all.length) {
      if (player && !player.paused) { player.pause(); setAudioSession('auto'); }
      playerStarted = false;
      return;
    }
    // Before the alarm, leave a paused track alone: another app's audio may have taken over.
    if (all.some(isDue)) {
      if (!player || player.paused) playAlarmTrack(); else syncPosition();
      if (navigator.vibrate) navigator.vibrate([200, 100, 200]);
    } else if (player && !player.paused) syncPosition();
  }

  // After a reload the browser needs a tap before it allows sound, so the first tap restarts the track.
  ['touchend', 'click'].forEach((type) => document.addEventListener(type, (e) => {
    if (playerStarted || !Object.keys(timers).length || e.target.closest('.timer-dock')) return;
    playAlarmTrack();
  }, { capture: true, passive: true }));

  // The lock screen shows the next timer; its pause button stops the alarm.
  function showOnLockScreen() {
    if (!('mediaSession' in navigator)) return;
    const next = Object.values(timers).sort((a, b) => a.end - b.end)[0];
    try {
      navigator.mediaSession.metadata = next ? new MediaMetadata({
        title: isDue(next) ? 'Time’s up' : 'Timer',
        artist: next.label,
        album: next.recipe || 'Recipes',
        artwork: [{ src: 'icon-512.png', sizes: '512x512', type: 'image/png' }],
      }) : null;
      navigator.mediaSession.setActionHandler('play', () => player && player.play());
      navigator.mediaSession.setActionHandler('pause', stopDue);
      if (next && next.secs) {
        const left = Math.max(0, (next.end - Date.now()) / 1000);
        navigator.mediaSession.setPositionState({ duration: next.secs, position: Math.max(0, next.secs - left), playbackRate: 1 });
      }
    } catch { /* unsupported */ }
  }

  function removeTimers(keys) {
    keys.forEach((k) => delete timers[k]);
    saveTimers();
    tickTimers();
  }
  const stopDue = () => removeTimers(Object.keys(timers).filter((k) => isDue(timers[k])));

  // Tapping a running timer asks on the button itself; a second tap within 3 seconds cancels it.
  let cancelling = null;
  function tapTimer(key, secs, label, recipe) {
    const t = timers[key];
    if (t && !isDue(t) && cancelling !== key) {
      cancelling = key;
      setTimeout(() => { if (cancelling === key) { cancelling = null; paintTimers(); } }, 3000);
      paintTimers();
      return;
    }
    cancelling = null;
    if (t) { removeTimers([key]); return; }
    timers[key] = { end: Date.now() + secs * 1000, secs, label, recipe };
    saveTimers();
    playAlarmTrack();
    tickTimers();
  }

  function clockText(secs) {
    const h = Math.floor(secs / 3600);
    const m = Math.floor((secs % 3600) / 60);
    const s = String(secs % 60).padStart(2, '0');
    return h ? `${h}:${String(m).padStart(2, '0')}:${s}` : `${m}:${s}`;
  }
  const secsLeft = (t) => Math.ceil((t.end - Date.now()) / 1000);

  function paintTimers() {
    if (currentRoute().name !== 'recipe') return;
    view.querySelectorAll('[data-timer]').forEach((btn) => {
      const key = `${timerScope}:${btn.dataset.timer}`;
      const t = timers[key];
      const text = btn.querySelector('span');
      if (!btn.dataset.idle) btn.dataset.idle = text.textContent;
      btn.classList.toggle('running', !!t && !isDue(t));
      btn.classList.toggle('finished', !!t && isDue(t));
      text.textContent = !t ? btn.dataset.idle : isDue(t) ? 'Done' : cancelling === key ? 'Cancel?' : clockText(secsLeft(t));
    });
  }

  // Every timer stays visible at the bottom of the app, on any page, until it's stopped.
  const dock = document.createElement('div');
  dock.className = 'timer-dock';
  dock.hidden = true;
  document.body.appendChild(dock);
  dock.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-stop]');
    if (btn) removeTimers([btn.dataset.stop]);
  });

  let dockState = '';
  function paintDock() {
    const list = Object.entries(timers).sort(([, a], [, b]) => a.end - b.end);
    const now = JSON.stringify(list.map(([k, t]) => [k, t.end, isDue(t)]));
    if (now !== dockState) {
      dockState = now;
      dock.hidden = !list.length;
      dock.innerHTML = list.map(([k, t]) => `
        <div class="timer-row ${isDue(t) ? 'due' : ''}" ${isDue(t) ? 'role="alert"' : ''}>
          <a href="#/r/${esc(k.split(/[~:]/)[0])}"><strong>${isDue(t) ? 'Time’s up' : esc(t.label)}</strong><small>${esc(isDue(t) ? t.label : t.recipe || '')}</small></a>
          <span class="timer-left" aria-hidden="true"></span>
          <button data-stop="${esc(k)}" aria-label="${isDue(t) ? 'Stop alarm' : 'Cancel timer'}: ${esc(t.label)}">${isDue(t) ? 'Stop' : ICONS.close}</button>
        </div>`).join('');
      document.documentElement.style.setProperty('--dock-h', `${dock.offsetHeight}px`);
      document.title = list.some(([, t]) => isDue(t)) ? 'Time’s up' : 'Recipes';
      showOnLockScreen();
    }
    dock.querySelectorAll('.timer-left').forEach((el, i) => {
      const left = secsLeft(list[i][1]);
      el.textContent = left > 0 ? clockText(left) : `+${clockText(-left)}`;
    });
  }

  function tickTimers() {
    paintTimers();
    paintDock();
    syncAlarm();
  }

  setInterval(tickTimers, 1000);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) tickTimers(); });

  // Favourite hearts on cards live inside links: handle them before navigation.
  view.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-fav]');
    if (!btn) return;
    e.preventDefault();
    e.stopPropagation();
    const on = toggleFav(btn.dataset.fav);
    btn.classList.toggle('on', on);
    btn.setAttribute('aria-pressed', on);
    if (currentRoute().name === 'favourites' && !on) renderFavourites();
  });

  // ---------- Router ----------
  function currentRoute() {
    const h = location.hash.replace(/^#\/?/, '');
    if (h.startsWith('r/')) return { name: 'recipe', slug: decodeURIComponent(h.slice(2)) };
    if (h.startsWith('c/')) return { name: 'home', category: decodeURIComponent(h.slice(2)) };
    if (h === 'search') return { name: 'search' };
    if (h === 'favourites') return { name: 'favourites' };
    return { name: 'home' };
  }

  let lastRoute = null;
  function route() {
    const r = currentRoute();
    if (lastRoute && lastRoute.name === 'home') state.homeScroll = window.scrollY;
    if (lastRoute) { try { sessionStorage.setItem('navigated', '1'); } catch { /* ignore */ } }

    document.body.classList.toggle('recipe-open', r.name === 'recipe');
    tabbar.querySelectorAll('a').forEach((a) => a.classList.toggle('active', a.dataset.tab === r.name));

    if (r.name === 'recipe') renderRecipe(r.slug);
    else if (r.name === 'favourites') { renderFavourites(); window.scrollTo(0, 0); }
    else if (r.name === 'search') renderHome({ focusSearch: true });
    else {
      if (r.category && data.categories.includes(r.category)) state.category = r.category;
      renderHome();
      window.scrollTo(0, lastRoute && lastRoute.name === 'recipe' ? state.homeScroll : 0);
    }
    lastRoute = r;
    savePage();
  }

  // The home-screen app always launches at "./", so remember the page and return to it.
  function savePage() {
    store.set('lastPage', { hash: location.hash || '#/', y: window.scrollY, query: state.query, time: state.time });
  }

  // Photos above the saved spot push it down as they load, so scroll again after each one.
  function restoreScroll(y) {
    let active = true;
    const stop = () => { active = false; };
    const go = () => { if (active) window.scrollTo(0, y); };
    ['touchstart', 'wheel', 'keydown', 'mousedown'].forEach((type) => window.addEventListener(type, stop, { once: true, passive: true }));
    setTimeout(stop, 2000);
    view.querySelectorAll('img').forEach((img) => { if (!img.complete) img.addEventListener('load', go, { once: true }); });
    go();
  }

  async function load() {
    try {
      const res = await fetch('recipes.json', { cache: 'no-cache' });
      data = await res.json();
    } catch {
      const cached = await (window.caches ? caches.match('recipes.json', { ignoreSearch: true }) : null);
      if (!cached) {
        view.innerHTML = '<div class="empty"><p>Couldn’t load recipes.</p><p>Open once while online to save them for offline use.</p></div>';
        return;
      }
      data = await cached.json();
    }
    // A favourite saved under a recipe's old slug moves to the recipe that now owns it.
    for (const r of data.recipes) for (const a of r.aliases || []) {
      if (favourites.delete(a)) favourites.add(r.slug);
    }
    store.set('favourites', [...favourites]);
    const last = store.get('lastPage', null);
    if (last && !location.hash) history.replaceState(null, '', last.hash);
    const returning = last && last.hash === location.hash;
    if (returning) { state.query = last.query; state.time = last.time; }
    window.addEventListener('hashchange', route);
    route();
    if (returning) restoreScroll(last.y);
    window.addEventListener('pagehide', savePage);
    document.addEventListener('visibilitychange', () => { if (document.hidden) savePage(); });
  }

  if ('serviceWorker' in navigator) {
    const hadController = !!navigator.serviceWorker.controller;
    navigator.serviceWorker.register('sw.js').then((reg) => {
      reg.update();
    });
    let reloaded = false;
    navigator.serviceWorker.addEventListener('controllerchange', () => {
      if (reloaded || !hadController) return;
      reloaded = true;
      // Only reload silently if not mid-recipe and no timer is running; otherwise the new version shows next launch.
      if (currentRoute().name !== 'recipe' && !Object.keys(timers).length) location.reload();
    });
  }

  load();
})();
