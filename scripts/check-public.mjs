import assert from 'node:assert/strict';
import {readFileSync, readdirSync, statSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {execFileSync} from 'node:child_process';
import {projects, edges} from '../dist/collection.js';
import {auditions} from '../dist/auditions-data.js';

process.chdir(fileURLToPath(new URL('../', import.meta.url)));
const text = path => readFileSync(path, 'utf8');
const catalogue = JSON.parse(text('catalogue/index.json')).projects;
const ids = catalogue.map(p => p.id);
const urls = catalogue.map(p => p.artifact);
const patch = id => id === 'stitches' ? id : 'stitches-' + id;
function same(actual, expected, label) {
  assert.deepEqual([...actual].sort(), [...expected].sort(), label);
}
assert.equal(catalogue.length, 16);
assert.equal(new Set(ids).size, 16);
assert.equal(new Set(urls).size, 16);
same(Object.keys(projects), ids, 'Atlas');
same(readdirSync('dist/media'), ids, 'Media folders');
const sampler = text('dist/sampler/index.html');
const data = JSON.parse(sampler.match(/id="sampler-data">([^<]+)<\/script>/)[1]);
same(data.projects.map(p => p.id), ids.map(patch), 'Sampler sheets');
same([...sampler.matchAll(/<script data-patch="([^"]+)"/g)].map(m => m[1]), ids.map(patch), 'Canvas patches');
const referenced = new Set();
for (const {id, name, artifact} of catalogue) {
  assert.match(artifact, /^https:\/\/claude\.ai\/artifact\/[A-Za-z0-9]+$/);
  const p = projects[id], sheet = data.projects.find(r => r.id === patch(id));
  assert.equal(p.title, name);
  assert.equal(p.url, artifact);
  assert.equal(sheet.artifact, artifact);
  for (const f of [p.cover, p.thumbnail, p.credit, auditions[id]?.path, ...p.media.flatMap(m => [m.path, m.poster])].filter(Boolean)) {
    assert(f.startsWith('media/' + id + '/') ||
      (id === 'sampler' && /^sampler\/media\/trailer(?:\.mp4|-poster\.jpg)$/.test(f)), f);
    assert(!f.includes('..') && statSync('dist/' + f).isFile(), f);
    referenced.add(f);
  }
}
for (const k of Object.keys(auditions)) assert(ids.includes(k), k);
for (const {a,b} of edges) assert(ids.includes(a) && ids.includes(b), a + ' ' + b);
for (const file of ['README.md', 'dist/collection.js', 'dist/artifacts.html', 'dist/sampler/index.html']) {
  const found = text(file).match(/https:\/\/claude\.ai\/artifact\/[A-Za-z0-9]+/g) || [];
  same(new Set(found), urls, file);
}
for (const file of readdirSync('dist/media', {recursive:true})) {
  if (statSync('dist/media/' + file).isFile()) assert(referenced.has('media/' + file), file);
}
for (const file of readdirSync('dist/sampler/media')) {
  assert(sampler.includes('media/' + file), file);
}
const film = text('scripts/render-trailer.py').split('SHOTS = [')[1].split(']')[0];
same([...film.matchAll(/\('([^']+)'/g)].map(m => m[1]),ids,'Trailer storyboard');
const rootFiles = ['.gitignore','LICENSE','CITATION.cff','README.md','package.json',
  'catalogue/index.json','scripts/check-public.mjs','scripts/render-trailer.py'];
const distFiles = readdirSync('dist', {recursive:true}).map(f=>'dist/'+f).filter(f=>statSync(f).isFile());
const tracked = execFileSync('git',['ls-files','-z'],{encoding:'utf8'}).split('\0').filter(Boolean);
same(tracked,[...rootFiles, ...distFiles],'Only the release and its build tools should be tracked');
for (const f of tracked) {
  if (!/\.(?:html|js|mjs|txt|md|json|css|svg|cff|py)$/.test(f)) continue;
  for (const u of text(f).match(/https:\/\/claude\.ai\/artifact\/[A-Za-z0-9]+/g)||[]) assert(urls.includes(u),f);
}
console.log('Verified 16 Claude artifacts, Atlas entries, cloth patches, trailer shots and ' + distFiles.length + ' site files.');
