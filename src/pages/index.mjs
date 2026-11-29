// Every page the site generates. Add a new page by pushing { path, render }.
import { stamp } from '../lib.mjs';
import { articles, categories, cat, authors, allTags, tagSlug, videos, galleries } from '../data.mjs';
import { homePage } from './home.mjs';
import { categoryPage, latestPage, topicPage, authorPage } from './listing.mjs';
import { articlePage } from './article.mjs';
import { videosPage, videoPage, photosPage, galleryPage } from './media.mjs';
import { searchPage, archivePage, myAreaPage, epaperPage } from './tools.mjs';
import {
  aboutPage, contactPage, advertisePage, privacyPage, termsPage, loginPage, registerPage, notFoundPage,
} from './static.mjs';

export function getPages() {
  return [
    { path: 'index.html', render: homePage },
    { path: 'latest.html', render: latestPage },
    ...categories.map((c) => ({ path: `${c.slug}.html`, render: () => categoryPage(c) })),
    ...articles.map((a) => ({ path: `news/${a.id}.html`, render: () => articlePage(a) })),
    ...allTags().map((t) => ({ path: `topic/${tagSlug(t)}.html`, render: () => topicPage(t) })),
    ...authors.map((w) => ({ path: `author/${w.id}.html`, render: () => authorPage(w) })),
    { path: 'videos.html', render: videosPage },
    ...videos.map((v) => ({ path: `video/${v.id}.html`, render: () => videoPage(v) })),
    { path: 'photos.html', render: photosPage },
    ...galleries.map((g) => ({ path: `photo/${g.id}.html`, render: () => galleryPage(g) })),
    { path: 'search.html', render: searchPage },
    { path: 'archive.html', render: archivePage },
    { path: 'my-area.html', render: myAreaPage },
    { path: 'epaper.html', render: epaperPage },
    { path: 'about.html', render: aboutPage },
    { path: 'contact.html', render: contactPage },
    { path: 'advertise.html', render: advertisePage },
    { path: 'privacy.html', render: privacyPage },
    { path: 'terms.html', render: termsPage },
    { path: 'login.html', render: loginPage },
    { path: 'register.html', render: registerPage },
    { path: '404.html', render: notFoundPage },
  ];
}

/** Data for the client-side search on search.html (URLs are relative to the site root). */
export function searchIndex() {
  return articles.map((a) => ({
    title: a.title,
    excerpt: a.excerpt,
    url: `news/${a.id}.html`,
    cat: a.category,
    catName: cat(a.category).name,
    tags: a.tags,
    time: stamp(a.minutes),
    image: `https://picsum.photos/seed/${a.image}/480/270`,
  }));
}
