import { u, bn, img, html } from '../lib.mjs';
import { articles, byCategory, cat, videos, galleries, divisions, trending } from '../data.mjs';
import {
  layout, cardLead, cardStack, cardRow, cardText, cardOverlay, cardOpinion, cardVideo, cardGallery,
  sectionTitle, ad, tabsLatestPopular, catUrl, articleUrl, icon,
} from '../components.mjs';

const pick = (...ids) => ids.map((id) => articles.find((a) => a.id === id));

/** Lead story with excerpt + a list of smaller stories for one category. */
const categoryBlock = (slug, { count = 4 } = {}) => {
  const [first, ...rest] = byCategory(slug);
  return html`
  <section>
    ${sectionTitle(cat(slug).name, catUrl(slug))}
    <div class="grid gap-6 md:grid-cols-2">
      ${cardStack(first, { excerpt: true, size: 'text-xl' })}
      <div class="space-y-4 divide-y divide-line [&>*:not(:first-child)]:pt-4">
        ${rest.slice(0, count - 1).map((a) => cardRow(a))}
      </div>
    </div>
  </section>`;
};

/** Compact column used for the three-up category rows. */
const categoryColumn = (slug) => {
  const [first, ...rest] = byCategory(slug);
  return html`
  <section>
    ${sectionTitle(cat(slug).name, catUrl(slug))}
    ${cardStack(first)}
    <ul class="mt-3 divide-y divide-line border-t border-line">
      ${rest.slice(0, 3).map((a) => `<li class="py-3">${cardText(a)}</li>`)}
    </ul>
  </section>`;
};

const poll = () => html`
  <section class="rounded border border-line bg-white p-5" data-poll>
    <h2 class="flex items-center gap-2 text-lg font-bold"><span class="h-5 w-1.5 rounded-sm bg-brand-600"></span>অনলাইন জরিপ</h2>
    <p class="mt-3 font-headline font-semibold leading-snug">রাজধানীতে মেট্রোরেলের নতুন রুট যানজট কমাতে কার্যকর হবে বলে মনে করেন কি?</p>
    <form class="mt-4 space-y-2" data-poll-form>
      ${[['yes', 'হ্যাঁ', 64], ['no', 'না', 22], ['unsure', 'মন্তব্য নেই', 14]].map(([v, label, pct]) => `
      <label class="relative flex cursor-pointer items-center gap-3 overflow-hidden rounded border border-line px-3 py-2.5 hover:border-brand-600 has-[:checked]:border-brand-600">
        <span class="absolute inset-y-0 left-0 w-0 bg-brand-50 transition-all duration-700" data-bar style="--pct:${pct}%"></span>
        <input type="radio" name="vote" value="${v}" class="relative accent-brand-600" required>
        <span class="relative flex-1 text-sm font-medium">${label}</span>
        <span class="relative hidden text-sm font-semibold text-brand-700" data-pct>${bn(pct)}%</span>
      </label>`)}
      <button class="btn mt-2 w-full">ভোট দিন</button>
    </form>
    <p class="mt-3 text-xs text-muted">মোট ভোট: ${bn('12,480')}</p>
  </section>`;

const myAreaWidget = () => html`
  <section class="rounded bg-gradient-to-br from-brand-600 to-brand-900 p-6 text-white">
    <div class="flex items-center gap-2 text-lg font-bold">${icon('pin')}আমার এলাকার খবর</div>
    <p class="mt-1 text-sm text-white/75">বিভাগ ও জেলা বেছে নিন, দেখুন আপনার এলাকার সর্বশেষ খবর।</p>
    <form action="${u('my-area.html')}" class="mt-4 grid gap-3 sm:grid-cols-[1fr_1fr_auto]" data-area-form>
      <label class="sr-only" for="home-division">বিভাগ</label>
      <select id="home-division" name="division" class="rounded border-0 bg-white px-3 py-2.5 text-sm text-ink" data-division>
        <option value="">বিভাগ নির্বাচন করুন</option>
        ${Object.keys(divisions).map((d) => `<option>${d}</option>`)}
      </select>
      <label class="sr-only" for="home-district">জেলা</label>
      <select id="home-district" name="district" class="rounded border-0 bg-white px-3 py-2.5 text-sm text-ink" data-district disabled>
        <option value="">জেলা নির্বাচন করুন</option>
      </select>
      <button class="rounded bg-ink px-5 py-2.5 text-sm font-semibold hover:bg-black">দেখুন</button>
    </form>
  </section>`;

export function homePage() {
  const [lead, ...top] = pick(2, 26, 45, 7);
  const row = pick(15, 16, 11, 41);
  const [heroVideo, ...moreVideos] = videos;

  const body = html`
  <div class="container space-y-12 py-6">
    <div class="hidden md:block">${ad('বিজ্ঞাপন ৯৭০×৯০', 'h-[90px]')}</div>

    <section class="grid gap-6 lg:grid-cols-12" aria-label="প্রধান খবর">
      <div class="lg:col-span-6">${cardLead(lead)}</div>
      <div class="space-y-5 divide-y divide-line sm:grid sm:grid-cols-3 sm:gap-5 sm:space-y-0 sm:divide-y-0 lg:col-span-3 lg:block lg:space-y-5 lg:divide-y [&>*:not(:first-child)]:pt-5 sm:[&>*:not(:first-child)]:pt-0 lg:[&>*:not(:first-child)]:pt-5">
        ${top.map((a) => cardStack(a, { size: 'text-base' }))}
      </div>
      <div class="lg:col-span-3">${tabsLatestPopular(6)}</div>
    </section>

    <section class="grid gap-6 border-t border-line pt-6 sm:grid-cols-2 lg:grid-cols-4" aria-label="আরও খবর">
      ${row.map((a) => cardStack(a, { size: 'text-base' }))}
    </section>

    <section class="flex flex-wrap items-center gap-2 rounded bg-paper px-4 py-3 text-sm" aria-label="আলোচিত বিষয়">
      <span class="font-semibold text-brand-600">আলোচিত:</span>
      ${trending.map((t) => `<a href="${u('search.html')}?q=${encodeURIComponent(t)}" class="rounded-full bg-white px-3 py-1 shadow-sm hover:text-brand-600">#${t}</a>`)}
    </section>

    <div class="grid gap-10 lg:grid-cols-[1fr_300px]">
      <div class="space-y-12">
        ${categoryBlock('bangladesh', { count: 5 })}
        ${categoryBlock('politics')}
      </div>
      <aside class="space-y-6">
        ${ad('বিজ্ঞাপন ৩০০×২৫০', 'h-64')}
        ${poll()}
      </aside>
    </div>

    <section class="-mx-4 bg-paper px-4 py-8 sm:mx-0 sm:rounded sm:px-6">
      ${sectionTitle('মতামত', catUrl('opinion'))}
      <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        ${byCategory('opinion').filter((a) => a.author !== 'editorial').map(cardOpinion)}
      </div>
    </section>

    ${categoryBlock('world', { count: 5 })}

    <section>
      ${sectionTitle('খেলা', catUrl('sports'))}
      <div class="grid gap-6 lg:grid-cols-3">
        <div class="lg:col-span-2">${cardLead(byCategory('sports')[0])}</div>
        <div class="space-y-4 divide-y divide-line [&>*:not(:first-child)]:pt-4">
          ${byCategory('sports').slice(1, 5).map((a) => cardRow(a))}
        </div>
      </div>
      <div class="mt-6 grid gap-6 border-t border-line pt-6 sm:grid-cols-2">
        ${byCategory('sports').slice(5).map((a) => cardRow(a, { excerpt: true }))}
      </div>
    </section>
  </div>

  <section class="mt-12 bg-ink py-10 text-white" aria-label="ভিডিও">
    <div class="container">
      <div class="mb-5 flex items-center justify-between border-b border-white/20 pb-2">
        <h2 class="flex items-center gap-2 text-2xl font-bold"><span class="h-5 w-1.5 rounded-sm bg-brand-600"></span><a href="${u('videos.html')}" class="hover:text-brand-400">ভিডিও</a></h2>
        <a href="${u('videos.html')}" class="inline-flex items-center gap-0.5 text-sm text-white/70 hover:text-white">সব ভিডিও ${icon('chevron', 'size-4')}</a>
      </div>
      <div class="grid gap-6 lg:grid-cols-2">
        <article class="group">
          <a href="${u('video/' + heroVideo.id + '.html')}" class="relative block overflow-hidden rounded">
            <img src="${img(heroVideo.image, 1200, 675)}" alt="${heroVideo.title}" class="aspect-video w-full object-cover transition duration-300 group-hover:scale-[1.03]" loading="lazy">
            <span class="absolute inset-0 grid place-items-center"><span class="grid size-16 place-items-center rounded-full bg-brand-600/90 text-white shadow-lg transition group-hover:scale-110">${icon('play', 'size-7 translate-x-0.5')}</span></span>
          </a>
          <h3 class="mt-3 font-headline text-xl font-bold"><a href="${u('video/' + heroVideo.id + '.html')}" class="hover:text-brand-400">${heroVideo.title}</a></h3>
        </article>
        <div class="grid gap-5 sm:grid-cols-2">${moreVideos.slice(0, 4).map((v) => cardVideo(v))}</div>
      </div>
    </div>
  </section>

  <div class="container space-y-12 pt-12">
    <section>
      ${sectionTitle('বিনোদন', catUrl('entertainment'))}
      <div class="grid grid-cols-2 gap-4 lg:grid-cols-4">
        ${byCategory('entertainment').slice(0, 4).map((a) => cardOverlay(a))}
      </div>
    </section>

    ${ad('বিজ্ঞাপন ৯৭০×৯০', 'h-[90px]')}

    <div class="grid gap-10 md:grid-cols-3">
      ${categoryColumn('business')}
      ${categoryColumn('technology')}
      ${categoryColumn('education')}
    </div>

    <section>
      ${sectionTitle('ছবি', u('photos.html'))}
      <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        ${galleries.slice(0, 3).map(cardGallery)}
      </div>
    </section>

    ${myAreaWidget()}

    <div class="grid gap-10 md:grid-cols-3">
      ${categoryColumn('lifestyle')}
      ${categoryColumn('health')}
      ${categoryColumn('jobs')}
    </div>
  </div>
  <script>window.DIVISIONS = ${JSON.stringify(divisions)};</script>`;

  return layout({ active: 'home', body, showTicker: true });
}
