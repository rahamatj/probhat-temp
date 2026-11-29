import { u, bn, html } from '../lib.mjs';
import { site, latest } from '../data.mjs';
import { layout, pageHero, icon, logo, articleUrl, socials } from '../components.mjs';

export function aboutPage() {
  const stats = [['২০০৮', 'যাত্রা শুরু'], ['৩৫০+', 'সাংবাদিক ও কর্মী'], ['৬৪', 'জেলায় প্রতিনিধি'], ['২ কোটি+', 'মাসিক পাঠক']];
  const values = [
    ['বস্তুনিষ্ঠতা', 'যাচাই করা তথ্য ছাড়া কোনো খবর প্রকাশ করি না। প্রতিটি দাবির পক্ষে সূত্র থাকে।'],
    ['স্বাধীনতা', 'কোনো রাজনৈতিক বা বাণিজ্যিক চাপের কাছে আমরা মাথা নত করি না।'],
    ['জবাবদিহি', 'ভুল হলে স্বীকার করি, সংশোধনী প্রকাশ করি এবং পাঠকের প্রশ্নের জবাব দিই।'],
    ['মানুষের কথা', 'ক্ষমতার নয়, সাধারণ মানুষের অভিজ্ঞতা ও প্রয়োজনকে আমরা গুরুত্ব দিই।'],
  ];
  const team = [['আহমেদ রফিক', 'সম্পাদক'], ['সুলতানা পারভীন', 'নির্বাহী সম্পাদক'], ['তানভীর হাসান', 'বার্তা সম্পাদক'], ['রাকিব হোসেন', 'ডিজিটাল প্রধান']];
  const body = html`
  ${pageHero('আমাদের সম্পর্কে', `${site.name}—${site.tagline}।`)}
  <div class="container py-10">
    <section class="grid items-center gap-10 lg:grid-cols-2">
      <div class="prose-page">
        <h2 class="!mt-0">আমাদের যাত্রা</h2>
        <p>${site.name} একটি স্বাধীন বাংলা সংবাদমাধ্যম। ছাপা পত্রিকা হিসেবে যাত্রা শুরু করে আজ আমরা অনলাইন, ভিডিও ও ই-পেপারে প্রতিদিন কোটি পাঠকের কাছে পৌঁছাই।</p>
        <p>আমাদের লক্ষ্য সহজ: সঠিক তথ্য, গভীর বিশ্লেষণ আর মানুষের গল্প তুলে ধরা। দেশের ৬৪ জেলার প্রতিনিধি এবং বিশ্বের নানা প্রান্তের সংবাদদাতারা মিলে আমরা প্রতিদিন কাজ করি।</p>
      </div>
      <img src="https://picsum.photos/seed/newsroom/900/600" alt="নিউজরুম" class="aspect-[3/2] w-full rounded object-cover">
    </section>
    <dl class="mt-12 grid grid-cols-2 gap-4 lg:grid-cols-4">
      ${stats.map(([n, l]) => `<div class="rounded bg-paper p-6 text-center"><dt class="sr-only">${l}</dt><dd class="font-headline text-3xl font-bold text-brand-600">${n}</dd><dd class="mt-1 text-sm text-muted">${l}</dd></div>`)}
    </dl>
    <section class="mt-14">
      <h2 class="text-2xl font-bold">আমাদের মূল্যবোধ</h2>
      <div class="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        ${values.map(([t, d]) => `<div class="rounded border border-line p-5"><h3 class="text-lg font-bold">${t}</h3><p class="mt-2 text-sm leading-relaxed text-ink/70">${d}</p></div>`)}
      </div>
    </section>
    <section class="mt-14">
      <h2 class="text-2xl font-bold">সম্পাদকীয় দল</h2>
      <div class="mt-5 grid grid-cols-2 gap-6 lg:grid-cols-4">
        ${team.map(([n, r], i) => `<div class="text-center"><img src="https://picsum.photos/seed/team-${i}/300/300" alt="${n}" loading="lazy" class="mx-auto size-32 rounded-full object-cover"><h3 class="mt-3 font-semibold">${n}</h3><p class="text-sm text-muted">${r}</p></div>`)}
      </div>
    </section>
  </div>`;
  return layout({ title: 'আমাদের সম্পর্কে', body });
}

export function contactPage() {
  const offices = [['প্রধান কার্যালয়', site.address, site.phone], ['চট্টগ্রাম অফিস', '১২ আগ্রাবাদ বাণিজ্যিক এলাকা, চট্টগ্রাম', '+৮৮০ ৩১ ৭১২৩৪৫'], ['রাজশাহী অফিস', '৫ সাহেববাজার, রাজশাহী', '+৮৮০ ৭২১ ৭৭৬৬৫৫']];
  const body = html`
  ${pageHero('যোগাযোগ', 'খবরের তথ্য, সংশোধনী, বিজ্ঞাপন বা যেকোনো প্রশ্নে আমাদের লিখুন।')}
  <div class="container grid gap-10 py-10 lg:grid-cols-[1fr_380px]">
    <form class="space-y-4 rounded border border-line p-6" data-validate-form>
      <div class="grid gap-4 sm:grid-cols-2">
        <label class="text-sm font-medium">নাম *<input name="name" required class="form-input mt-1" autocomplete="name"></label>
        <label class="text-sm font-medium">ইমেইল *<input name="email" type="email" required class="form-input mt-1" autocomplete="email"></label>
      </div>
      <div class="grid gap-4 sm:grid-cols-2">
        <label class="text-sm font-medium">ফোন<input name="phone" type="tel" class="form-input mt-1" autocomplete="tel"></label>
        <label class="text-sm font-medium">বিষয় *
          <select name="topic" required class="form-input mt-1">
            <option value="">নির্বাচন করুন</option><option>সংবাদের তথ্য দিন</option><option>সংশোধনী</option><option>বিজ্ঞাপন</option><option>সাবস্ক্রিপশন</option><option>অন্যান্য</option>
          </select>
        </label>
      </div>
      <label class="block text-sm font-medium">বার্তা *<textarea name="message" rows="6" required minlength="10" class="form-input mt-1"></textarea></label>
      <label class="flex items-start gap-2 text-sm"><input type="checkbox" required class="mt-1 accent-brand-600"> আমি <a href="${u('privacy.html')}" class="text-brand-600 underline">গোপনীয়তা নীতি</a> পড়েছি এবং সম্মত আছি।</label>
      <button class="btn">বার্তা পাঠান</button>
      <p class="hidden rounded bg-green-50 p-3 text-sm text-green-800" data-success>ধন্যবাদ! আপনার বার্তা পাওয়া গেছে। শিগগিরই আমরা যোগাযোগ করব।</p>
    </form>
    <aside class="space-y-4">
      ${offices.map(([t, a, p]) => `
      <div class="rounded bg-paper p-5">
        <h2 class="font-bold">${t}</h2>
        <p class="mt-2 flex gap-2 text-sm text-ink/75">${icon('pin', 'size-4 mt-0.5 shrink-0')}${a}</p>
        <p class="mt-1 flex gap-2 text-sm text-ink/75">${icon('phone', 'size-4 mt-0.5 shrink-0')}${p}</p>
      </div>`)}
      <div class="rounded bg-paper p-5">
        <h2 class="font-bold">ইমেইল</h2>
        <p class="mt-2 text-sm text-ink/75">সাধারণ: ${site.email}<br>বার্তা বিভাগ: news@example.com<br>বিজ্ঞাপন: ads@example.com</p>
        <div class="mt-3">${socials()}</div>
      </div>
    </aside>
  </div>`;
  return layout({ title: 'যোগাযোগ', body });
}

export function advertisePage() {
  const rates = [
    ['লিডারবোর্ড (৯৭০×৯০)', 'প্রথম পাতা, শীর্ষে', '৳ ৮০,০০০ / দিন'],
    ['মিডিয়াম রেক্ট্যাঙ্গেল (৩০০×২৫০)', 'সব পাতা, সাইডবার', '৳ ৪৫,০০০ / দিন'],
    ['ইন-আর্টিকেল (৭২৮×৯০)', 'খবরের পাতা', '৳ ৩৫,০০০ / দিন'],
    ['স্পনসরড কনটেন্ট', 'সংশ্লিষ্ট বিভাগ', '৳ ১,৫০,০০০ / প্রতিবেদন'],
    ['ভিডিও প্রি-রোল', 'ভিডিও বিভাগ', '৳ ৬০,০০০ / সপ্তাহ'],
  ];
  const body = html`
  ${pageHero('বিজ্ঞাপন দিন', 'দেশের সবচেয়ে বড় পাঠকগোষ্ঠীর কাছে পৌঁছে দিন আপনার ব্র্যান্ড।')}
  <div class="container py-10">
    <div class="grid gap-4 sm:grid-cols-3">
      ${[['২ কোটি+', 'মাসিক পাঠক'], ['৬ কোটি+', 'মাসিক পেজ ভিউ'], ['৭২%', 'মোবাইল পাঠক']].map(([n, l]) => `<div class="rounded border border-line p-6"><div class="font-headline text-4xl font-bold text-brand-600">${n}</div><div class="mt-1 text-muted">${l}</div></div>`)}
    </div>
    <h2 class="mt-12 text-2xl font-bold">বিজ্ঞাপনের হার</h2>
    <div class="mt-4 overflow-x-auto rounded border border-line">
      <table class="w-full min-w-[560px] text-left text-sm">
        <thead class="bg-paper"><tr><th class="p-4 font-semibold">ফরম্যাট</th><th class="p-4 font-semibold">অবস্থান</th><th class="p-4 text-right font-semibold">মূল্য</th></tr></thead>
        <tbody class="divide-y divide-line">
          ${rates.map(([f, p, r]) => `<tr><td class="p-4 font-medium">${f}</td><td class="p-4 text-ink/70">${p}</td><td class="p-4 text-right font-semibold">${r}</td></tr>`)}
        </tbody>
      </table>
    </div>
    <p class="mt-2 text-xs text-muted">* মূল্যের সঙ্গে প্রযোজ্য ভ্যাট যুক্ত হবে। দীর্ঘমেয়াদি চুক্তিতে বিশেষ ছাড়।</p>
    <section class="mt-12 grid gap-8 rounded bg-ink p-8 text-white lg:grid-cols-2">
      <div>
        <h2 class="text-2xl font-bold">বিজ্ঞাপন বিভাগের সঙ্গে কথা বলুন</h2>
        <p class="mt-2 text-white/70">আপনার প্রচারণার লক্ষ্য জানান, আমরা উপযুক্ত প্যাকেজ সাজিয়ে দেব।</p>
        <p class="mt-4 flex items-center gap-2">${icon('mail', 'size-4')}ads@example.com</p>
        <p class="mt-1 flex items-center gap-2">${icon('phone', 'size-4')}${site.phone}</p>
      </div>
      <form class="grid gap-3 sm:grid-cols-2" data-validate-form>
        <input required placeholder="প্রতিষ্ঠানের নাম" aria-label="প্রতিষ্ঠানের নাম" class="form-input text-ink">
        <input required type="email" placeholder="ইমেইল" aria-label="ইমেইল" class="form-input text-ink">
        <textarea required rows="3" placeholder="প্রচারণা সম্পর্কে লিখুন" aria-label="প্রচারণা সম্পর্কে" class="form-input text-ink sm:col-span-2"></textarea>
        <button class="btn sm:col-span-2">অনুরোধ পাঠান</button>
        <p class="hidden text-sm text-green-300 sm:col-span-2" data-success>ধন্যবাদ! আমাদের প্রতিনিধি শিগগিরই যোগাযোগ করবেন।</p>
      </form>
    </section>
  </div>`;
  return layout({ title: 'বিজ্ঞাপন দিন', body });
}

const legalPage = (title, intro, sections) => {
  const body = html`
  ${pageHero(title, `সর্বশেষ হালনাগাদ: ${bn(1)} অক্টোবর ${bn(2026)}`)}
  <div class="container grid gap-10 py-10 lg:grid-cols-[240px_1fr]">
    <nav class="hidden lg:block" aria-label="সূচিপত্র">
      <div class="sticky top-20 rounded bg-paper p-4 text-sm">
        <p class="mb-2 font-bold">সূচিপত্র</p>
        <ol class="space-y-2">${sections.map(([h], i) => `<li><a href="#s${i + 1}" class="text-ink/70 hover:text-brand-600">${bn(i + 1)}. ${h}</a></li>`)}</ol>
      </div>
    </nav>
    <article class="prose-page max-w-3xl">
      <p>${intro}</p>
      ${sections.map(([h, ...ps], i) => `<h2 id="s${i + 1}">${bn(i + 1)}. ${h}</h2>${ps.map((p) => (Array.isArray(p) ? `<ul>${p.map((li) => `<li>${li}</li>`).join('')}</ul>` : `<p>${p}</p>`)).join('')}`)}
      <p class="mt-8 rounded bg-paper p-4 text-sm">কোনো প্রশ্ন থাকলে <a href="${u('contact.html')}" class="text-brand-600 underline">যোগাযোগ</a> পাতায় আমাদের জানান।</p>
    </article>
  </div>`;
  return layout({ title, body });
};

export const privacyPage = () => legalPage('গোপনীয়তা নীতি', `${site.name} আপনার ব্যক্তিগত তথ্যের গোপনীয়তাকে গুরুত্ব দেয়। এই নীতিতে আমরা কী তথ্য সংগ্রহ করি, কীভাবে ব্যবহার করি এবং আপনার অধিকার কী—তা ব্যাখ্যা করা হয়েছে।`, [
  ['যে তথ্য আমরা সংগ্রহ করি', 'নিবন্ধনের সময় আপনি যে নাম, ইমেইল ও ফোন নম্বর দেন, তা আমরা সংরক্ষণ করি।', ['অ্যাকাউন্ট তথ্য: নাম, ইমেইল, পাসওয়ার্ড (এনক্রিপ্ট করা)', 'ব্যবহারের তথ্য: কোন পাতা দেখেছেন, কত সময় ছিলেন', 'ডিভাইসের তথ্য: ব্রাউজার, অপারেটিং সিস্টেম, আইপি ঠিকানা']],
  ['তথ্যের ব্যবহার', 'আপনার অভিজ্ঞতা উন্নত করা, পছন্দের খবর দেখানো, নিউজলেটার পাঠানো এবং সেবার মান যাচাইয়ের জন্য আমরা তথ্য ব্যবহার করি।'],
  ['কুকি', 'সাইটের কার্যকারিতা ও বিশ্লেষণের জন্য আমরা কুকি ব্যবহার করি। ব্রাউজারের সেটিংস থেকে আপনি কুকি বন্ধ করতে পারেন, তবে এতে কিছু সুবিধা কাজ না-ও করতে পারে।'],
  ['তৃতীয় পক্ষ', 'বিজ্ঞাপন ও বিশ্লেষণ সেবাদাতারা তাদের নিজস্ব নীতিমালা অনুযায়ী তথ্য সংগ্রহ করতে পারে। আমরা কখনো আপনার ব্যক্তিগত তথ্য বিক্রি করি না।'],
  ['আপনার অধিকার', 'আপনি যেকোনো সময় আপনার তথ্য দেখতে, সংশোধন করতে বা মুছে ফেলার অনুরোধ জানাতে পারেন।'],
  ['নীতির পরিবর্তন', 'প্রয়োজনে এই নীতি হালনাগাদ করা হতে পারে। বড় পরিবর্তন হলে আমরা সাইটে ঘোষণা দেব।'],
]);

export const termsPage = () => legalPage('ব্যবহারের শর্তাবলি', `${site.name}-এর ওয়েবসাইট ও অ্যাপ ব্যবহার করার মাধ্যমে আপনি নিচের শর্তাবলিতে সম্মতি দিচ্ছেন।`, [
  ['কনটেন্টের মালিকানা', 'এই সাইটের সব লেখা, ছবি, ভিডিও ও গ্রাফিকসের স্বত্ব দৈনিক প্রভাতের। লিখিত অনুমতি ছাড়া পুনঃপ্রকাশ নিষিদ্ধ।'],
  ['মন্তব্যের নীতিমালা', 'মন্তব্য করার সময় নিচের বিষয়গুলো মেনে চলুন:', ['ব্যক্তিগত আক্রমণ, গালিগালাজ বা ঘৃণা ছড়ানো যাবে না', 'অসত্য বা বিভ্রান্তিকর তথ্য দেওয়া যাবে না', 'বিজ্ঞাপন বা স্প্যাম লিংক দেওয়া যাবে না'], 'নীতিমালা ভঙ্গ করলে মন্তব্য মুছে ফেলা ও অ্যাকাউন্ট স্থগিত করা হতে পারে।'],
  ['অ্যাকাউন্ট', 'আপনার অ্যাকাউন্টের নিরাপত্তার দায়িত্ব আপনার। পাসওয়ার্ড কারও সঙ্গে শেয়ার করবেন না।'],
  ['দায়বদ্ধতার সীমা', 'আমরা তথ্যের নির্ভুলতা নিশ্চিত করতে সর্বোচ্চ চেষ্টা করি, তবে তৃতীয় পক্ষের লিংক বা বিজ্ঞাপনের বিষয়বস্তুর জন্য দায়ী নই।'],
  ['প্রযোজ্য আইন', 'এই শর্তাবলি বাংলাদেশের প্রচলিত আইন অনুযায়ী পরিচালিত হবে।'],
]);

const authShell = (title, subtitle, form) => html`
  <div class="grid min-h-[70vh] lg:grid-cols-2">
    <div class="relative hidden overflow-hidden bg-ink lg:block">
      <img src="https://picsum.photos/seed/auth-bg/1000/1200" alt="" class="absolute inset-0 size-full object-cover opacity-40">
      <div class="relative flex h-full flex-col justify-end p-12 text-white">
        <p class="font-headline text-3xl font-bold leading-snug">“সত্যের পক্ষে, মানুষের পাশে।”</p>
        <p class="mt-3 text-white/70">লগইন করে খবর সংরক্ষণ করুন, মন্তব্য করুন এবং পছন্দের বিষয় অনুসরণ করুন।</p>
        <ul class="mt-6 space-y-2 text-sm text-white/80">
          ${latest().slice(0, 3).map((a) => `<li class="flex gap-2"><span class="mt-2 size-1.5 shrink-0 rounded-full bg-brand-400"></span><a href="${articleUrl(a)}" class="hover:underline">${a.title}</a></li>`)}
        </ul>
      </div>
    </div>
    <div class="flex items-center justify-center px-4 py-12">
      <div class="w-full max-w-md">
        <div class="text-center">${logo('text-3xl')}</div>
        <h1 class="mt-6 text-center text-2xl font-bold">${title}</h1>
        <p class="mt-1 text-center text-sm text-muted">${subtitle}</p>
        <div class="mt-6 grid grid-cols-2 gap-3">
          <button type="button" class="btn-outline !text-sm"><svg class="size-4" viewBox="0 0 24 24" aria-hidden="true"><path fill="#4285F4" d="M22 12.2c0-.7-.1-1.4-.2-2H12v3.8h5.6a4.8 4.8 0 0 1-2.1 3.2v2.6h3.4c2-1.8 3.1-4.5 3.1-7.6z"/><path fill="#34A853" d="M12 22c2.8 0 5.2-.9 6.9-2.5l-3.4-2.6c-.9.6-2.1 1-3.5 1-2.7 0-5-1.8-5.8-4.3H2.7v2.7A10 10 0 0 0 12 22z"/><path fill="#FBBC05" d="M6.2 13.6a6 6 0 0 1 0-3.8V7.1H2.7a10 10 0 0 0 0 9.2z"/><path fill="#EA4335" d="M12 5.9c1.5 0 2.9.5 4 1.5l3-3A10 10 0 0 0 2.7 7.1l3.5 2.7C7 7.7 9.3 5.9 12 5.9z"/></svg>Google</button>
          <button type="button" class="btn-outline !text-sm"><span class="text-[#1877f2]">${icon('facebook', 'size-4')}</span>Facebook</button>
        </div>
        <div class="my-6 flex items-center gap-3 text-xs text-muted"><span class="h-px flex-1 bg-line"></span>অথবা ইমেইল দিয়ে<span class="h-px flex-1 bg-line"></span></div>
        ${form}
      </div>
    </div>
  </div>`;

const passwordField = (id, label, autocomplete) => html`
  <label class="block text-sm font-medium" for="${id}">${label}</label>
  <div class="relative mt-1">
    <input id="${id}" name="${id}" type="password" required minlength="8" class="form-input pe-16" autocomplete="${autocomplete}">
    <button type="button" class="absolute inset-y-0 end-0 px-3 text-xs font-semibold text-muted hover:text-brand-600" data-toggle-password="${id}">দেখুন</button>
  </div>`;

export const loginPage = () => layout({ title: 'লগইন', body: authShell('লগইন করুন', 'আপনার অ্যাকাউন্টে প্রবেশ করুন', html`
  <form class="space-y-4" data-validate-form>
    <label class="block text-sm font-medium">ইমেইল বা মোবাইল নম্বর<input name="user" required class="form-input mt-1" autocomplete="username"></label>
    <div>${passwordField('password', 'পাসওয়ার্ড', 'current-password')}</div>
    <div class="flex items-center justify-between text-sm">
      <label class="flex items-center gap-2"><input type="checkbox" class="accent-brand-600"> মনে রাখুন</label>
      <a href="#" class="text-brand-600 hover:underline">পাসওয়ার্ড ভুলে গেছেন?</a>
    </div>
    <button class="btn w-full">লগইন</button>
    <p class="hidden rounded bg-green-50 p-3 text-center text-sm text-green-800" data-success>সফলভাবে লগইন হয়েছে (ডেমো)।</p>
    <p class="text-center text-sm text-muted">অ্যাকাউন্ট নেই? <a href="${u('register.html')}" class="font-semibold text-brand-600 hover:underline">নিবন্ধন করুন</a></p>
  </form>`) });

export const registerPage = () => layout({ title: 'নিবন্ধন', body: authShell('নতুন অ্যাকাউন্ট খুলুন', 'বিনা মূল্যে নিবন্ধন করুন', html`
  <form class="space-y-4" data-validate-form>
    <label class="block text-sm font-medium">পুরো নাম<input name="name" required class="form-input mt-1" autocomplete="name"></label>
    <label class="block text-sm font-medium">ইমেইল<input name="email" type="email" required class="form-input mt-1" autocomplete="email"></label>
    <label class="block text-sm font-medium">মোবাইল নম্বর<input name="phone" type="tel" pattern="[0-9+\\- ]{11,15}" class="form-input mt-1" placeholder="০১XXXXXXXXX" autocomplete="tel"></label>
    <div>${passwordField('new-password', 'পাসওয়ার্ড (অন্তত ৮ অক্ষর)', 'new-password')}</div>
    <label class="flex items-start gap-2 text-sm"><input type="checkbox" required class="mt-1 accent-brand-600"> আমি <a href="${u('terms.html')}" class="text-brand-600 underline">শর্তাবলি</a> ও <a href="${u('privacy.html')}" class="text-brand-600 underline">গোপনীয়তা নীতি</a>তে সম্মত</label>
    <button class="btn w-full">নিবন্ধন করুন</button>
    <p class="hidden rounded bg-green-50 p-3 text-center text-sm text-green-800" data-success>নিবন্ধন সম্পন্ন হয়েছে (ডেমো)।</p>
    <p class="text-center text-sm text-muted">আগেই অ্যাকাউন্ট আছে? <a href="${u('login.html')}" class="font-semibold text-brand-600 hover:underline">লগইন করুন</a></p>
  </form>`) });

export function notFoundPage() {
  const body = html`
  <div class="container py-16 text-center">
    <p class="font-headline text-8xl font-bold text-brand-600">৪০৪</p>
    <h1 class="mt-4 text-2xl font-bold">দুঃখিত, পাতাটি খুঁজে পাওয়া যায়নি</h1>
    <p class="mt-2 text-muted">আপনি যে পাতাটি খুঁজছেন তা সরিয়ে ফেলা হয়েছে বা ঠিকানাটি ভুল।</p>
    <form action="${u('search.html')}" class="mx-auto mt-8 flex max-w-md gap-2" role="search">
      <label for="nf-q" class="sr-only">খুঁজুন</label>
      <input id="nf-q" name="q" type="search" placeholder="খবর খুঁজুন…" class="form-input">
      <button class="btn">খুঁজুন</button>
    </form>
    <a href="${u('index.html')}" class="btn-outline mt-6">প্রথম পাতায় ফিরুন</a>
    <div class="mx-auto mt-14 max-w-3xl text-left">
      <h2 class="mb-3 border-b-2 border-ink pb-2 text-lg font-bold">সর্বশেষ খবর</h2>
      <ul class="grid gap-x-8 sm:grid-cols-2">${latest().slice(0, 6).map((a) => `<li class="border-b border-line py-3"><a href="${articleUrl(a)}" class="font-semibold hover:text-brand-600">${a.title}</a></li>`)}</ul>
    </div>
  </div>`;
  return layout({ title: 'পাতা পাওয়া যায়নি', body });
}
