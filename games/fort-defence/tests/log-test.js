// Activity log (js/log.js, engagement update 7), against a stand-in database:
// 1. a family device logs: session start, screens, the dawn button as a task start, answers with their source and phase,
//    a finished task when stars move, and sends it all to fl_log (keepalive on page hide);
// 2. a missing database function (404) never breaks the game or the save;
// 3. practice saves never log.
const {chromium}=require('playwright');const {serve}=require('./mock');const path=require('path');
const ARGS={args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']};
let fails=0; const check=(c,n)=>{ console.log((c?'  ok   ':'  FAIL ')+n); if(!c) fails++; };
(async()=>{ const srv=await serve(path.resolve(__dirname,'../../..'),8857); const b=await chromium.launch(ARGS); const errs=[];
 const ctxFor=async(logStatus)=>{ const c=await b.newContext({viewport:{width:1280,height:800}}); const sent=[]; const db={state:null,updated:0};
   await c.route('**/rest/v1/rpc/**',async route=>{ const fn=route.request().url().split('/rpc/')[1]; const body=JSON.parse(route.request().postData()||'{}'); let out={ok:false};
     if(fn==='fl_family') out={ok:true,players:[{slug:'oliver',nickname:'Oliver',avatar:'🦊',games:{}}]};
     if(fn==='fl_load') out=body.p_game==='fort-defence'?{ok:true,state:db.state,updated:db.updated}:{ok:true,state:null,updated:0};
     if(fn==='fl_save'){ db.state=body.p_state; db.updated=body.p_updated; out={ok:true}; }
     if(fn==='fl_log'){ if(logStatus!==200){ await route.fulfill({status:logStatus,body:'{"message":"not found"}'}); sent.push({fail:true}); return; } sent.push(body); out={ok:true,n:body.p_events.length}; }
     await route.fulfill({status:200,contentType:'application/json',body:JSON.stringify(out)}); });
   const p=await c.newPage(); p.on('pageerror',e=>errs.push('PAGEERR '+e.message)); return {c,p,sent,db}; };

 console.log('1. a family device');
 let {c,p,sent,db}=await ctxFor(200);
 await p.goto('http://localhost:8857/games/fort-defence/?lowgfx#k=test-key&p=oliver'); await p.waitForSelector('.logo',{timeout:30000}); await p.waitForTimeout(800);
 await p.click('.btn.pulse'); await p.waitForSelector('.dawn .go-day');
 const btn=(await p.locator('.dawn .go-day').textContent()).trim();
 await p.click('.dawn .go-day'); await p.waitForTimeout(600);
 // a day: the lesson's answers, then 3 stars set by hand (a finished task)
 await p.evaluate(()=>{ __fd.day.close('nav'); __fd.day.open('1'); });
 await p.waitForSelector('.sheet .chunk');
 await p.evaluate(()=>{ __fd.prog.record('1','own'); __fd.prog.record('1','wrong',{conf:'sure'}); const S=__fd.save.state; S.lv['1']={stars:3,train:true}; S.learnDone['1']=true; __fd.save.commit(); });
 await p.evaluate(()=>{ __fd.day.close('nav'); __fd.report.openReport(); }); await p.waitForTimeout(300);
 await p.evaluate(()=>__fd.patrol.skipPatrol());
 await p.evaluate(async()=>{ const L=await import('/games/fort-defence/js/log.js'); await L.flush(); });
 await p.waitForTimeout(500);
 let ev=sent.filter(x=>!x.fail).flatMap(x=>x.p_events);
 const kinds=ev.map(e=>e.k+(e.d.s?':'+e.d.s:e.d.a?':'+e.d.a:''));
 console.log('     events:', kinds.join(', ').slice(0,400));
 check(sent.length>0&&sent.every(x=>x.p_player==='oliver'&&x.p_game==='fort-defence'),'sent to fl_log for oliver / fort-defence');
 check(ev.some(e=>e.k==='session'&&e.d.a==='start'),'session start');
 check(ev.every(e=>e.sid&&e.sid===ev[0].sid&&typeof e.t==='number'),'every event has the session id and a time');
 check(ev.some(e=>e.k==='screen'&&e.d.s==='dawn'),'screen: dawn');
 check(ev.some(e=>e.k==='task'&&e.d.a==='start'&&e.d.via==='dawn'&&e.d.what===btn.slice(0,60)),'the dawn button is a task start: '+btn);
 check(ev.some(e=>e.k==='screen'&&e.d.s==='day 1'),'screen: day 1');
 const ans=ev.filter(e=>e.k==='answer'); check(ans.length===2&&ans[0].d.key==='1'&&ans[0].d.src==='day 1'&&ans[0].d.ph&&ans[1].d.conf==='sure'&&typeof ans[1].d.ms==='number','answers with key, source, phase, confidence and time: '+JSON.stringify(ans.map(a=>a.d)));
 check(ev.some(e=>e.k==='task'&&e.d.a==='done'&&e.d.what==='stars 1'&&e.d.v===3),'finished: stars 1 → 3');
 check(ev.some(e=>e.k==='screen'&&e.d.s==='my report'),'screen: my report');
 check(ev.some(e=>e.k==='task'&&e.d.a==='skip'&&e.d.what==='patrol'),'skip: patrol');
 check(!JSON.stringify(ev).includes('Oliver'),'no names or free text in the events');
 // page hidden: keepalive send
 const n0=sent.length; await p.evaluate(()=>__fd.prog.record('2','own')); await p.evaluate(()=>window.dispatchEvent(new Event('pagehide'))); await p.waitForTimeout(800);
 check(sent.length>n0&&sent[sent.length-1].p_events.some(e=>e.k==='session'&&e.d.a==='end'),'page hide sends the rest with session end');
 await c.close();

 console.log('2. the database function is missing (404)');
 ({c,p,sent,db}=await ctxFor(404));
 await p.goto('http://localhost:8857/games/fort-defence/?lowgfx#k=test-key&p=oliver'); await p.waitForSelector('.logo',{timeout:30000}); await p.waitForTimeout(800);
 await p.click('.btn.pulse'); await p.waitForSelector('.dawn .go-day');
 await p.evaluate(()=>{ __fd.prog.record('1','own'); });
 await p.evaluate(async()=>{ const L=await import('/games/fort-defence/js/log.js'); await L.flush(); await L.flush(); });
 await p.waitForTimeout(1500);
 const st=await p.evaluate(async()=>{ const L=await import('/games/fort-defence/js/log.js'); return L.logState(); });
 check(sent.some(x=>x.fail),'it tried fl_log');
 check(st.waiting===0,'and dropped the batch (nothing piles up): '+JSON.stringify(st));
 for(let i=0;i<10&&!db.state;i++) await p.waitForTimeout(500);
 check(!!db.state,'the game still saved');
 check(await p.locator('.dawn .go-day').count()===1,'the game carries on');
 await c.close();

 console.log('3. practice save');
 ({c,p,sent,db}=await ctxFor(200));
 await p.goto('http://localhost:8857/games/fort-defence/?practice&lowgfx'); await p.waitForSelector('.logo',{timeout:30000});
 await p.click('.btn.pulse'); await p.waitForSelector('.dawn .go-day');
 await p.evaluate(()=>{ __fd.prog.record('1','own'); }); await p.evaluate(async()=>{ const L=await import('/games/fort-defence/js/log.js'); await L.flush(true); });
 await p.waitForTimeout(500);
 check(sent.length===0&&!(await p.evaluate(async()=>(await import('/games/fort-defence/js/log.js')).logState().on)),'nothing logged');
 await c.close();

 check(!errs.length,'no page errors'+(errs.length?': '+errs.join(' | '):''));
 console.log(fails?fails+' FAILED':'ALL PASSED'); await b.close(); srv.close(); process.exit(fails?1:0);
})().catch(e=>{ console.log('FAIL', e.message.split('\n').slice(0,4).join(' ')); process.exit(1); });
