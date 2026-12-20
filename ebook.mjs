import {guides, checkout, price, pages, chapters, promos, projectSupport} from './ebook-content.mjs';

const escape = text => text.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const icons = {
  arrow: 'M4 12h16m-7-7 7 7-7 7',
  book: 'M12 6C8 3 5 4 2 4v15c3-1 6-1 10 1 4-2 7-2 10-1V4c-3 0-6-1-10 2Zm0 0v14',
  shield: 'M12 2 4 5v6q0 7 8 11 8-4 8-11V5ZM8.5 12l2 2 5-5',
  pages: 'M6 6H3v15h13v-3M8 3h9l4 4v10H8Zm8 0v5h5M11 11h6m-6 3h4',
  chapters: 'M9 5h12M9 12h12M9 19h12M3 5h1M3 12h1M3 19h1',
  language: 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20Zm0-20c5 4 5 16 0 20-5-4-5-16 0-20ZM2 12h20',
  formats: 'M4 3h16v17H4zM8 3v17m3-13h6m-6 4h4',
  zoom: 'M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0Zm-2 5 6 6M7 10h6m-3-3v6',
  prev: 'M15 5l-7 7 7 7', next: 'M9 5l7 7-7 7', close: 'm6 6 12 12M18 6 6 18'
};
function icon(name) {
  return `<svg class="guide-icon" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${icons[name]}"/></svg>`;
}

const asset = (key, name='cover') => `assets/ebook/${name}-${key}.webp`;
const brand = home => `<a class="identity" href="${home}"><img src="logo.svg" width="36" height="36" alt="">OFICINA <b>CAM</b></a>`;
const amount = `US$ ${price}`;
const buy = (c, small = false) => `<a href="${escape(checkout)}" class="purchase${small?' compact':''}" rel="noopener noreferrer">${c.buy}${small?'':`<span>${amount}</span>`}${icon('arrow')}</a>`;
const cover = (key, hero=false) => `<img src="${asset(key)}" width="1120" height="1584" alt="${escape(guides[key].title)}" lang="${guides[key].lang}" ${hero?'fetchpriority="high"':'loading="lazy"'}>`;
const pair = key => `<div class="guide-pair">${cover(key==='pt'?'en':'pt')}${cover(key)}</div>`;
export const guideKey = key => key==='pt'?'pt':'en';
export const guideLink = key => `<a href="${guides[guideKey(key)].file}" hreflang="${guides[guideKey(key)].lang}" class="guide-link">${promos[key][0]}</a>`;
export function promo(key) {
  const [,label,title,copy,bundle,action] = promos[key];
  const lang = guideKey(key);
  return `<section id="ebook" class="guide-callout" aria-labelledby="ebook-title">
    <div class="shell guide-callout-inner">
      ${pair(lang)}
      <div><p class="eyebrow">${label}</p><h2 id="ebook-title">${title}</h2>
      <p>${copy}</p><p class="guide-pack">${bundle} <strong>${amount}</strong>.<br>${projectSupport[key]}</p>
      <a class="button" href="${guides[lang].file}" hreflang="${guides[lang].lang}">${action} ${icon('arrow')}</a></div>
    </div>
  </section>`;
}

export function guideSitemap(base) {
  return Object.values(guides).map(g => `<url><loc>${base}${g.file}</loc>${Object.values(guides).map(alt=>`<xhtml:link rel="alternate" hreflang="${alt.lang}" href="${base}${alt.file}"/>`).join('')}<xhtml:link rel="alternate" hreflang="x-default" href="${base}${guides.en.file}"/></url>`).join('');
}
function drawing() {
  // An isometric pocket detail behind the cover, in the book’s toolpath colours.
  return `<svg class="blueprint" viewBox="0 0 650 620" fill="none" aria-hidden="true">
    <g transform="translate(325,316) rotate(-25) skewX(16) scale(1 .74)" stroke="currentColor">
    ${Array.from({length:12},(_,i)=>`<rect x="${-345+13*i}" y="${-314+13*i}" width="${690-26*i}" height="${628-26*i}" rx="${133-i*8}" ${i===4?'stroke="#ef9447" stroke-width="1.5"':''}/>`).join('')}
    <path d="M-410 0h820M0-380v760" stroke-dasharray="8 8"/></g>
    <g stroke="currentColor" stroke-width="1.2"><path d="M54 94h20m-10-10v20m488 380h20m-10-10v20M75 475h20m-10-10v20M544 99h20m-10-10v20"/></g>
  </svg>`;
}

export function renderGuide(key, base) {
  const c = guides[key], url = base+c.file, title = c.title+' | Oficina CAM';
  const schema = {
    '@context':'https://schema.org', '@type':'Book', name:c.title,
    author:{'@type':'Person',name:'Alex Campos'}, numberOfPages:188,
    inLanguage:c.lang, bookFormat:'https://schema.org/EBook',
    url, image:base+asset(key), description:c.description,
    offers:{'@type':'Offer',url:checkout,price,priceCurrency:'USD',description:c.checkoutNote}
  };
  return `<!doctype html>
<html lang="${c.lang}">
<head>
  <meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
  <title>${escape(title)}</title><meta name="description" content="${escape(c.description)}">
  <meta name="theme-color" content="#07131c"><link rel="icon" href="logo.svg" type="image/svg+xml">
  <link rel="canonical" href="${url}">
  ${Object.values(guides).map(alt=>`<link rel="alternate" hreflang="${alt.lang}" href="${base}${alt.file}">`).join('\n  ')}
  <link rel="alternate" hreflang="x-default" href="${base}${guides.en.file}">
  <meta property="og:type" content="book"><meta property="og:site_name" content="Oficina CAM">
  <meta property="og:title" content="${escape(title)}"><meta property="og:description" content="${escape(c.description)}">
  <meta property="og:url" content="${url}"><meta property="og:image" content="${base}${asset(key)}">
  <meta property="og:image:alt" content="${escape(c.title)}"><meta property="og:locale" content="${key==='pt'?'pt_BR':'en_US'}">
  <meta name="twitter:card" content="summary">
  <link rel="preload" as="font" type="font/woff2" crossorigin href="assets/ebook/manrope-latin.woff2">
  <link rel="stylesheet" href="guide-pair.css"><link rel="stylesheet" href="ebook.css">
  <script type="application/ld+json">${JSON.stringify(schema).replaceAll('<','\\u003c')}</script>
  <script src="ebook.js" defer></script>
</head>
<body>
  <a class="skip" href="#main">${c.skip}</a>
  <header><div class="wrap bar">
    ${brand(c.home)}
    <nav aria-label="${c.nav}"><a href="#preview">${c.preview}</a><a href="#contents">${c.contents}</a><a href="#faq">${c.faq}</a></nav>
    <div class="locales" role="group" aria-label="${c.language}">${Object.entries(guides).map(([code,g],i)=>`<a lang="${g.lang}" hreflang="${g.lang}" href="${g.file}" aria-label="${c.languages[i]}" ${code===key?'aria-current="page"':''}>${code.toUpperCase()}</a>`).join('')}</div>
    ${buy(c,true)}
  </div></header>
  <main id="main">
    <section class="hero">
      <div class="wrap cover-layout">
        <div class="pitch">
          <p class="kicker">${c.eyebrow}</p>
          <h1>${c.headline[0]} <span>${c.headline[1]}</span></h1>
          <p class="lead">${c.lead}</p>
          <a href="#author" class="byline"><img width="44" height="44" src="assets/ebook/alex-campos.webp" alt=""><span><b>${c.by}</b>${c.role}</span></a>
          <div class="actions">${buy(c)}<a class="read" href="#preview">${icon('book')} ${c.read}</a></div>
          <p class="included">${icon('shield')}<span>${c.checkoutNote}<br>${projectSupport[key]}</span></p>
        </div>
        <div class="product">${drawing()}<div class="book">${cover(key,true)}</div></div>
      </div>
    </section>
    <div class="specs"><dl class="wrap">${c.facts.map(([title,info],i)=>`<div><dt>${icon(['pages','chapters','language','formats'][i])}${title}</dt><dd>${info}</dd></div>`).join('')}</dl></div>
    <section class="paper" id="preview">
      <div class="wrap sample-layout">
        <div class="topics">
          <p class="kicker">${c.sampleEye}</p><h2>${c.sampleTitle}</h2><p>${c.sampleIntro}</p>
          <div class="choices">${c.sampleNames.map(([name,info],i)=>`<a href="${asset(key,'page-'+pages[i])}" class="choice" data-page="${pages[i]}">
            <span>${c.page} ${pages[i]}</span><strong>${name}</strong><small>${info}</small>${icon('arrow')}</a>`).join('')}</div>
        </div>
        <div class="reader">
          <a id="sheet" href="${asset(key,'page-13')}" aria-haspopup="dialog"><img src="${asset(key,'page-13')}" width="1120" height="1584" loading="lazy" alt="${c.sampleNames[0][0]}">
          <span>${icon('zoom')} ${c.enlarge}</span></a>
          <div class="page-controls" hidden>
            <button type="button" data-step="-1" aria-label="${c.prev}">${icon('prev')}</button>
            <span aria-live="polite" class="folio"></span>
            <button type="button" data-step="1" aria-label="${c.next}">${icon('next')}</button>
          </div>
        </div>
      </div>
    </section>
    <section id="contents"><div class="wrap split">
      <div><p class="kicker">${c.indexEye}</p><h2>${c.indexTitle}</h2><p>${c.indexIntro}</p></div>
      <div class="outline">${c.parts.map(([name,desc],i)=>`<details ${i===0?'open':''}><summary><span>${c.chapter} ${chapters[i]}</span>${name}</summary><p>${desc}</p></details>`).join('')}</div>
    </div></section>
    <section id="author"><div class="wrap author-layout">
      <img src="assets/ebook/alex-campos.webp" width="1199" height="1312" loading="lazy" alt="Alex Campos">
      <div><p class="kicker">${c.authorEye} · Alex Campos</p><h2>${c.authorQuestion}</h2><p>${c.authorText}</p></div>
    </div></section>
    <section id="faq" class="paper"><div class="wrap split"><h2>${c.faqTitle}</h2>
      <div>${c.answers.map(([q,a])=>`<details><summary>${q}</summary><p>${a}</p></details>`).join('')}</div>
    </div></section>
    <section class="offer"><div class="wrap offer-layout">
      ${pair(key)}
      <div><p class="kicker">PDF + EPUB · EN + PT</p><h2>${c.finalTitle}</h2><p>${c.finalText}<br>${projectSupport[key]}</p>${buy(c)}</div>
    </div></section>
  </main>
  <footer><div class="wrap bar">${brand(c.home)}<a href="${c.home}">${c.back} ${icon('arrow')}</a></div></footer>
  <dialog aria-label="${c.preview}">
    <div class="modal-tools">
      <button type="button" data-step="-1" aria-label="${c.prev}">${icon('prev')}</button>
      <span aria-live="polite" class="folio"></span>
      <button type="button" data-step="1" aria-label="${c.next}">${icon('next')}</button>
      <button type="button" id="magnify" aria-pressed="false" aria-label="${c.enlarge}">${icon('zoom')}</button>
      <button type="button" id="close" aria-label="${c.close}" autofocus>${icon('close')}</button>
    </div>
    <img id="large" alt="" width="1120" height="1584">
  </dialog>
</body></html>
`;
}
