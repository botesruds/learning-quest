// Release B play-test (maths, practice save), with the AI replaced by stand-ins (no real API calls):
// 1 a typed wrong answer the game has no note for gets the coach's guess; a known slip does not ask the coach;
// 2 a guess that contains the answer is never shown; 3 after 10 guesses today, no more are asked for;
// 4 the grown-up report lists the new kinds of slip; 5 a demon-lord repair ends with "Explain it back", then "Weak spot repaired!";
// 6 a cracked-wall repair asks too, and a miss still lets him carry on (trying counts); 7 the same day isn't asked again within 3 days.
const path=require('path');
const {chromium}=require('playwright');const {serve}=require('./mock');
const ARGS={args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']};
const log=(...a)=>console.log(...a); let fails=0; const ok=(c,m)=>{ if(!c){ fails++; log('   ✗ '+m); } else log('   ✓ '+m); };
(async()=>{ const srv=await serve(path.resolve(__dirname,'../../..'),8872); const b=await chromium.launch(ARGS);
 const p=await (await b.newContext({viewport:{width:1280,height:800}})).newPage(); const errs=[];
 p.on('pageerror',e=>errs.push('PAGEERR '+e.message)); p.on('console',m=>{ if(m.type()==='error') errs.push(m.text()); });
 await p.goto('http://localhost:8872/games/fort-defence/?practice&lowgfx'); await p.waitForSelector('.logo',{timeout:30000});
 await p.evaluate(()=>{ localStorage.removeItem('fd-guess'); localStorage.removeItem('fd-guess-log'); const S=__fd.save.state; for(let i=1;i<=8;i++){ const k=String(i); S.lv[k]={stars:i<=6?3:1,train:true}; S.learnDone[k]=true; } __fd.save.commit();
   window.__calls=[]; window.__leak=false; window.__fdGuess=async x=>{ window.__calls.push(x); return window.__leak?{guess:'It looks like a slip. The answer is '+x.answer+'.',nudge:''}:{guess:'It looks like the number outside only multiplied the first term.',nudge:'What does it do to the second term?'}; }; });
 await p.click('.btn.pulse'); await p.waitForSelector('.dawn .go-day');
 const type=async v=>{ await p.evaluate(v=>{ const inp=[...document.querySelectorAll('.sheet input.ans:not(:disabled)')].pop(); inp.value=v; inp.dispatchEvent(new Event('input')); inp.parentElement.querySelector('button').click(); },v); await p.waitForTimeout(250); };
 const guessShown=()=>p.evaluate(()=>{ const g=[...document.querySelectorAll('.sheet .coachguess')].pop(); return g?g.textContent:''; });
 const calls=()=>p.evaluate(()=>window.__calls.length);
 const next=()=>p.evaluate(()=>{ const b=[...document.querySelectorAll('.sheet button.btn.primary:not(.hide)')].filter(b=>/Next/.test(b.textContent)).pop(); b&&b.click(); });
 // 1
 await p.evaluate(()=>__fd.day.open('7',{ph:'challenge'})); await p.waitForSelector('.sheet input.ans');
 let Q=await p.evaluate(()=>window.__fdq.obj); const L=[...String(Q.final.a.expr).matchAll(/[a-z]/g)].map(x=>x[0])[0];
 await type(`${L}+97`); let g=await guessShown(); log('1', Q.q.replace(/<[^>]+>/g,' '),'| typed', L+'+97', '|', g);
 ok(/Coach's guess/.test(g)&&(await calls())===1,'an answer with no known slip gets the coach\'s guess');
 const c1=await p.evaluate(()=>window.__calls[0]); ok(c1.question.length>5&&c1.answer===Q.final.a.expr&&c1.typed===L+'+97','the coach is sent the question, the answer and what he typed');
 await type(Q.final.a.expr); await next(); await p.waitForTimeout(200);
 Q=await p.evaluate(()=>window.__fdq.obj); const miss=(Q.final.a.miss||[]).find(m=>{ try{ return m.e; }catch(e){ return false; } });
 if(miss){ const n0=await calls(); await type(miss.e); const known=await p.evaluate(()=>{ const m=[...document.querySelectorAll('.sheet .misshelp')].pop(); return m&&m.dataset.known==='1'; });
   if(known) ok((await calls())===n0,'a known slip uses the game\'s own note, not the coach'); else log('   (that miss equalled the answer here; skipped)'); }
 // 2
 await p.evaluate(()=>{ window.__leak=true; __fd.day.open('7',{ph:'challenge'}); }); await p.waitForSelector('.sheet input.ans');
 Q=await p.evaluate(()=>window.__fdq.obj); const n2=await calls(); await type(`${L}+93`);
 ok((await calls())===n2+1&&!(await guessShown()),'a guess that gives the answer away is not shown');
 await p.evaluate(()=>{ window.__leak=false; });
 // 3
 await p.evaluate(()=>{ localStorage.setItem('fd-guess',JSON.stringify({d:new Date().toISOString().slice(0,10),n:10})); __fd.day.open('7',{ph:'challenge'}); }); await p.waitForSelector('.sheet input.ans');
 const n3=await calls(); await type(`${L}+91`); ok((await calls())===n3&&!(await guessShown()),'after 10 guesses today, the coach isn\'t asked');
 await p.evaluate(()=>localStorage.removeItem('fd-guess'));
 // 4
 await p.evaluate(()=>{ __fd.day.close(); __fd.report.openGrown(); }); await p.waitForTimeout(400);
 const rep=await p.evaluate(()=>{ const d=[...document.querySelectorAll('.sheet details')].find(d=>/New kinds of slip/.test(d.textContent)); return d?d.textContent:''; });
 log('4 grown-up report:', rep.slice(0,200)); ok(/New kinds of slip \(3\)/.test(rep)&&/Coach's guess/.test(rep),'the grown-up report lists the unmatched answers and the guesses');
 // 5 demon-lord repair
 await p.evaluate(()=>{ __fd.save.state.repair['7']=Date.now(); __fd.save.commit(); __fd.day.open('7',{ph:'challenge'}); }); await p.waitForTimeout(400);
 await p.evaluate(()=>document.querySelector('.sheet .another button.btn.primary').click()); await p.waitForTimeout(300);
 for(let i=0;i<3;i++){ Q=await p.evaluate(()=>window.__fdq.obj); await type(Q.final.a.expr!=null?Q.final.a.expr:String(Q.final.a.num)); await p.waitForTimeout(150); await next(); await p.waitForTimeout(250); }
 await p.waitForTimeout(400);
 let ex=await p.evaluate(()=>{ const e=document.querySelector('.sheet .explain'); return e?e.textContent:''; });
 log('5 after the repair:', ex.slice(0,140), '|', (await p.evaluate(()=>document.querySelector('.sheet .sbody').textContent)).slice(0,400)); ok(/Explain it back/.test(ex)&&/bracket/i.test(ex),'a demon-lord repair ends with "Explain it back"');
 await p.fill('.sheet textarea.exin','multiplies every term inside the bracket, so 3x and 12'); await p.click('.sheet .explain button.btn.primary');
 await p.waitForTimeout(300); ok(await p.evaluate(()=>/That explains it/.test(document.querySelector('.sheet .explain').textContent)),'a good explanation is accepted by the free keyword check');
 await p.evaluate(()=>[...document.querySelectorAll('.sheet .bigbtn')].find(b=>/Carry on/.test(b.textContent)).click()); await p.waitForTimeout(300);
 ok(await p.evaluate(()=>/Weak spot repaired/.test(document.querySelector('.sheet').textContent)),'then "Weak spot repaired!"');
 ok(await p.evaluate(()=>{ const e=__fd.save.state.think.ex['7#back']; return e&&e.ok&&/every term/.test(e.text); }),'his explanation is kept for the grown-ups');
 // 6 cracked wall, a miss
 await p.evaluate(()=>{ window.__fdCoach=async()=>({away:true}); __fd.day.close(); __fd.day.openRepair({topic:'4',cell:'w1'}); }); await p.waitForTimeout(400);
 await p.evaluate(()=>document.querySelector('.sheet .another button.btn.primary').click()); await p.waitForTimeout(300);
 for(let i=0;i<2;i++){ Q=await p.evaluate(()=>window.__fdq.obj); await type(Q.final.a.expr!=null?Q.final.a.expr:String(Q.final.a.num)); await p.waitForTimeout(150); await next(); await p.waitForTimeout(250); }
 await p.waitForTimeout(400);
 ok(await p.evaluate(()=>!!document.querySelector('.sheet .explain')),'a cracked-wall repair asks him to explain it back');
 for(let t=0;t<2;t++){ await p.fill('.sheet textarea.exin','I am not really sure about it'); await p.click('.sheet .explain button.btn.primary'); await p.waitForTimeout(300); }
 const miss6=await p.evaluate(()=>document.querySelector('.sheet .explain').textContent); log('6 a miss:', miss6.slice(-160));
 ok(/strong answer|coach is away/.test(miss6)&&/A model answer|strong answer/.test(miss6),'a miss shows a strong answer (Release 2: with the coach away it counts and goes to the Writing desk, still showing the model answer)');
 await p.evaluate(()=>[...document.querySelectorAll('.sheet .bigbtn')].find(b=>/Carry on/.test(b.textContent)).click()); await p.waitForTimeout(300);
 ok(await p.evaluate(()=>/Crack fixed/.test(document.querySelector('.sheet').textContent)),'and he still carries on to "Crack fixed!"');
 // 7 not again within 3 days
 await p.evaluate(()=>{ __fd.day.close(); __fd.day.openRepair({topic:'4',cell:'w1'}); }); await p.waitForTimeout(400);
 await p.evaluate(()=>document.querySelector('.sheet .another button.btn.primary').click()); await p.waitForTimeout(300);
 for(let i=0;i<2;i++){ Q=await p.evaluate(()=>window.__fdq.obj); await type(Q.final.a.expr!=null?Q.final.a.expr:String(Q.final.a.num)); await p.waitForTimeout(150); await next(); await p.waitForTimeout(250); }
 await p.waitForTimeout(400);
 ok(await p.evaluate(()=>!document.querySelector('.sheet .explain')&&/Crack fixed/.test(document.querySelector('.sheet').textContent)),'the same day is not asked again within 3 days');
 log('ERRORS', errs.length?errs.join('\n'):'none'); await b.close(); srv.close(); process.exit(fails||errs.length?1:0); })().catch(e=>{ console.log('FAIL', e.message.split('\n').slice(0,4).join(' ')); process.exit(1); });
