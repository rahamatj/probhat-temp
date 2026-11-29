import { u, bn, esc, img, html, stamp } from '../lib.mjs';
import { articles, byCategory, cat, author, bodyParagraphs, liveUpdates, latest } from '../data.mjs';
import {
  layout, cardStack, cardRow, sidebar, breadcrumb, catUrl, articleUrl, authorUrl, tagUrl, avatar, icon, ad,
} from '../components.mjs';

const shareButtons = (a) => html`
  <div class="flex items-center gap-1.5" data-share data-title="${esc(a.title)}">
    ${[['facebook', 'ফেসবুকে শেয়ার', 'bg-[#1877f2]'], ['x', 'এক্সে শেয়ার', 'bg-black'], ['whatsapp', 'হোয়াটসঅ্যাপে শেয়ার', 'bg-[#25d366]'], ['linkedin', 'লিংকডইনে শেয়ার', 'bg-[#0a66c2]']].map(([n, label, bg]) =>
      `<a href="#" data-share-to="${n}" class="inline-grid size-9 place-items-center rounded-full ${bg} text-white transition hover:opacity-85" aria-label="${label}">${icon(n, 'size-4')}</a>`)}
    <button type="button" data-copy-link class="relative inline-grid size-9 place-items-center rounded-full border border-line text-ink/70 hover:border-brand-600 hover:text-brand-600" aria-label="লিংক কপি করুন">${icon('link', 'size-4')}<span class="pointer-events-none absolute -top-8 hidden whitespace-nowrap rounded bg-ink px-2 py-1 text-xs text-white" data-copied>কপি হয়েছে</span></button>
  </div>`;

const tools = () => html`
  <div class="flex items-center gap-1.5" data-no-print>
    <button type="button" class="inline-grid h-9 min-w-9 place-items-center rounded-full border border-line px-2 text-sm font-semibold hover:border-brand-600 hover:text-brand-600" data-font="-1" aria-label="লেখা ছোট করুন">অ-</button>
    <button type="button" class="inline-grid h-9 min-w-9 place-items-center rounded-full border border-line px-2 text-base font-semibold hover:border-brand-600 hover:text-brand-600" data-font="1" aria-label="লেখা বড় করুন">অ+</button>
    <button type="button" class="inline-grid size-9 place-items-center rounded-full border border-line hover:border-brand-600 hover:text-brand-600 aria-pressed:border-brand-600 aria-pressed:bg-brand-50 aria-pressed:text-brand-600" data-bookmark aria-pressed="false" aria-label="সংরক্ষণ করুন">${icon('bookmark', 'size-4')}</button>
    <button type="button" class="inline-grid size-9 place-items-center rounded-full border border-line hover:border-brand-600 hover:text-brand-600" data-print aria-label="প্রিন্ট করুন">${icon('print', 'size-4')}</button>
  </div>`;

const comments = () => {
  const sample = [
    ['রাশেদ করিম', '২ ঘণ্টা আগে', 'চমৎকার প্রতিবেদন। বিষয়টি নিয়ে আরও বিস্তারিত অনুসন্ধানী প্রতিবেদন আশা করছি।', 24],
    ['তাসলিমা খাতুন', '৩ ঘণ্টা আগে', 'পরিকল্পনা ভালো, কিন্তু বাস্তবায়নই আসল কথা। আগের অভিজ্ঞতা খুব একটা ভালো না।', 15],
    ['মো. সাইফুল', '৫ ঘণ্টা আগে', 'স্থানীয় মানুষের মতামত নেওয়া উচিত ছিল—এ কথার সঙ্গে একমত।', 9],
  ];
  return html`
  <section id="comments" class="mt-10 border-t border-line pt-8" data-comments>
    <h2 class="flex items-center gap-2 text-xl font-bold">${icon('comment')}মন্তব্য <span class="text-base font-normal text-muted">(<span data-comment-count>${bn(sample.length)}</span>)</span></h2>
    <form class="mt-4 rounded border border-line bg-paper p-4" data-comment-form>
      <label for="comment-text" class="sr-only">আপনার মন্তব্য</label>
      <textarea id="comment-text" rows="3" required class="form-input resize-y" placeholder="আপনার মন্তব্য লিখুন…"></textarea>
      <div class="mt-3 flex flex-wrap items-center justify-between gap-3">
        <p class="text-xs text-muted">মন্তব্য প্রকাশের আগে <a href="${u('terms.html')}" class="underline">নীতিমালা</a> পড়ে নিন।</p>
        <button class="btn">মন্তব্য করুন</button>
      </div>
    </form>
    <ul class="mt-6 divide-y divide-line" data-comment-list>
      ${sample.map(([name, when, text, likes]) => `
      <li class="flex gap-3 py-4">
        <span class="inline-grid size-10 shrink-0 place-items-center rounded-full bg-paper font-semibold text-ink/70">${name[0]}</span>
        <div class="flex-1">
          <div class="flex items-baseline gap-2"><span class="font-semibold">${name}</span><span class="text-xs text-muted">${when}</span></div>
          <p class="mt-1 text-[0.95rem] text-ink/80">${text}</p>
          <div class="mt-2 flex gap-4 text-xs text-muted"><button type="button" class="hover:text-brand-600" data-like>পছন্দ (<span>${bn(likes)}</span>)</button><button type="button" class="hover:text-brand-600">উত্তর দিন</button></div>
        </div>
      </li>`)}
    </ul>
  </section>`;
};

function standardBody(a) {
  const p = (i) => bodyParagraphs[(a.id + i) % bodyParagraphs.length];
  const related = byCategory(a.category).find((x) => x.id !== a.id) || latest()[0];
  return html`
  <p><strong>${cat(a.category).name === 'বিশ্ব' ? 'আন্তর্জাতিক ডেস্ক' : 'ঢাকা'}:</strong> ${a.excerpt} ${p(0)}</p>
  <p>${p(1)}</p>
  <aside class="not-italic rounded border-s-4 border-brand-600 bg-paper p-4 font-sans text-base" data-no-print>
    <span class="text-xs font-semibold text-brand-600">আরও পড়ুন</span>
    <a href="${articleUrl(related)}" class="mt-1 block font-semibold !text-ink !no-underline hover:!text-brand-600">${related.title}</a>
  </aside>
  <p>${p(2)}</p>
  <blockquote>“আমরা চাই কাজটি সময়মতো ও মানসম্মতভাবে শেষ হোক। এ জন্য সংশ্লিষ্ট সবার সহযোগিতা প্রয়োজন।”</blockquote>
  <h2>কী বলছেন বিশেষজ্ঞরা</h2>
  <p>${p(3)}</p>
  <figure>
    <img src="${img(a.image + '-2', 1200, 675)}" alt="" loading="lazy" class="aspect-video w-full rounded object-cover">
    <figcaption>প্রতীকী ছবি। ছবি: দৈনিক প্রভাত</figcaption>
  </figure>
  <p>${p(4)}</p>
  <ul>
    <li>প্রথম ধাপের কাজ শেষ হবে আগামী ছয় মাসের মধ্যে</li>
    <li>প্রকল্পের মোট ব্যয় ধরা হয়েছে প্রায় ১ হাজার ২০০ কোটি টাকা</li>
    <li>অগ্রগতি পর্যবেক্ষণে গঠন করা হয়েছে আলাদা কমিটি</li>
  </ul>
  <p>${p(5)}</p>`;
}

function liveBody(a) {
  return html`
  <div class="rounded border border-brand-100 bg-brand-50/60 p-5 font-sans text-base">
    <h2 class="!mt-0 text-lg font-bold">মূল বিষয়গুলো</h2>
    <ul class="mt-2 space-y-1 text-ink/80">
      <li>উপকূলীয় জেলাগুলোতে তিন নম্বর সতর্কসংকেত</li>
      <li>সাড়ে চার হাজার আশ্রয়কেন্দ্র প্রস্তুত, নৌযান চলাচল বন্ধ</li>
      <li>আগামীকাল ভোরে উপকূল অতিক্রম করতে পারে ঘূর্ণিঝড়</li>
    </ul>
  </div>
  <div class="flex items-center justify-between font-sans" data-no-print>
    <span class="inline-flex items-center gap-2 text-sm font-semibold text-brand-600"><span class="size-2 animate-pulse rounded-full bg-brand-600"></span>লাইভ আপডেট চলছে</span>
    <button type="button" class="btn-outline !py-1.5 text-sm" data-refresh>${icon('clock', 'size-4')}হালনাগাদ করুন</button>
  </div>
  <ol class="!mt-4 list-none space-y-0 border-s-2 border-brand-100 ps-0 font-sans" data-live-list>
    ${liveUpdates.map((x, i) => `
    <li class="relative ms-5 border-b border-line py-5">
      <span class="absolute -start-[1.72rem] top-7 size-3 rounded-full ${i === 0 ? 'bg-brand-600 ring-4 ring-brand-100' : 'bg-line'}"></span>
      <time class="text-sm font-bold text-brand-600">বিকেল ${x.time}</time>
      <h3 class="mt-1 text-lg font-bold leading-snug">${x.title}</h3>
      <p class="mt-1 font-serif text-[1.05rem] leading-relaxed text-ink/80">${x.text}</p>
      ${x.image ? `<img src="${img('live-' + i, 1000, 560)}" alt="" loading="lazy" class="mt-3 aspect-video w-full rounded object-cover">` : ''}
    </li>`)}
  </ol>`;
}

export function articlePage(a) {
  const c = cat(a.category);
  const w = author(a.author);
  const related = byCategory(a.category).filter((x) => x.id !== a.id);
  const more = [...related, ...latest().filter((x) => x.id !== a.id && x.category !== a.category)].slice(0, 4);
  const prev = articles.find((x) => x.id === a.id - 1);
  const next = articles.find((x) => x.id === a.id + 1);

  const body = html`
  <div class="container py-6">
    ${breadcrumb([[c.name, catUrl(c.slug)], [a.title.length > 40 ? a.title.slice(0, 40) + '…' : a.title]])}
    <div class="mt-5 grid gap-10 lg:grid-cols-[minmax(0,1fr)_320px]">
      <article>
        <header>
          <div class="flex items-center gap-2">
            ${a.live ? '<span class="inline-flex items-center gap-1 rounded bg-brand-600 px-2 py-0.5 text-xs font-semibold text-white"><span class="size-1.5 animate-pulse rounded-full bg-white"></span>লাইভ</span>' : ''}
            <a href="${catUrl(c.slug)}" class="text-sm font-semibold text-brand-600 hover:underline">${c.name}</a>
          </div>
          <h1 class="mt-2 font-headline text-[1.75rem] font-bold leading-tight md:text-[2.5rem]">${a.title}</h1>
          <p class="mt-3 text-lg leading-relaxed text-ink/70">${a.excerpt}</p>
          <div class="mt-5 flex flex-wrap items-center justify-between gap-4 border-y border-line py-4">
            <div class="flex items-center gap-3">
              ${avatar(w.id, 'size-11')}
              <div class="text-sm">
                <a href="${authorUrl(w.id)}" class="font-semibold hover:text-brand-600">${w.name}</a><span class="text-muted">${w.role && w.id === 'staff' ? ', ' + w.role : ''}</span>
                <div class="text-xs text-muted">প্রকাশ: <time>${stamp(a.minutes + 30)}</time> · আপডেট: <time>${stamp(a.minutes)}</time></div>
              </div>
            </div>
            <div class="flex flex-wrap items-center gap-3" data-no-print>${shareButtons(a)}<span class="hidden h-6 w-px bg-line sm:block"></span>${tools()}</div>
          </div>
        </header>

        ${a.live ? '' : `
        <figure class="mt-6">
          <img src="${img(a.image, 1200, 675)}" alt="${esc(a.title)}" class="aspect-video w-full rounded object-cover">
          <figcaption class="mt-2 text-sm text-muted">${a.title}। ছবি: দৈনিক প্রভাত</figcaption>
        </figure>`}

        <div class="article-body mt-6" data-article-body>
          ${a.live ? liveBody(a) : standardBody(a)}
        </div>

        <div class="mt-8 flex flex-wrap items-center gap-2">
          <span class="text-sm font-semibold">বিষয়:</span>
          ${a.tags.map((t) => `<a href="${tagUrl(t)}" class="rounded-full bg-paper px-3 py-1 text-sm hover:bg-brand-50 hover:text-brand-700">${t}</a>`)}
        </div>

        <div class="mt-6 flex flex-wrap items-center justify-between gap-4 rounded bg-paper p-4" data-no-print>
          <span class="text-sm font-semibold">খবরটি শেয়ার করুন</span>
          ${shareButtons(a)}
        </div>

        <a href="${authorUrl(w.id)}" class="mt-6 flex items-center gap-4 rounded border border-line p-4 hover:border-brand-600">
          ${avatar(w.id, 'size-14')}
          <span><span class="block font-semibold">${w.name}</span><span class="block text-sm text-muted">${w.bio}</span></span>
        </a>

        <nav class="mt-6 grid gap-4 sm:grid-cols-2" aria-label="আগের ও পরের খবর" data-no-print>
          ${prev ? `<a href="${articleUrl(prev)}" class="group rounded border border-line p-4 hover:border-brand-600"><span class="flex items-center gap-1 text-xs text-muted">${icon('chevronLeft', 'size-3.5')}আগের খবর</span><span class="mt-1 block font-semibold leading-snug group-hover:text-brand-600">${prev.title}</span></a>` : '<span></span>'}
          ${next ? `<a href="${articleUrl(next)}" class="group rounded border border-line p-4 text-right hover:border-brand-600"><span class="flex items-center justify-end gap-1 text-xs text-muted">পরের খবর${icon('chevron', 'size-3.5')}</span><span class="mt-1 block font-semibold leading-snug group-hover:text-brand-600">${next.title}</span></a>` : ''}
        </nav>

        <div class="mt-8" data-no-print>${ad('বিজ্ঞাপন ৭২৮×৯০', 'h-[90px]')}</div>
        ${comments()}
      </article>
      ${sidebar({ extra: `
        <div class="rounded border border-line p-4">
          <h2 class="mb-3 border-b-2 border-ink pb-2 font-bold">${c.name} থেকে আরও</h2>
          <div class="space-y-4">${related.slice(0, 4).map((x) => cardRow(x)).join('')}</div>
        </div>` })}
    </div>

    <section class="mt-12 border-t-2 border-ink pt-4" data-no-print>
      <h2 class="mb-4 text-xl font-bold">আরও পড়ুন</h2>
      <div class="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">${more.map((x) => cardStack(x, { size: 'text-base' }))}</div>
    </section>
  </div>`;

  return layout({ title: a.title, description: a.excerpt, active: a.category, body });
}
