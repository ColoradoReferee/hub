// nosignal-test.js · 2026-12-21 · the Hub with the network cut, in a real
// browser: the real library, the real service worker, a made-up database.
// Usage: node tools/nosignal-test.js [dir]   (needs playwright and chromium)
const { chromium } = require('playwright');const http=require('http'),fs=require('fs'),path=require('path');
const dir=path.resolve(process.argv[2]||path.join(__dirname,'..')),mt={'.html':'text/html','.js':'text/javascript','.css':'text/css','.json':'application/json','.png':'image/png','.woff2':'font/woff2','.webmanifest':'application/json'};
let cut=false,hang=false,dbDown=false,dbErr=null,slowHtml=0,lostApp=false,swNew=false,rel='',who='A',fail=0;const ok=(c,m,x)=>{if(!c)fail++;console.log((c?'ok   ':'FAIL ')+m+(c?'':'  '+JSON.stringify(x||'').slice(0,500)));};
const srv=http.createServer((q,s)=>{if(cut)return q.destroy();if(hang)return;if(lostApp&&/app\.js/.test(q.url))return q.destroy();const isHome=/^\/(index\.html)?(\?|$)/.test(q.url);if(slowHtml&&isHome&&!q.late){q.late=1;return setTimeout(()=>srv.emit('request',q,s),slowHtml);}let f=decodeURIComponent(q.url.split('?')[0]);if(f.endsWith('/'))f+='index.html';const p=path.join(dir,f);if(!fs.existsSync(p)){s.writeHead(404);return s.end();}s.writeHead(200,{'content-type':mt[path.extname(p)]||'application/octet-stream','cache-control':'no-store'});if(swNew&&/^\/sw\.js/.test(q.url))return s.end(fs.readFileSync(p,'utf8')+'\n// next');s.end(rel&&isHome?fs.readFileSync(p,'utf8').replace(/app\.js\?v=[^"]+/,'app.js?v='+rel):fs.readFileSync(p));}).listen(8124);
const pad=n=>String(n).padStart(2,'0'),iso=d=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());
const T=iso(new Date()),T1=iso(new Date(Date.now()+864e5));
const kick=(d,h)=>new Date(d+'T'+pad(h)+':00:00').toISOString();
const G=(id,d,h)=>({game_id:id,date:d,game_num:'G'+id,kickoff:kick(d,h),field:'F1',age_group:'U12',gender:'B',competition:'League',home:'Reds'+id,away:'Blues',cr:'Rae Ref',ar1:'A B',ar2:'C D',fourth:null,venue:'Park',status:'A'});
let unlocks=[];
const me=()=>({person_id:who==='A'?5:6,first_name:who==='A'?'Rae':'Bea',last_name:'Ref',email:'r@x.test',unlocks,titles:[],language:'en'});
const b64=o=>Buffer.from(JSON.stringify(o)).toString('base64url');
const session=(exp,id)=>({access_token:b64({alg:'HS256',typ:'JWT'})+'.'+b64({sub:'u',exp,role:'authenticated'})+'.x',refresh_token:'r1',token_type:'bearer',expires_in:3600,expires_at:exp,user:{id:id||'u',email:'r@x.test',aud:'authenticated',app_metadata:{},user_metadata:{}}});
async function world(br,exp){const ctx=await br.newContext({viewport:{width:390,height:844}});
 await ctx.route(u=>!u.href.startsWith('http://localhost:8124'),async r=>{const q=r.request(),u=new URL(q.url());if(cut||dbDown)return r.abort('internetdisconnected');
  const H={'access-control-allow-origin':'*','access-control-allow-headers':'*','access-control-allow-methods':'*'};if(q.method()==='OPTIONS')return r.fulfill({status:204,headers:H});
  let d=[];const p=u.pathname;
  if(p.includes('/auth/v1/token'))d=session(Math.floor(Date.now()/1000)+3600);else if(p.includes('/auth/v1/verify'))d=session(Math.floor(Date.now()/1000)+3600,'other');
  else if(p.endsWith('/rpc/whoami'))d=me();else if(p.endsWith('/rpc/my_name_keys'))d=[who==='A'?'rae ref':'bea ref'];else if(p.includes('/rpc/'))d=null;
  else if(dbErr&&dbErr.test(p))return r.fulfill({status:500,headers:H,contentType:'application/json',body:JSON.stringify({code:'57014',message:'canceling statement due to statement timeout'})});
  else if(p.endsWith('/observations')&&!/select=(topic|moments|match_minute)/.test(u.search))d=who==='A'?[{id:77,date:T,ref_name:'Rae Ref',observer:'Private Coach',final_note:'PRIVATE-A',cleaned_note:null,public_notes:'PRIVATE-A',cleanup_status:'approved',game_id:1}]:[];
  else if(p.endsWith('/games')){const s=decodeURIComponent(u.search);d=s.includes('date=gt.')?[G(9,T1,9)]:[G(1,T,23)];}
  if((q.headers().accept||'').includes('vnd.pgrst.object'))d=Array.isArray(d)?d[0]||null:d;
  return r.fulfill({status:200,headers:H,contentType:'application/json',body:JSON.stringify(d)});});
 if(exp)await ctx.addInitScript(s=>{const k='sb-dtjnwdlzxzvwsccwcmkw-auth-token';if(!localStorage.getItem('seeded')){localStorage.setItem('seeded','1');localStorage.setItem(k,s);}},JSON.stringify(session(exp)));
 const p=await ctx.newPage();p.errs=[];p.on('pageerror',e=>p.errs.push(String(e).slice(0,200)));return {ctx,p};}
const see=p=>p.evaluate(()=>{const s=[...document.querySelectorAll('.screen')].filter(s=>getComputedStyle(s).display!=='none'),b=document.getElementById('offBar');return {id:s.map(x=>x.id).join(),txt:s.map(x=>x.innerText).join(' ').replace(/\s+/g,' '),bar:b&&!b.hidden?b.innerText.replace(/\s+/g,' '):'',busy:getComputedStyle(document.getElementById('busy')).display,snap:(localStorage.getItem('hub-snap')||'').length};});
const now=()=>Math.floor(Date.now()/1000),url='http://localhost:8124/index.html';
(async()=>{const br=await chromium.launch();let w,p,s;
 // 1 first visit ever, then no signal
 w=await world(br);p=w.p;await p.goto(url);await p.waitForTimeout(2500);cut=true;await p.goto(url).catch(()=>{});await p.waitForTimeout(1200);s=await see(p);
 ok(s.id==='s-signin'&&/Sign in/.test(s.txt)&&!p.errs.length,'1 one visit, then no signal: the page opens',{s,e:p.errs});await w.ctx.close();cut=false;
 // 2 signed in, day read, then reopened with no signal
 w=await world(br,now()+3600);p=w.p;await p.goto(url);await p.waitForTimeout(2500);s=await see(p);ok(s.id==='s-day'&&/Reds1|11:00/.test(s.txt)&&!s.bar,'2 online: the day, no line',s);
 const snap=await p.evaluate(()=>JSON.parse(localStorage.getItem('hub-snap')));ok(snap.ahead&&snap.ahead.length===1&&snap.games.length===1,'3 the saved copy holds today and the days ahead',snap.ahead);
 cut=true;await p.goto(url);await p.waitForTimeout(1000);let t0=await see(p);await p.waitForTimeout(16000);s=await see(p);
 ok(t0.id==='s-day'&&s.id==='s-day'&&/Rae/.test(s.txt)&&/as saved/.test(s.bar)&&s.snap>100,'4 no signal: the day stays after 17 seconds, the line is up, the copy is kept',{t0:t0.id,s});ok(s.busy==='none','5 no spinner over it',s.busy);
 
 await p.evaluate(()=>{location.hash='#game/1'});await p.waitForTimeout(500);s=await see(p);ok(s.id==='s-game'&&/Reds1/.test(s.txt),'6 the game opens',s);
 await p.evaluate(()=>{location.hash='#upgrade'});await p.waitForTimeout(500);s=await see(p);ok(s.id==='s-day'&&/needs a signal/.test(s.bar),'7 a screen with nothing saved says it needs a signal',s);
 
 cut=false;await p.click('#offGo').catch(()=>{});await p.waitForTimeout(15000);s=await see(p);ok(s.id==='s-day'&&!s.bar&&/Rae/.test(s.txt),'8 signal back: the line goes away by itself',s);
 // 9 dropped while open, five minutes later
 dbDown=true;await p.evaluate(()=>{const n=Date.now;Date.now=()=>n()+6*60000;window.dispatchEvent(new Event('focus'))});await p.waitForTimeout(12000);s=await see(p);const g=await p.evaluate(()=>JSON.parse(localStorage.getItem('hub-snap')).games.length);
 ok(/Reds1|11:00/.test(s.txt)&&g===1&&s.bar,'9 signal lost with the Hub open: a failed refresh empties neither the screen nor the copy',{s,g});dbDown=false;ok(!p.errs.length,'10 no script errors',p.errs);await w.ctx.close();
 // 11 expired sign-in, no signal
 w=await world(br,now()+3600);p=w.p;await p.goto(url);await p.waitForTimeout(2500);await p.evaluate(()=>{const k='sb-dtjnwdlzxzvwsccwcmkw-auth-token',j=JSON.parse(localStorage.getItem(k));j.expires_at=Math.floor(Date.now()/1000)-7200;localStorage.setItem(k,JSON.stringify(j));});
 cut=true;await p.goto(url);await p.waitForTimeout(6000);s=await see(p);ok(s.id==='s-day'&&/as saved/.test(s.bar),'11 the sign-in ran out overnight and there is no signal: the day, not the sign-in screen',s);
 await p.waitForTimeout(45000);s=await see(p);ok(s.id==='s-day'&&s.snap>100,'12 still there after 50 seconds',s);cut=false;await p.waitForTimeout(45000);s=await see(p);ok(s.id==='s-day'&&!s.bar,'13 and it comes back alone',s);
 // 14 saved yesterday, opened today with no signal
 await p.evaluate(([t,y])=>{const j=JSON.parse(localStorage.getItem('hub-snap'));j.date=y;j.at=Date.now()-14*36e5;j.ahead=j.games.map(g=>({...g,home:'Saved'}));j.games=[];localStorage.setItem('hub-snap',JSON.stringify(j));},[T,iso(new Date(Date.now()-864e5))]);
 cut=true;await p.goto(url);await p.waitForTimeout(9000);await p.evaluate(()=>{location.hash='#game/1'});await p.waitForTimeout(400);s=await see(p);ok(/Saved/.test(s.txt)&&/as saved/.test(s.bar),'14 saved last night: today\'s game is there',s);cut=false;ok(!p.errs.length,'15 no script errors',p.errs);
 // 16 bars but nothing moving
 await p.waitForTimeout(500);hang=true;t0=Date.now();await p.goto(url,{waitUntil:'commit'});ok(Date.now()-t0<6500,'16 a stuck connection: the kept page after four seconds ('+(Date.now()-t0)+' ms)');hang=false;srv.closeAllConnections();await w.ctx.close();
 // 17 a coach
 unlocks=['coaching'];w=await world(br,now()+3600);p=w.p;await p.goto(url);await p.waitForTimeout(2000);await p.evaluate(()=>{location.hash='#coach'});await p.waitForTimeout(2000);cut=true;await p.goto(url);await p.waitForTimeout(9000);await p.evaluate(()=>{location.hash='#coach'});await p.waitForTimeout(800);s=await see(p);ok(s.id==='s-coach'&&/Reds1|Park/.test(s.txt),'17 a coach opens Coaching with no signal',s);
 await p.evaluate(()=>{location.hash='#coach/game/1'});await p.waitForTimeout(800);s=await see(p);ok(s.id==='s-coachgame'&&/Rae Ref/.test(s.txt)&&!p.errs.length,'18 and the game to write on',{s,e:p.errs});cut=false;
 // 19 sign out clears it
 await p.evaluate(()=>{location.hash='#day'});await p.waitForTimeout(12000);await p.click('#signOut');await p.waitForTimeout(1500);s=await see(p);const left=await p.evaluate(()=>[localStorage.getItem('hub-snap'),localStorage.getItem('hub-snap-coach')]);ok(s.id==='s-signin'&&!left[0]&&!left[1]&&!s.bar,'19 sign out leaves nothing saved',{id:s.id,left});

 // 20 a release that only half arrived, then no signal
 unlocks=[];w=await world(br);p=w.p;await p.goto(url);await p.waitForTimeout(3000);rel='2099.01.01-a';slowHtml=5000;lostApp=true;await p.goto(url);await p.waitForTimeout(9000);slowHtml=0;cut=true;await p.goto(url).catch(()=>{});await p.waitForTimeout(1500);s=await see(p);
 ok(s.id==='s-signin'&&/Sign in/.test(s.txt),'20 a new release that only half arrived, then no signal: the old one still opens',s);
 cut=false;lostApp=false;await p.goto(url);await p.waitForTimeout(6500);cut=true;await p.goto(url);await p.waitForTimeout(1200);const src=await p.evaluate(()=>[...document.scripts].map(x=>x.src).join());s=await see(p);ok(/2099\.01\.01-a/.test(src)&&s.id==='s-signin','21 once all of it is here, the new one is the kept one',src);cut=false;rel='';await w.ctx.close();
 // 21c the release also changes the worker, and app.js does not arrive
 w=await world(br);p=w.p;await p.goto(url);await p.waitForTimeout(3000);rel='2099.01.02-a';swNew=true;lostApp=true;await p.goto(url);await p.waitForTimeout(6000);cut=true;await p.goto(url);await p.waitForTimeout(1200);s=await see(p);ok(s.id==='s-signin'&&/Sign in/.test(s.txt),'21c a release with a new worker that only half arrived: the old one still opens',s);cut=false;lostApp=false;swNew=false;rel='';await w.ctx.close();
 // 21b an old address of the front page, kept by the worker of an earlier release
 w=await world(br);p=w.p;await p.goto(url);await p.waitForTimeout(3000);await p.evaluate(async()=>{const c=await caches.open('hub-static-v1');const k=await (await c.match('./index.html')).text();await c.delete('./index.html');await c.put('./index.html?pay=ok',new Response('<title>old</title>',{headers:{'content-type':'text/html'}}));await c.put('./index.html',new Response(k,{headers:{'content-type':'text/html'}}));});cut=true;await p.goto(url);await p.waitForTimeout(1200);s=await see(p).catch(()=>({id:'none'}));ok(s.id==='s-signin','21b an old kept address does not stand in for the front page',s);cut=false;await w.ctx.close();
 // 22 another account on the same phone
 w=await world(br,now()+3600);p=w.p;await p.goto(url);await p.waitForTimeout(3000);await p.evaluate(x=>localStorage.setItem('sb-dtjnwdlzxzvwsccwcmkw-auth-token',x),JSON.stringify(session(now()+3600,'other')));who='B';cut=true;await p.goto(url);await p.waitForTimeout(7000);s=await see(p);
 ok(!/Rae|Reds1/.test(s.txt),'22 someone else signs in on this phone with no signal: not the first person\'s day',s);ok(/hotline/.test(s.bar)||s.id==='s-signin','23 and the hotline or the sign-in screen is there',s);cut=false;who='A';await w.ctx.close();
 // 24 the next person's notes cannot be read
 w=await world(br,now()+3600);p=w.p;await p.goto(url);await p.waitForTimeout(3000);await p.evaluate(()=>{location.hash='#notes'});await p.waitForTimeout(600);s=await see(p);ok(/Private Coach/.test(s.txt),'24 (the first person has a note)',s);
 await p.evaluate(()=>{location.hash='#day'});await p.waitForTimeout(300);await p.click('#signOut');await p.waitForTimeout(800);who='B';dbErr=/observations/;await p.evaluate(()=>{document.getElementById('email').value='b@x.test'});await p.click('#haveCode').catch(()=>{});await p.evaluate(()=>{document.getElementById('code').value='123456';document.getElementById('verifyBtn').click()});await p.waitForTimeout(4000);const b=await see(p);await p.evaluate(()=>{location.hash='#notes'});await p.waitForTimeout(800);s=await see(p);const cp=await p.evaluate(()=>(localStorage.getItem('hub-snap')||''));
 ok(/Bea/.test(b.txt)&&!/PRIVATE-A|Private Coach/.test(s.txt+cp),'25 the next person signs in and their notes cannot be read: none of the first person\'s',{b:b.txt.slice(0,90),n:s.txt.slice(0,120)});dbErr=null;who='A';await w.ctx.close();
 // 26 a fault in the database is not called a signal problem
 w=await world(br,now()+3600);p=w.p;await p.goto(url);await p.waitForTimeout(3000);dbErr=/\/games/;await p.goto(url);await p.waitForTimeout(4000);s=await see(p);ok(s.bar&&!/signal/i.test(s.bar)&&/Reds1/.test(s.txt),'26 a database fault: the saved day, and not called a signal problem',s);dbErr=null;await w.ctx.close();
 // 27 stuck, with nothing saved
 w=await world(br,now()+3600);p=w.p;await p.route(u=>/supabase\.co/.test(u.href),()=>{});await p.goto(url);await p.waitForTimeout(5500);s=await see(p);ok(/hotline/.test(s.bar),'27 stuck with nothing saved: a line with the hotline, not an empty page',s);await p.screenshot({path:'/tmp/r27.png'}).catch(()=>{});await w.ctx.close();
 // 28 a coach on a game while the signal comes and goes
 unlocks=['coaching'];w=await world(br,now()+3600);p=w.p;await p.goto(url);await p.waitForTimeout(2000);await p.evaluate(()=>{location.hash='#coach'});await p.waitForTimeout(2000);cut=true;await p.goto(url);await p.waitForTimeout(3000);await p.evaluate(()=>{location.hash='#coach/game/1'});await p.waitForTimeout(800);dbDown=false;cut=false;
 await p.route(u=>/rest\/v1\/games/.test(u.href),q=>q.abort('internetdisconnected'));await p.waitForTimeout(24000);s=await see(p);ok(s.id==='s-coachgame'&&/Rae Ref/.test(s.txt),'28 half a signal while a coach has a game open: the game stays',s);await w.ctx.close();unlocks=[];
 // 29 sign out while the Hub is still starting
 w=await world(br,now()+3600);p=w.p;await p.goto(url);await p.waitForTimeout(2500);await p.route(u=>/my_name_keys/.test(u.href),async q=>{await new Promise(k=>setTimeout(k,4000));await q.fallback().catch(()=>{});});await p.goto(url);await p.waitForTimeout(1500);await p.click('#signOut');await p.waitForTimeout(6000);s=await see(p);ok(s.id==='s-signin'&&!s.snap,'29 sign out while it is still loading: signed out it stays',s);await w.ctx.close();
 console.log(fail?fail+' FAILED':'all passed');await br.close();srv.close();process.exit(fail?1:0);})();
