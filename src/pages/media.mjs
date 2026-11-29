import { u, bn, esc, img, html, ago, stamp } from '../lib.mjs';
import { videos, galleries } from '../data.mjs';
import { layout, cardVideo, cardGallery, breadcrumb, videoUrl, galleryUrl, icon, ad } from '../components.mjs';

// Sample clip so the player works out of the box. Replace with your own video URLs or embeds.
const SAMPLE_VIDEO = 'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4';

export function videosPage() {
  const [hero, ...rest] = videos;
  const cats = [...new Set(videos.map((v) => v.category))];
  const body = html`
  <section class="bg-ink text-white">
    <div class="container py-8">
      <div class="[&_a:hover]:text-white [&_nav]:text-white/60 [&_span[aria-current]]:text-white">${breadcrumb([['ভিডিও']])}</div>
      <h1 class="mt-2 font-headline text-3xl font-bold md:text-4xl">ভিডিও</h1>
      <div class="mt-6 grid gap-8 lg:grid-cols-[1.6fr_1fr]">
        <article class="group">
          <a href="${videoUrl(hero)}" class="relative block overflow-hidden rounded">
            <img src="${img(hero.image, 1200, 675)}" alt="${esc(hero.title)}" class="aspect-video w-full object-cover transition duration-300 group-hover:scale-[1.03]">
            <span class="absolute inset-0 grid place-items-center bg-black/20"><span class="grid size-20 place-items-center rounded-full bg-brand-600/90 shadow-xl transition group-hover:scale-110">${icon('play', 'size-9 translate-x-0.5')}</span></span>
            <span class="absolute bottom-3 left-3 rounded bg-black/75 px-2 py-1 text-xs">${hero.duration}</span>
          </a>
          <h2 class="mt-4 font-headline text-2xl font-bold"><a href="${videoUrl(hero)}" class="hover:text-brand-400">${hero.title}</a></h2>
          <p class="mt-1 text-sm text-white/60">${hero.category} · ${ago(hero.minutes)}</p>
        </article>
        <ul class="space-y-4">
          ${rest.slice(0, 4).map((v) => `
          <li class="group flex gap-3">
            <a href="${videoUrl(v)}" class="relative block w-40 shrink-0 overflow-hidden rounded"><img src="${img(v.image, 320, 180)}" alt="" loading="lazy" class="aspect-video w-full object-cover"><span class="absolute bottom-1 left-1 inline-flex items-center gap-0.5 rounded bg-black/75 px-1.5 py-0.5 text-[11px]">${icon('play', 'size-3')}${v.duration}</span></a>
            <div><h3 class="font-headline font-semibold leading-snug"><a href="${videoUrl(v)}" class="hover:text-brand-400">${v.title}</a></h3><p class="mt-1 text-xs text-white/60">${v.category}</p></div>
          </li>`)}
        </ul>
      </div>
    </div>
  </section>
  <div class="container py-10">
    <div class="no-scrollbar -mx-4 mb-6 flex gap-2 overflow-x-auto px-4 text-sm sm:mx-0 sm:px-0" data-filter-group>
      <button type="button" class="shrink-0 rounded-full border border-line px-4 py-1.5 aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:text-white" aria-pressed="true" data-filter="">সব ভিডিও</button>
      ${cats.map((c) => `<button type="button" class="shrink-0 rounded-full border border-line px-4 py-1.5 hover:border-brand-600 aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:text-white" aria-pressed="false" data-filter="${c}">${c}</button>`)}
    </div>
    <div class="grid gap-6 sm:grid-cols-2 lg:grid-cols-4" data-filter-list>
      ${[...videos, ...videos.slice(0, 4)].map((v) => `<div data-category="${v.category}">${cardVideo(v, { dark: false })}</div>`)}
    </div>
  </div>`;
  return layout({ title: 'ভিডিও', description: 'খবর, খেলা, বিনোদন ও জীবনযাপনের ভিডিও', active: 'videos', body });
}

export function videoPage(v) {
  const others = videos.filter((x) => x.id !== v.id);
  const body = html`
  <section class="bg-ink text-white">
    <div class="container py-6">
      <div class="[&_a:hover]:text-white [&_nav]:text-white/60 [&_span[aria-current]]:text-white">${breadcrumb([['ভিডিও', u('videos.html')], [v.category]])}</div>
      <div class="mt-4 grid gap-8 lg:grid-cols-[minmax(0,1fr)_340px]">
        <div>
          <video class="aspect-video w-full rounded bg-black" controls preload="none" poster="${img(v.image, 1280, 720)}">
            <source src="${SAMPLE_VIDEO}" type="video/mp4">
            আপনার ব্রাউজার ভিডিও সমর্থন করে না।
          </video>
          <p class="mt-4 text-sm font-semibold text-brand-400">${v.category}</p>
          <h1 class="mt-1 font-headline text-2xl font-bold leading-snug md:text-3xl">${v.title}</h1>
          <div class="mt-3 flex flex-wrap items-center gap-4 text-sm text-white/60">
            <span class="inline-flex items-center gap-1">${icon('clock', 'size-4')}${stamp(v.minutes)}</span>
            <span class="inline-flex items-center gap-1">${icon('eye', 'size-4')}${bn((v.id * 7349) % 90000 + 4000)} বার দেখা হয়েছে</span>
          </div>
          <p class="mt-4 max-w-3xl leading-relaxed text-white/80">${v.title}—এ নিয়ে দৈনিক প্রভাতের এই ভিডিও প্রতিবেদন। মাঠপর্যায় থেকে সংগ্রহ করা তথ্য, সংশ্লিষ্ট ব্যক্তিদের বক্তব্য এবং বিশেষজ্ঞদের বিশ্লেষণ তুলে ধরা হয়েছে।</p>
        </div>
        <aside>
          <h2 class="mb-3 font-bold">পরবর্তী ভিডিও</h2>
          <ul class="space-y-3">
            ${others.slice(0, 6).map((x) => `
            <li class="group flex gap-3">
              <a href="${videoUrl(x)}" class="relative block w-36 shrink-0 overflow-hidden rounded"><img src="${img(x.image, 320, 180)}" alt="" loading="lazy" class="aspect-video w-full object-cover"><span class="absolute bottom-1 left-1 rounded bg-black/75 px-1.5 py-0.5 text-[11px]">${x.duration}</span></a>
              <h3 class="font-headline text-sm font-semibold leading-snug"><a href="${videoUrl(x)}" class="hover:text-brand-400">${x.title}</a></h3>
            </li>`)}
          </ul>
        </aside>
      </div>
    </div>
  </section>
  <div class="container py-10">
    <h2 class="mb-4 border-b-2 border-ink pb-2 text-xl font-bold">আরও ভিডিও</h2>
    <div class="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">${others.slice(0, 4).map((x) => cardVideo(x, { dark: false }))}</div>
  </div>`;
  return layout({ title: v.title, description: v.title, active: 'videos', body });
}

export function photosPage() {
  const [hero, ...rest] = galleries;
  const body = html`
  <section class="border-b border-line bg-paper">
    <div class="container py-6 md:py-8">
      ${breadcrumb([['ছবি']])}
      <h1 class="mt-2 font-headline text-3xl font-bold md:text-4xl">ছবি</h1>
      <p class="mt-1 text-muted">আলোকচিত্রীদের ক্যামেরায় দেশ ও মানুষ</p>
    </div>
  </section>
  <div class="container py-8">
    <article class="group relative overflow-hidden rounded">
      <img src="${img(hero.image, 1600, 800)}" alt="${esc(hero.title)}" class="aspect-[4/3] w-full object-cover transition duration-500 group-hover:scale-[1.02] md:aspect-[2/1]">
      <div class="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent"></div>
      <div class="absolute inset-x-0 bottom-0 p-5 md:p-8">
        <span class="inline-flex items-center gap-1 rounded bg-brand-600 px-2 py-1 text-xs font-semibold text-white">${icon('camera', 'size-3.5')}${bn(hero.count)}টি ছবি</span>
        <h2 class="mt-2 font-headline text-2xl font-bold text-white md:text-4xl"><a href="${galleryUrl(hero)}" class="after:absolute after:inset-0 hover:underline">${hero.title}</a></h2>
        <p class="mt-1 text-sm text-white/70">${ago(hero.minutes)}</p>
      </div>
    </article>
    <div class="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">${[...rest, ...galleries.slice(0, 4)].map(cardGallery)}</div>
    <div class="mt-10">${ad('বিজ্ঞাপন ৯৭০×৯০', 'h-[90px]')}</div>
  </div>`;
  return layout({ title: 'ছবি', description: 'ফটো গ্যালারি', active: 'photos', body });
}

export function galleryPage(g) {
  const photos = Array.from({ length: g.count }, (_, i) => ({
    src: img(`${g.image}-${i}`, 1600, 1067),
    thumb: img(`${g.image}-${i}`, 600, 400),
    caption: `${g.title} — ছবি ${bn(i + 1)}। ছবি: দৈনিক প্রভাত`,
  }));
  const body = html`
  <div class="container py-6">
    ${breadcrumb([['ছবি', u('photos.html')], [g.title]])}
    <header class="mt-4 max-w-3xl">
      <span class="inline-flex items-center gap-1 text-sm font-semibold text-brand-600">${icon('camera', 'size-4')}ফটো গ্যালারি · ${bn(g.count)}টি ছবি</span>
      <h1 class="mt-1 font-headline text-3xl font-bold leading-tight md:text-4xl">${g.title}</h1>
      <p class="mt-2 text-sm text-muted">${stamp(g.minutes)}</p>
      <p class="mt-3 text-lg leading-relaxed text-ink/75">আলোকচিত্রীর ক্যামেরায় ধরা পড়েছে মুহূর্তগুলো। ছবিতে ক্লিক করে বড় করে দেখুন।</p>
    </header>
    <div class="mt-6 columns-1 gap-4 sm:columns-2 lg:columns-3" data-gallery>
      ${photos.map((p, i) => `
      <figure class="mb-4 break-inside-avoid">
        <button type="button" class="group block w-full overflow-hidden rounded" data-lightbox-index="${i}" data-src="${p.src}" data-caption="${esc(p.caption)}" aria-label="ছবি ${bn(i + 1)} বড় করে দেখুন">
          <img src="${p.thumb}" alt="${esc(p.caption)}" loading="lazy" class="w-full object-cover transition duration-300 group-hover:scale-[1.03] ${i % 3 === 1 ? 'aspect-[3/4]' : 'aspect-[3/2]'}">
        </button>
        <figcaption class="mt-1.5 text-xs text-muted">${p.caption}</figcaption>
      </figure>`)}
    </div>
    <section class="mt-12">
      <h2 class="mb-4 border-b-2 border-ink pb-2 text-xl font-bold">আরও ছবি</h2>
      <div class="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">${galleries.filter((x) => x.id !== g.id).slice(0, 3).map(cardGallery)}</div>
    </section>
  </div>

  <div class="fixed inset-0 z-50 hidden flex-col bg-black/95 text-white" data-lightbox role="dialog" aria-modal="true" aria-label="ছবি">
    <div class="flex items-center justify-between p-4 text-sm">
      <span data-lightbox-counter></span>
      <button type="button" class="inline-grid size-10 place-items-center rounded-full hover:bg-white/10" data-lightbox-close aria-label="বন্ধ করুন">${icon('close', 'size-6')}</button>
    </div>
    <div class="relative flex flex-1 items-center justify-center px-4">
      <button type="button" class="absolute left-2 inline-grid size-12 place-items-center rounded-full bg-white/10 hover:bg-white/20" data-lightbox-prev aria-label="আগের ছবি">${icon('chevronLeft', 'size-6')}</button>
      <img src="" alt="" class="max-h-[75vh] max-w-full rounded object-contain" data-lightbox-img>
      <button type="button" class="absolute right-2 inline-grid size-12 place-items-center rounded-full bg-white/10 hover:bg-white/20" data-lightbox-next aria-label="পরের ছবি">${icon('chevron', 'size-6')}</button>
    </div>
    <p class="mx-auto max-w-3xl p-4 pb-[calc(1rem+env(safe-area-inset-bottom,0px))] text-center text-sm text-white/80" data-lightbox-caption></p>
  </div>`;
  return layout({ title: g.title, description: `${g.title} — ফটো গ্যালারি`, active: 'photos', body });
}
