import {test,expect} from 'bun:test';
import {getEntries,entryHTML} from '../src/lib/content';
import {SPECS} from '../src/lib/outcome-charts';
const entries=getEntries();
test('every planned outcome chart renders from its entry, so none is dropped silently',()=>{
 for(const [id,specs] of Object.entries(SPECS)){const x=entries.find(en=>en.id===id);expect(x,id).toBeDefined();expect((entryHTML(x!).match(/<figure class="oc">/g)||[]).length,id).toBe(specs.length);}
});
test('every entry keeps Results, the headline, the table and a Finding block before Models tested',()=>{
 for(const x of entries){const h=entryHTML(x);expect(h).toContain('<h2 id="results">Results</h2>');expect(h).toContain(`<div class="headline">`);expect(h.indexOf('class="finding"')).toBeLessThan(h.indexOf('id="models-tested"'));}
});
test('Anagram gets the verdicts marker immediately before its results table and no automatic chart',()=>{
 const h=entryHTML(entries.find(x=>x.slug==='anagram-pangram')!);expect(h).toContain('<!--anagram-verdicts--><div class="tw"><table>');expect(h).not.toContain('class="oc"');
 expect(entryHTML(entries.find(x=>x.slug!=='anagram-pangram')!)).not.toContain('anagram-verdicts');
});
