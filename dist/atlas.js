import {projects, families, edges} from './collection.js';
import {initGraph} from './graph.js';
import {makeAudition, stopAudition} from './audition.js';
import {auditions} from './auditions-data.js';
import {initTrails} from './trails.js';

const byId = (id) => document.getElementById(id);
const ordered = Object.values(projects).sort((a,b) => a.name.localeCompare(b.name));
const fileDialog = byId('file-dialog');
const mediaDialog = byId('media-dialog');
const inspector = byId('inspector');
const indexGrid = byId('index-grid');
const gallery = byId('gallery');
const familyFilter = byId('family-filter');
const mediaFilter = byId('media-filter');
const loadMore = byId('load-more');
const fileContent = byId('file-content');
let lastSection = '#patch-map';
let visibleMediaCount = 8;
let viewerGroup = [];
let viewerPosition = 0;
let openFileId = null;
let selectedId = 'stitches';
let beforeTrail = null;
let initialFileTrigger = null;
let initialMediaTrigger = null;

function el(tag, className, content) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (content != null) node.textContent = content;
  return node;
}
function button(className, text, action) {
  const control = el('button', className, text);
  control.type = 'button';
  control.addEventListener('click', action);
  return control;
}
function artifactLink(project) {
  const link = el('a','secondary','Open artifact');
  link.href = project.url;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  link.setAttribute('aria-label','Open '+project.title+' on Claude in a new tab');
  return link;
}
function samplerLink(project) {
  const link = el('a','secondary sampler-patch','Play on the cloth');
  const patchId = project.id === 'stitches'
    ? project.id : 'stitches-' + project.id;
  link.href = 'sampler/#' + patchId;
  link.setAttribute('aria-label','Play the '+project.title+' patch on the Sampler cloth');
  return link;
}
function img(path, alt, lazy = true) {
  const picture = el('img');
  picture.src = path;
  picture.alt = alt;
  picture.decoding = 'async';
  if (lazy) picture.loading = 'lazy';
  return picture;
}
function familyLabel(name) {
  const label = el('span','family-label');
  label.style.setProperty('--family',families[name]);
  const dot = el('i','family-dot');
  dot.setAttribute('aria-hidden','true');
  label.append(dot, name);
  return label;
}
function showConnection(preferred, focusedControl) {
  const mode = byId('edge-filter').value;
  const matches = edges.filter(e => (e.a === selectedId || e.b === selectedId) && (mode === 'all' || e.type === mode));
  const box = byId('connection-note');
  if (!matches.length) {
    box.replaceChildren(el('span','note-format','Connections'),el('p','','No '+(mode==='lineage'?'lineage':'shared technique')+' links mapped for this instrument.'));
    graph.highlightEdge(null);
    return;
  }
  let position = matches.indexOf(preferred);
  if (position < 0) position = 0;
  const edge = matches[position];
  const neighbor = projects[edge.a === selectedId ? edge.b : edge.a];
  const top = el('div','note-top');
  const heading = el('span','note-format',edge.type==='lineage'?'Project lineage':'Shared technique');
  top.append(heading);
  if (matches.length>1) {
    const controls=el('div','note-controls');
    const step=(delta,label,symbol)=>{
      const b=button('note-step',symbol,()=>{endTrail();showConnection(matches[(position+delta+matches.length)%matches.length],label);});
      b.dataset.direction=label;
      b.setAttribute('aria-label',label+' connection');
      return b;
    };
    controls.append(step(-1,'Previous','‹'),el('small','',(position+1)+'/'+matches.length),step(1,'Next','›'));
    top.append(controls);
  }
  const follow=button('follow-link','Linked to '+neighbor.title,()=>{endTrail();graph.select(neighbor.id);selectProject(neighbor.id);inspector.querySelector('.follow-link')?.focus({preventScroll:true});});
  follow.setAttribute('title','Select '+neighbor.title+' on the map');
  box.replaceChildren(top,follow,el('p','',edge.note));
  graph.highlightEdge(edge);
  if (focusedControl) box.querySelector('[data-direction="'+focusedControl+'"]')?.focus({preventScroll:true});
}
function selectProject(id, preferred) {
  selectedId=id;
  const p = projects[id];
  const visual = button('inspector-visual','', () => navigateToFile(p.id));
  visual.setAttribute('aria-label','Explore '+p.title);
  visual.append(img(p.cover,'',false),el('span','focus-label','In focus'));
  const info = el('div','inspector-info');
  const actions = el('div','inspector-actions');
  actions.append(button('primary','Project file',() => navigateToFile(id)),artifactLink(p),samplerLink(p));
  info.append(familyLabel(p.family),el('h3','',p.title),el('p','',p.teaser),actions);
  const note=el('div','connection-note');
  note.id='connection-note';
  const preview=el('div','project-preview');
  preview.append(visual);
  const audition=makeAudition(id);
  if(audition) preview.append(audition);
  else {
    const clip=p.media.find(item=>item.type==='video');
    if(clip) {
      const watch=button('audition','▶  Watch performance',()=>openMedia([{...clip,project:p}],0));
      preview.append(watch);
    }
  }
  inspector.replaceChildren(preview,info,note);
  showConnection(preferred);
}
const graph = initGraph({projects, edges, onSelect(id) {
  endTrail();
  selectProject(id);
  byId('announce').textContent = projects[id].title+'. '+projects[id].teaser;
}, onEdgeSelect(edge) {
  endTrail();
  const id=edge.a===selectedId || edge.b===selectedId ? selectedId : edge.a;
  graph.select(id);
  selectProject(id,edge);
}});
function markTrail(ids) {
  const svg=byId('graph');
  svg.classList.toggle('trail-active',ids.length>0);
  svg.querySelectorAll('.patch-node').forEach(node=>node.classList.toggle('on-trail',ids.includes(node.dataset.project)));
  svg.querySelectorAll('.patch-wire').forEach(wire=>{
    const first=ids.indexOf(wire.dataset.a);
    const second=ids.indexOf(wire.dataset.b);
    wire.classList.toggle('on-trail',first>=0 && second>=0 && Math.abs(first-second)===1);
  });
}
function endTrail() {
  if(!beforeTrail) return;
  trails.clear();
  beforeTrail=null;
  markTrail([]);
}
const trails=initTrails({projects, edges,
  selectStep(id,edge,ids) {
    if(!beforeTrail) beforeTrail={id:selectedId,mode:byId('edge-filter').value};
    graph.setMode('all');
    graph.select(id);
    selectProject(id,edge);
    markTrail(ids);
  },
  reset() {
    const previous=beforeTrail;
    beforeTrail=null;
    markTrail([]);
    if(previous) {
      graph.setMode(previous.mode);
      graph.select(previous.id);
      selectProject(previous.id);
    }
  }
});
byId('edge-filter').addEventListener('change',()=>{endTrail();showConnection();});
selectProject('stitches');

for (const family of Object.keys(families)) {
  const option = el('option','',family);
  familyFilter.append(option);
  byId('map-key').append(familyLabel(family));
}
function renderIndex() {
  indexGrid.replaceChildren();
  for (const p of ordered.filter(p => familyFilter.value === 'all' || p.family === familyFilter.value)) {
    const item = el('a','index-card');
    item.href = '#project/'+p.id;
    const cover = img(p.thumbnail,'');
    cover.className = 'card-art';
    const info = el('div','card-info');
    info.append(familyLabel(p.family),el('h3','',p.title),el('p','',p.subtitle));
    item.append(cover,info);
    indexGrid.append(item);
  }
}
familyFilter.addEventListener('change', renderIndex);
renderIndex();

const allMedia = ordered.flatMap(project => project.media.map(item => ({...item,project})));
const curated = [
  projects.sampler.cover,'media/stitches/cover.webp',projects.signal.cover,'media/tv/performance.mp4',
  'media/desk/lodestone-poster.webp',projects['remote-viewing'].cover,'media/omen/nuremberg.webp','media/deluxe/extreme-botanica.webp'
];
const priority = new Map(curated.map((path,i) => [path,i]));
allMedia.sort((a,b) => (priority.get(a.path) ?? 99) - (priority.get(b.path) ?? 99));
function mediaTile(item, open, compact = false) {
  const tile = button('gallery-tile','',open);
  tile.setAttribute('aria-label',item.project.title+' · '+item.kind+'. '+item.caption);
  const imageBox = el('span','tile-image');
  const thumbnail = item.type === 'video' ? item.poster || item.project.cover : item.path;
  imageBox.append(img(thumbnail,''));
  if (item.type === 'video') {
    const play = el('span','video-mark','▶');
    play.setAttribute('aria-hidden','true');
    imageBox.append(play);
  }
  const label = el('span','tile-label');
  if (compact) label.textContent = item.kind;
  else label.append(el('strong','',item.project.title),el('small','',item.kind));
  tile.append(imageBox,label);
  return tile;
}
function renderGallery(keepPage = false) {
  const subset = allMedia.filter(item => mediaFilter.value === 'all' || item.kind === mediaFilter.value);
  const start = keepPage ? gallery.childElementCount : 0;
  if (!keepPage) gallery.replaceChildren();
  subset.slice(start,visibleMediaCount).forEach((item,i) => {
    gallery.append(mediaTile(item,() => openMedia(subset,start+i)));
  });
  const remaining = subset.length - visibleMediaCount;
  loadMore.hidden = remaining<=0;
  loadMore.textContent = 'Show more media ('+Math.max(remaining,0)+')';
}
mediaFilter.addEventListener('change',() => {visibleMediaCount=8;renderGallery();});
loadMore.addEventListener('click',() => {
  const firstNew = gallery.childElementCount;
  visibleMediaCount += 8;
  renderGallery(true);
  gallery.children[firstNew]?.focus({preventScroll:true});
});
renderGallery();

function renderViewer() {
  const item = viewerGroup[viewerPosition];
  const viewerArt = byId('viewer-art');
  viewerArt.querySelector('video')?.pause();
  let content;
  if (item.type === 'video') {
    content=el('video');
    content.controls=true;
    content.playsInline=true;
    content.preload='metadata';
    content.src=item.path;
    if (item.poster) content.poster=item.poster;
    content.setAttribute('aria-label',item.caption);
  } else content=img(item.path,item.caption,false);
  const caption = el('figcaption','',item.caption);
  viewerArt.replaceChildren(content,caption);
  if(item.project.credit) {
    const credit=el('a','credit-link','Image credits');
    credit.href=item.project.credit;credit.target='_blank';credit.rel='noopener';
    caption.append(' ',credit);
  }
  byId('viewer-label').textContent=item.project.title+' / '+item.kind;
  byId('viewer-counter').textContent=(viewerPosition+1)+' / '+viewerGroup.length;
  byId('viewer-prev').disabled=viewerGroup.length<2;
  byId('viewer-next').disabled=viewerGroup.length<2;
}
function openMedia(group, pos) {
  stopAudition();
  fileContent.querySelector('audio')?.pause();
  viewerGroup=group;
  viewerPosition=pos;
  initialMediaTrigger=document.activeElement;
  renderViewer();
  mediaDialog.showModal();
}
function advanceMedia(direction) {
  viewerPosition=(viewerPosition+direction+viewerGroup.length)%viewerGroup.length;
  renderViewer();
}
byId('viewer-prev').addEventListener('click',()=>advanceMedia(-1));
byId('viewer-next').addEventListener('click',()=>advanceMedia(1));
mediaDialog.addEventListener('keydown',e=>{
  if(e.target.tagName==='VIDEO') return;
  if(e.key==='ArrowLeft'||e.key==='ArrowRight') {
    e.preventDefault();
    advanceMedia(e.key==='ArrowLeft'?-1:1);
  }
});
mediaDialog.addEventListener('close',()=>{
  byId('viewer-art').querySelector('video')?.pause();
  byId('viewer-art').replaceChildren();
  if(initialMediaTrigger?.isConnected) initialMediaTrigger.focus({preventScroll:true});
});

function fileBlock(title) {
  const section=el('section','file-block');
  section.append(el('h3','',title));
  return section;
}
function renderFile(id) {
  const p=projects[id];
  const intro=el('div','file-intro');
  const heading=el('h2','',p.title);
  heading.id='file-title';
  const launch=artifactLink(p);
  launch.textContent='Open Claude artifact';
  launch.className='primary';
  const actions=el('div','project-links');
  actions.append(launch,samplerLink(p));
  for (const {label,href} of p.links || []) {
    const companion=el('a','secondary',label);
    companion.href=href;
    companion.rel='noopener noreferrer';
    companion.target='_blank';
    actions.append(companion);
  }
  intro.append(familyLabel(p.family),heading,el('p','',p.description),actions);
  const clip=auditions[id];
  if(clip) {
    const sample=el('figure','file-audio');
    const label=el('figcaption','','Listen · '+clip.title);
    const audio=el('audio');
    audio.controls=true;
    audio.preload='none';
    audio.src=clip.path;
    audio.setAttribute('aria-label',clip.title+' from '+p.title);
    sample.append(label,audio);
    intro.append(sample);
  }
  const facts=fileBlock(p.id==='sampler'?'Inside the cloth':'Inside the instrument');
  const factList=el('div','file-facts');
  factList.style.setProperty('--family',p.color);
  for(const fact of p.facts) {
    const row=el('div');
    if(typeof fact==='string') row.textContent=fact;
    else row.append(el('strong','',fact.label),fact.value);
    factList.append(row);
  }
  facts.append(factList);
  const art=fileBlock('From the project');
  const thumbGrid=el('div','file-images');
  const group=p.media.map(item=>({...item,project:p}));
  group.forEach((item,i)=>thumbGrid.append(mediaTile(item,()=>openMedia(group,i),true)));
  art.append(thumbGrid);
  if(p.credit) {
    const credit=el('a','credit-link','Image credits');
    credit.href=p.credit;credit.target='_blank';credit.rel='noopener';art.append(credit);
  }
  const relationships=edges.filter(e=>e.a===id||e.b===id);
  const related=fileBlock('Connections');
  const list=el('div','connections');
  relationships.forEach(e=>{
    const other=projects[e.a===id?e.b:e.a];
    const item=el('a','connection');
    item.href='#project/'+other.id;
    item.append(el('strong','',other.title),el('span','connection-type',e.type==='lineage'?'Project lineage':'Shared technique'),el('span','',e.note));
    list.append(item);
  });
  related.append(list);
  fileContent.replaceChildren(intro,facts,art,related);
}
function navigateToFile(id) {
  location.hash='project/'+id;
}
function syncRoute() {
  const sectionId=location.hash.slice(1);
  const id=sectionId.startsWith('project/')?sectionId.slice(8):null;
  if(mediaDialog.open) mediaDialog.close();
  if(id && Object.hasOwn(projects,id)) {
    if(!fileDialog.open) initialFileTrigger=document.activeElement;
    stopAudition();
    if(id!==selectedId) endTrail();
    openFileId=id;
    selectProject(id);
    graph.select(id);
    renderFile(id);
    if(!fileDialog.open) fileDialog.showModal();
    fileDialog.scrollTop=0;
    fileDialog.querySelector('[data-close]').focus({preventScroll:true});
  } else {
    openFileId=null;
    if(fileDialog.open) fileDialog.close();
    const patch=sectionId.startsWith('map/') ? sectionId.slice(4) : '';
    if (Object.hasOwn(projects,patch)) {
      endTrail();
      graph.select(patch);
      selectProject(patch);
      byId('patch-map').scrollIntoView({behavior:'instant'});
    }
    if(['patch-map','instruments','media','top'].includes(sectionId)) lastSection='#'+sectionId;
  }
}
fileDialog.addEventListener('close',()=>{
  fileContent.querySelector('audio')?.pause();
  if(openFileId && location.hash==='#project/'+openFileId) history.replaceState(null,'',lastSection);
  openFileId=null;
  const returnTarget=initialFileTrigger?.isConnected ? initialFileTrigger : inspector.querySelector('.primary');
  returnTarget?.focus({preventScroll:true});
});
for(const dialog of [fileDialog,mediaDialog]) {
  dialog.querySelector('[data-close]').addEventListener('click',()=>dialog.close());
  dialog.addEventListener('click',e=>{
    if(e.target!==dialog) return;
    const rect=dialog.getBoundingClientRect();
    if(e.clientX<rect.left||e.clientX>rect.right||e.clientY<rect.top||e.clientY>rect.bottom) dialog.close();
  });
}
window.addEventListener('hashchange',syncRoute);
syncRoute();
const links=[...document.querySelectorAll('.mast nav a[href^="#"]')];
function activeSection() {
  const offset=Math.min(window.innerHeight*.28,200);
  const current=[...links].reverse().find(a=>document.querySelector(a.hash).getBoundingClientRect().top<offset)||links[0];
  links.forEach(a=>a===current?a.setAttribute('aria-current','location'):a.removeAttribute('aria-current'));
  if(!fileDialog.open) lastSection=current.hash;
}
let scrollFrame=0;
window.addEventListener('scroll',()=>{if(!scrollFrame) scrollFrame=requestAnimationFrame(()=>{activeSection();scrollFrame=0;});},{passive:true});
activeSection();
