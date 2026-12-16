import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {gallery090} from './gallery-090.mjs';
import {content} from './content.mjs';
import {resolveInstallers} from './site.js';

function release(version='v123.4.5') {
  const names=['windows-x64.exe','windows-x64.msi','macos-arm64.dmg','macos-x64.dmg','linux-x64.AppImage','linux-x64.deb'];
  return {tag_name:version,draft:false,prerelease:false,assets:names.map(n=>{
    const name=`Oficina-CAM_${version.slice(1)}_${n}`;
    return {name,browser_download_url:`https://github.com/gitalexcampos/oficina-cam/releases/download/${version}/${name}`};
  })};
}
test('finds all six installers from the returned stable release without pinning a version',()=>{
  for(const version of ['v0.91.0','v0.90.0','v123.4.5','v200.0.0']) {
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
test('missing release assets use no guessed installer URL',()=>{
  assert.deepEqual(resolveInstallers({...release(),assets:[]}).links,{});
});
for(const [language,c] of Object.entries(content)) test(`${language}: complete localized page, SEO, images and latest-release fallback`,()=>{
  assert.deepEqual(Object.keys(c).sort(),Object.keys(content.en).sort());
  assert.deepEqual(c.strategies.map(([id])=>id),['face','contours2d','adaptive2d','profile2d','adaptive3d','parallel','drilling']);
  assert.match(c.strategies.find(([id])=>id==='profile2d')[2],/STEP.*SolidCraft.*G2\/G3/);
  assert.match(c.intro,/STL, STEP, IGES, OBJ/);
  assert.ok(!c.roadmapItems.flat().some(value=>value.includes('STEP')));
  assert.equal(c.features.length,10);
  const html=fs.readFileSync(new URL(c.file,import.meta.url),'utf8');
  assert.ok(html.includes(`<html lang="${c.lang}">`));
  assert.equal((html.match(/<h1>/g)||[]).length,1);
  assert.equal((html.match(/data-asset=/g)||[]).length,6);
  assert.ok(!html.includes('/releases/download/'));
  assert.ok(html.includes('rel="canonical"'));
  assert.ok(html.includes('id="whats-new"'));
  assert.ok(html.includes('/releases/tag/v0.90.0'));
  assert.ok(html.includes('/releases/tag/v0.91.0') && html.includes('#novidades-091'));
  for(const code of ['pt','en','es','de','it','fr'])assert.ok(html.includes('https://app.oficinacam.com/manual'+(code==='pt'?'':'-'+code)+'.html"'));
  assert.doesNotMatch(html.split('id="roadmap"')[1].split('</section>')[0],/3D Adaptive Clearing|Desbaste Adaptativo 3D/i);
  const strategyIds=[...c.strategies,...gallery090[language].newOps].map(([id])=>id);
  assert.equal(strategyIds.length,12);
  for (const id of ['hero','workspace','simulation',...strategyIds]) assert.ok(html.includes(`src="screenshots/${id}-${language}.jpg"`));
  for (const [title] of gallery090[language].plans) assert.ok(html.includes(title));
  assert.equal((html.match(/hreflang="x-default"/g)||[]).length,1);
  assert.ok(!html.includes('undefined'));
  const structured=JSON.parse(html.match(/<script type="application\/ld\+json">(.*?)<\/script>/s)[1]);
  assert.equal(structured['@graph'][0].offers.price,'0');
  const ids=new Set([...html.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]));
  for(const [,target] of html.matchAll(/href="#([^"]+)"/g)) assert.ok(ids.has(target),target);
  for(const [,path] of html.matchAll(/(?:src|href)="([^"#:]+\.(?:jpg|png|svg|css|js|html))"/g)) {
    if(path.startsWith('http')) continue;
    assert.ok(fs.existsSync(new URL(path,import.meta.url)),path);
  }
  for(const [,tag] of html.matchAll(/(<img\b[^>]*>)/g)) assert.ok(/\balt="/.test(tag));
});
