import { u, bn, esc, img, ago, html } from './lib.mjs';
import { site, categories, cat, author, latest, mostRead, breaking, trending, tagSlug } from './data.mjs';

/* ------------------------------------------------------------------ URLs */
export const articleUrl = (a) => u(`news/${a.id}.html`);
export const catUrl = (slug) => u(`${slug}.html`);
export const authorUrl = (id) => u(`author/${id}.html`);
export const tagUrl = (tag) => u(`topic/${tagSlug(tag)}.html`);
export const videoUrl = (v) => u(`video/${v.id}.html`);
export const galleryUrl = (g) => u(`photo/${g.id}.html`);

/* ----------------------------------------------------------------- Icons */
const ICONS = {
  menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
  close: '<path d="M6 6l12 12M18 6 6 18"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  play: '<path d="M8 5v14l11-7z" fill="currentColor" stroke="none"/>',
  camera: '<path d="M3 8a2 2 0 0 1 2-2h2l2-2h6l2 2h2a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><circle cx="12" cy="13" r="4"/>',
  chevron: '<path d="m9 6 6 6-6 6"/>',
  chevronLeft: '<path d="m15 6-6 6 6 6"/>',
  down: '<path d="m6 9 6 6 6-6"/>',
  link: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
  bookmark: '<path d="M6 4h12v17l-6-4-6 4z"/>',
  print: '<path d="M6 9V3h12v6M6 18H4v-7h16v7h-2"/><path d="M6 14h12v7H6z"/>',
  text: '<path d="M4 7V5h10v2M9 5v14M7 19h4M14 13v-2h6v2M17 11v8M15.5 19h3"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
  phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>',
  pin: '<path d="M12 21s-7-6.5-7-12a7 7 0 0 1 14 0c0 5.5-7 12-7 12z"/><circle cx="12" cy="9" r="2.5"/>',
  newspaper: '<path d="M4 5h13v14H6a2 2 0 0 1-2-2zM17 9h3v8a2 2 0 0 1-2 2"/><path d="M7 9h7M7 13h7M7 16h4"/>',
  up: '<path d="m6 15 6-6 6 6"/>',
  eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  comment: '<path d="M4 5h16v11H8l-4 4z"/>',
  facebook: '<path fill="currentColor" stroke="none" d="M13.5 22v-8.2h2.8l.4-3.2h-3.2V8.6c0-.9.3-1.6 1.6-1.6h1.7V4.1c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.3H7.3v3.2h2.8V22z"/>',
  x: '<path d="M4 4h4.5L20 20h-4.5zM20 4l-6.5 7.2M4 20l6.5-7.2"/>',
  youtube: '<rect x="2.5" y="5.5" width="19" height="13" rx="4"/><path d="M10 9.5v5l4.5-2.5z" fill="currentColor"/>',
  instagram: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/>',
  linkedin: '<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 10v7M8 7v.01M12 17v-4a2 2 0 0 1 4 0v4M12 10v7"/>',
  whatsapp: '<path d="M4 20l1.3-4A8 8 0 1 1 8 18.7z"/><path d="M9 9.5c0 3 2.5 5.5 5.5 5.5l1-1.5-2-1-1 1a4 4 0 0 1-2-2l1-1-1-2z" fill="currentColor" stroke="none"/>',
  bolt: '<path d="M13 3 5 13h6l-1 8 8-10h-6z"/>',
};
export const icon = (name, cls = 'size-5') =>
  `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name]}</svg>`;

/* ------------------------------------------------------------- Bits */
export const logo = (cls = 'text-4xl md:text-5xl') => html`
  <a href="${u('index.html')}" class="inline-flex items-center gap-2 font-logo ${cls} leading-none text-ink" aria-label="${site.name} — প্রথম পাতা">
    <span class="relative inline-grid size-[1.1em] place-items-center rounded-full bg-brand-600 text-white text-[0.55em]">প্র</span>
    <span>${site.name}</span>
  </a>`;

export const catLabel = (a) => html`<a href="${catUrl(a.category)}" class="text-xs font-semibold text-brand-600 hover:underline">${cat(a.category).name}</a>`;
export const time = (a) => html`<span class="inline-flex items-center gap-1 text-xs text-muted">${icon('clock', 'size-3.5')}${ago(a.minutes)}</span>`;

export const sectionTitle = (title, href) => html`
  <div class="mb-4 flex items-center justify-between border-b-2 border-ink/90 pb-2">
    <h2 class="flex items-center gap-2 text-xl font-bold md:text-2xl">
      <span class="h-5 w-1.5 rounded-sm bg-brand-600"></span>
      ${href ? `<a href="${href}" class="hover:text-brand-600">${title}</a>` : title}
    </h2>
    ${href ? `<a href="${href}" class="inline-flex items-center gap-0.5 text-sm font-medium text-muted hover:text-brand-600">আরও ${icon('chevron', 'size-4')}</a>` : ''}
  </div>`;

export const ad = (label = 'বিজ্ঞাপন', cls = 'h-24') => html`
  <div class="grid ${cls} place-items-center rounded border border-dashed border-line bg-paper text-xs tracking-widest text-muted" role="complementary" aria-label="বিজ্ঞাপন">${label}</div>`;

export const avatar = (id, cls = 'size-10') => {
  const a = author(id);
  const initial = a.name.trim()[0];
  return `<span class="${cls} relative inline-grid shrink-0 place-items-center overflow-hidden rounded-full bg-brand-50 font-semibold text-brand-700">${initial}<img src="${img('author-' + id, 120, 120)}" alt="${esc(a.name)}" class="absolute inset-0 size-full object-cover" loading="lazy" onerror="this.remove()"></span>`;
};

const picture = (a, cls, w = 800, h = 450) =>
  `<img src="${img(a.image, w, h)}" alt="${esc(a.title)}" loading="lazy" class="${cls} object-cover transition duration-300 group-hover:scale-[1.03]">`;

const badge = (a) => (a.live ? `<span class="me-1.5 inline-flex items-center gap-1 rounded bg-brand-600 px-1.5 py-0.5 align-middle text-[11px] font-semibold text-white"><span class="size-1.5 animate-pulse rounded-full bg-white"></span>লাইভ</span>` : '');

/* ------------------------------------------------------------- Cards */
export const cardLead = (a) => html`
  <article class="group">
    <a href="${articleUrl(a)}" class="block overflow-hidden rounded">${picture(a, 'aspect-video w-full', 1200, 675)}</a>
    <h2 class="mt-3 font-headline text-2xl font-bold leading-snug md:text-[1.9rem]"><a href="${articleUrl(a)}" class="hover:text-brand-600">${badge(a)}${a.title}</a></h2>
    <p class="mt-2 text-base leading-relaxed text-ink/75">${a.excerpt}</p>
    <div class="mt-2 flex items-center gap-3">${catLabel(a)}${time(a)}</div>
  </article>`;

export const cardStack = (a, { excerpt = false, size = 'text-lg' } = {}) => html`
  <article class="group">
    <a href="${articleUrl(a)}" class="block overflow-hidden rounded">${picture(a, 'aspect-video w-full', 640, 360)}</a>
    <h3 class="mt-2 font-headline ${size} font-semibold leading-snug"><a href="${articleUrl(a)}" class="hover:text-brand-600">${badge(a)}${a.title}</a></h3>
    ${excerpt ? `<p class="mt-1 line-clamp-2 text-sm leading-relaxed text-ink/70">${a.excerpt}</p>` : ''}
    <div class="mt-1.5">${time(a)}</div>
  </article>`;

export const cardRow = (a, { excerpt = false } = {}) => html`
  <article class="group flex gap-3">
    <div class="min-w-0 flex-1">
      <h3 class="font-headline text-base font-semibold leading-snug"><a href="${articleUrl(a)}" class="hover:text-brand-600">${badge(a)}${a.title}</a></h3>
      ${excerpt ? `<p class="mt-1 line-clamp-2 text-sm text-ink/70">${a.excerpt}</p>` : ''}
      <div class="mt-1">${time(a)}</div>
    </div>
    <a href="${articleUrl(a)}" class="block w-28 shrink-0 overflow-hidden rounded sm:w-32">${picture(a, 'aspect-[4/3] w-full', 320, 240)}</a>
  </article>`;

export const cardText = (a) => html`
  <article>
    <h3 class="font-headline text-base font-semibold leading-snug"><a href="${articleUrl(a)}" class="hover:text-brand-600">${badge(a)}${a.title}</a></h3>
    <div class="mt-1">${time(a)}</div>
  </article>`;

export const cardOverlay = (a, cls = 'aspect-[4/5]') => html`
  <article class="group relative overflow-hidden rounded">
    ${picture(a, `${cls} w-full`, 640, 800)}
    <div class="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent"></div>
    <div class="absolute inset-x-0 bottom-0 p-4">
      <h3 class="font-headline text-lg font-semibold leading-snug text-white"><a href="${articleUrl(a)}" class="after:absolute after:inset-0 hover:underline">${a.title}</a></h3>
      <div class="mt-1 text-xs text-white/70">${ago(a.minutes)}</div>
    </div>
  </article>`;

export const cardWide = (a) => html`
  <article class="group grid gap-4 border-b border-line py-5 sm:grid-cols-[1fr_15rem]">
    <div class="order-2 sm:order-1">
      <div class="mb-1">${catLabel(a)}</div>
      <h3 class="font-headline text-xl font-bold leading-snug"><a href="${articleUrl(a)}" class="hover:text-brand-600">${badge(a)}${a.title}</a></h3>
      <p class="mt-2 line-clamp-2 text-[0.95rem] leading-relaxed text-ink/70">${a.excerpt}</p>
      <div class="mt-2 flex items-center gap-3 text-xs text-muted"><a href="${authorUrl(a.author)}" class="hover:text-brand-600">${author(a.author).name}</a>${time(a)}</div>
    </div>
    <a href="${articleUrl(a)}" class="order-1 block overflow-hidden rounded sm:order-2">${picture(a, 'aspect-video w-full', 480, 270)}</a>
  </article>`;

export const cardOpinion = (a) => {
  const w = author(a.author);
  return html`
  <article class="group flex h-full flex-col rounded border border-line bg-white p-4 transition hover:shadow-md">
    <h3 class="font-headline text-lg font-semibold leading-snug"><a href="${articleUrl(a)}" class="hover:text-brand-600">${a.title}</a></h3>
    <p class="mt-2 line-clamp-3 flex-1 text-sm leading-relaxed text-ink/70">${a.excerpt}</p>
    <a href="${authorUrl(w.id)}" class="mt-4 flex items-center gap-3">
      ${avatar(w.id, 'size-11')}
      <span><span class="block text-sm font-semibold">${w.name}</span><span class="block text-xs text-muted">${w.role}</span></span>
    </a>
  </article>`;
};

export const cardVideo = (v, { dark = true } = {}) => html`
  <article class="group">
    <a href="${videoUrl(v)}" class="relative block overflow-hidden rounded">
      <img src="${img(v.image, 640, 360)}" alt="${esc(v.title)}" loading="lazy" class="aspect-video w-full object-cover transition duration-300 group-hover:scale-[1.03]">
      <span class="absolute left-2 bottom-2 inline-flex items-center gap-1 rounded bg-black/75 px-2 py-1 text-xs font-medium text-white">${icon('play', 'size-3.5')}${v.duration}</span>
    </a>
    <h3 class="mt-2 font-headline text-base font-semibold leading-snug ${dark ? 'text-white' : ''}"><a href="${videoUrl(v)}" class="hover:text-brand-400">${v.title}</a></h3>
    <div class="mt-1 text-xs ${dark ? 'text-white/60' : 'text-muted'}">${v.category} · ${ago(v.minutes)}</div>
  </article>`;

export const cardGallery = (g) => html`
  <article class="group relative overflow-hidden rounded">
    <img src="${img(g.image, 640, 480)}" alt="${esc(g.title)}" loading="lazy" class="aspect-[4/3] w-full object-cover transition duration-300 group-hover:scale-[1.03]">
    <div class="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
    <span class="absolute left-3 top-3 inline-flex items-center gap-1 rounded bg-black/60 px-2 py-1 text-xs text-white">${icon('camera', 'size-3.5')}${bn(g.count)}টি ছবি</span>
    <h3 class="absolute inset-x-0 bottom-0 p-3 font-headline text-base font-semibold leading-snug text-white"><a href="${galleryUrl(g)}" class="after:absolute after:inset-0 hover:underline">${g.title}</a></h3>
  </article>`;

export const numberedList = (items) => html`
  <ol class="divide-y divide-line">
    ${items.map((a, i) => `
    <li class="flex gap-3 py-3">
      <span class="font-headline text-3xl font-bold leading-none text-brand-600/25">${bn(i + 1)}</span>
      <a href="${articleUrl(a)}" class="font-headline text-[0.95rem] font-semibold leading-snug hover:text-brand-600">${a.title}</a>
    </li>`)}
  </ol>`;

/* ------------------------------------------------------------- Sidebar */
export const tabsLatestPopular = (count = 7) => html`
  <div class="rounded border border-line bg-white" data-tabs>
    <div class="grid grid-cols-2 text-center text-sm font-semibold" role="tablist">
      <button type="button" role="tab" aria-selected="true" class="border-b-2 border-brand-600 py-3 text-brand-600 aria-[selected=false]:border-line aria-[selected=false]:text-muted" data-tab="latest">সর্বশেষ</button>
      <button type="button" role="tab" aria-selected="false" class="border-b-2 border-brand-600 py-3 text-brand-600 aria-[selected=false]:border-line aria-[selected=false]:text-muted" data-tab="popular">সর্বাধিক পঠিত</button>
    </div>
    <div class="px-4" data-panel="latest" role="tabpanel">
      <ul class="divide-y divide-line">
        ${latest().slice(0, count).map((a) => `<li class="py-3">${cardText(a)}</li>`)}
      </ul>
      <a href="${u('latest.html')}" class="block border-t border-line py-3 text-center text-sm font-semibold text-brand-600 hover:underline">সব খবর</a>
    </div>
    <div class="px-4" data-panel="popular" role="tabpanel" hidden>
      ${numberedList(mostRead().slice(0, count))}
    </div>
  </div>`;

let newsletterId = 0;
export const newsletterBox = () => html`
  <div class="rounded bg-ink p-5 text-white">
    <div class="flex items-center gap-2 text-lg font-bold">${icon('mail')}নিউজলেটার</div>
    <p class="mt-1 text-sm text-white/70">প্রতিদিন সকালে দিনের গুরুত্বপূর্ণ খবর পৌঁছে যাবে আপনার ইনবক্সে।</p>
    <form class="mt-3 flex gap-2" data-newsletter>
      <label for="nl-${++newsletterId}" class="sr-only">ইমেইল</label>
      <input id="nl-${newsletterId}" type="email" required placeholder="আপনার ইমেইল" class="min-w-0 flex-1 rounded border-0 bg-white/10 px-3 py-2 text-sm text-white placeholder:text-white/50 focus:outline-2 focus:outline-brand-400">
      <button class="rounded bg-brand-600 px-4 py-2 text-sm font-semibold hover:bg-brand-700">সাবস্ক্রাইব</button>
    </form>
    <p class="mt-2 hidden text-sm text-green-300" data-success>ধন্যবাদ! সাবস্ক্রিপশন সম্পন্ন হয়েছে।</p>
  </div>`;

export const sidebar = ({ extra = '' } = {}) => html`
  <aside class="space-y-6 lg:sticky lg:top-20">
    ${tabsLatestPopular()}
    ${ad('বিজ্ঞাপন ৩০০×২৫০', 'h-64')}
    ${extra}
    ${newsletterBox()}
  </aside>`;

/* ------------------------------------------------------------- Header */
const topLinks = [
  ['epaper.html', 'ই-পেপার', 'newspaper'],
  ['my-area.html', 'আমার এলাকা', 'pin'],
  ['archive.html', 'আর্কাইভ', 'clock'],
];
const extraNav = [['latest.html', 'সর্বশেষ'], ['videos.html', 'ভিডিও'], ['photos.html', 'ছবি']];

export const socials = (cls = 'size-8') => html`
  <div class="flex items-center gap-1.5">
    ${['facebook', 'x', 'youtube', 'instagram', 'linkedin'].map((s) => `<a href="#" class="inline-grid ${cls} place-items-center rounded-full hover:bg-black/10" aria-label="${s}">${icon(s, 'size-4')}</a>`)}
  </div>`;

function header(active) {
  return html`
  <a href="#main" class="sr-only focus:not-sr-only focus:fixed focus:left-2 focus:top-2 focus:z-50 focus:rounded focus:bg-white focus:px-3 focus:py-2">মূল কনটেন্টে যান</a>
  <div class="hidden border-b border-line bg-paper text-xs text-ink/70 md:block">
    <div class="container flex h-9 items-center justify-between">
      <span data-today>বৃহস্পতিবার, ২২ অক্টোবর ২০২৬</span>
      <div class="flex items-center gap-4">
        ${topLinks.map(([href, label, ic]) => `<a href="${u(href)}" class="inline-flex items-center gap-1 hover:text-brand-600">${icon(ic, 'size-3.5')}${label}</a>`)}
        <a href="#" class="font-sans font-semibold hover:text-brand-600">English</a>
        <span class="h-4 w-px bg-line"></span>
        ${socials('size-7')}
      </div>
    </div>
  </div>

  <header class="border-b border-line bg-white">
    <div class="container grid h-16 grid-cols-[1fr_auto_1fr] items-center md:h-24">
      <div class="flex items-center gap-1">
        <button type="button" class="inline-grid size-10 place-items-center rounded-full hover:bg-paper" data-drawer-open aria-label="মেনু খুলুন" aria-controls="drawer">${icon('menu', 'size-6')}</button>
        <button type="button" class="inline-grid size-10 place-items-center rounded-full hover:bg-paper" data-search-open aria-label="খুঁজুন">${icon('search', 'size-5')}</button>
      </div>
      <div class="text-center">
        ${logo('text-3xl md:text-5xl')}
        <p class="mt-1 hidden text-xs tracking-wide text-muted md:block">${site.tagline}</p>
      </div>
      <div class="flex items-center justify-end gap-2">
        <a href="${u('epaper.html')}" class="hidden rounded border border-line px-3 py-1.5 text-sm font-medium hover:border-brand-600 hover:text-brand-600 lg:inline-flex">ই-পেপার</a>
        <a href="${u('login.html')}" class="inline-flex items-center gap-1.5 rounded bg-brand-600 px-3 py-1.5 text-sm font-semibold text-white hover:bg-brand-700">${icon('user', 'size-4')}<span class="hidden sm:inline">লগইন</span></a>
      </div>
    </div>
  </header>

  <nav class="sticky top-[env(safe-area-inset-top,0px)] z-30 border-b border-line bg-white/95 shadow-sm backdrop-blur" aria-label="প্রধান বিভাগ">
    <div class="container flex items-center gap-2">
      <a href="${u('index.html')}" class="hidden shrink-0 py-3 font-logo text-lg text-brand-600 md:block" data-sticky-logo aria-label="প্রথম পাতা">প্র</a>
      <ul class="no-scrollbar flex min-w-0 flex-1 items-center gap-0.5 overflow-x-auto whitespace-nowrap text-[0.95rem] font-medium">
        ${[['index.html', 'প্রথম পাতা', 'home'], ...extraNav.slice(0, 1).map(([h, l]) => [h, l, 'latest']), ...categories.map((c) => [`${c.slug}.html`, c.name, c.slug]), ...extraNav.slice(1).map(([h, l]) => [h, l, h.replace('.html', '')])].map(([href, label, key]) => `
        <li><a href="${u(href)}" class="relative block px-3 py-3 hover:text-brand-600 ${key === active ? 'text-brand-600 after:absolute after:inset-x-3 after:bottom-0 after:h-0.5 after:bg-brand-600' : ''}" ${key === active ? 'aria-current="page"' : ''}>${label}</a></li>`)}
      </ul>
    </div>
  </nav>

  <div id="search-panel" class="fixed inset-0 z-50 hidden bg-black/60 backdrop-blur-sm" data-search-panel>
    <div class="bg-white">
      <form action="${u('search.html')}" class="container flex items-center gap-3 py-6" role="search">
        ${icon('search', 'size-6 text-muted')}
        <label for="top-search" class="sr-only">খুঁজুন</label>
        <input id="top-search" name="q" type="search" placeholder="কী খুঁজতে চান? যেমন: ঘূর্ণিঝড়, ক্রিকেট…" class="min-w-0 flex-1 border-0 bg-transparent text-xl outline-none placeholder:text-muted/70 md:text-2xl" autocomplete="off">
        <button type="button" class="inline-grid size-10 place-items-center rounded-full hover:bg-paper" data-search-close aria-label="বন্ধ করুন">${icon('close', 'size-6')}</button>
      </form>
      <div class="container flex flex-wrap items-center gap-2 pb-6 text-sm">
        <span class="text-muted">জনপ্রিয়:</span>
        ${trending.map((t) => `<a href="${u('search.html')}?q=${encodeURIComponent(t)}" class="rounded-full bg-paper px-3 py-1 hover:bg-brand-50 hover:text-brand-700">${t}</a>`)}
      </div>
    </div>
  </div>

  <div id="drawer" class="fixed inset-0 z-50 hidden" data-drawer aria-hidden="true">
    <div class="absolute inset-0 bg-black/50" data-drawer-close></div>
    <div class="absolute inset-y-0 left-0 flex w-[min(22rem,88vw)] flex-col overflow-y-auto bg-white shadow-xl" role="dialog" aria-modal="true" aria-label="মেনু">
      <div class="flex items-center justify-between border-b border-line p-4">
        ${logo('text-2xl')}
        <button type="button" class="inline-grid size-10 place-items-center rounded-full hover:bg-paper" data-drawer-close aria-label="মেনু বন্ধ করুন">${icon('close', 'size-6')}</button>
      </div>
      <form action="${u('search.html')}" class="border-b border-line p-4" role="search">
        <label class="flex items-center gap-2 rounded border border-line px-3 py-2 focus-within:border-brand-600">${icon('search', 'size-4 text-muted')}<input name="q" type="search" placeholder="খুঁজুন" class="min-w-0 flex-1 border-0 bg-transparent text-sm outline-none"></label>
      </form>
      <ul class="flex-1 divide-y divide-line">
        ${extraNav.map(([href, label]) => `<li><a href="${u(href)}" class="block px-4 py-3 font-medium hover:bg-paper hover:text-brand-600">${label}</a></li>`)}
        ${categories.map((c) => `
        <li>
          <details class="group">
            <summary class="flex cursor-pointer list-none items-center justify-between px-4 py-3 font-medium hover:bg-paper [&::-webkit-details-marker]:hidden">
              <a href="${catUrl(c.slug)}" class="hover:text-brand-600">${c.name}</a>
              <span class="text-muted transition group-open:rotate-180">${icon('down', 'size-4')}</span>
            </summary>
            <ul class="grid grid-cols-2 gap-1 bg-paper px-4 py-2 text-sm">
              ${c.subs.map((s) => `<li><a href="${catUrl(c.slug)}" class="block py-1.5 text-ink/75 hover:text-brand-600">${s}</a></li>`).join('')}
            </ul>
          </details>
        </li>`)}
        ${topLinks.map(([href, label]) => `<li><a href="${u(href)}" class="block px-4 py-3 font-medium hover:bg-paper hover:text-brand-600">${label}</a></li>`)}
      </ul>
      <div class="border-t border-line p-4">${socials()}</div>
    </div>
  </div>`;
}

const ticker = () => html`
  <div class="border-b border-line bg-white">
    <div class="container flex items-center gap-3 overflow-hidden py-2 text-sm">
      <span class="inline-flex shrink-0 items-center gap-1 rounded bg-brand-600 px-2 py-1 text-xs font-bold text-white">${icon('bolt', 'size-3.5')}ব্রেকিং</span>
      <div class="ticker relative min-w-0 flex-1 overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_2rem,black_calc(100%-2rem),transparent)]">
        <div class="ticker-track flex w-max gap-10">
          ${[...breaking, ...breaking].map((t, i) => `<a href="${u('latest.html')}" class="inline-flex items-center gap-2 hover:text-brand-600" ${i >= breaking.length ? 'aria-hidden="true" tabindex="-1"' : ''}><span class="size-1.5 rounded-full bg-brand-600"></span>${t}</a>`)}
        </div>
      </div>
    </div>
  </div>`;

/* ------------------------------------------------------------- Footer */
function footer() {
  const links = [
    ['about.html', 'আমাদের সম্পর্কে'], ['contact.html', 'যোগাযোগ'], ['advertise.html', 'বিজ্ঞাপন দিন'],
    ['privacy.html', 'গোপনীয়তা নীতি'], ['terms.html', 'ব্যবহারের শর্তাবলি'], ['archive.html', 'আর্কাইভ'],
  ];
  return html`
  <footer class="mt-16 bg-ink text-white/80">
    <div class="container grid gap-10 py-12 md:grid-cols-2 lg:grid-cols-[1.3fr_2fr_1fr]">
      <div>
        <div class="[&_a]:text-white">${logo('text-3xl')}</div>
        <p class="mt-4 text-sm leading-relaxed text-white/60">${site.tagline}। বস্তুনিষ্ঠ, নিরপেক্ষ ও দায়িত্বশীল সাংবাদিকতায় আমরা প্রতিশ্রুতিবদ্ধ।</p>
        <ul class="mt-4 space-y-2 text-sm">
          <li class="flex gap-2">${icon('pin', 'size-4 mt-0.5 shrink-0')}${site.address}</li>
          <li class="flex gap-2">${icon('phone', 'size-4 mt-0.5 shrink-0')}${site.phone}</li>
          <li class="flex gap-2">${icon('mail', 'size-4 mt-0.5 shrink-0')}${site.email}</li>
        </ul>
        <div class="mt-4 text-white/80">${socials()}</div>
      </div>
      <div>
        <h2 class="mb-3 text-sm font-semibold uppercase tracking-wider text-white">বিভাগ</h2>
        <ul class="grid grid-cols-2 gap-x-4 gap-y-2 text-sm sm:grid-cols-3">
          ${categories.map((c) => `<li><a href="${catUrl(c.slug)}" class="hover:text-white hover:underline">${c.name}</a></li>`)}
          ${extraNav.map(([h, l]) => `<li><a href="${u(h)}" class="hover:text-white hover:underline">${l}</a></li>`)}
        </ul>
      </div>
      <div>
        <h2 class="mb-3 text-sm font-semibold uppercase tracking-wider text-white">প্রতিষ্ঠান</h2>
        <ul class="space-y-2 text-sm">
          ${links.map(([h, l]) => `<li><a href="${u(h)}" class="hover:text-white hover:underline">${l}</a></li>`)}
        </ul>
        <h2 class="mb-3 mt-6 text-sm font-semibold uppercase tracking-wider text-white">অ্যাপ ডাউনলোড</h2>
        <div class="flex flex-wrap gap-2">
          <a href="#" class="rounded border border-white/20 px-3 py-1.5 text-xs hover:bg-white/10">Google Play</a>
          <a href="#" class="rounded border border-white/20 px-3 py-1.5 text-xs hover:bg-white/10">App Store</a>
        </div>
      </div>
    </div>
    <div class="border-t border-white/10">
      <div class="container flex flex-col gap-2 py-5 text-xs text-white/50 md:flex-row md:items-center md:justify-between">
        <p>© ${bn(2026)} ${site.name}। সর্বস্বত্ব সংরক্ষিত। ${site.editor}</p>
        <p>অনুমতি ছাড়া এই ওয়েবসাইটের কোনো লেখা, ছবি বা ভিডিও ব্যবহার করা যাবে না।</p>
      </div>
    </div>
  </footer>
  <button type="button" class="fixed bottom-[calc(1.25rem+env(safe-area-inset-bottom,0px))] right-5 z-40 hidden size-11 place-items-center rounded-full bg-brand-600 text-white shadow-lg hover:bg-brand-700" data-back-to-top aria-label="ওপরে যান">${icon('up')}</button>`;
}

/* ------------------------------------------------------------- Layout */
export function layout({ title, description = site.tagline, active = '', body, showTicker = false, scripts = [] }) {
  const fullTitle = title ? `${title} | ${site.name}` : `${site.name} | ${site.tagline}`;
  return `<!doctype html>
<html lang="bn">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <title>${esc(fullTitle)}</title>
  <meta name="description" content="${esc(description)}">
  <meta property="og:title" content="${esc(fullTitle)}">
  <meta property="og:description" content="${esc(description)}">
  <meta property="og:site_name" content="${esc(site.name)}">
  <meta name="theme-color" content="#d0021b">
  <link rel="icon" href="${u('assets/favicon.svg')}" type="image/svg+xml">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Galada&family=Hind+Siliguri:wght@400;500;600;700&family=Noto+Serif+Bengali:wght@400;600;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="${u('assets/styles.css')}">
</head>
<body class="bg-white font-sans text-ink antialiased">
${header(active)}
${showTicker ? ticker() : ''}
<main id="main">
${body}
</main>
${footer()}
${scripts.map((s) => `<script src="${u(s)}"></script>`).join('\n')}
<script src="${u('assets/main.js')}"></script>
</body>
</html>`;
}

/** Breadcrumb trail; items are [label, href?] pairs. */
export const breadcrumb = (items) => html`
  <nav aria-label="Breadcrumb" class="text-sm text-muted">
    <ol class="flex flex-wrap items-center gap-1">
      <li><a href="${u('index.html')}" class="hover:text-brand-600">প্রথম পাতা</a></li>
      ${items.map(([label, href]) => `<li class="flex items-center gap-1">${icon('chevron', 'size-3.5')}${href ? `<a href="${href}" class="hover:text-brand-600">${label}</a>` : `<span class="text-ink" aria-current="page">${label}</span>`}</li>`)}
    </ol>
  </nav>`;

/** Hero band used on static info pages. */
export const pageHero = (title, subtitle = '', crumbs = [[title]]) => html`
  <section class="border-b border-line bg-paper">
    <div class="container py-8 md:py-12">
      ${breadcrumb(crumbs)}
      <h1 class="mt-3 font-headline text-3xl font-bold md:text-4xl">${title}</h1>
      ${subtitle ? `<p class="mt-2 max-w-2xl text-ink/70">${subtitle}</p>` : ''}
    </div>
  </section>`;
