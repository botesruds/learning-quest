// Release 2 of the engagement updates (practice save, science): understanding counts toward the third star,
// the confidence tap is required on patrol cards only, and the review backlog is eased after a break.
// 1 a won night with Explain it missed holds the third star; the dawn and day offer "Explain it" as the next step;
//   a wrong answer gets a keyword hint, then the coach's tip and one more try, then "not yet" with no model answer;
//   a right answer then asks for one riddle (none right yet), and the riddle gives the star.
// 2 a won night with no riddle right yet: one riddle step, then the star. 3 days already on 3 stars stay mastered.
// 4 coach away: Explain it counts and is flagged for the grown-up. 5 the patrol's answers wait for the confidence tap.
// 6 after a break: at most 3 new cards a patrol, and no later day has more than 8 due.
const path=require('path');
const {chromium}=require('playwright');const {serve}=require('./mock');
const ARGS={args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']};
const log=(...a)=>console.log(...a);
(async()=>{ const srv=await serve(path.resolve(__dirname,'../../..'),8862); const b=await chromium.launch(ARGS); const errs=[]; let fails=0;
 const check=(name,ok,extra='')=>{ if(!ok) fails++; log((ok?'PASS ':'FAIL ')+name+(extra?' | '+extra:'')); };
 const ctx=await b.newContext({viewport:{width:1280,height:800}});
 await ctx.addInitScript(()=>{ window.__coachFail=[]; window.__coachAway=false; window.__coachN=0;
   window.__fdCoach=async task=>{ window.__coachN++; if(window.__coachAway) return {away:true,why:'offline'}; const fail=window.__coachFail.shift(); return { lines:[{name:'Idea',met:!fail}], praise:'Good.', fix:fail?'Say what the cell carries.':'' }; }; });
 const p=await ctx.newPage(); p.on('pageerror',e=>errs.push('PAGEERR '+e.message)); p.on('console',m=>{ if(m.type()==='error') errs.push(m.text()); });
 const S=()=>p.evaluate(()=>window.__fd.save.state);
 const bigs=()=>p.locator('.sheet .bigbtn').allTextContents();
 const clickBig=async re=>{ await p.waitForFunction(r=>[...document.querySelectorAll('.sheet .bigbtn')].some(b=>new RegExp(r).test(b.textContent)),re.source,{timeout:8000,polling:150}); await p.evaluate(r=>[...document.querySelectorAll('.sheet .bigbtn')].find(b=>new RegExp(r).test(b.textContent)).click(),re.source); await p.waitForTimeout(250); };
 const explain=async text=>{ await p.fill('.sheet .exin',text); await p.evaluate(()=>[...document.querySelectorAll('.sheet .explain .btn.primary')].pop().click()); await p.waitForTimeout(400); return (await p.locator('.sheet .explain .verdict').last().textContent().catch(()=>'')).trim(); };
 await p.goto('http://localhost:8862/games/fort-defence/?practice&lowgfx&subject=science'); await p.waitForSelector('.logo',{timeout:30000});
 await p.click('.btn.pulse'); await p.waitForSelector('.dawn .go-day');
 // science day 1 at 2 stars, its dispatch read (the night is next)
 await p.evaluate(()=>{ const S=__fd.save.state; const d=new Date(); S.path.x=`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`; S.path.fl=S.path.x; __fd.patrol.skipPatrol(); S.lv['sci2:1']={stars:3,train:true}; S.learnDone['sci2:1']=true; S.path.old['sci2:1']=1; S.learnDone['sci2:2']=true; S.lv['sci2:2']={stars:2,train:true}; S.lib=S.lib||{fl:{},rd:{}}; S.lib.rd['sci2:2']={done:true,best:4}; S.uq['sci2:2']={seen:[],right:0}; __fd.save.commit(); });
 const RD=await p.evaluate(()=>{ const P=__fd.prog.topic('sci2:2').pack; return Object.keys(P.understanding).filter(k=>P.understanding[k].length).join(','); }); log('   days with riddles:', RD);
 const night=(key,exMissed)=>p.evaluate(([k,x])=>__fd.day.morning({ key:k, kills:4, bumps:0, gold:6, crystal:2, cracks:[], brain:{right:3,total:4}, passed:true, exMissed:x }),[key,exMissed]);
 await night('sci2:2',true); await p.waitForTimeout(300);
 check('1 night won, Explain it missed: no third star yet', (await S()).lv['sci2:2'].stars===2 && /Explain it again/.test((await bigs()).join('|')), (await bigs()).join('|'));
 await p.evaluate(()=>{ __fd.day.close('nav'); __fd.dawnScreen(); }); await p.waitForSelector('.dawn .go-day');
 let btn=(await p.locator('.dawn .go-day').textContent()).trim(); check('  dawn: explain it for the third star', /explain it for the third star/.test(btn), btn);
 await p.click('.dawn .go-day'); await p.waitForSelector('.sheet .exin');
 let v=await explain('it is just a cell'); check('  first wrong answer: keyword hint', /Nearly/.test(v), v);
 await p.evaluate(()=>{ window.__coachFail=[true,true]; });
 v=await explain('it is just a cell in the body'); check('  second: the coach\'s tip and one more try', /Not yet/.test(v) && /Say what/.test(v) && await p.locator('.sheet .explain .btn.primary',{hasText:'Check again'}).count()===1, v);
 v=await explain('it is a cell in the body that is long'); check('  third: not yet, and no model answer shown', /Not yet/.test(v) && !/strong answer/i.test(v) && /Try again/.test((await bigs()).join('|')), v);
 check('  still 2 stars, still owed', (await S()).lv['sci2:2'].stars===2 && (await S()).checks['sci2:2'].owe==='explain');
 await clickBig(/Try again/); await p.waitForSelector('.sheet .exin');
 const good=await p.evaluate(()=>{ const tp=__fd.prog.topic('sci2:2'), E=tp.pack.think.explain[tp.t.id]; return E.must.map(i=>i.w[0]).join(' and it goes a '); });
 v=await explain('it carries a '+good+' so it works'); check('  right answer: next a riddle (none right yet)', /Next: one riddle/.test((await bigs()).join('|')), v+' | '+(await bigs()).join('|'));
 await p.evaluate(()=>{ __fd.save.state.uq['sci2:2'].right=1; __fd.save.commit(); });
 await p.evaluate(()=>{ __fd.day.close('nav'); __fd.dawnScreen(); }); await p.waitForSelector('.dawn .go-day');
 btn=(await p.locator('.dawn .go-day').textContent()).trim(); check('  riddle already right: the dawn offers the riddle step, which then gives the star', /riddle for the third star/.test(btn), btn);
 // the riddle step with the riddle already right: answering any riddle gives the star
 await p.click('.dawn .go-day'); await p.waitForTimeout(300);
 for(let i=0;i<6;i++){ if(await p.locator('.sheet .celebrate').count()) break; const opts=await p.locator('.sheet .uq .opts button:not([disabled])').count(); if(opts) await p.evaluate(()=>document.querySelector('.sheet .uq .opts button:not([disabled])').click());
   await p.evaluate(()=>{ const b=[...document.querySelectorAll('.sheet .uq .btn.primary:not(.hide)')].pop(); b&&b.click(); }); await p.waitForTimeout(250); }
 await p.waitForTimeout(500);
 check('  third star given', (await S()).lv['sci2:2'].stars===3 && !(await S()).checks['sci2:2'].owe, JSON.stringify((await S()).lv['sci2:2']));
 // 2 riddle owed: a won night, Explain it right, no riddle right yet
 await p.evaluate(()=>{ const S=__fd.save.state; S.learnDone['sci2:3']=true; S.lv['sci2:3']={stars:2,train:true}; S.lib.rd['sci2:3']={done:true,best:4}; S.uq['sci2:3']={seen:[],right:0}; __fd.save.commit(); });
 await night('sci2:3',false); await p.waitForTimeout(300);
 check('2 no riddle right yet: one riddle step before the star', /Answer a riddle/.test((await bigs()).join('|')) && (await S()).lv['sci2:3'].stars===2, (await bigs()).join('|'));
 await clickBig(/Answer a riddle/);
 let got=false; for(let i=0;i<12;i++){ if((await S()).lv['sci2:3'].stars===3){ got=true; break; }
   if(await p.locator('.sheet .bigbtn',{hasText:'Another riddle'}).count()){ await clickBig(/Another riddle/); continue; }
   const t=await p.evaluate(()=>window.__fdq); if(t&&t.obj&&t.obj.c&&t.obj.a!=null&&await p.locator('.sheet .uq .opts button:not([disabled])').count()) await p.evaluate(w=>{ const bs=[...document.querySelectorAll('.sheet .uq .opts button')]; (bs.find(x=>x.innerHTML===w&&!x.disabled)||bs.find(x=>!x.disabled)).click(); },t.obj.c[t.obj.a]);
   else if(await p.locator('.sheet .uq .opts button:not([disabled])').count()) await p.evaluate(()=>document.querySelector('.sheet .uq .opts button:not([disabled])').click());
   await p.waitForTimeout(200); await p.evaluate(()=>{ const b=[...document.querySelectorAll('.sheet .uq .btn.primary:not(.hide)')].pop(); b&&b.click(); }); await p.waitForTimeout(250); }
 check('  a riddle right gives the star', got && (await S()).uq['sci2:3'].right>=1);
 // 3 a mastered day with no riddle right stays mastered
 await p.evaluate(()=>{ const S=__fd.save.state; S.learnDone['sci2:5']=true; S.lv['sci2:5']={stars:3,train:true}; S.uq['sci2:5']={seen:[0,1],right:0}; S.path.old['sci2:5']=1; __fd.save.commit(); });
 check('3 days already on 3 stars stay mastered', await p.evaluate(()=>__fd.prog.nextPhase('sci2:5'))!=='riddle' && await p.evaluate(()=>__fd.prog.stars('sci2:5'))===3);
 // 4 coach away
 await p.evaluate(()=>{ const S=__fd.save.state; S.learnDone['sci2:4']=true; S.lv['sci2:4']={stars:2,train:true}; S.lib.rd['sci2:4']={done:true,best:4}; S.uq['sci2:4']={seen:[],right:2}; __fd.save.commit(); window.__coachAway=true; });
 await night('sci2:4',true); await clickBig(/Explain it again/); await p.waitForSelector('.sheet .exin');
 await explain('it is just a thing'); v=await explain('it is just a thing in a body');
 check('4 coach away: Explain it counts, flagged for the grown-up', /coach is away/i.test(v) && /Claim the third star/.test((await bigs()).join('|')) && (await S()).think.ex['sci2:4'].by==='away', v);
 await clickBig(/Claim the third star/); check('  third star', (await S()).lv['sci2:4'].stars===3);
 await p.evaluate(()=>{ window.__coachAway=false; });
 // 5 patrol: answers wait for the confidence tap
 await p.evaluate(()=>{ __fd.day.close('nav'); const S=__fd.save.state; __fd.cards.ensure(); const t=__fd.cards.today(); Object.values(S.cards).forEach(c=>{ c.due=t; c.n=1; }); S.patrol=null; __fd.save.commit(); __fd.patrol.openPatrol(); });
 await p.waitForTimeout(500);
 for(let i=0;i<3;i++){ if(await p.locator('.sheet .conf.must').count()) break; // a "Which idea is this?" step first
   if(await p.locator('.sheet .ideas button').count()){ await p.evaluate(()=>document.querySelector('.sheet .ideas button').click()); await p.waitForTimeout(150); await p.evaluate(()=>{ const b=[...document.querySelectorAll('.sheet .btn.primary:not(.hide)')].pop(); b&&b.click(); }); await p.waitForTimeout(300); } }
 const blocked=await p.evaluate(()=>{ const el=document.querySelector('.sheet .conf-must, .sheet .conf-must-card'); if(!el) return 'none'; const t=el.classList.contains('conf-must-card')?el.querySelector(':scope > .opts, :scope > div:not(.conf):not(.row):not(.qs)'):el; return getComputedStyle(t).pointerEvents; });
 check('5 patrol card: answers locked until the tap', blocked==='none'&&await p.locator('.sheet .conf.must').count()===1, 'pointer-events: '+blocked);
 await p.evaluate(()=>document.querySelector('.sheet .conf.must .conf-b').click()); await p.waitForTimeout(100);
 check('  one tap unlocks them', await p.locator('.sheet .conf-must, .sheet .conf-must-card').count()===0);
 // 6 the backlog after a break: 22 never-reviewed cards overdue
 const r=await p.evaluate(()=>{ __fd.day.close('nav'); const S=__fd.save.state, C=__fd.cards; ['sci2:5','sci2:6','sci2:7','sci2:8','sci2:9','sci2:10'].forEach(k=>{ S.lv[k]={stars:3,train:true}; S.learnDone[k]=true; }); C.ensure();
   const t=C.today(), back=(n)=>{ const d=new Date(); d.setDate(d.getDate()-n); return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`; };
   const ids=Object.keys(S.cards); ids.forEach((id,i)=>{ const c=S.cards[id]; c.due=back(4); c.n=i<22?0:1; c.b=1; c.miss=0; c.log=[]; });
   S.patrol=null; const P=C.patrol(); const fresh=P.ids.filter(id=>!S.cards[id].n).length;
   const load={}; Object.values(S.cards).forEach(c=>{ load[c.due]=(load[c.due]||0)+1; }); delete load[t];
   return { total:ids.length, picked:P.ids.length, fresh, max:Math.max(0,...Object.values(load)), overdue:Object.entries(S.cards).filter(([id,c])=>c.due<t&&!P.ids.includes(id)).length, boxes:[...new Set(Object.values(S.cards).map(c=>c.b))] }; });
 check('6 after a break: at most 3 new cards in the patrol, 8 at most', r.fresh<=3 && r.picked<=8, JSON.stringify(r));
 check('  the rest spread out: no later day over 8, nothing left overdue, boxes unchanged', r.max<=8 && r.overdue===0 && r.boxes.join()==='1', JSON.stringify(r));
 log('ERRORS', errs.length?errs.join('\n'):'none'); await b.close(); srv.close(); process.exit(fails||errs.length?1:0); })().catch(e=>{ console.log('FAIL', e.message.split('\n').slice(0,4).join(' ')); process.exit(1); });
