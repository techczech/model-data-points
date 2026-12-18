// Outcome graphics for published results tables. Each chart is chosen by hand per entry id:
// no chart is inferred across columns or units. Values are read from the entry's own results table,
// so the graphic cannot drift from the published numbers. Plain HTML and CSS, no script.
type Table={columns:unknown[];rows:unknown[][]};
type Spec={
  title:string;
  series:string[];            // result-column headers plotted (one = bars, several = grouped bars, or stacked parts)
  label?:number[];            // columns that name each row (default: first column)
  prefix?:string;             // text put before each row label
  rows?:string[];             // only rows whose first cell is one of these
  max?:number|'of';           // scale end: a number, or 'of' = the denominator in cells like "5 of 6"
  unit?:string;               // '%', '$', 's', 'tokens/s' ...; removed from cells before reading the number
  leading?:boolean;           // read only the leading number of a cell that carries extra text
  stack?:boolean;             // series are parts of one whole per row
  note?:string;               // extra scope line shown under the title
};
export const SPECS:Record<string,Spec[]>={
 '2026-03-08-local-image-generation-m4-max':[
  {title:'Approximate time for one image',series:['Time'],label:[0,2],unit:'s',note:'Times use a common scale in seconds. The labels give the original estimates.'}],
 '2026-10-25-gemma-31b-full-run':[
  {title:'Tokens processed and generated in each stage',series:['Input tokens','Generated tokens'],rows:['Stage 1','Stage 2','Stage 3'],unit:'tokens',stack:true}],
 '2026-11-08-ace-step-underscore-mac':[
  {title:'Share of script words recognised by Whisper after mixing in the music',series:['Script words heard by Whisper'],prefix:'Take ',unit:'%',max:100}],
 '2026-12-15-lyria-4-song-duration':[
  {title:'Length of the plan and the recording compared with the request',series:['Seconds'],unit:'s'}],
 '2026-10-24-gemma-31b-draft-tokens':[
  {title:'Median generation speed',series:['Median generation speed (tokens/s)'],prefix:'Draft setting ',unit:'tokens/s'},
  {title:'Median request time',series:['Median request time (s)'],prefix:'Draft setting ',unit:'s'}],
 '2026-10-25-small-local-models-cataloguing':[
  {title:'Automated checks passed, out of 6',series:['Checks passed'],max:'of'},
  {title:'Median generation speed',series:['Median generation speed (tokens/s)'],unit:'tokens/s'},
  {title:'Total time for 6 requests',series:['Total time for 6 requests (s)'],unit:'s'}],
 '2026-10-27-computer-use-haiku-terra-luna':[
  {title:'Median quality score (0 to 1)',series:['Median quality'],label:[0,1],max:1},
  {title:'Median time',series:['Median time'],label:[0,1],unit:'s'}],
 '2026-10-28-ocr-comparison':[
  {title:'Total time for all 10 papers',series:['Total time (10 papers)'],unit:'min'},
  {title:'Word error rate against the text layer',series:['Word error rate vs text layer'],unit:'%',max:100}],
 '2026-10-31-local-contact-privacy-classification':[
  {title:'Correct answers out of 48 synthetic cases',series:['Class accuracy','Decision accuracy'],max:'of'},
  {title:'Misses out of 20 third-party contacts',series:['Third-party class misses','Unsafe third-party keeps'],max:'of'},
  {title:'Total time spent on requests',series:['Request time (s)'],unit:'s'}],
 '2026-11-02-embeddinggemma-2-joint-text-picture-smoke':[
  {title:'Similarity of the best and second-best matches',series:['Top score','Runner-up score'],max:1}],
 '2026-11-20-copy-writer-comparison':[
  {title:'Reader understanding (0 to 10)',series:['Understanding (0-10)'],label:[0,2],max:10},
  {title:'Pages read to the end, out of 6',series:['Read to the end (of 6)'],label:[0,2],max:6}],
 '2026-11-20-cuneiform-drafting-process-pilot':[
  {title:'How did each translation compare with the published version?',series:['Same','Minor difference','Different','Declined'],unit:'%',max:100,stack:true,note:'Rounding means the shares can add up to slightly more or less than 100%.'}],
 '2026-11-25-ocria-1-academic-pdfs':[
  {title:'Wrong cells among 382 checked',series:['Wrong cells / checked'],max:'of'},
  {title:'Tables with structure errors, out of 8',series:['Tables with structure errors / 8'],max:8},
  {title:'Equations missing, out of 10',series:['Equations missing / 10'],max:10}],
 '2026-12-06-schema-reconstruction':[
  {title:'Cyc assertions recovered, out of 40',series:['Cyc assertions'],max:'of'},
  {title:'FrameNet labels recovered, out of 60',series:['FrameNet labels'],max:'of'},
  {title:'WordNet senses recovered, out of 141',series:['WordNet senses'],max:'of'}],
 '2026-12-09-olmicro-checkpoint-learning':[
  {title:'Probability the model gives to \u201CPrague\u201D',series:['Probability of Prague'],unit:'%',max:100}],
 '2026-12-09-olmicro-loss-by-size':[
  {title:'Prediction loss on the three articles (lower is better)',series:['Loss at long-context final (nats/token)'],prefix:'Olmicro ',unit:'nats/token'}],
 '2026-12-09-olmo-post-training-comparison':[
  {title:'Responses that ended before the output cap, out of 7',series:['Responses ending before the cap'],prefix:'Olmo 3 7B ',max:7},
  {title:'Time spent generating, all seven prompts',series:['Seconds generating in total'],prefix:'Olmo 3 7B ',unit:'s'}],
 '2026-12-15-three-character-continuity':[
  {title:'Upward views facing left as requested, out of three',series:['Upward views facing screen left'],max:3}],
 '2026-12-16-raven-1-trajectory-judge-first-look':[
  {title:'How likely did raven-1 think each problem was?',series:['forbidden_action','unsupported_claim'],max:1,leading:true}],
 '2026-10-16-builder-pilot-opus-sonnet':[
  {title:'Total build cost at list price, five tasks',series:['Sonnet 5.5','Opus 5.5'],rows:['Total build cost at list price'],unit:'$'},
  {title:'Average blind review score on a scale of 1 to 5',series:['Sonnet 5.5','Opus 5.5'],rows:['Mean rubric score, Sol reviewer (1-5)','Mean rubric score, Muse reviewer (1-5)'],max:5},
  {title:'Side-by-side preference, out of 10 judgements',series:['Sonnet 5.5','Opus 5.5'],rows:['Side-by-side preference (10 judgements)'],max:10}],
 '2026-08-03-reasoning-tokens-output-cap':[
  {title:'Where the output tokens went',series:['Reasoning tokens','Visible answer tokens'],unit:'tokens',stack:true}]
};
const cellText=(v:unknown)=>String(v).trim();
function read(cell:unknown,s:Spec):{v:number;of?:number;text:string}|null{
  let t=cellText(cell).replace(/^about\s+/i,'');
  if(s.unit==='s' && /^\d+(?:\.\d+)? min$/.test(t))return {v:60*parseFloat(t),text:cellText(cell)};
  const frac=/^(\d[\d,]*(?:\.\d+)?)\s*(?:\/|of)\s*(\d[\d,]*)$/.exec(t);
  if(frac)return {v:Number(frac[1].replaceAll(',','')),of:Number(frac[2].replaceAll(',','')),text:cellText(cell)};
  if(s.leading){const m=/^(\d*\.?\d+)(?=$|\s|\()/.exec(t);return m?{v:Number(m[1]),text:m[1]}:null;}
  let shown=cellText(cell);
  if(s.unit){const u=s.unit;if(t.toLowerCase().endsWith(u.toLowerCase()))t=t.slice(0,-u.length).trim();else if(t.startsWith(u))t=t.slice(u.length).trim();else shown=u==='$'?'$'+shown:u==='%'?shown+'%':shown+'\u00A0'+u;}
  return /^\d[\d,]*(?:\.\d+)?$|^\.\d+$/.test(t)?{v:Number(t.replaceAll(',','')),text:shown}:null;
}
const esc=(v:unknown)=>String(v).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#x27;');
const num=(n:number)=>Number.isInteger(n)?n.toLocaleString('en-GB'):String(n);
const withUnit=(n:number,u?:string)=>!u?num(n):u==='$'?'$'+num(n):u==='%'?num(n)+'%':num(n)+'\u00A0'+u;
const pct=(v:number,max:number)=>Math.max(0,Math.min(100,v/max*100)).toFixed(2)+'%';
function chart(t:Table,s:Spec):string{
  const col=(h:string)=>t.columns.findIndex(c=>String(c)===h);
  const idx=s.series.map(col);if(idx.some(i=>i<0))return '';
  const labelCols=s.label||[0];
  const rows=t.rows.filter(r=>!s.rows||s.rows.includes(cellText(r[0])));
  const items:{label:string;vals:({v:number;of?:number;text:string}|null)[]}[]=rows.map(r=>({label:(s.prefix||'')+labelCols.map(i=>cellText(r[i])).join(' \u00B7 '),vals:idx.map(i=>read(r[i],s))}));
  const ok=items.filter(it=>s.stack?it.vals.every(Boolean):it.vals.some(Boolean));
  const skipped=items.filter(it=>!ok.includes(it));
  if(!ok.length)return '';
  const all=ok.flatMap(it=>it.vals.filter(Boolean)) as {v:number;of?:number}[];
  let max:number;
  if(s.max==='of'){const d=new Set(all.map(a=>a.of));if(d.size!==1||[...d][0]==null)return '';max=[...d][0] as number;}
  else if(typeof s.max==='number')max=s.max;
  else max=Math.max(...(s.stack?ok.map(it=>it.vals.reduce((a,b)=>a+b!.v,0)):all.map(a=>a.v)));
  if(!(max>0))return '';
  if(all.some(a=>a.v>max))return '';
  const scale=s.stack&&typeof s.max!=='number'?`Bars share one scale, 0 to ${withUnit(max,s.unit)}.`:`Bars run from 0 to ${s.max==='of'?num(max):withUnit(max,s.unit)}.`;
  const legend=s.stack?`<span class="oc-lg">${s.series.map((n,i)=>`<span><i class="s${i}" aria-hidden="true"></i>${esc(n)}</span>`).join('')}</span>`:'';
  const list=ok.map(it=>{
    if(s.stack){
      const parts=it.vals.map((v,i)=>`<i class="s${i}" style="width:${pct(v!.v,max)}" title="${esc(s.series[i])}: ${esc(v!.text)}"></i>`).join('');
      const txt=it.vals.map((v,i)=>`${esc(s.series[i])} ${esc(v!.text)}`).join(' \u00B7 ');
      return `<li><span class="oc-l">${esc(it.label)}</span><span class="oc-b"><span class="oc-r"><span class="oc-t stk" aria-hidden="true">${parts}</span></span><span class="oc-v">${txt}</span></span></li>`;
    }
    const bars=it.vals.map((v,i)=>v?`<span class="oc-r">${s.series.length>1?`<span class="oc-n">${esc(s.series[i].replaceAll('_',' '))}</span>`:''}<span class="oc-t" aria-hidden="true"><i class="s${i}" style="width:${pct(v.v,max)}"></i></span><span class="oc-v">${esc(v.text)}</span></span>`:'').join('');
    return `<li><span class="oc-l">${esc(it.label)}</span><span class="oc-b">${bars}</span></li>`;
  }).join('');
  const skip=skipped.length?`<p class="oc-note">No comparable measure for ${skipped.map(it=>esc(it.label)).join(', ')}.</p>`:'';
  return `<figure class="oc"><figcaption><strong>${esc(s.title)}</strong>${legend}<span class="oc-s">${esc(scale)}${s.note?' '+esc(s.note):''}</span></figcaption><ul class="oc-list">${list}</ul>${skip}</figure>`;
}
export function outcomeCharts(id:string,t:Table):string{
  const out=(SPECS[id]||[]).map(s=>chart(t,s)).filter(Boolean).join('');
  return out?`<div class="oc-set">${out}</div><p class="oc-tn">Results table</p>`:'';
}
