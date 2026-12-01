// Mistake help play-test (maths, practice save):
// 1 Day 4 Challenge: a known wrong answer (like 6 − m for "spends 6") names the slip and shows a number test; an unknown
//   wrong expression still gets the number test; three misses show the "Another way" card, whose button starts 2 more with steps;
// 2 Day 8: a known numeric slip (a negative squared to a negative) is named;
// 3 a why-question's wrong choice shows its own note (night runes, patrol and riddles all use this card);
// 4 the forge: a card back from the forge shows the "Another way" card with the rule;
// 5 a demon-lord repair starts with the "Another way" card; a cracked-wall repair too;
// 6 "Practise now" shows the rule and the "Another way" card. No page errors; the save is untouched by the help itself.
const path=require('path');
const {chromium}=require('playwright');const {serve}=require('./mock');
const ARGS={args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']};
const log=(...a)=>console.log(...a); let fails=0; const ok=(c,m)=>{ if(!c){ fails++; log('   ✗ '+m); } else log('   ✓ '+m); };
const SHOTS=process.env.SHOTS||'';
(async()=>{ const srv=await serve(path.resolve(__dirname,'../../..'),8871); const b=await chromium.launch(ARGS);
 const p=await (await b.newContext({viewport:{width:1280,height:800}})).newPage(); const errs=[];
 p.on('pageerror',e=>errs.push('PAGEERR '+e.message)); p.on('console',m=>{ if(m.type()==='error') errs.push(m.text()); });
 await p.goto('http://localhost:8871/games/fort-defence/?practice&lowgfx'); await p.waitForSelector('.logo',{timeout:30000});
 await p.evaluate(()=>{ const S=__fd.save.state; for(let i=1;i<=8;i++){ const k=String(i); S.lv[k]={stars:i<=6?3:1,train:true}; S.learnDone[k]=true; } __fd.save.commit(); });
 await p.click('.btn.pulse'); await p.waitForSelector('.dawn .go-day');
 const type=async v=>{ await p.evaluate(v=>{ const inp=[...document.querySelectorAll('.sheet input.ans:not(:disabled)')].pop(); inp.value=v; inp.dispatchEvent(new Event('input')); inp.parentElement.querySelector('button').click(); },v); await p.waitForTimeout(150); };
 const help=()=>p.evaluate(()=>{ const m=[...document.querySelectorAll('.sheet .misshelp')].pop(); return m?{note:(m.querySelector('.missnote')||{}).textContent||'',test:(m.querySelector('.misstest')||{}).textContent||''}:null; });
 const next=()=>p.evaluate(()=>{ const b=[...document.querySelectorAll('.sheet button.btn.primary:not(.hide)')].filter(b=>/Next/.test(b.textContent)).pop(); b&&b.click(); });
 // 1 Day 4 Challenge
 await p.evaluate(()=>__fd.day.open('4',{ph:'challenge'})); await p.waitForSelector('.sheet input.ans');
 let Q=await p.evaluate(()=>window.__fdq.obj); const m0=(Q.final.a.miss||[])[0];
 await type(m0.e); let H=await help(); log('1', Q.q.replace(/<[^>]+>/g,' '), '| typed', m0.e, '|', JSON.stringify(H));
 ok(H&&H.note.includes('The slip')&&H.note.length>20,'a known wrong answer names the slip'); ok(H&&/Test it with a number/.test(H.test),'and shows a number test');
 if(SHOTS) await p.screenshot({path:SHOTS+'mistake-named.png'});
 await type('q+q+q+q+77'); H=await help(); ok(H&&!H.note&&/letter/.test(H.test),'an answer with the wrong letter is told which letter to use: '+(H&&H.test));
 await next(); await p.waitForTimeout(200);
 for(let i=0;i<2;i++){ Q=await p.evaluate(()=>window.__fdq.obj); const L=[...String(Q.final.a.expr).matchAll(/[a-z]/g)].map(x=>x[0])[0];
   await type(`${L}+97`); H=await help(); if(i===0) ok(H&&/should give/.test(H.test),'an unpredicted wrong answer still gets the number test: '+(H&&H.test)); await type(`${L}+98`); await next(); await p.waitForTimeout(200); }
 const aw=await p.evaluate(()=>{ const a=document.querySelector('.sheet .another'); return a?{h:a.querySelector('h2').textContent,btn:a.querySelector('button.btn.primary').textContent}:null; });
 log('   after 3 misses:', JSON.stringify(aw)); ok(aw&&/real number/.test(aw.h),'three misses show the "Another way" card'); if(SHOTS) await p.screenshot({path:SHOTS+'another-way.png'});
 await p.evaluate(()=>document.querySelector('.sheet .another button.btn.primary').click()); await p.waitForTimeout(300);
 ok(await p.evaluate(()=>/Gathering with steps: 2/.test(document.querySelector('.sheet').textContent)),'its button starts 2 more with steps');
 // 2 Day 8: a negative squared
 let tries=0; do { await p.evaluate(()=>__fd.day.open('8',{ph:'challenge'})); await p.waitForSelector('.sheet input.ans'); Q=await p.evaluate(()=>window.__fdq.obj); tries++; } while(!/x²/.test(Q.q)||!(Q.final.a.miss||[]).length||tries>60&&false);
 const mm=Q.final.a.miss.find(m=>m.n!==Q.final.a.num); await type(String(mm.n)); H=await help(); log('2', Q.q.replace(/<[^>]+>/g,' '), '| typed', mm.n, '|', H&&H.note);
 ok(H&&H.note.includes('The slip'),'a known numeric slip is named');
 // 3 a why-question note
 const note=await p.evaluate(async()=>{ const {UnderstandCard}=await import('./js/qui.js'); const t=__fd.prog.topic('8').t; const u=Object.assign({k:'why'},t.checks.find(c=>/brackets/.test(c.q)));
   const card=UnderstandCard(u,()=>{}); const host=document.querySelector('.sheet .sheet-body')||document.querySelector('.sheet'); host.prepend(card);
   const wrong=[...card.querySelectorAll('.opts button')].find(b=>b.innerHTML===u.c[2]); wrong.click(); const t1=card.querySelector('.verdict').textContent; card.remove(); return t1; });
 log('3 why-question, wrong choice "No reason":', note); ok(/without brackets/i.test(note)&&/another go/.test(note),'a wrong choice shows its own note');
 // 4 the forge
 await p.evaluate(()=>{ const S=__fd.save.state; __fd.cards.ensure(); const C=S.cards, t=__fd.cards.today(); Object.keys(C).forEach(id=>{ C[id].due='2099-01-01'; }); const id=Object.keys(C).find(id=>id.startsWith('4|g')); C[id].due=t; C[id].forge=true; C[id].b=1; delete S.patrol; __fd.save.commit(); __fd.day.close&&__fd.day.close(); __fd.dawnScreen(); });
 await p.waitForSelector('.dawn .go-day'); await p.click('.dawn .go-day'); await p.waitForTimeout(500);
 let fq=await p.evaluate(()=>window.__fdq); if(fq.type==='pick'){ await p.evaluate(k=>document.querySelector(`.sheet .ideas button[data-k="${k}"]`).click(),fq.obj.ans); await p.evaluate(()=>[...document.querySelectorAll('.sheet button.btn.primary:not(.hide)')].pop().click()); await p.waitForTimeout(300); fq=await p.evaluate(()=>window.__fdq); }
 const forge=await p.evaluate(()=>{ const a=document.querySelector('.sheet .another.reteach'); return a?a.textContent:''; });
 log('4 forge:', fq.type, forge.slice(0,120)); ok(fq.type==='reteach'&&/To the forge/.test(forge)&&/real number/.test(forge),'a forge card shows the "Another way" card');
 if(SHOTS) await p.screenshot({path:SHOTS+'forge-another.png'});
 // 5 repairs
 await p.evaluate(()=>{ __fd.save.state.repair['7']=Date.now(); __fd.save.commit(); __fd.day.open('7',{ph:'challenge'}); }); await p.waitForTimeout(400);
 const rep=await p.evaluate(()=>{ const a=document.querySelector('.sheet .another'); return a?a.querySelector('h2').textContent+' | '+a.querySelector('button.btn.primary').textContent:''; });
 log('5 demon-lord repair opens with:', rep); ok(/Arrows/.test(rep)&&/Start the repair/.test(rep),'a repair starts with the "Another way" card');
 await p.evaluate(()=>document.querySelector('.sheet .another button.btn.primary').click()); await p.waitForTimeout(300);
 ok(await p.evaluate(()=>!!document.querySelector('.sheet input.ans')&&/Repair: get 3 right/.test(document.querySelector('.sheet').textContent)),'then the repair questions');
 await p.evaluate(()=>{ delete __fd.save.state.repair['7']; __fd.save.commit(); });
 // 6 Practise now
 await p.evaluate(()=>{ const S=__fd.save.state; S.lv['4']={stars:3,train:true}; __fd.cards.ensure(); __fd.patrol.practiseIdea('4'); }); await p.waitForTimeout(400);
 const pr=await p.evaluate(()=>{ const r=document.querySelector('.sheet .reteach'); return r?{rule:r.querySelectorAll('.rule').length,another:!!r.querySelector('.another')}:null; });
 log('6 Practise now:', JSON.stringify(pr)); ok(pr&&pr.another&&pr.rule>=1,'Practise now shows the rule and the "Another way" card');
 log('ERRORS', errs.length?errs.join('\n'):'none'); await b.close(); srv.close(); process.exit(fails||errs.length?1:0); })().catch(e=>{ console.log('FAIL', e.message.split('\n').slice(0,4).join(' ')); process.exit(1); });
