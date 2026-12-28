import fs from 'node:fs';
import {release096, guides096} from './release-096.mjs';
import {release097, release0971} from './release-097.mjs';
import {release098} from './release-098.mjs';
import {release099, version as previousVersion} from './release-099.mjs';
import {release100, release1001, release1002, version} from './release-0100.mjs';
import {release095,render095} from './release-095.mjs';
import {guides} from './ebook-content.mjs';
import {guideLink, promo, renderGuide, guideSitemap} from './ebook.mjs';
import {content, demoVideoId} from './content.mjs';
import {gallery090} from './gallery-090.mjs';
import {release093} from './release-093.mjs';
import {release091} from './release-091.mjs';
const manuals={en:'English',pt:'Português',es:'Español',de:'Deutsch',it:'Italiano',fr:'Français',tr:'Türkçe',pl:'Polski'};
const base='https://www.oficinacam.com/';
const app='https://app.oficinacam.com/';
const repo='https://github.com/gitalexcampos/oficina-cam';
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const homebrew={
  en:['Install on macOS with Homebrew', 'Run in Terminal. Homebrew selects the official DMG for Apple Silicon or Intel.',
      'In our tests, Gatekeeper blocked Oficina CAM 0.100.2 after installation. This version is not notarized by Apple. Keep macOS security enabled.', 'Update or uninstall'],
  pt:['Instalar no macOS com o Homebrew', 'Execute no Terminal. O Homebrew escolhe o DMG oficial para Apple Silicon ou Intel.',
      'Nos testes, o Gatekeeper bloqueou a abertura do Oficina CAM 0.100.2 após a instalação. Esta versão não tem notarização da Apple. Mantenha as proteções do macOS ativadas.', 'Atualizar ou desinstalar'],
  es:['Instalar en macOS con Homebrew', 'Ejecuta el comando en Terminal. Homebrew elige el DMG oficial para Apple Silicon o Intel.',
      'En las pruebas, Gatekeeper bloqueó la apertura de Oficina CAM 0.100.2 tras la instalación. Esta versión no está notarizada por Apple. Mantén activas las protecciones de macOS.', 'Actualizar o desinstalar']
};
function brewInstructions(key) {
  const [title, run, security, help]=homebrew[key];
  return `<section class="brew-install" id="homebrew" aria-labelledby="brew-title">
    <h3 id="brew-title">${title}</h3>
    <p>${run}</p>
    <code dir="ltr">brew install --cask gitalexcampos/tap/oficina-cam</code>
    <p class="brew-security"><strong>${security}</strong></p>
    <a class="text-link" href="https://github.com/gitalexcampos/homebrew-tap#update-or-remove">${help} ↗</a>
  </section>`;
}
const github='<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.86c-2.78.6-3.37-1.18-3.37-1.18-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.89 1.53 2.34 1.09 2.91.83.09-.65.35-1.09.64-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02a9.58 9.58 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.69-4.57 4.94.36.31.68.92.68 1.85v2.75c0 .27.18.58.69.48A10 10 0 0 0 12 2Z"/></svg>';
const watchUrl = 'https://www.youtube.com/watch?v=' + demoVideoId;
function demoPlayer(lang) {
 const params = new URLSearchParams({rel:'0', hl:lang, autoplay:'1', playsinline:'1'});
 if (lang !== 'en') {
  params.set('cc_load_policy','1');
  params.set('cc_lang_pref',lang);
 }
 return esc(`https://www.youtube-nocookie.com/embed/${demoVideoId}?${params}`);
}
const downloadLabels={
 en:['Desktop downloads','All stable releases · Installer downloads, including repeat downloads'],
 pt:['Downloads da versão desktop','Todas as versões estáveis · Inclui downloads repetidos dos instaladores'],
 es:['Descargas de la versión de escritorio','Todas las versiones estables · Incluye descargas repetidas de los instaladores']
};
for(const [key,c] of Object.entries(content)){
 const highlights=release100[key];
 const assistants=release1002[key];
 const [totalLabel,countNote]=downloadLabels[key];
 const url=base+(key==='en'?'':c.file),manual=app+(key==='pt'?'manual.html':`manual-${key}.html`);
 const update=release093[key],gallery=gallery090[key],current=release096[key],latest=release097[key],patch=release0971[key],units=release098[key],next=release099[key];
 const screenshot=name=>'screenshots/'+name+'-'+key+'.webp';
 const heroFile=screenshot('rotary-finish'),workspaceFile=screenshot('cross-walnut-xyz'),indexFile=screenshot('indexed-machining'),simulationFile=screenshot('toolpath');
 const strategies=[...c.strategies.filter(([id])=>id!=='drilling'),...gallery.newOps].map(([id,title,description,tag])=>
   [id,title,latest.strategies[id]??(id==='adaptive2d'?release091[key].adaptive:description),tag]);
 const btn=(label,href,cls='primary')=>`<a class="button ${cls}" href="${href}">${label}</a>`;
 const image=(src,alt,cls='',width=1280,height=720)=>`<a class="image-link ${cls}" href="${src}" data-zoom aria-label="${esc(c.zoom+': '+alt)}"><img src="${src}" alt="${esc(alt)}" loading="lazy" width="${width}" height="${height}"><span class="expand" aria-hidden="true">⤢</span></a>`;
 const screen=(src,alt,priority=false,href=src)=>`<a class="image-link screen" href="${href}" data-zoom aria-label="${esc(c.zoom+' · '+alt)}"><img src="${src}" alt="${esc(alt)}" ${priority?'fetchpriority="high"':'loading="lazy"'} width="1600" height="1000"><span class="expand" aria-hidden="true">⤢</span></a>`;
 const clip=(src,alt,caption,hero=false)=>`<figure class="machining-clip${hero?' hero-visual':''}">
   ${screen(src,alt,hero,src.replace(/\.webp$/,'.gif'))}
   <figcaption><span class="legend-line"></span><span>${esc(caption)}</span>
    <button type="button" class="clip-toggle" hidden data-play="${esc(update.playClip)}" data-stop="${esc(update.stopClip)}"></button>
   </figcaption>
  </figure>`;
 const assetButton=(id,label)=>`<a class="installer" data-asset="${id}" href="${repo}/releases/latest"><span>${label}</span><span class="filetype">${c.download}</span></a>`;
 const strategyCard=([id,title,description,tag])=>{
   const file=`screenshots/${id}-${key}.jpg`;
   const link=guides096[id];
   return `<article class="strategy"><a class="strategy-image" href="${file}" data-zoom aria-label="${esc(c.zoom+' · '+title)}"><img src="${file}" alt="${esc(title+' · '+tag)}" loading="lazy" width="800" height="460"><span class="expand" aria-hidden="true">⤢</span></a><div class="strategy-copy"><span class="tag">${tag}</span><h3>${title}</h3><p>${description}</p>${link?`<a class="text-link" href="${manual}#${link}" aria-label="${esc(current.guide)} · ${esc(title)}">${current.guide} ↗</a>`:''}</div></article>`;
 };
 const schema={'@context':'https://schema.org','@graph':[{'@type':'SoftwareApplication',name:'Oficina CAM',applicationCategory:'DesignApplication',operatingSystem:'Web browser, Windows, macOS, Linux',description:c.description,url:app,downloadUrl:repo+'/releases/latest',isAccessibleForFree:true,license:repo+'/blob/main/LICENSE',offers:{'@type':'Offer',price:'0',priceCurrency:'USD'},featureList:[highlights.title,highlights.pocket,...highlights.cards.map(([title])=>title),next.title,next.axis,units.title,units.ramp,patch.title,patch.language,...latest.highlights.map(([title])=>title),update.indexed,...current.tools.map(x=>x[1]),...[...release095[key].features,...update.operations,...c.features].map(x=>x[0])],screenshot:[heroFile,workspaceFile,indexFile,simulationFile].map(file=>base+file),softwareVersion:version,releaseNotes:repo+'/releases/tag/v'+version,inLanguage:['en','pt-BR','es','de','it','fr','ru','tr','pl'],author:{'@type':'Person',name:'Alex Campos'}},{'@type':'WebPage',name:c.title,url,inLanguage:c.lang,description:c.description},{'@type':'FAQPage',mainEntity:c.faq.map(([q,a])=>({'@type':'Question',name:q,acceptedAnswer:{'@type':'Answer',text:a}}))}]};
 const html=`<!doctype html>
<html lang="${c.lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(c.title)}</title><meta name="description" content="${esc(c.description)}"><meta name="theme-color" content="#101b23"><meta name="robots" content="index,follow"><link rel="canonical" href="${url}">${Object.entries(content).map(([k,v])=>`<link rel="alternate" hreflang="${v.lang}" href="${base+(k==='en'?'':v.file)}">`).join('')}<link rel="alternate" hreflang="x-default" href="${base}"><meta property="og:type" content="website"><meta property="og:site_name" content="Oficina CAM"><meta property="og:title" content="${esc(c.title)}"><meta property="og:description" content="${esc(c.description)}"><meta property="og:url" content="${url}"><meta property="og:locale" content="${c.lang.replace('-','_')}"><meta property="og:image" content="${base}${heroFile}"><meta property="og:image:alt" content="${esc(update.heroAlt)}"><meta name="twitter:card" content="summary_large_image"><link rel="icon" href="logo.svg" type="image/svg+xml"><link rel="stylesheet" href="style.css?v=1002-homebrew"><link rel="stylesheet" href="release-095.css"><link rel="stylesheet" href="release-096.css?v=01001"><link rel="stylesheet" href="guide-pair.css"><script type="application/ld+json">${JSON.stringify(schema).replaceAll('<','\\u003c')}</script><script type="module" src="site.js?v=097-counts"></script></head>
<body id="top" data-language="${key}"><a class="skip" href="#main">${c.skip}</a>
<header class="header"><div class="shell header-inner"><a class="brand" href="${c.file}" aria-label="Oficina CAM"><img src="logo.svg" width="38" height="38" alt=""><span>OFICINA<span class="brand-light"> CAM</span></span></a><button class="menu-toggle" aria-expanded="false" aria-controls="navigation">${c.menu} <span aria-hidden="true">☰</span></button><nav id="navigation" aria-label="${c.menu}">${c.nav.map((n,i)=>`<a href="#${['whats-new','toolpaths','features','downloads'][i]}">${n}</a>`).join('')}${guideLink(key)}</nav><div class="header-actions"><label class="language"><span class="sr-only">${c.language}</span><select aria-label="${c.language}">${Object.entries(content).map(([k,v])=>`<option value="${v.file}" ${k===key?'selected':''}>${{en:'EN',pt:'PT',es:'ES'}[k]}</option>`).join('')}</select></label>${btn(c.web,app,'primary top-cta')}</div></div></header>
<main id="main">
<section class="hero">
 <div class="shell hero-grid">
  <div class="hero-copy">
   <p class="eyebrow">${c.eyebrow}</p><h1>${c.hero}</h1><p class="intro">${c.intro}</p>
   <div class="actions">${btn(c.web,app)}${btn(c.desktop,'#downloads','outline')}</div>
   <div class="hero-links"><a href="#four-axis">${update.discovery} ↓</a><a href="#demo">${c.videoWatch} ▷</a></div>
   <p class="micro">${c.micro}</p>
  </div>
  ${clip(heroFile,update.heroAlt,update.heroCaption,true)}
 </div>
 <div class="shell proof-strip">${c.pill.map(t=>`<span>${t}</span>`).join('')}</div>
</section>
${promo(key)}
<section class="section release-096" id="whats-new" aria-labelledby="whats-new-title">
 <div class="shell">
  <div class="program-order">
   <p class="eyebrow">${current.eyebrow} ${version}</p>
   <h2 id="whats-new-title">${assistants.title}</h2>
   <p>${assistants.detail}</p>
   <p>${assistants.example}</p>
   <div class="actions">${btn(c.desktop,'#downloads','outline')}
    <a class="text-link" href="${manual}#mcp-desktop-ativar">${assistants.guide} ↗</a>
    <a class="text-link" href="${repo}/releases/tag/v${version}">${current.notes} ↗</a></div>
  </div>
  <div class="program-order">
   <p class="eyebrow">OFICINA CAM 0.100.1</p>
   <h3>${release1001[key].title}</h3>
   <p>${release1001[key].detail}</p>
   <a class="text-link" href="${repo}/releases/tag/v0.100.1">${current.notes} ↗</a>
  </div>
  <div class="release-focus tool-release">
   <div>
    <p class="eyebrow">OFICINA CAM 0.100.0</p>
    <h2>${highlights.title}</h2>
    <p class="section-lead">${highlights.intro}</p>
    <div class="actions">${btn(highlights.guide,manual+'#mcp-desktop-chat')}<a class="text-link" href="${repo}/releases/tag/v0.100.0">${current.notes} ↗</a></div>
    <p class="caption">${highlights.privacy}</p>
   </div>
   <div class="program-order">
    <h3>${highlights.pocket}</h3>
    <p>${highlights.detail}</p>
    <p class="caption">${highlights.example}</p>
    <div class="actions"><a class="text-link" href="${manual}#adaptativo-2d">${highlights.link} ↗</a></div>
   </div>
  </div>
  <div class="release-highlights">
   ${highlights.cards.map(([title,detail,id])=>`<article><h3>${title}</h3><p>${detail}</p><a class="text-link" href="${manual}#${id}" aria-label="${esc(current.guide+' · '+title)}">${current.guide} ↗</a></article>`).join('')}
  </div>
  <p class="caption">${highlights.posts} <a class="text-link" href="${manual}#pos-editor-inicio">${current.library} ↗</a></p>
  <div class="release-focus tool-release">
   <div>
    <p class="eyebrow">OFICINA CAM ${previousVersion}</p>
    <h2>${next.title}</h2>
    <p class="section-lead">${next.intro}</p>
    <div class="actions">${btn(next.guide,manual+'#contorno-externo-chanfro-lados')}<a class="text-link" href="${repo}/releases/tag/v${previousVersion}">${current.notes} ↗</a></div>
    <p>${next.tr}</p>
   </div>
   <div class="program-order">
    <h3>${next.axis}</h3>
    <p>${next.text}</p>
    <div class="actions"><a class="text-link" href="${manual}#quatro-orientacao">${next.link} ↗</a></div>
   </div>
  </div>
  <div class="release-focus tool-release">
   <div>
    <p class="eyebrow">OFICINA CAM 0.98.0</p>
    <h2>${units.title}</h2>
    <p class="section-lead">${units.intro}</p>
    <div class="actions">${btn(units.guide,manual+'#unidades')}<a class="text-link" href="${repo}/releases/tag/v0.98.0">${current.notes} ↗</a></div>
   </div>
   <div class="program-order">
    <h3>${units.ramp}</h3>
    <p>${units.text}</p>
    <div class="actions"><a class="text-link" href="${manual}#contorno-externo-rampa">${units.link} ↗</a></div>
   </div>
  </div>
  <div class="release-focus tool-release">
   <div>
    <p class="eyebrow">OFICINA CAM 0.97.1</p>
    <h2>${patch.title}</h2>
    <p class="section-lead">${patch.intro}</p>
    <div class="actions">${btn(patch.guide,manual+'#gcode-por-ferramenta')}<a class="text-link" href="${repo}/releases/tag/v0.97.1">${current.notes} ↗</a></div>
   </div>
   <div class="program-order">
    <h3>${patch.example}</h3>
    <ol>${patch.sequence.map((operation,index)=>`<li><span>0${index+1}</span><b>T${index===1?'2':'1'}</b>${operation}</li>`).join('')}</ol>
    <p>${patch.note}</p>
   </div>
  </div>
  <div class="turkish-guide">
   <div><h3>${patch.language}</h3><p>${patch.languageText}</p></div>
   <a class="text-link" href="${app}manual-tr.html" lang="tr" hreflang="tr">Türkçe kılavuz ↗</a>
  </div>
  <div class="release-focus">
   <div>
    <p class="eyebrow">OFICINA CAM 0.97.0</p>
    <h2>${latest.title}</h2>
    <p class="section-lead">${latest.intro}</p>
    <div class="actions">${btn(latest.explore,manual+'#pos-editor-cps')}<a class="text-link" href="${repo}/releases/tag/v0.97.0">${current.notes} ↗</a></div>
   </div>
   <figure>
    ${image('screenshots/cps-'+key+'.jpg',latest.alt,'',1272,754)}
    <figcaption><span class="legend-line"></span>${latest.caption}</figcaption>
   </figure>
  </div>
  <div class="release-highlights">
   ${latest.highlights.map(([title,body,link,anchor])=>`<article><h3>${title}</h3><p>${body}</p><a class="text-link" href="${manual}#${anchor}">${link} ↗</a></article>`).join('')}
  </div>
  <p class="caption">${latest.compatibility} <a class="text-link" href="${manual}#pos-editor-cps-xyz">${latest.matrix} ↗</a></p>
 </div>
</section>
<section class="section workspace-section" id="cross">
 <div class="shell">
  <div class="section-heading"><div><p class="eyebrow">${c.flowEye}</p><h2>${c.flowTitle}</h2></div><p>${c.flowText}</p></div>
  ${clip(workspaceFile,update.crossAlt,update.crossCaption)}
  <div class="workflow">${c.workflow.map(([t,d],i)=>`<article><span class="workflow-symbol" aria-hidden="true">0${i+1}</span><h3>${t}</h3><p>${d}</p></article>`).join('')}</div>
 </div>
</section>
${render095(key, manual)}
<section class="section rotary" id="four-axis" aria-labelledby="four-axis-title">
 <div class="shell">
  <div class="section-heading">
   <div><p class="eyebrow">OFICINA CAM <span class="stage">${update.experimental}</span></p><h2 id="four-axis-title">${update.title}</h2></div>
   <p>${update.summary}</p>
  </div>
  <div class="indexed-layout">
   ${screen(indexFile,update.indexAlt)}
   <div><h3>${update.indexed}</h3><p>${update.indexedText}</p><p>${update.limits}</p></div>
  </div>
  <div class="continuous-intro"><h3>${update.continuous}</h3><p>${update.continuousText}</p></div>
  <dl class="operations-list">${update.operations.map(([name,detail])=>`<div><dt>${name}</dt><dd>${detail}</dd></div>`).join('')}</dl>
  <p class="rotary-warning">${update.check}</p>
  <div class="release-meta"><h3>${update.also}</h3><p>${update.more} <a class="text-link" href="#controllers">${update.posts}</a></p></div>
  <div class="actions release-guide">${btn(latest.read,manual+'#novidades','dark')}<a class="text-link" href="${manual}#pos-codigos">${current.outputLink}</a><a class="text-link" href="${manual}#pos-operacoes">${current.compare}</a></div>
  <nav class="guide-languages" aria-label="${esc(update.languages)}"><h3>${update.languages}</h3><div>${Object.entries(manuals).map(([code,label])=>`<a lang="${code}" hreflang="${code}" href="${app}${code==='pt'?'manual.html':'manual-'+code+'.html'}">${label}</a>`).join('')}</div></nav>
  <details class="previous-release"><summary>${update.history}</summary><p>${['0.96.0','0.95.0','0.94.0','0.93.0','0.92.0','0.91.0','0.90.0'].map(v=>`<a class="text-link" href="${repo}/releases/tag/v${v}">Oficina CAM ${v}</a>`).join(' · ')}</p></details>
 </div>
</section>
<section class="section video-section" id="demo" aria-labelledby="demo-title">
 <div class="shell">
  <div class="section-heading"><div><p class="eyebrow">${c.videoEye}</p><h2 id="demo-title">${c.videoTitle}</h2></div><p>${c.videoText}</p></div>
  <div class="video-frame">
   <a class="video-poster" href="${watchUrl}" data-player="${demoPlayer(c.lang)}" aria-label="${esc(c.videoLabel)}">
    <img src="assets/demo-096.jpg" alt="" width="1280" height="720" loading="lazy" decoding="async">
    <svg viewBox="0 0 92 64" aria-hidden="true"><rect x="1" y="1" width="90" height="62" rx="16"/><path d="M37 17 63 32 37 47Z"/></svg>
    <time datetime="PT3M31S">3:31</time>
   </a>
  </div>
  <p class="caption"><a class="text-link" href="${watchUrl}">${c.videoLink}</a></p>
 </div>
</section>
<section class="section privacy-section" id="privacy" aria-labelledby="privacy-title"><div class="shell"><div class="section-heading"><div><p class="eyebrow">${c.privacyEye}</p><h2 id="privacy-title">${c.privacyTitle}</h2></div><p>${c.privacyLead}</p></div><div class="privacy-grid">${c.privacyCards.map(([title,text])=>`<article><h3>${title}</h3><p>${text}</p></article>`).join('')}</div><details class="privacy-connections"><summary>${c.privacyConnectionsTitle}</summary><p>${c.privacyConnections}</p></details></div></section>
<section class="section strategies" id="toolpaths">
 <div class="shell">
  <p class="eyebrow">${c.strategyEye}</p>
  <div class="section-heading"><h2>${c.strategyTitle}</h2><p>${c.strategyText}</p></div>
  <h3 id="holes" class="group-title">${current.gallery}</h3>
  <div class="strategy-grid">${[c.strategies.find(([id])=>id==='drilling'),...current.tools].map(strategyCard).join('')}</div>
  <h3 class="group-title">${current.other}</h3>
  <div class="strategy-grid">
   ${strategies.map(strategyCard).join('')}
   <article class="strategy post-guide">
    ${image('screenshots/fanuc-'+key+'.jpg',current.alt)}
    <div class="strategy-copy"><span class="tag">.ofpost · XYZ</span><h3>${current.library}</h3><p>${current.feature[1]}</p><a class="text-link" href="${manual}#pos-fanuc">${current.tutorial} ↗</a></div>
   </article>
  </div>
  <p class="caption strategy-note">${current.safety}</p>
 </div>
</section>
<section class="section cad" id="solidcraft"><div class="shell"><div class="integration-head"><div class="app-pair"><img src="solidcraft.png" alt="SolidCraft" width="55" height="55"><span>+</span><img src="logo.svg" alt="Oficina CAM" width="55" height="55"></div><span class="badge">${c.desktopOnly}</span></div><div class="section-heading"><div><p class="eyebrow">${c.cadEye}</p><h2>${c.cadTitle}</h2></div><p>${c.cadText}</p></div><div class="cad-layout">${image('solidcraft-link.png','SolidCraft + Oficina CAM · '+c.cadSteps[0][0])}<div class="cad-steps">${c.cadSteps.map(([t,d])=>`<article><h3>${t}</h3><p>${d}</p></article>`).join('')}<a class="text-link" href="${manual}#solidcraft-desktop">${c.cadGuide}</a></div></div><p class="caption">${c.cadNote}</p></div></section>
<section class="section mcp" id="mcp"><div class="shell mcp-grid"><div><span class="badge">${c.desktopOnly}</span><p class="eyebrow">${c.mcpEye}</p><h2>${c.mcpTitle}</h2><p class="section-lead">${c.mcpText}</p><div class="mcp-capabilities">${c.mcpRows.map(([t,d])=>`<div><span>${t}</span><p>${d}</p></div>`).join('')}</div><a class="text-link" href="${manual}#mcp-desktop">${c.mcpGuide}</a></div><div class="agent-illustration"><div class="agent-top"><span class="code-icon">{ }</span><span>MCP / OFICINA CAM</span><span>LOCAL</span></div><p class="agent-caption">${c.mcpExample}</p><blockquote>${c.mcpPrompt}</blockquote><ol class="agent-steps">${c.mcpStages.map(t=>`<li><span class="step-square" aria-hidden="true"></span>${t}</li>`).join('')}</ol><div class="agent-bottom"><img src="logo.svg" width="34" height="34" alt=""><span>STL + SETUP + TOOLPATH</span></div></div></div><p class="shell caption mcp-note">${c.mcpNote}</p></section>
<section class="section features" id="features"><div class="shell"><p class="eyebrow">${c.featuresEye}</p><h2>${c.featuresTitle}</h2><div class="feature-grid">${c.features.map(([t,d,guide],i)=>`<article><span class="feature-glyph" aria-hidden="true">${['◇','⌖','╱','▷','◎','▣','⊞','⌘','文','⚙'][i]}</span><div><h3>${t}</h3><p>${d}${guide?` <a class="text-link" href="${manual}#${guide[1]}">${guide[0]} ↗</a>`:''}</p></div></article>`).join('')}</div></div></section>
<section class="section simulation"><div class="shell simulation-grid"><div><p class="eyebrow">${c.simulationEye}</p><h2>${c.simulationTitle}</h2><p class="section-lead">${c.simulationText}</p><p class="caption">${c.simulationNote}</p></div>${screen(simulationFile,update.toolpathAlt)}</div></section>
<section class="section downloads" id="downloads"><div class="shell"><p class="eyebrow">${c.downloadEye}</p><h2>${c.downloadTitle}</h2><article class="web-download"><div><span class="tag">${c.webCardTag}</span><h3>${c.webCard}</h3><p>${c.webCardText}</p></div>${btn(c.web,app)}</article>
<div class="installer-stats" id="installer-stats" hidden>
 <div class="installer-total"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5"/></svg><div><strong data-count="total"></strong> ${totalLabel}</div></div>
 <dl>${[['windows','Windows'],['macos','macOS'],['linux','Linux']].map(([id,name])=>`<div><dt>${name}</dt><dd data-count="${id}"></dd></div>`).join('')}</dl>
 <small>${countNote}</small>
</div>
<div class="release-heading"><h3>${c.releaseLabel} <span id="release-version">v${version}</span></h3><a id="release-files" href="${repo}/releases/tag/v${version}">${c.releaseLink}</a></div><p id="release-status" role="status" data-loading="${esc(c.loading)}" data-ready="${esc(c.ready)}" data-fallback="${esc(c.fallback)}" data-fallback-link="${esc(c.releaseLink)}">${c.loading}</p><div class="download-grid"><article><div class="platform-symbol" aria-hidden="true">⊞</div><h3>${c.windows}</h3>${assetButton('windows-exe','.exe')}${assetButton('windows-msi','.msi')}</article><article><div class="platform-symbol" aria-hidden="true">⌘</div><h3>${c.mac}</h3>${assetButton('mac-arm',c.apple+' · .dmg')}${assetButton('mac-intel',c.intel+' · .dmg')}</article><article><div class="platform-symbol" aria-hidden="true">&gt;_</div><h3>${c.linux}</h3>${assetButton('linux-appimage','AppImage')}${assetButton('linux-deb','Debian · .deb')}</article></div>
${brewInstructions(key)}
<p class="caption">${c.downloadsNote} <a class="text-link" href="${manual}#novidades">${latest.read} ↗</a></p></div></section>
<section class="section roadmap" id="roadmap" aria-labelledby="roadmap-title">
 <div class="shell section-heading">
  <div><p class="eyebrow">${c.roadmapEye}</p><h2 id="roadmap-title">${c.roadmapTitle}</h2></div>
  <div><p>${c.roadmapText}</p><a class="text-link" href="${repo}/issues">${c.roadmapLink}</a></div>
 </div>
</section>
<section class="section community"><div class="shell community-grid"><div><p class="eyebrow">${c.openEye}</p><h2>${c.openTitle}</h2><p class="section-lead">${c.openText}</p><div class="actions">${btn(github+c.contribute,repo,'dark')}${btn(c.source,repo,'text')}</div></div><div class="open-code"><span class="license-monogram">MIT<span>OPEN SOURCE</span></span><ul>${c.contributions.map(x=>`<li><span aria-hidden="true">+</span>${x}</li>`).join('')}</ul></div></div></section>
<section class="section faq"><div class="shell faq-grid"><h2>${c.faqTitle}</h2><div>${c.faq.map(([q,a],i)=>`<details${i===3?' id="controllers"':''}><summary>${q}</summary><p>${a}</p></details>`).join('')}</div></div></section>
<section class="final-cta"><div class="shell"><h2>${c.finalTitle}</h2><p>${c.finalText}</p>${btn(c.web,app)}</div></section>
</main><footer><div class="shell footer-main"><a class="brand" href="#top"><img src="logo.svg" width="32" height="32" alt=""><span>OFICINA CAM</span></a><p>${c.footer}</p><div>${guideLink(key)}<a href="${manual}">${c.manual}</a><a href="${repo}">${c.github}</a><a href="${repo}/blob/main/LICENSE">${c.license}</a><a href="#privacy">${c.privacyLink}</a></div></div><div class="shell footer-bottom"><span>© 2026 Oficina CAM</span><div>${Object.entries(content).map(([k,v])=>`<a href="${v.file}" lang="${v.lang}" hreflang="${v.lang}" ${k===key?'aria-current="page"':''}>${{en:'English',pt:'Português',es:'Español'}[k]}</a>`).join('')}</div></div></footer>
<dialog id="image-dialog" aria-label="${c.zoom}"><button class="dialog-close" aria-label="${c.close}">×</button><img alt=""><p></p></dialog>
<noscript><style>#release-status{display:none}.menu-toggle{display:none}@media(max-width:850px){#navigation{display:flex;flex-wrap:wrap;position:static;padding:0}.header-inner{flex-wrap:wrap}}</style></noscript></body></html>`;
 fs.writeFileSync(new URL(c.file,import.meta.url),html);
}
for(const [key,c] of Object.entries(guides)) {
 fs.writeFileSync(new URL(c.file,import.meta.url),renderGuide(key,base));
}
fs.writeFileSync(new URL('sitemap.xml',import.meta.url),`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">${Object.entries(content).map(([key,c])=>`<url><loc>${base+(key==='en'?'':c.file)}</loc>${Object.entries(content).map(([k,v])=>`<xhtml:link rel="alternate" hreflang="${v.lang}" href="${base+(k==='en'?'':v.file)}"/>`).join('')}</url>`).join('')}${guideSitemap(base)}</urlset>`);
fs.writeFileSync(new URL('robots.txt',import.meta.url),'User-agent: *\nAllow: /\nSitemap: '+base+'sitemap.xml\n');
fs.writeFileSync(new URL('.nojekyll',import.meta.url),'');
console.log('Built three localized homepages and both e-book pages.');
