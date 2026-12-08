// Multiple choice fairness: the right answer must not give itself away by its length.
// Oliver noticed that the longest choice was usually right and picked it without reading (3 December 2026).
// Gathers every multiple choice question in every pack (question makers are run many times) and checks:
//  1 no question has a right answer that stands out: much longer (or much shorter) than every wrong answer;
//  2 in each question bank the right answer is the longest (or the shortest) choice no more often than chance allows;
//  3 every mistake note still belongs to a wrong choice that exists (a reworded choice must take its note with it).
// Run: node tests/choice-length-check.js   (add --list to print the questions that fail)
const {gather,measure,bankOf}=require('./choice-audit');
const {chromium}=require('playwright');const {serve}=require('./mock');
(async()=>{
  const all=await gather(); let fails=0; const F=m=>{ fails++; console.log('✗',m); }; const ok=m=>console.log('✓',m);
  const list=process.argv.includes('--list');
  // 1 single questions
  const loud=all.filter(it=>{ const m=measure(it); return !m.tiny&&(m.standsOutLong||m.standsOutShort); });
  if(loud.length){ F(`${loud.length} question(s) where the right answer stands out by length`); loud.slice(0,list?999:12).forEach(it=>console.log('   ',it.where,'|',it.q,'|',JSON.stringify(it.opts),'→',it.right)); }
  else ok(`no right answer stands out by length (${all.length} questions)`);
  // 2 question banks
  const banks={}; all.forEach(it=>{ const m=measure(it); if(m.tiny) return; const b=banks[bankOf(it)]||(banks[bankOf(it)]={n:0,long:0,short:0,chance:0}); b.n++; if(m.longest) b.long++; if(m.shortest) b.short++; b.chance+=1/it.opts.length; });
  const T={n:0,long:0,short:0,chance:0};
  Object.entries(banks).forEach(([k,b])=>{ for(const x in T) T[x]+=b[x]; if(b.n<10) return; const lim=Math.max(0.5,b.chance/b.n+0.2);
    if(b.long/b.n>lim) F(`${k}: the right answer is the longest in ${b.long} of ${b.n}`); if(b.short/b.n>lim) F(`${k}: the right answer is the shortest in ${b.short} of ${b.n}`); });
  const pc=x=>Math.round(100*x/T.n)+'%';
  console.log(`   all banks: right is longest ${pc(T.long)}, shortest ${pc(T.short)}, by chance about ${pc(T.chance)}`);
  if(T.long/T.n>T.chance/T.n+0.1) F('overall the right answer is the longest too often'); else if(T.short/T.n>T.chance/T.n+0.1) F('overall the right answer is the shortest too often'); else ok('overall, length is no better than a guess');
  // 3 mistake notes still match a wrong choice
  const srv=await serve(require('path').resolve(__dirname,'../../..'),8853); const b=await chromium.launch({args:['--use-angle=swiftshader']});
  const p=await (await b.newContext()).newPage(); await p.goto('http://localhost:8853/games/fort-defence/tests/none').catch(()=>{});
  const stale=await p.evaluate(async()=>{ const out=[];
    for(const [pk,nf] of [['algebra-u3','NOTES'],['science-u2','NOTES'],['science-u5','NOTES']]){
      const P=(await import(`/games/fort-defence/packs/${pk}/pack.js`)).default; const {NOTES}=await import(`/games/fort-defence/packs/${pk}/notes.js`);
      for(const [id,notes] of Object.entries(NOTES)){ const t=P.topics.find(x=>String(x.id)===id); const items=[...(t&&t.checks||[]),...((P.understanding||{})[id]||[])];
        const keys=new Set(); items.forEach(u=>{ const q=String(u.q||'').replace(/<[^>]+>/g,''); [[u.c,u.a],[u.fixes,u.fix]].forEach(([c,a])=>(c||[]).forEach((x,i)=>{ if(i!==a){ keys.add(x); keys.add(q+'|'+x); } })); });
        Object.keys(notes).forEach(k=>{ if(!keys.has(k)) out.push(pk+' day '+id+': '+k); }); } }
    return out; });
  await b.close(); srv.close();
  if(stale.length){ F(`${stale.length} mistake note(s) belong to no wrong choice (was a choice reworded without its note?)`); stale.slice(0,20).forEach(s=>console.log('   ',s)); }
  else ok('every mistake note belongs to a wrong choice');
  console.log(fails?`\n${fails} problem(s)`:'\nAll choice-length checks pass'); process.exit(fails?1:0);
})();
