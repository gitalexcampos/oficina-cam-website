import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {release096, guides096} from './release-096.mjs';
import {release097, release0971} from './release-097.mjs';
import {release098} from './release-098.mjs';
import {release099} from './release-099.mjs';
import {release100, release1001, release1002, version as currentVersion} from './release-0100.mjs';
import {release093} from './release-093.mjs';
import {gallery090} from './gallery-090.mjs';
import {content} from './content.mjs';
import {resolveInstallers, formatDownloads} from './site.js';

test('installer totals are localized, consistent and separate from release links', () => {
  const counts = {windows:1504, macos:171, linux:458, total:2133};
  assert.equal(formatDownloads(counts, 'en').total, '2,133');
  assert.equal(formatDownloads(counts, 'pt-BR').total, '2.133');
  for (const invalid of [null, {}, {...counts, total:5180}, {...counts, linux:'458'}, {...counts, macos:-1, total:1961}])
    assert.throws(() => formatDownloads(invalid, 'en'));
  for (const file of ['index.html', 'pt.html', 'es.html']) {
    const html = fs.readFileSync(new URL(file, import.meta.url), 'utf8');
    assert.match(html, /id="installer-stats" hidden/);
    for (const key of Object.keys(counts)) assert.equal(html.split('data-count="'+key+'"').length, 2);
  }
});

function release(version='v123.4.5') {
  const names=['windows-x64.exe','windows-x64.msi','macos-arm64.dmg','macos-x64.dmg','linux-x64.AppImage','linux-x64.deb'];
  return {tag_name:version,draft:false,prerelease:false,assets:names.map(n=>{
    const name=`Oficina-CAM_${version.slice(1)}_${n}`;
    return {name,browser_download_url:`https://github.com/gitalexcampos/oficina-cam/releases/download/${version}/${name}`};
  })};
}
test('finds all six installers from the returned stable release without pinning a version',()=>{
  for(const version of ['v'+currentVersion,'v0.100.0','v0.99.0','v0.98.0','v0.97.1','v0.97.0','v0.96.0','v0.95.0','v0.94.0','v0.93.0','v0.92.0','v0.91.0','v0.90.0','v123.4.5','v200.0.0']) {
    const result=resolveInstallers(release(version));
    assert.equal(result.version,version);
    assert.equal(Object.keys(result.links).length,6);
    for(const url of Object.values(result.links)) assert.ok(url.includes(`/download/${version}/`));
  }
});
test('does not use signatures, stale versions, foreign hosts or prereleases',()=>{
  const r=release();
  r.assets[0].browser_download_url=r.assets[0].browser_download_url.replace('github.com','evil.example');
  r.assets[1].browser_download_url=r.assets[1].browser_download_url.replace('/v123.4.5/','/v122.0.0/');
  r.assets[2].name+='.sig';
  const links=resolveInstallers(r).links;
  assert.equal(links['windows-exe'],undefined);
  assert.equal(links['windows-msi'],undefined);
  assert.equal(links['mac-arm'],undefined);
  assert.throws(()=>resolveInstallers({...r,prerelease:true}));
  assert.throws(()=>resolveInstallers({...r,draft:true}));
});
test('incomplete and modified installer links keep the stable release fallback',()=>{
  const r=release('v'+currentVersion);
  r.assets[0].state='starter';
  r.assets[1].size=0;
  r.assets[2].browser_download_url+='?other';
  r.assets[3].browser_download_url+='#fragment';
  const links=resolveInstallers(r).links;
  assert.equal(Object.keys(links).length,2);
  assert.ok(Object.values(links).every(url=>url.includes('_linux-x64.')));
});
test('assets must name the release exactly even when hosted under the right tag',()=>{
  const r=release('v0.93.0');
  for(const item of r.assets){
    item.name=item.name.replace('0.93.0','0.92.0');
    item.browser_download_url=item.browser_download_url.replace('_0.93.0_', '_0.92.0_');
  }
  assert.deepEqual(resolveInstallers(r).links,{});
  assert.throws(()=>resolveInstallers(release('v0.93.0-rc.1')));
});
test('missing release assets use no guessed installer URL',()=>{
  assert.deepEqual(resolveInstallers({...release(),assets:[]}).links,{});
});
for(const language of Object.keys(content)) test(`${language}: both full-window simulations use localized, looping 16:10 GIFs`,()=>{
  for(const name of ['rotary-finish','cross-walnut-xyz']){
    const gif=fs.readFileSync(new URL(`screenshots/${name}-${language}.gif`,import.meta.url));
    assert.equal(gif.toString('ascii',0,6),'GIF89a');
    assert.equal(gif.readUInt16LE(6)*5,gif.readUInt16LE(8)*8);
    assert.ok(gif.includes('NETSCAPE2.0'));
  }
});
test('the demo uses one local cover and a click-only player with localized captions',()=>{
  const cover=fs.readFileSync(new URL('assets/demo-096.jpg',import.meta.url));
  assert.equal(cover.readUInt16BE(0),0xffd8);
  assert.ok(cover.length<350000);
  for(const [key,c] of Object.entries(content)){
    const html=fs.readFileSync(new URL(c.file,import.meta.url),'utf8');
    const demo=html.split('id="demo"')[1].split('</section>')[0];
    assert.doesNotMatch(html,/<iframe\b|<(?:img|script|link)\b[^>]*https?:\/\/[^" ]*(?:youtube|ytimg)\./i);
    assert.match(demo,/<img src="assets\/demo-096\.jpg"[^>]+loading="lazy"/);
    const watch='https://www.youtube.com/watch?v=hsHKA9vEAYA';
    assert.ok(demo.includes(`class="video-poster" href="${watch}"`));
    assert.ok(demo.includes(`href="${watch}">${c.videoLink}</a>`));
    assert.ok(demo.includes(`aria-label="${c.videoLabel}"`));
    const url=new URL(demo.match(/data-player="([^"]+)"/)[1].replaceAll('&amp;','&'));
    assert.equal(url.origin+url.pathname,'https://www.youtube-nocookie.com/embed/hsHKA9vEAYA');
    assert.equal(url.searchParams.get('hl'),c.lang);
    assert.equal(url.searchParams.get('autoplay'),'1');
    assert.equal(url.searchParams.get('playsinline'),'1');
    assert.equal(url.searchParams.get('cc_load_policy'),key==='en'?null:'1');
    assert.equal(url.searchParams.get('cc_lang_pref'),key==='en'?null:c.lang);
  }
});
for(const [language,c] of Object.entries(content)) test(`${language}: complete localized page, SEO, images and latest-release fallback`,()=>{
  assert.deepEqual(Object.keys(c).sort(),Object.keys(content.en).sort());
  assert.deepEqual(c.strategies.map(([id])=>id),['face','contours2d','adaptive2d','profile2d','adaptive3d','parallel','drilling']);
  assert.match(c.strategies.find(([id])=>id==='profile2d')[2],/STEP.*SolidCraft.*G2\/G3/);
  assert.match(c.webCardText,/STL, STEP, IGES, OBJ, DXF, SVG, PNG/);
  const update=release093[language];
  assert.deepEqual(Object.keys(update).sort(),Object.keys(release093.en).sort());
  assert.equal(c.features.length,10);
  const html=fs.readFileSync(new URL(c.file,import.meta.url),'utf8');
  assert.ok(html.includes(`<html lang="${c.lang}">`));
  assert.equal((html.match(/<h1>/g)||[]).length,1);
  assert.equal((html.match(/data-asset=/g)||[]).length,6);
  assert.ok(!html.includes('/releases/download/'));
  assert.ok(html.includes('rel="canonical"'));
  assert.ok(html.includes('id="whats-new"'));
  assert.ok(html.includes('/releases/tag/v0.90.0'));
  for(const version of ['0.96.0','0.95.0','0.94.0','0.93.0','0.92.0','0.91.0'])assert.ok(html.includes('/releases/tag/v'+version));
  assert.doesNotMatch(html,/#novidades-0\d+/);
  for(const code of ['pt','en','es','de','it','fr','tr','pl'])assert.ok(html.includes('https://app.oficinacam.com/manual'+(code==='pt'?'':'-'+code)+'.html"'));
  assert.doesNotMatch(html.split('id="roadmap"')[1].split('</section>')[0],/3D Adaptive Clearing|Desbaste Adaptativo 3D/i);
  const strategyIds=[...c.strategies,...gallery090[language].newOps,...release096[language].tools].map(([id])=>id);
  assert.equal(strategyIds.length,17);
  for (const id of strategyIds) assert.ok(html.includes(`src="screenshots/${id}-${language}.jpg"`));
  for(const [title,description] of update.operations)assert.ok(html.includes(title)&&html.includes(description));
  const roadmap=html.split('id="roadmap"')[1].split('</section>')[0];
  assert.ok(roadmap.includes(c.roadmapText));
  assert.doesNotMatch(roadmap,/MitCad|[4] (eixos|ejes)|fourth.axis/i);
  assert.match(roadmap,/short term|curto prazo|corto plazo/);
  assert.equal(update.operations.length,5);
  for(const link of ['#downloads','#controllers','#whats-new','#demo'])assert.ok(html.includes('href="'+link+'"'));
  for(const controller of ['Mach3','Mach4','GRBL 1.1','LinuxCNC','DDCS 3.1','DDCS 4.1','DDCS Expert','FluidNC','Estlcam','MASSO G3','FANUC 0i-MF Plus','SINUMERIK 828D'])assert.ok(html.includes(controller));
  const featured=[...html.matchAll(/<img src="(screenshots\/[^"]+\.webp)"/g)].map(m=>m[1]);
  const localized=id=>'screenshots/'+id+'-'+language+'.webp';
  assert.deepEqual(featured,['rotary-finish','cross-walnut-xyz','indexed-machining','toolpath'].map(localized));
  const clips=[...html.matchAll(/<figure class="machining-clip[^"]*">([\s\S]*?)<\/figure>/g)].map(m=>m[1]);
  assert.equal(clips.length,2);
  for(const [i,caption] of [update.heroCaption,update.crossCaption].entries()){
    const poster=featured[i],gif=poster.replace(/\.webp$/,'.gif');
    assert.ok(clips[i].includes('href="'+gif+'"'));
    assert.ok(clips[i].includes('src="'+poster+'"'));
    assert.ok(clips[i].includes('data-play="'+update.playClip+'" data-stop="'+update.stopClip+'"'));
    assert.ok(clips[i].includes(caption));
    assert.ok(caption.endsWith(i===0?'50×':'200×'));
  }
  assert.ok(clips[0].includes(update.heroAlt));
  assert.ok(clips[0].includes('fetchpriority="high"'));
  assert.ok(clips[1].includes('loading="lazy"'));
  const cross=html.split('id="cross"')[1].split('</section>')[0];
  assert.match(cross,/3[- ](?:axis|eixos|ejes)/i);
  assert.match(cross,/walnut|nogueira|nogal/i);
  assert.ok(cross.includes(update.crossAlt));
  assert.doesNotMatch(html,/cross-machining-|<img[^>]+src="[^"]+\.gif"/);
  for(const image of featured){
    const bytes=fs.readFileSync(new URL(image,import.meta.url));
    assert.equal(bytes.toString('ascii',8,12),'WEBP');
    assert.ok(bytes.length<900000,image+' is too large');
  }
  assert.equal((html.match(/hreflang="x-default"/g)||[]).length,1);
  assert.ok(!html.includes('undefined'));
  const structured=JSON.parse(html.match(/<script type="application\/ld\+json">(.*?)<\/script>/s)[1]);
  const software=structured['@graph'][0];
  assert.equal(software.offers.price,'0');
  assert.equal(software.softwareVersion,currentVersion);
  assert.equal(software.releaseNotes,'https://github.com/gitalexcampos/oficina-cam/releases/tag/v'+currentVersion);
  assert.equal(software.downloadUrl,'https://github.com/gitalexcampos/oficina-cam/releases/latest');
  for(const [title] of release097[language].highlights)assert.ok(software.featureList.includes(title));
  assert.deepEqual(software.inLanguage,['en','pt-BR','es','de','it','fr','ru','tr','pl']);
  assert.ok(software.featureList.includes(release100[language].title));
  assert.ok(html.includes(release100[language].languages));
  assert.ok(html.includes('id="release-files" href="'+software.releaseNotes+'"'));
  assert.ok(software.featureList.includes(release0971[language].language));
  assert.ok(software.featureList.includes(release0971[language].title));
  assert.deepEqual(software.screenshot,featured.map(file=>'https://www.oficinacam.com/'+file));
  const ids=new Set([...html.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]));
  for(const [,target] of html.matchAll(/href="#([^"]+)"/g)) assert.ok(ids.has(target),target);
  for(const [,path] of html.matchAll(/(?:src|href)="([^"#:]+\.(?:gif|webp|jpg|png|svg|css|js|html))"/g)) {
    if(path.startsWith('http')) continue;
    assert.ok(fs.existsSync(new URL(path,import.meta.url)),path);
  }
  for(const [,tag] of html.matchAll(/(<img\b[^>]*>)/g)) assert.ok(/\balt="/.test(tag));
});


const read=file=>fs.readFileSync(new URL(file,import.meta.url),'utf8');
const bookPages=['ebook.html','ebook-pt.html'];
const map=read('sitemap.xml');
for (const [lang, c] of Object.entries(content)) test(lang+': direct e-book links and localized release highlights',()=>{
  const html=read(c.file);
  const target=bookPages[Number(lang==='pt')];
  const callout=html.split('id="ebook"')[1].split('</section>')[0];
  assert.match(callout,/PDF.*EPUB.*US\$ 10/);
  assert.ok(callout.includes('href="'+target+'"'));
  assert.ok(html.split('</header>')[0].includes('href="'+target+'"'));
  assert.ok(html.split('<footer>')[1].includes('href="'+target+'"'));
  assert.ok(callout.includes('assets/ebook/cover-pt.webp')&&callout.includes('assets/ebook/cover-en.webp'));
  if(lang==='es') assert.match(callout,/Ver la guía en inglés/);
  assert.ok(!html.includes('pay.hotmart.com'));
  const recent=html.split('id="whats-new"')[1].split('</section>')[0];
  assert.deepEqual(Object.keys(release097[lang]).sort(),Object.keys(release097.en).sort());
  for(const feature of ['0.97.0','G53','G28','M00','M6','Estlcam','UCCNC','Mach3Mill','GRBL','Fusion','.cps','44253',release097[lang].title]) assert.ok(recent.includes(feature),feature);
  assert.ok(!recent.includes('0.96.0'));
  assert.ok(html.includes('OFICINA CAM '+currentVersion+'  / '));
  for (const feature of [release098[lang].title,release098[lang].ramp,'1/4 in','#unidades','#contorno-externo-rampa']) assert.ok(recent.includes(feature),feature);
  for (const feature of [release099[lang].title,release099[lang].axis,release099[lang].tr,'#quatro-orientacao','#contorno-externo-chanfro-lados','/releases/tag/v0.98.0']) assert.ok(recent.includes(feature),feature);
  const update=release100[lang];
  const [latestUpdate,previousUpdate]=recent.split('OFICINA CAM 0.100.1');
  const latestFix=previousUpdate.split('OFICINA CAM 0.100.0')[0];
  assert.deepEqual(Object.keys(release1002[lang]),Object.keys(release1002.en));
  for(const token of [...Object.values(release1002[lang]),'#mcp-desktop-ativar','/releases/tag/v'+currentVersion,'href="#downloads"'])
    assert.ok(latestUpdate.includes(token),token);
  for(const token of [release1001[lang].title,release1001[lang].detail,'/releases/tag/v0.100.1'])
    assert.ok(latestFix.includes(token),token);
  assert.ok(recent.includes('/releases/tag/v0.100.0'));
  assert.deepEqual(Object.keys(update),Object.keys(release100.en));
  for(const token of [update.title,update.pocket,update.posts,update.example,'#mcp-desktop-chat','#adaptativo-2d','/releases/tag/v0.99.0','ADTECH 4646','SZGH 1000']) assert.ok(recent.includes(token),token);
  for(const [title,detail,anchor] of update.cards) assert.ok(recent.includes(title)&&recent.includes(detail)&&recent.includes('#'+anchor));
  assert.ok(html.includes('hreflang="pl" href="https://app.oficinacam.com/manual-pl.html">Polski</a>'));
  const patch=release0971[lang];
  assert.deepEqual(Object.keys(patch).sort(),Object.keys(release0971.en).sort());
  for(const token of [currentVersion,patch.title,patch.language,'ZIP','Türkçe','/releases/tag/v0.97.0','/releases/tag/v'+currentVersion,'/manual-tr.html','/manual'+(lang==='pt'?'':'-'+lang)+'.html#gcode-por-ferramenta'])assert.ok(recent.includes(token),token);
  assert.deepEqual([...recent.matchAll(/<b>(T[12])<\/b>([^<]*)<\/li>/g)].map(m=>[m[1],m[2]]),patch.sequence.map((name,i)=>[i===1?'T2':'T1',name]));
  assert.match(html,/<a lang="tr" hreflang="tr" href="https:\/\/app\.oficinacam\.com\/manual-tr.html">Türkçe<\/a>/);
  assert.ok(html.includes('.ofpost'));
  assert.ok(html.includes(release097[lang].read));
  assert.ok(html.includes('id="holes"'));
  assert.ok(recent.includes('screenshots/cps-'+lang+'.jpg'));
  const screenshot=fs.readFileSync(new URL('screenshots/cps-'+lang+'.jpg',import.meta.url));
  assert.equal(screenshot.readUInt16BE(),0xffd8);
  assert.ok(screenshot.length>5000 && screenshot.length<700000);
  for(const body of Object.values(release097[lang].strategies))assert.ok(html.includes(body));
  const setups=html.split('id="setups"')[1].split('</section>')[0];
  for(const feature of ['G54','G55','32','LinuxCNC','FluidNC'])assert.ok(setups.includes(feature),feature);
  const manual='https://app.oficinacam.com/manual'+(lang==='pt'?'':'-'+lang)+'.html#';
  for(const anchor of ['pos-editor-cps','pos-editor-cps-xyz','pos-editor-retracoes','gcode-estlcam','operacoes-ligacoes']) assert.ok(recent.includes(manual+anchor),anchor);
  for(const anchor of [...Object.values(guides096),'pos-fanuc','pos-codigos','pos-operacoes','novidades'])assert.ok(html.includes(manual+anchor),anchor);
  assert.ok(html.includes('screenshots/fanuc-'+lang+'.jpg'));
  assert.equal(release096[lang].tools.length,5);
  for(const [id, title] of release096[lang].tools){
    assert.ok(html.includes('<h3>'+title+'</h3>'));
    const photo=fs.readFileSync(new URL('screenshots/'+id+'-'+lang+'.jpg',import.meta.url));
    assert.equal(photo.readUInt16BE(),0xffd8);
    assert.ok(photo.length>5000 && photo.length<700000,id);
  }
  assert.ok(html.includes('id="four-axis"'));
  const ids=[...html.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);
  assert.equal(new Set(ids).size,ids.length);
});
for (const [i, file] of bookPages.entries()) test(file+': one bilingual USD offer, local illustrations and sample only',()=>{
  const html=read(file);
  const language=i?'pt':'en';
  const expected='https://pay.hotmart.com/N109081177K?off=4e6yj8h5&hotfeature=51';
  assert.ok(html.includes('<html lang="'+(i?'pt-BR':'en')+'">'));
  assert.equal((html.match(/<h1>/g)||[]).length,1);
  assert.ok(html.includes('US$ 10')&&html.includes('PDF')&&html.includes('EPUB'));
  assert.doesNotMatch(html,/R\$|BRL|undefined|\.pdf\b|\.epub\b/i);
  const buttons=[...html.matchAll(/<a href="([^"]+)" class="purchase/g)];
  assert.equal(buttons.length,3);
  for(const [,url] of buttons) assert.equal(url.replaceAll('&amp;','&'),expected);
  const book=JSON.parse(html.match(/<script type="application\/ld\+json">(.*?)<\/script>/s)[1]);
  assert.equal(book['@type'],'Book');
  assert.equal(book.offers.price,'10');
  assert.equal(book.offers.priceCurrency,'USD');
  assert.equal(book.offers.url,expected);
  assert.equal(book.numberOfPages,188);
  assert.equal(book.url,'https://www.oficinacam.com/'+file);
  assert.ok(html.includes('rel="canonical" href="'+book.url+'"'));
  assert.ok(html.includes('href="'+bookPages[1-i]+'"'));
  assert.ok(map.includes('<loc>'+book.url+'</loc>'));
  assert.ok(html.includes('assets/ebook/cover-'+language+'.webp'));
  for (const n of [13,71,111]) assert.ok(html.includes('href="assets/ebook/page-'+n+'-'+language+'.webp"'));
  assert.equal((html.match(/class="choice"/g)||[]).length,3);
  for(const [,src] of html.matchAll(/(?:src|href)="([^":#]+)"/g)) assert.ok(fs.existsSync(new URL(src,import.meta.url)),src);
  for(const [,target] of html.matchAll(/href="#([^"]+)"/g))assert.ok(html.includes('id="'+target+'"'));
});
test('no book downloads in the public media directory',()=>{
  const files=fs.readdirSync(new URL('assets/ebook/',import.meta.url));
  assert.equal(files.filter(f=>/\.(?:pdf|epub|zip)$/i.test(f)).length,0);
  assert.equal(files.filter(f=>f.startsWith('page-')).length,6);
});

test('Homebrew command and macOS security notice appear next to the existing DMGs in each language',()=>{
  for(const [file, heading] of [['index.html','Install on macOS'],['pt.html','Instalar no macOS'],['es.html','Instalar en macOS']]){
    const html=read(file);
    const downloads=html.split('id="downloads"')[1].split('</section>')[0];
    const instruction=downloads.split('id="homebrew"')[1];
    assert.ok(instruction?.includes(heading), file);
    assert.ok(instruction.includes('Apple Silicon') && instruction.includes('Intel'));
    assert.match(instruction,/<p class="brew-security"><strong>[^<]*Gatekeeper[^<]*0\.100\.2[^<]*Apple[^<]*macOS/);
    assert.ok(instruction.includes('https://github.com/gitalexcampos/homebrew-tap#update-or-remove'));
    assert.ok(instruction.includes('>brew install --cask gitalexcampos/tap/oficina-cam</code>'));
    assert.doesNotMatch(instruction,/--no-quarantine|xattr|sudo|spctl/);
    assert.equal((downloads.match(/· \.dmg/g)||[]).length,2);
  }
});
