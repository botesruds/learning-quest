// The daily path play-test (Release 1 of the engagement updates), on a practice copy of the shape of Oliver's real save
// (maths Letter Land and its lord done, science days 1-3 mastered, day 4 on 1 star, no reading or writing, cracks open).
// Checks: days mastered before the path keep their reading and writing as catch-up (nothing open locks); the dawn
// screen is the glowing button plus Build and Report; the button walks through patrol, a crack, one catch-up a day,
// the day's own dispatch (after the lesson) and royal report (after the third star, the very first one starting with
// Scribe floor 1's lesson); a report counts as sent after one fix or with the coach away; the next day opens once
// it is sent; the lord's reading and writing; the Map Room before the Blob King; a new land's scout report first;
// a floor step every third play day; Open every day skips it all; "More places" on the Report; reload.
const path=require('path');
const {chromium}=require('playwright');const {serve}=require('./mock');
const ARGS={args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']};
const log=(...a)=>console.log(...a); const SHOTS=process.env.SHOTS||'';
const OLIVER={ v:1, kit:1, gold:1066, mats:{wood:40,stone:20,iron:8,crystal:92}, blueprints:{arrow:1}, sound:false, music:false,
  lv:{1:{stars:3,train:true},2:{stars:3,train:true},3:{stars:3,train:true},4:{stars:3,train:true},5:{stars:3,train:true},6:{stars:3,train:true},7:{stars:3,train:true},8:{stars:3,train:true},9:{stars:0,train:false},
    'sci2:1':{stars:3,train:true},'sci2:2':{stars:3,train:true},'sci2:3':{stars:3,train:true},'sci2:4':{stars:1,train:true}},
  learnDone:{1:true,2:true,3:true,4:true,5:true,6:true,7:true,8:true,'sci2:1':true,'sci2:2':true,'sci2:3':true,'sci2:4':true},
  uq:{'sci2:2':{seen:[1,0],right:0},'sci2:3':{seen:[1,0],right:2},'sci2:4':{seen:[0],right:3}},
  days:['2026-11-17','2026-11-18','2026-11-19','2026-11-20','2026-11-21','2026-11-22','2026-11-23','2026-11-24','2026-11-25','2026-11-26'],
  bosses:{1:{t:1795698490072,won:true,best:8}}, chests:{}, repair:{}, classNow:{}, unlockAll:false,
  towerGate:{'algebra-u3':1,'science-u2':1}, towerFree:{},
  storm:{v:1,log:[],from:'2026-11-26',count:1,every:0,tarps:{},pending:null,statues:[]},
  think:{maps:{'science-u2:1':{lv:0}}},
  forts:{1:{cracks:{'-8,0':'4','-8,1':'5'},pieces:[['wall',-8,0,3],['wall',-8,1,2],['wall',0,6,1]]},2:{cracks:{},pieces:[]},6:{cracks:{'3,3':'sci2:3'},pieces:[['wall',3,3,1],['wall',0,3,3]]}},
  lib:{fl:{},rd:{}}, wr:{fl:{},rp:{},desk:[]} };

(async()=>{ const srv=await serve(path.resolve(__dirname,'../../..'),8861); const b=await chromium.launch(ARGS); const errs=[]; let fails=0;
 const check=(name,ok,extra='')=>{ if(!ok) fails++; log((ok?'PASS ':'FAIL ')+name+(extra?' | '+extra:'')); };
 const ctx=await b.newContext({viewport:{width:1280,height:800}});
 await ctx.addInitScript(s=>{ if(!sessionStorage.getItem('seeded')){ localStorage.setItem('fortdefence.v1.practice',s); sessionStorage.setItem('seeded','1'); }
   window.__coachFail=[]; window.__coachAway=false;
   window.__fdCoach=async task=>{ if(window.__coachAway) return {away:true,why:'offline'}; const names={bbs:['because','but','so'],stem:['Ending'],pe:['Point','Evidence','Facts'],peel:['Point','Evidence','Explain','Link','Facts'],explain:['Idea']}[task.kind]||['Ending']; const fail=window.__coachFail.shift()||[];
     return { lines:names.map(n=>({name:n,met:!fail.includes(n)})), praise:'Good.', fix:fail.length?'Say why.':'' }; }; }, JSON.stringify(OLIVER));
 const p=await ctx.newPage(); p.on('pageerror',e=>errs.push('PAGEERR '+e.message)); p.on('console',m=>{ if(m.type()==='error') errs.push(m.text()); });
 const shot=async n=>{ if(SHOTS){ await p.waitForTimeout(400); await p.screenshot({path:SHOTS+'path-'+n+'.png'}); } };
 const S=()=>p.evaluate(()=>window.__fd.save.state);
 const today=()=>p.evaluate(()=>{ const d=new Date(); return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`; });
 const dawn=async()=>{ await p.evaluate(()=>{ if(__fd.day.isOpen) __fd.day.close('nav'); __fd.dawnScreen(); }); await p.waitForSelector('.dawn .go-day'); return (await p.locator('.dawn .go-day').textContent()).trim(); };
 const clickBig=async re=>{ await p.waitForFunction(r=>[...document.querySelectorAll('.sheet .bigbtn')].some(b=>new RegExp(r).test(b.textContent)),re.source,{timeout:8000,polling:150}); await p.evaluate(r=>[...document.querySelectorAll('.sheet .bigbtn')].find(b=>new RegExp(r).test(b.textContent)).click(),re.source); await p.waitForTimeout(200); };
 const q=()=>p.evaluate(()=>window.__fdq);
 // answer the reading question on screen (right first time)
 const answerRead=async()=>{ let t=await q();
   if(t.type==='pick'){ await p.evaluate(k=>[...document.querySelectorAll('.sheet .readq .opts button')].find(b=>b.dataset.k===k).click(),t.obj.ans); await p.waitForFunction(()=>window.__fdq.type==='read',null,{timeout:5000,polling:100}); t=await q(); }
   const sp=t.obj.spec;
   if(sp.evidence) await p.evaluate(i=>document.querySelectorAll('.sheet .readq .sent')[i].click(),sp.evidence[0]);
   else if(sp.choice){ const want=sp.choice[sp.ans].replace(/<[^>]+>/g,''); await p.evaluate(w=>[...document.querySelectorAll('.sheet .readq .opts button')].find(b=>b.textContent===w).click(),want); }
   else if(sp.order){ for(const t2 of sp.order) await p.evaluate(t=>[...document.querySelectorAll('.sheet .readq .ordtray button')].find(b=>b.innerHTML===t&&!b.disabled).click(),t2);
     await p.evaluate(()=>[...document.querySelectorAll('.sheet .readq button.btn.primary')].filter(b=>b.textContent==='Check').pop().click()); }
   await p.waitForTimeout(200); };
 const readAll=async()=>{ for(let i=0;i<8;i++){ if(await p.locator('.sheet .celebrate').count()) break; await p.waitForFunction(()=>window.__fdq&&(window.__fdq.type==='read'||window.__fdq.type==='pick'),null,{timeout:8000,polling:100}); await answerRead();
   await p.evaluate(()=>{ const b=[...document.querySelectorAll('.sheet .readq button.btn.primary:not(.hide)')].pop(); b&&b.click(); }); await p.waitForTimeout(250); } };
 // a lesson made of LearnView cards: answer each card's question (choice 0 is right in the data), then the pager
 const lesson=async()=>{ for(let i=0;i<14;i++){ if(await p.locator('.sheet .celebrate').count()) return; if(await p.locator('.sheet .chunk .opts button:not([disabled])').count()) await p.evaluate(()=>document.querySelector('.sheet .chunk .opts button').click());
   await p.evaluate(()=>{ const b=document.querySelector('.sheet .chunk .pager .btn.primary'); b&&b.click(); }); await p.waitForTimeout(150); } };
 const write=async(text)=>{ for(let i=0;i<6;i++){ if(!(await p.locator('.sheet .writer textarea').count())) break; await p.fill('.sheet .writer textarea',text); await p.evaluate(()=>[...document.querySelectorAll('.sheet .writer .pager .btn.primary')].pop().click()); await p.waitForTimeout(150); }
   await p.evaluate(()=>document.querySelectorAll('.sheet .writer .pc-check input').forEach(c=>c.checked=true));
   await p.evaluate(()=>[...document.querySelectorAll('.sheet button')].find(b=>/Send to the coach/.test(b.textContent)).click()); await p.waitForTimeout(500); };

 await p.goto('http://localhost:8861/games/fort-defence/?practice&lowgfx&subject=science'); await p.waitForSelector('.logo',{timeout:30000});
 await p.click('.btn.pulse'); await p.waitForSelector('.dawn .go-day');
 let s=await S();
 check('1 migration: mastered days owe catch-up, day 4 does not', JSON.stringify(Object.keys(s.path.old).sort())==='["sci2:1","sci2:2","sci2:3"]', JSON.stringify(s.path.old));
 check('  nothing open locks: day 4 still the current day', await p.evaluate(()=>__fd.prog.currentNode().key)==='sci2:4');
 check('  stars untouched', JSON.stringify(s.lv)===JSON.stringify(OLIVER.lv));
 check('2 dawn: glowing button + Build + Report only', await p.locator('.dawn .drow button').count()===2 && !(await p.locator('.libbtn, .scribebtn, .valleybtn, .skip-patrol').count()), (await p.locator('.dawn .drow').textContent()));
 let btn=(await p.locator('.dawn .go-day').textContent()).trim(); check('  patrol first', /Patrol first/.test(btn), btn); await shot('1-dawn');
 await p.evaluate(()=>__fd.patrol.skipPatrol()); btn=await dawn();
 check('3 then one crack', /Fix a crack/.test(btn), btn);
 await p.evaluate(()=>{ const c=__fd.fort.crackList()[0]; __fd.day.openRepair(c); }); await p.waitForTimeout(200);
 // finish the repair through the game's own callback
 await p.evaluate(()=>{ __fd.day.close('nav'); }); await p.evaluate(()=>{ const c=__fd.fort.crackList()[0]; __fd.fort.fixCrack(c.cell); }); await p.evaluate(t=>{ __fd.save.state.path.ck=t; __fd.save.commit(); },await today());
 btn=await dawn(); check('4 then one catch-up: Day 1 dispatch', /Catch-up: Day 1 dispatch/.test(btn), btn); await shot('2-catchup');
 await p.click('.dawn .go-day'); await readAll();
 check('  dispatch done, "Carry on" back to the path', (await p.locator('.sheet .bigbtn').allTextContents()).join('|')==='Carry on ▸', (await p.locator('.sheet .bigbtn').allTextContents()).join('|'));
 await clickBig(/Carry on/); await p.waitForSelector('.dawn .go-day'); s=await S();
 check('  saved: read, and today\'s extra used', s.lib.rd['sci2:1'].done && s.path.x===await today(), JSON.stringify(s.path));
 btn=(await p.locator('.dawn .go-day').textContent()).trim(); check('5 one catch-up a day: now day 4 reads its dispatch', /Day 4: read the dispatch/.test(btn), btn);
 await p.click('.dawn .go-day'); await p.waitForSelector('.sheet .phases');
 check('  day 4 phases show Dispatch and Report', /Dispatch/.test(await p.locator('.sheet .phases').textContent()) && /Report/.test(await p.locator('.sheet .phases').textContent()), await p.locator('.sheet .phases').textContent()); await shot('3-readstep');
 await clickBig(/Read the dispatch/); await readAll(); await clickBig(/Carry on/); await p.waitForTimeout(300);
 check('  back in the day at the Challenge', /Challenge/.test(await p.locator('.sheet .mission').first().textContent().catch(()=>'')) && /✓ Dispatch/.test(await p.locator('.sheet .phases').textContent()), await p.locator('.sheet .phases').textContent());
 // day 4 mastered (the night is tested elsewhere): the report is the last step and holds day 5
 await p.evaluate(()=>{ const S=__fd.save.state; S.lv['sci2:4']={stars:3,train:true}; __fd.save.commit(); });
 btn=await dawn(); check('6 day 4 mastered: report to the King next', /Day 4: report to the King/.test(btn), btn);
 check('  day 5 waits for the report', !(await p.evaluate(()=>__fd.prog.nodeOpen(__fd.prog.road.find(n=>n.key==='sci2:5')))));
 await p.click('.dawn .go-day'); await clickBig(/Write the report/); await p.waitForTimeout(300);
 check('  first report starts with Scribe floor 1', /Floor 1/.test(await p.locator('.sheet h2').first().textContent()), await p.locator('.sheet h2').first().textContent());
 await lesson(); check('  floor 1 learned, "Carry on" (no tower buttons)', (await p.locator('.sheet .bigbtn').allTextContents()).join('|')==='Carry on ▸', (await p.locator('.sheet .bigbtn').allTextContents()).join('|'));
 await clickBig(/Carry on/); await p.waitForSelector('.sheet .writer');
 await write('it needs to take in water and minerals from the soil, so it does not need chloroplasts'); await shot('4-report');
 check('  report met', (await S()).wr.rp['sci2:4'].done===true);
 await clickBig(/Carry on/); btn=(await p.locator('.dawn .go-day').textContent().catch(()=>'')).trim();
 check('  day 5 opens', /Day 5/.test(btn) && await p.evaluate(()=>__fd.prog.nodeOpen(__fd.prog.road.find(n=>n.key==='sci2:5'))), btn);
 // day 5: "not yet" twice counts as sent
 await p.evaluate(()=>{ const S=__fd.save.state; S.learnDone['sci2:5']=true; S.lib.rd['sci2:5']={done:true,best:4}; S.lv['sci2:5']={stars:3,train:true}; __fd.save.commit(); window.__coachFail=[['Ending'],['Ending']]; });
 btn=await dawn(); await p.click('.dawn .go-day'); await clickBig(/Write the report/); await p.waitForSelector('.sheet .writer'); await write('it is small');
 check('7 "not yet" once: fix and send again, not sent yet', /Fix it and send again/.test((await p.locator('.sheet .bigbtn').allTextContents()).join('|')) && !(await S()).wr.rp['sci2:5'].sent);
 await clickBig(/Fix it and send again/); await p.waitForSelector('.sheet .writer'); await write('it is small and thin');
 s=await S(); check('  second "not yet": sent, on the Writing desk', s.wr.rp['sci2:5'].sent && !s.wr.rp['sci2:5'].done && s.wr.desk.length>=2, JSON.stringify(s.wr.rp['sci2:5']));
 await clickBig(/Carry on/);
 // coach away counts as sent
 await p.evaluate(()=>{ window.__coachAway=true; }); await p.evaluate(()=>__fd.scribe.runReport('sci2:2',()=>__fd.day.close('x'))); await p.waitForSelector('.sheet .writer'); await write('the nucleus holds the instructions');
 check('8 coach away: counts as sent', (await S()).wr.rp['sci2:2'].sent===true); await clickBig(/Carry on/); await p.evaluate(()=>{ window.__coachAway=false; });
 // the lord: Cell City's days all done; old days 2-3 still owe catch-up, so the lord waits for them
 s=await S(); btn=await dawn();
 check('9 Blob King waits for the old reading and writing', /Read for the battle: Day 2 dispatch/.test(btn), btn);
 await p.evaluate(()=>{ const S=__fd.save.state; ['sci2:1','sci2:2','sci2:3'].forEach(k=>{ S.lib.rd[k]={done:true,best:3}; S.wr.rp[k]=Object.assign(S.wr.rp[k]||{},{sent:true}); }); __fd.save.commit(); });
 btn=await dawn(); check('10 then the Map Room before the lord', /Map Cell City/.test(btn), btn); await shot('5-map');
 await p.evaluate(()=>{ __fd.save.state.think.maps['science-u2:1'].lv=1; __fd.save.commit(); });
 btn=await dawn(); check('11 then the Blob King', /Blob King/.test(btn), btn);
 // a new land: its scout report comes first
 await p.evaluate(()=>{ const S=__fd.save.state; S.path.x=null; S.path.fl='2026-11-01'; S.bosses['sci2:1']={won:true,best:9}; __fd.save.commit(); });
 btn=await dawn(); check('12 Body Builders starts with its scout report', /Scout report: .*Body Builders/.test(btn), btn);
 await p.click('.dawn .go-day'); await lesson(); await p.waitForTimeout(900);
 check('  scout report collected', !!(await S()).chests['sci2:2']);
 // a floor step every third play day (the extra slot), Library first
 btn=await dawn(); check('13 floor step on the third play day: Library floor 1', /Library floor 1/.test(btn), btn);
 await p.click('.dawn .go-day'); await p.waitForTimeout(300); await lesson(); await clickBig(/Carry on/); await p.waitForTimeout(300); s=await S();
 check('  floor 1 learned, next floor turn is the Scribe\'s, extra used', s.lib.fl.predict && s.lib.fl.predict.lesson && s.path.fn==='wr' && s.path.x===await today(), JSON.stringify(s.path));
 btn=await dawn(); check('  then day 6', /Day 6/.test(btn), btn);
 // Report: More places
 await p.click('.rpbtn'); await p.waitForSelector('.rp-more');
 check('14 Report has More places', (await p.locator('.rp-more button').allTextContents()).join('|').includes('Library'), (await p.locator('.rp-more button').allTextContents()).join('|')); await shot('6-more');
 await p.evaluate(()=>[...document.querySelectorAll('.rp-more button')].find(b=>/Library/.test(b.textContent)).click()); await p.waitForSelector('.sheet .qregion');
 check('  the Library opens from there with its own buttons', /Back to the Library|Floor/.test(await p.locator('.sheet').textContent()));
 // Open every day skips the steps
 await p.evaluate(()=>{ const S=__fd.save.state; S.learnDone['sci2:6']=true; __fd.save.commit(); });
 const ph1=await p.evaluate(()=>__fd.prog.nextPhase('sci2:6')); await p.evaluate(()=>{ __fd.save.state.unlockAll=true; }); const ph2=await p.evaluate(()=>__fd.prog.nextPhase('sci2:6')); await p.evaluate(()=>{ __fd.save.state.unlockAll=false; __fd.save.commit(); });
 check('15 Open every day skips the reading step', ph1==='read' && ph2==='train', ph1+' -> '+ph2);
 // reload keeps it all
 const before=JSON.stringify((await S()).path); await p.reload(); await p.waitForSelector('.logo',{timeout:30000}); await p.click('.btn.pulse'); await p.waitForSelector('.dawn .go-day');
 check('16 reload keeps the path', JSON.stringify((await S()).path)===before);
 // maths: Balance Bridge (not started) begins with its scout report once the cracks are done for the day
 await p.goto('http://localhost:8861/games/fort-defence/?practice&lowgfx'); await p.waitForSelector('.logo',{timeout:30000}); await p.click('.btn.pulse'); await p.waitForSelector('.dawn .go-day');
 await p.evaluate(()=>{ __fd.patrol.skipPatrol(); __fd.save.state.path.ck=null; __fd.save.commit(); }); btn=await dawn(); const crackFirst=/Fix a crack/.test(btn);
 await p.evaluate(()=>{ __fd.save.state.path.x=null; __fd.save.commit(); });
 check('17 maths: Letter Land cracks stay with the old fort (as before)', !crackFirst, btn);
 btn=await p.evaluate(()=>{ const S=__fd.save.state; const d=new Date(); S.path.ck=`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`; __fd.save.commit(); __fd.dawnScreen(); return document.querySelector('.dawn .go-day').textContent; });
 check('  then the Balance Bridge scout report', /Scout report: .*Balance Bridge/.test(btn), btn);
 check('  maths days have no reading step', await p.evaluate(()=>__fd.prog.nextPhase('9'))==='learn');
 log('ERRORS', errs.length?errs.join('\n'):'none'); await b.close(); srv.close(); process.exit(fails||errs.length?1:0); })().catch(e=>{ console.log('FAIL', e.message.split('\n').slice(0,4).join(' ')); process.exit(1); });
