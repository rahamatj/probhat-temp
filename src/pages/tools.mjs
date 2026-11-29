import { u, bn, esc, img, html, stamp } from '../lib.mjs';
import { site, categories, byCategory, cat, latest, divisions, trending, bodyParagraphs } from '../data.mjs';
import { layout, cardWide, sidebar, pageHero, articleUrl, icon, logo } from '../components.mjs';
import { loadMoreList } from './listing.mjs';

export function searchPage() {
  const body = html`
  <section class="border-b border-line bg-paper">
    <div class="container py-8 md:py-12">
      <h1 class="font-headline text-3xl font-bold">খুঁজুন</h1>
      <form class="mt-4 grid gap-3 md:grid-cols-[1fr_200px_auto]" role="search" data-search-form>
        <label class="flex items-center gap-2 rounded border border-line bg-white px-4 focus-within:border-brand-600">
          ${icon('search', 'size-5 text-muted')}
          <span class="sr-only">শব্দ লিখুন</span>
          <input name="q" type="search" class="min-w-0 flex-1 border-0 bg-transparent py-3 text-lg outline-none" placeholder="শব্দ লিখুন…" autocomplete="off" data-search-input>
        </label>
        <label class="sr-only" for="search-cat">বিভাগ</label>
        <select id="search-cat" name="cat" class="form-input !py-3" data-search-cat>
          <option value="">সব বিভাগ</option>
          ${categories.map((c) => `<option value="${c.slug}">${c.name}</option>`)}
        </select>
        <button class="btn !py-3">খুঁজুন</button>
      </form>
      <div class="mt-4 flex flex-wrap items-center gap-2 text-sm">
        <span class="text-muted">জনপ্রিয় খোঁজ:</span>
        ${trending.map((t) => `<a href="?q=${encodeURIComponent(t)}" class="rounded-full bg-white px-3 py-1 shadow-sm hover:text-brand-600">${t}</a>`)}
      </div>
    </div>
  </section>
  <div class="container grid gap-10 py-8 lg:grid-cols-[1fr_320px]">
    <section aria-live="polite">
      <p class="border-b border-line pb-3 text-sm text-muted" data-search-summary>খোঁজার জন্য ওপরে শব্দ লিখুন।</p>
      <div data-search-results></div>
      <div class="hidden py-16 text-center" data-search-empty>
        <div class="mx-auto grid size-16 place-items-center rounded-full bg-paper text-muted">${icon('search', 'size-7')}</div>
        <p class="mt-4 text-lg font-semibold">কোনো ফল পাওয়া যায়নি</p>
        <p class="mt-1 text-sm text-muted">অন্য কোনো শব্দ দিয়ে আবার চেষ্টা করুন।</p>
      </div>
    </section>
    ${sidebar()}
  </div>`;
  return layout({ title: 'খুঁজুন', body, scripts: ['assets/search-index.js'] });
}

export function archivePage() {
  const body = html`
  ${pageHero('আর্কাইভ', 'তারিখ ও বিভাগ বেছে নিয়ে পুরোনো খবর খুঁজে দেখুন।')}
  <div class="container grid gap-10 py-8 lg:grid-cols-[1fr_320px]">
    <section>
      <form class="grid gap-3 rounded border border-line bg-paper p-4 sm:grid-cols-[1fr_1fr_auto]" data-archive-form>
        <label class="text-sm font-medium">তারিখ
          <input type="date" name="date" value="2026-10-21" max="2026-10-22" class="form-input mt-1">
        </label>
        <label class="text-sm font-medium">বিভাগ
          <select name="cat" class="form-input mt-1">
            <option value="">সব বিভাগ</option>
            ${categories.map((c) => `<option value="${c.slug}">${c.name}</option>`)}
          </select>
        </label>
        <button class="btn self-end">দেখুন</button>
      </form>
      <h2 class="mt-8 border-b-2 border-ink pb-2 text-xl font-bold" data-archive-title>২১ অক্টোবর ২০২৬-এর খবর</h2>
      <div data-filter-list>
        ${latest().map((a) => `<div data-category="${a.category}">${cardWide(a)}</div>`)}
      </div>
      <p class="hidden py-10 text-center text-muted" data-archive-empty>এই বিভাগে ওই দিনের কোনো খবর নেই।</p>
    </section>
    ${sidebar()}
  </div>`;
  return layout({ title: 'আর্কাইভ', body });
}

export function myAreaPage() {
  const items = [...byCategory('bangladesh'), ...latest().filter((a) => a.category !== 'bangladesh')].slice(0, 12);
  const body = html`
  ${pageHero('আমার এলাকা', 'আপনার বিভাগ ও জেলার খবর এক জায়গায়।')}
  <div class="container py-8">
    <form class="grid gap-3 rounded bg-gradient-to-br from-brand-600 to-brand-900 p-5 text-white sm:grid-cols-[1fr_1fr_auto]" data-area-form data-area-page>
      <label class="text-sm font-medium">বিভাগ
        <select name="division" class="form-input mt-1 text-ink" data-division>
          <option value="">বিভাগ নির্বাচন করুন</option>
          ${Object.keys(divisions).map((d) => `<option>${d}</option>`)}
        </select>
      </label>
      <label class="text-sm font-medium">জেলা
        <select name="district" class="form-input mt-1 text-ink" data-district disabled>
          <option value="">জেলা নির্বাচন করুন</option>
        </select>
      </label>
      <button class="self-end rounded bg-ink px-6 py-2.5 font-semibold hover:bg-black">দেখুন</button>
    </form>

    <section class="mt-8">
      <h2 class="mb-3 text-lg font-bold">বিভাগ অনুযায়ী</h2>
      <div class="grid grid-cols-2 gap-3 sm:grid-cols-4">
        ${Object.entries(divisions).map(([d, ds]) => `
        <button type="button" class="rounded border border-line p-4 text-left transition hover:border-brand-600 hover:shadow-sm" data-pick-division="${d}">
          <span class="block text-lg font-bold">${d}</span>
          <span class="text-xs text-muted">${bn(ds.length)}টি জেলা</span>
        </button>`)}
      </div>
    </section>

    <div class="mt-10 grid gap-10 lg:grid-cols-[1fr_320px]">
      <section>
        <h2 class="border-b-2 border-ink pb-2 text-xl font-bold" data-area-title>সারা দেশের খবর</h2>
        ${loadMoreList(items)}
      </section>
      ${sidebar()}
    </div>
  </div>
  <script>window.DIVISIONS = ${JSON.stringify(divisions)};</script>`;
  return layout({ title: 'আমার এলাকা', body });
}

/** A mock printed newspaper page rendered in HTML. */
const paperPage = (n, section, slugs, active) => {
  const items = slugs.flatMap((s) => byCategory(s)).slice(0, 5);
  const [lead, second, ...rest] = items;
  const para = (i) => bodyParagraphs[i % bodyParagraphs.length];
  return html`
  <div class="mx-auto w-full max-w-3xl overflow-hidden bg-[#fbfaf6] p-[3%] font-serif text-[clamp(7px,1.25vw,11px)] leading-snug text-ink shadow-xl ring-1 ring-black/10 ${active ? '' : 'hidden'}" data-paper-page="${n}">
    ${n === 1 ? `
    <div class="border-b-4 border-double border-ink pb-[2%] text-center">
      <div class="font-logo text-[4.5em] leading-none">${site.name}</div>
      <div class="mt-[1%] flex justify-between border-t border-ink pt-[0.6%] text-[0.9em]"><span>ঢাকা, বৃহস্পতিবার</span><span>২২ অক্টোবর ২০২৬</span><span>মূল্য: ১৫ টাকা</span></div>
    </div>` : `
    <div class="flex items-end justify-between border-b-2 border-ink pb-[1%]"><span class="font-sans text-[2.2em] font-bold">${section}</span><span class="text-[0.9em]">${site.name} · ২২ অক্টোবর ২০২৬ · পৃষ্ঠা ${bn(n)}</span></div>`}
    <div class="mt-[2%] grid grid-cols-3 gap-[2%]">
      <div class="col-span-2">
        <h3 class="font-sans text-[2.6em] font-bold leading-tight">${lead.title}</h3>
        <img src="${img(lead.image, 600, 340)}" alt="" loading="lazy" class="mt-[2%] aspect-video w-full object-cover grayscale-[30%]">
        <p class="mt-[2%] columns-2 gap-[3%] text-justify">${lead.excerpt} ${para(0)} ${para(1)}</p>
      </div>
      <div class="border-s border-ink/30 ps-[5%]">
        <h3 class="font-sans text-[1.6em] font-bold leading-tight">${second.title}</h3>
        <p class="mt-[3%] text-justify">${second.excerpt} ${para(2)}</p>
        <div class="mt-[6%] grid h-[18em] place-items-center border border-dashed border-ink/40 text-center text-[0.9em] text-ink/50">বিজ্ঞাপন</div>
      </div>
    </div>
    <div class="mt-[2%] grid grid-cols-3 gap-[2%] border-t border-ink pt-[2%]">
      ${rest.slice(0, 3).map((a, i) => `<div><h4 class="font-sans text-[1.35em] font-bold leading-tight">${a.title}</h4><p class="mt-[3%] text-justify">${a.excerpt} ${para(i + 3)}</p></div>`).join('')}
    </div>
  </div>`;
};

export function epaperPage() {
  const pages = [
    ['প্রথম পাতা', ['bangladesh', 'politics']],
    ['শেষ পাতা', ['sports', 'entertainment']],
    ['দেশ', ['bangladesh', 'education']],
    ['বিশ্ব', ['world']],
    ['বাণিজ্য', ['business', 'jobs']],
    ['খেলা', ['sports']],
    ['বিনোদন', ['entertainment', 'lifestyle']],
    ['মতামত', ['opinion']],
  ];
  const body = html`
  <section class="border-b border-line bg-paper">
    <div class="container flex flex-col gap-4 py-5 md:flex-row md:items-end md:justify-between">
      <div>
        <h1 class="flex items-center gap-2 font-headline text-3xl font-bold">${icon('newspaper', 'size-8 text-brand-600')}ই-পেপার</h1>
        <p class="mt-1 text-sm text-muted">ছাপা পত্রিকার হুবহু অনলাইন সংস্করণ</p>
      </div>
      <form class="flex flex-wrap items-end gap-3" data-epaper-form>
        <label class="text-sm font-medium">তারিখ<input type="date" value="2026-10-22" max="2026-10-22" class="form-input mt-1 !py-2"></label>
        <label class="text-sm font-medium">সংস্করণ
          <select class="form-input mt-1 !py-2"><option>ঢাকা</option><option>চট্টগ্রাম</option><option>রাজশাহী</option><option>খুলনা</option><option>সিলেট</option></select>
        </label>
      </form>
    </div>
  </section>
  <div class="container grid gap-6 py-6 lg:grid-cols-[140px_1fr]" data-epaper>
    <nav aria-label="পৃষ্ঠা" class="no-scrollbar -mx-4 flex gap-3 overflow-x-auto px-4 lg:mx-0 lg:block lg:space-y-3 lg:overflow-visible lg:px-0">
      ${pages.map(([name], i) => `
      <button type="button" class="group w-24 shrink-0 text-left lg:w-full" data-paper-thumb="${i + 1}" aria-current="${i === 0 ? 'page' : 'false'}">
        <span class="block aspect-[1/1.45] overflow-hidden rounded-sm border-2 border-line bg-[#fbfaf6] p-1.5 group-hover:border-brand-400 group-aria-[current=page]:border-brand-600">
          <span class="block h-2 w-3/4 bg-ink/70"></span><span class="mt-1 block h-8 bg-ink/15"></span>
          <span class="mt-1 grid grid-cols-3 gap-0.5"><span class="h-10 bg-ink/10"></span><span class="h-10 bg-ink/10"></span><span class="h-10 bg-ink/10"></span></span>
        </span>
        <span class="mt-1 block text-xs"><span class="font-semibold">${bn(i + 1)}</span> · ${name}</span>
      </button>`)}
    </nav>
    <div>
      <div class="mb-4 flex items-center justify-between gap-3">
        <button type="button" class="btn-outline !px-3 !py-2" data-paper-prev aria-label="আগের পৃষ্ঠা">${icon('chevronLeft', 'size-4')}<span class="hidden sm:inline">আগের পৃষ্ঠা</span></button>
        <span class="text-sm font-semibold" data-paper-label>পৃষ্ঠা ১ / ${bn(pages.length)}</span>
        <button type="button" class="btn-outline !px-3 !py-2" data-paper-next aria-label="পরের পৃষ্ঠা"><span class="hidden sm:inline">পরের পৃষ্ঠা</span>${icon('chevron', 'size-4')}</button>
      </div>
      <div class="rounded bg-neutral-200 p-3 sm:p-6">
        ${pages.map(([name, slugs], i) => paperPage(i + 1, name, slugs, i === 0))}
      </div>
    </div>
  </div>`;
  return layout({ title: 'ই-পেপার', body });
}
