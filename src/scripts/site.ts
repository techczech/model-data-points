import { initDialogs, openDialog, closeDialog, isOpen } from './kit/dialog';
import { initKeyboard, bindSingleKeysSwitch } from './kit/keys';
import { cycleTheme } from './kit/theme';
import { initCopy } from './kit/copy';
import { toast } from './kit/toast';
import { scrollToSafe } from './kit/motion';
import { h, terms, matchesAll, highlight, listboxNav, loadJSON } from './kit/search';
import { keyMap } from '../lib/keys';

initDialogs(); initCopy();
const search = document.querySelector<HTMLDialogElement>('#search-dlg')!;
const keys = document.querySelector<HTMLDialogElement>('#keys-dlg')!;
const input = search.querySelector<HTMLInputElement>('input')!;
const results = search.querySelector<HTMLElement>('[role=listbox]')!;
const status = search.querySelector<HTMLElement>('.search-status')!;
const nav = listboxNav(input,results);
type Item = {s:string;t:string;d:string;u:string;k?:string;x?:string};
type Index = {sections:{slug:string;name:string;href:string}[];items:Item[]};
const safeURL = (url: string) => { try { const u=new URL(url,location.origin); return ['http:','https:'].includes(u.protocol) ? u.href : null; } catch {return null;} };
function validIndex(value: unknown) {
  const data = value as Index;
  return Array.isArray(data?.sections) && Array.isArray(data.items) && data.items.length > 0 &&
    data.sections.every(s => typeof s.name === 'string' && typeof s.slug === 'string') &&
    data.items.every(x => data.sections.some(s => s.slug === x.s) &&
      typeof x.t === 'string' && x.t.trim() && typeof x.d === 'string' &&
      typeof x.u === 'string' && x.u.startsWith('/') && new URL(x.u,location.origin).origin === location.origin &&
      (x.k == null || typeof x.k === 'string'));
}
const share = search.querySelector<HTMLAnchorElement>('[data-search-link]')!;
const onSearchPage = location.pathname.replace(/\/$/,'') === '/search';
let renderId=0;
async function renderSearch() {
  const id=++renderId;
  const q=input.value.trim(), ts=terms(q);
  try {
    share.href = q ? '/search/?q=' + encodeURIComponent(q) : '/search/';
    share.textContent = q ? 'Link to these results' : 'All entries and pages';
    if (onSearchPage) history.replaceState(history.state,'',share.href);
    const index=await loadJSON<Index>('/search-index.json',validIndex); if(id!==renderId || !search.open)return;
    results.replaceChildren(); let count=0;
    for(const section of index.sections) {
      const all=index.items.filter(x=>x.s===section.slug && matchesAll(`${x.t} ${x.d} ${x.k || ''}`,ts)).sort((a,b)=>Number(matchesAll(b.t,ts))-Number(matchesAll(a.t,ts)));
      if(!all.length)continue;
      const group=h('div',{role:'group','aria-label':`${section.name}: ${all.length} results`});
      group.append(h('h3',{},`${section.name} (${all.length})`));
      for(const x of all) {
        const url=safeURL(x.u); if(!url)continue;
        const link=h('a',{href:url,role:'option',id:`search-result-${count++}`,'data-source':x.x ? safeURL(x.x) : null},h('strong',{},highlight(x.t,ts)),h('span',{},highlight(x.d,ts)));
        group.append(link);
      }
      results.append(group);
    }
    status.textContent = count ? q ? `${count} ${count===1?'result':'results'} for “${q}”` : 'Search entry titles, summaries and text. Try “OCR”, “Gemma” or “coding”.' : `No results for “${q}”. Try a different search.`;
    if(!q) {
      const suggestions=h('div',{class:'search-suggestions'});
      for(const word of ['OCR','Gemma','coding']) {const b=h('button',{type:'button'},word); b.addEventListener('click',()=>{input.value=word;void renderSearch();input.focus();});suggestions.append(b);}
      results.prepend(suggestions);
    }
    nav.reset();
  } catch {
    if(id!==renderId || !search.open)return;
    results.replaceChildren(h('p',{},'Search is unavailable. Browse ',h('a',{href:'/'},'all entries'),' or ',h('a',{href:'/about/'},'About'),'. Open search again to retry.'));
    status.textContent='The search index could not be loaded.';
  }
}
function openSearch() {openDialog(search,{focus:'input',onClose:()=>{
  if (search.open) return;
  renderId++;
  input.setAttribute('aria-expanded','false');
  if (onSearchPage) history.replaceState(history.state,'','/search/');
}});input.setAttribute('aria-expanded','true');void renderSearch();}
function openKeys(){openDialog(keys,{focus:'[data-single-keys]'});}
input.addEventListener('input',()=>void renderSearch());
input.addEventListener('keydown',e=>{
  if(e.key==='Escape'){e.preventDefault();closeDialog(search);}
  if(e.key==='Enter' && !e.isComposing) {const current=nav.current();const url=e.shiftKey ? current?.dataset.source : current?.getAttribute('href');if(url){e.preventDefault();if(new URL(url).pathname===location.pathname)closeDialog(search);location.assign(url);}}
});
document.querySelectorAll('[data-open-search]').forEach(a=>a.addEventListener('click',e=>{if(e instanceof MouseEvent && (e.metaKey||e.ctrlKey||e.altKey||e.shiftKey))return;e.preventDefault();openSearch();}));
document.querySelectorAll('[data-open-keys]').forEach(b=>b.addEventListener('click',openKeys));
const singleKeys=document.querySelector<HTMLInputElement>('[data-single-keys]')!;
bindSingleKeysSwitch(singleKeys,toast);
singleKeys.addEventListener('change',()=>{
  const note=document.querySelector<HTMLElement>('[data-key-note]')!;
  try {note.hidden=localStorage.getItem('single-keys')===(singleKeys.checked?null:'off');}
  catch {note.hidden=false;}
});
const actions: Record<string,()=>void>={
  theme:()=>{if(singleKeys.checked)cycleTheme();},
  top:()=>{if(singleKeys.checked)scrollToSafe(window,{top:0});}
};
initKeyboard({search:()=>{if(singleKeys.checked)openSearch();},toggleSearch:()=>isOpen(search)?closeDialog(search):openSearch(),help:()=>{if(singleKeys.checked)openKeys();},keys:Object.fromEntries(keyMap.filter(k=>k.action).map(k=>[k.key,actions[k.action!]]))});
document.querySelectorAll('[data-top]').forEach(b=>b.addEventListener('click',()=>scrollToSafe(window,{top:0})));
if(onSearchPage) {input.value=new URLSearchParams(location.search).get('q') || '';openSearch();}

import './list-filter';

const headings=Array.from(document.querySelectorAll<HTMLElement>('main.entry h2[id],main.entry h3[id]'));
const tocLinks=Array.from(document.querySelectorAll<HTMLAnchorElement>('.toc a[href^="#"],.toc-m a[href^="#"]'));
if(headings.length && 'IntersectionObserver' in window) {
  let current=headings[0];
  const observer=new IntersectionObserver(()=>{
    current=headings.filter(h=>h.getBoundingClientRect().top<Math.max(160,innerHeight*.3)).at(-1) || headings[0];
    tocLinks.forEach(a=>{if(a.hash===`#${current.id}`)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');a.classList.toggle('on',a.hash===`#${current.id}`);});
    document.querySelectorAll('.toc li.h2').forEach(li=>li.classList.toggle('open',!!li.querySelector('[aria-current=location]')));
  },{rootMargin:'-10% 0px -65% 0px',threshold:[0,1]});
  headings.forEach(h=>observer.observe(h));
}
document.querySelectorAll('.toc-m a').forEach(a=>a.addEventListener('click',()=>{a.closest('details')!.open=false;}));
const header=document.querySelector('header.site')!;
if('ResizeObserver' in window)new ResizeObserver(()=>document.documentElement.style.setProperty('--header-height',`${header.getBoundingClientRect().height}px`)).observe(header);

