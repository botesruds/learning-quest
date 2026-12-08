// Gathers every multiple choice question the game can show (static content and question makers) and measures whether
// the right answer gives itself away by its length. Used by choice-length-check.js; `node tests/choice-audit.js` prints a report.
const {chromium}=require('playwright');const {serve}=require('./mock');

async function gather(port=8851){
  const srv=await serve(require('path').resolve(__dirname,'../../..'),port); const b=await chromium.launch({args:['--use-angle=swiftshader','--enable-unsafe-swiftshader']});
  const p=await (await b.newContext()).newPage();
  await p.goto(`http://localhost:${port}/games/fort-defence/tests/none`).catch(()=>{});
  const out=await p.evaluate(async()=>{
    const mods={
      'algebra':'/games/fort-defence/packs/algebra-u3/pack.js','science':'/games/fort-defence/packs/science-u2/pack.js','space':'/games/fort-defence/packs/science-u5/pack.js',
      'commands':'/games/fort-defence/packs/commands.js','reading':'/games/fort-defence/packs/reading/strategies.js','writing':'/games/fort-defence/packs/writing/floors.js',
    };
    const found=new Map(); const seen=new WeakSet();
    const isStrs=a=>Array.isArray(a)&&a.length>=2&&a.every(x=>typeof x==='string');
    const add=(where,q,opts,right)=>{ if(!(right>=0&&right<opts.length)) return; const key=opts[right]+'||'+[...opts].sort().join('|');
      if(!found.has(key)) found.set(key,{where,q:String(q||'').replace(/<[^>]+>/g,'').slice(0,90),opts:[...opts],right}); };
    const isNode=x=>typeof Node!=='undefined'&&x instanceof Node;
    const walk=(x,where,depth,q)=>{
      if(!x||typeof x!=='object'||isNode(x)||depth>14) return; if(seen.has(x)) return; seen.add(x);
      const qq=x.q||x.ask||x.p||x.h||q;
      if(isStrs(x.choices)&&typeof x.ans==='number') add(where,qq,x.choices,x.ans);
      if(isStrs(x.choice)) add(where,qq,x.choice,typeof x.ans==='number'?x.ans:0);
      if(isStrs(x.c)&&typeof x.a==='number') add(where,qq,x.c,x.a);
      if(isStrs(x.fixes)&&typeof x.fix==='number') add(where+' (fix)',qq,x.fixes,x.fix);
      if(typeof x.make==='function'&&typeof x.items==='function'){
        for(let n=0;n<12;n++) for(const r of [1,2,3]){ try{ const inst=x.make(r); walk(x.items(inst,r),where+' expedition',depth+1,qq); if(x.writeup) walk(x.writeup(inst,r),where+' write-up',depth+1,qq); }catch(e){} } }
      for(const [k,v] of Object.entries(x)){
        if(typeof v==='function'){ if(v.length===0&&!/^on|^v$|^pic$|^sheet$|^watch$|^body$/.test(k)){ const reps=/gen|^\d+$/.test(k)||Array.isArray(x)?30:3; for(let n=0;n<reps;n++){ try{ const r=v(); if(r&&typeof r==='object'&&!isNode(r)){ walk(r,where+'.'+k,depth+1,qq); } }catch(e){ break; } } } }
        else walk(v,where+(Array.isArray(x)?'':'.'+k),depth+1,qq); } };
    for(const [name,url] of Object.entries(mods)){ const m=await import(url); walk(m,name,0,''); }
    return [...found.values()];
  });
  await b.close(); srv.close(); return out;
}

/* length measures for one question: the right answer's length against the wrong ones. "tiny" = every choice is a word or
   two (12 characters or fewer), where length tells you nothing. "Stands out" = at least 30% and 8 characters longer
   (or shorter) than every wrong answer, which a reader can see at a glance. */
function measure(it){
  const L=it.opts.map(s=>s.length), r=L[it.right], wrong=L.filter((_,i)=>i!==it.right);
  const maxW=Math.max(...wrong), minW=Math.min(...wrong);
  return { r, maxW, minW, longest:r>maxW, shortest:r<minW, ratio:r/Math.max(1,maxW), tiny:Math.max(...L)<=12,
    standsOutLong:r>=1.3*maxW&&r-maxW>=8, standsOutShort:1.3*r<=minW&&minW-r>=8 };
}
/* which question bank a question comes from (for the per-bank counts) */
function bankOf(it){ const w=it.where; return w.split(/[.\s]/)[0]+' '+((w.match(/write-up|expedition|fix|understanding|checks|learn|gen|practice|dispatches|qs|COMMANDS/i)||['other'])[0]); }

module.exports={gather,measure,bankOf};

if(require.main===module)(async()=>{
  const all=await gather(); const groups={};
  all.forEach(it=>{ const m=measure(it); const g=bankOf(it);
    const G=groups[g]||(groups[g]={n:0,longest:0,clearly:0,shortest:0,exp:0}); if(m.tiny) return; G.n++; if(m.longest) G.longest++; if(m.ratio>=1.3) G.clearly++; if(m.shortest) G.shortest++; G.exp+=1/it.opts.length; });
  console.log('group | questions | right is longest | right is 30%+ longer than every other | right is shortest | longest by chance');
  let T={n:0,longest:0,clearly:0,shortest:0,exp:0};
  Object.entries(groups).sort().forEach(([g,G])=>{ console.log(`${g} | ${G.n} | ${G.longest} (${Math.round(100*G.longest/G.n)}%) | ${G.clearly} | ${G.shortest} | ${Math.round(100*G.exp/G.n)}%`); for(const k in T) T[k]+=G[k]; });
  console.log(`ALL | ${T.n} | ${T.longest} (${Math.round(100*T.longest/T.n)}%) | ${T.clearly} (${Math.round(100*T.clearly/T.n)}%) | ${T.shortest} (${Math.round(100*T.shortest/T.n)}%) | ${Math.round(100*T.exp/T.n)}%`);
  if(process.argv[2]==='--list') all.forEach(it=>{ const m=measure(it); if(!m.tiny&&m.longest) console.log(m.ratio.toFixed(2),it.where,'::',it.q,'::',JSON.stringify(it.opts),'->',it.right); });
  require('fs').writeFileSync(process.argv[3]||'/tmp/choice-audit.json',JSON.stringify(all,null,1));
})();
