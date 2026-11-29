import { bn, img, html, stamp } from '../lib.mjs';
import { articles, categories, byCategory, cat, latest, authors, allTags } from '../data.mjs';
import {
  layout, cardLead, cardStack, cardWide, cardOpinion, sidebar, breadcrumb, catUrl, articleUrl, authorUrl,
  tagUrl, avatar, icon, ad, socials,
} from '../components.mjs';

/** A list of wide cards; items beyond `visible` are revealed by the "load more" button. */
export const loadMoreList = (items, visible = 8) => html`
  <div data-load-more-list>
    ${items.map((a, i) => `<div ${i >= visible ? 'hidden data-more' : ''}>${cardWide(a)}</div>`)}
  </div>
  ${items.length > visible ? `<div class="mt-6 text-center"><button type="button" class="btn-outline min-w-48" data-load-more>আরও খবর ${icon('down', 'size-4')}</button></div>` : ''}`;

const subNav = (c) => html`
  <div class="no-scrollbar -mx-4 mt-4 flex gap-2 overflow-x-auto px-4 text-sm sm:mx-0 sm:flex-wrap sm:px-0">
    <a href="${catUrl(c.slug)}" class="shrink-0 rounded-full bg-ink px-4 py-1.5 font-medium text-white">সব</a>
    ${c.subs.map((s) => `<a href="${catUrl(c.slug)}" class="shrink-0 rounded-full border border-line bg-white px-4 py-1.5 hover:border-brand-600 hover:text-brand-600">${s}</a>`)}
  </div>`;

const categoryHeader = (c) => html`
  <section class="border-b border-line bg-paper">
    <div class="container py-6 md:py-8">
      ${breadcrumb([[c.name]])}
      <h1 class="mt-2 font-headline text-3xl font-bold md:text-4xl">${c.name}</h1>
      ${subNav(c)}
    </div>
  </section>`;

/** Fill a category list with other recent stories so the demo list looks full. */
const withFiller = (items, total = 14) =>
  [...items, ...latest().filter((a) => !items.includes(a))].slice(0, total);

export function categoryPage(c) {
  if (c.slug === 'opinion') return opinionPage(c);
  const items = withFiller(byCategory(c.slug));
  const [lead, s1, s2, ...rest] = items;
  const body = html`
  ${categoryHeader(c)}
  <div class="container py-8">
    <section class="grid gap-6 lg:grid-cols-3">
      <div class="lg:col-span-2">${cardLead(lead)}</div>
      <div class="grid gap-6 sm:grid-cols-2 lg:grid-cols-1">${cardStack(s1, { size: 'text-lg' })}${cardStack(s2, { size: 'text-lg' })}</div>
    </section>
    <div class="mt-8">${ad('বিজ্ঞাপন ৯৭০×৯০', 'h-[90px]')}</div>
    <div class="mt-8 grid gap-10 lg:grid-cols-[1fr_320px]">
      <section aria-label="${c.name} — আরও খবর">
        <h2 class="border-b-2 border-ink pb-2 text-xl font-bold">${c.name} — আরও খবর</h2>
        ${loadMoreList(rest)}
      </section>
      ${sidebar()}
    </div>
  </div>`;
  return layout({ title: c.name, description: `${c.name} বিভাগের সর্বশেষ খবর`, active: c.slug, body });
}

function opinionPage(c) {
  const items = byCategory('opinion');
  const editorial = items.find((a) => a.author === 'editorial');
  const columns = items.filter((a) => a !== editorial);
  const columnists = authors.filter((a) => a.columnist);
  const body = html`
  ${categoryHeader(c)}
  <div class="container py-8">
    <section class="grid gap-8 lg:grid-cols-[1.4fr_1fr]">
      <article class="rounded border-t-4 border-brand-600 bg-paper p-6 md:p-8">
        <span class="text-sm font-semibold uppercase tracking-wider text-brand-600">সম্পাদকীয়</span>
        <h2 class="mt-2 font-headline text-3xl font-bold leading-snug"><a href="${articleUrl(editorial)}" class="hover:text-brand-600">${editorial.title}</a></h2>
        <p class="mt-3 font-serif text-lg leading-relaxed text-ink/80">${editorial.excerpt}</p>
        <a href="${articleUrl(editorial)}" class="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand-600 hover:underline">পুরো লেখা পড়ুন ${icon('chevron', 'size-4')}</a>
      </article>
      <div>
        <h2 class="mb-3 border-b-2 border-ink pb-2 text-xl font-bold">কলাম লেখক</h2>
        <ul class="grid grid-cols-2 gap-4">
          ${columnists.map((w) => `
          <li><a href="${authorUrl(w.id)}" class="flex items-center gap-3 rounded p-2 hover:bg-paper">${avatar(w.id, 'size-12')}<span><span class="block text-sm font-semibold">${w.name}</span><span class="block text-xs text-muted">${w.role}</span></span></a></li>`)}
        </ul>
      </div>
    </section>
    <section class="mt-10">
      <h2 class="mb-4 border-b-2 border-ink pb-2 text-xl font-bold">কলাম</h2>
      <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">${columns.map(cardOpinion)}</div>
    </section>
    <div class="mt-10 grid gap-10 lg:grid-cols-[1fr_320px]">
      <section>
        <h2 class="border-b-2 border-ink pb-2 text-xl font-bold">আরও মতামত</h2>
        ${loadMoreList(withFiller(columns, 10))}
      </section>
      ${sidebar()}
    </div>
  </div>`;
  return layout({ title: c.name, description: 'সম্পাদকীয়, কলাম ও বিশ্লেষণ', active: c.slug, body });
}

export function latestPage() {
  const items = latest();
  const body = html`
  <section class="border-b border-line bg-paper">
    <div class="container py-6 md:py-8">
      ${breadcrumb([['সর্বশেষ']])}
      <h1 class="mt-2 font-headline text-3xl font-bold md:text-4xl">সর্বশেষ খবর</h1>
      <div class="no-scrollbar -mx-4 mt-4 flex gap-2 overflow-x-auto px-4 text-sm sm:mx-0 sm:flex-wrap sm:px-0" data-filter-group>
        <button type="button" class="shrink-0 rounded-full border border-line bg-white px-4 py-1.5 aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:text-white" aria-pressed="true" data-filter="">সব</button>
        ${categories.map((c) => `<button type="button" class="shrink-0 rounded-full border border-line bg-white px-4 py-1.5 hover:border-brand-600 aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:text-white" aria-pressed="false" data-filter="${c.slug}">${c.name}</button>`)}
      </div>
    </div>
  </section>
  <div class="container grid gap-10 py-8 lg:grid-cols-[1fr_320px]">
    <ol class="relative border-s-2 border-line" data-filter-list>
      ${items.map((a) => `
      <li class="relative ms-5 border-b border-line py-4" data-category="${a.category}">
        <span class="absolute -start-[1.72rem] top-6 size-3 rounded-full border-2 border-white bg-brand-600 ring-2 ring-brand-100"></span>
        <div class="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs">
          <time class="font-semibold text-ink">${stamp(a.minutes)}</time>
          <a href="${catUrl(a.category)}" class="font-semibold text-brand-600 hover:underline">${cat(a.category).name}</a>
        </div>
        <div class="mt-1.5 flex gap-4">
          <div class="min-w-0 flex-1">
            <h2 class="font-headline text-lg font-semibold leading-snug"><a href="${articleUrl(a)}" class="hover:text-brand-600">${a.title}</a></h2>
            <p class="mt-1 line-clamp-2 text-sm text-ink/70">${a.excerpt}</p>
          </div>
          <a href="${articleUrl(a)}" class="hidden w-36 shrink-0 overflow-hidden rounded sm:block"><img src="${img(a.image, 320, 200)}" alt="" loading="lazy" class="aspect-[16/10] w-full object-cover"></a>
        </div>
      </li>`)}
    </ol>
    ${sidebar()}
  </div>`;
  return layout({ title: 'সর্বশেষ', description: 'মিনিটে মিনিটে সর্বশেষ খবর', active: 'latest', body });
}

export function topicPage(tag) {
  const items = articles.filter((a) => a.tags.includes(tag));
  const related = allTags().filter((t) => t !== tag).slice(0, 12);
  const body = html`
  <section class="border-b border-line bg-paper">
    <div class="container py-6 md:py-10">
      ${breadcrumb([['বিষয়'], [tag]])}
      <p class="mt-3 text-sm font-semibold text-brand-600">বিষয়</p>
      <h1 class="font-headline text-3xl font-bold md:text-4xl">#${tag}</h1>
      <p class="mt-2 text-sm text-muted">${bn(items.length)}টি প্রতিবেদন</p>
    </div>
  </section>
  <div class="container grid gap-10 py-8 lg:grid-cols-[1fr_320px]">
    <section>${loadMoreList(items)}</section>
    ${sidebar({ extra: `
      <div class="rounded border border-line p-4">
        <h2 class="mb-3 font-bold">আরও বিষয়</h2>
        <div class="flex flex-wrap gap-2 text-sm">${related.map((t) => `<a href="${tagUrl(t)}" class="rounded-full bg-paper px-3 py-1 hover:bg-brand-50 hover:text-brand-700">#${t}</a>`).join('')}</div>
      </div>` })}
  </div>`;
  return layout({ title: tag, description: `${tag} বিষয়ক সব খবর`, body });
}

export function authorPage(w) {
  const items = articles.filter((a) => a.author === w.id).sort((a, b) => a.minutes - b.minutes);
  const body = html`
  <section class="border-b border-line bg-paper">
    <div class="container py-8 md:py-12">
      ${breadcrumb([['লেখক'], [w.name]])}
      <div class="mt-5 flex flex-col items-start gap-5 sm:flex-row sm:items-center">
        ${avatar(w.id, 'size-24 text-3xl ring-4 ring-white shadow')}
        <div class="flex-1">
          <h1 class="font-headline text-3xl font-bold">${w.name}</h1>
          <p class="text-brand-600">${w.role}</p>
          <p class="mt-2 max-w-2xl text-ink/75">${w.bio}</p>
        </div>
        <div class="text-ink/70">${socials()}</div>
      </div>
      <dl class="mt-6 flex gap-8 text-sm">
        <div><dt class="text-muted">প্রকাশিত লেখা</dt><dd class="text-2xl font-bold">${bn(items.length)}</dd></div>
        <div><dt class="text-muted">সর্বশেষ</dt><dd class="text-2xl font-bold">${items[0] ? stamp(items[0].minutes).split(',')[0] : '—'}</dd></div>
      </dl>
    </div>
  </section>
  <div class="container grid gap-10 py-8 lg:grid-cols-[1fr_320px]">
    <section>
      <h2 class="border-b-2 border-ink pb-2 text-xl font-bold">${w.name}-এর লেখা</h2>
      ${items.length ? loadMoreList(items) : '<p class="py-10 text-center text-muted">এখনো কোনো লেখা প্রকাশিত হয়নি।</p>'}
    </section>
    ${sidebar()}
  </div>`;
  return layout({ title: w.name, description: w.bio, body });
}

