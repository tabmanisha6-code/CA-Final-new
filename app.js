var K="ca-final-tracker-v1",ST=["To do","Learned","Revised","Tested"],W=[0,.4,.75,1];
var BASE=[
["FR (Financial Reporting)",["Ind AS framework and presentation","Revenue, leases and provisions (115, 116, 37)","Financial instruments (109, 32, 107)","Business combinations (103)","Consolidated and separate statements (110, 111, 27, 28)","Other Ind AS (12, 21, 33, 34, 36)","Analysis and ESG reporting"]],
["AFM (Advanced Financial Mgmt)",["Portfolio management","Derivatives: futures, options, swaps","Forex and interest rate risk","Capital budgeting and risk","Business valuation","Mergers and acquisitions","Mutual funds and security valuation"]],
["Audit and Assurance",["SAs, planning and materiality","Risk assessment and internal controls","Evidence, sampling and CAAT","Company audit and CARO","Bank and special entity audits","Group audits and related areas","Professional ethics","Peer review and digital auditing"]],
["DT (Direct Tax and Intl Taxation)",["Residential status and heads of income","Capital gains","Business income and deductions","Assessments, appeals and procedures","International taxation and DTAA","Transfer pricing and BEPS","Trusts and special provisions"]],
["IDT (Indirect Tax Laws)",["GST: supply and charge","Time, place and value of supply","Input tax credit","Registration, returns and refunds","Assessment, audit and appeals","Customs Act and valuation","Foreign trade policy"]],
["IBS (Integrated Business Solutions)",["Case study reading and approach","Integrated financial and tax cases","Strategy and risk cases","Ethics and governance cases","MCQ practice sets","Full-length case mocks"]]];
var PH=[
["Learn and first pass",.4,["Finish two subjects in parallel, chapter by chapter","Write short notes after every chapter","Solve ICAI RTP and MTP questions per chapter","Mark weak chapters for revision"]],
["Revision 1",.7,["Revise all short notes once","Re-solve marked questions","Take chapter-wise tests","Update the weak chapter list"]],
["Mock tests",.9,["One full-length timed mock per paper","Analyse each mock: time lost, silly errors, gaps","Solve the last 5 attempts' papers","Patch weak areas within 2 days of each mock"]],
["Final sprint",1,["Only short notes, formulae and case laws","Read latest amendments and updates","Two timed revision papers","Check admit card, centre route and sleep schedule"]]];
var S;
function def(){return{exam:"2027-05-02",tab:"home",subs:BASE.map(function(b){return{n:b[0],c:b[1].map(function(x){return{n:x,s:0}})}}),log:[],mocks:[],plan:{},rs:0,cal:{},cm:today().slice(0,7),sel:today()}}
function load(){try{var r=localStorage.getItem(K);if(r){S=JSON.parse(r);S.cal=S.cal||{};S.cm=S.cm||today().slice(0,7);S.sel=S.sel||today();return}}catch(e){}S=def()}
var RO=0,NS=0;
function save(){if(RO)return;try{sync()}catch(e){}
 try{localStorage.setItem(K,JSON.stringify(S));if(NS){NS=0;render()}}catch(e){if(!NS){NS=1;render()}}}
function nsbanner(){return'<div class="card" style="background:#ffe4e4;border:1px solid #e66"><b>⚠️ This browser is not saving your data</b><div class="mu" style="margin:4px 0 0">Your changes will be lost when you close this page. Open this link in the normal <b>Chrome</b> app (not inside another app or a private tab), then use <b>Add to Home screen</b> and always open it from that icon.</div></div>'}
function esc(t){return String(t).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function iso(d){var o=d.getTimezoneOffset();return new Date(d-o*6e4).toISOString().slice(0,10)}
function today(){return iso(new Date())}
function days(a,b){return Math.round((new Date(b+"T00:00")-new Date(a+"T00:00"))/864e5)}
function fd(d){return new Date(d+"T00:00").toLocaleDateString("en-IN",{day:"numeric",month:"short"})}
function addD(d,n){var x=new Date(d+"T00:00");x.setDate(x.getDate()+Math.round(n));return iso(x)}
function sp(s){var t=0,n=0;s.c.forEach(function(c){t+=W[c.s];n++});return n?t/n:0}
function pct(x){return Math.round(x*100)}
function bar(p){return'<div class="bar"><i style="width:'+pct(p)+'%"></i></div>'}
function hrs(d){if(!HC){HC={};S.log.forEach(function(l){HC[l.d]=(HC[l.d]||0)+ +l.h})}return Math.round((HC[d]||0)*100)/100}
function streak(){var n=0,d=today();if(!hrs(d))d=addD(d,-1);while(hrs(d)>0){n++;d=addD(d,-1)}return n}
function phases(){var t=Math.max(days(today(),S.exam),1),a=today(),o=[],i,p=0;for(i=0;i<4;i++){var e=addD(today(),t*PH[i][1]);o.push({a:a,e:e,i:i});a=e}return o}
function curPh(){var d=today(),p=phases(),i;for(i=0;i<4;i++)if(d<=p[i].e)return i;return 3}
var NAV=[["home","Home","home"],["pln","My Plan","plan"],["syl","My Syllabus","syl"],["prog","My Progress","prog"],["coach","My Coach","coach"],["rew","Rewards","star"]];
var TTL={home:"Command Centre",pln:"My Plan",syl:"My Syllabus",prog:"My Progress",coach:"My Coach",rew:"Rewards",timer:"Focus Timer",set:"Settings"};
var IC={star:"M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z",home:"M3 11l9-8 9 8v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z",plan:"M5 4h14a2 2 0 0 1 2 2v13a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zM3 10h18M8 2v4M16 2v4",syl:"M4 4h12a3 3 0 0 1 3 3v13H7a3 3 0 0 1-3-3zM4 17a3 3 0 0 1 3-3h12",prog:"M5 20V11M12 20V4M19 20v-6",coach:"M12 3a6 6 0 0 0-3.5 10.9V17h7v-3.1A6 6 0 0 0 12 3zM9.5 21h5",timer:"M12 21a8 8 0 1 0 0-16 8 8 0 0 0 0 16zM12 9v4l2.5 1.5M9 2h6",gear:"M4 7h9M17 7h3M4 17h3M11 17h9M15 4v6M9 14v6",chev:"M15 5l-7 7 7 7"};
var MAP={cal:["pln","cal"],tasks:["pln","tasks"],plan:["pln","ph"],mock:["prog","mock"],log:["prog","log"],ana:["prog","ana"],mentor:["coach"]};
function go(v){var m=MAP[v];if(m){S.tab=m[0];if(m[1])S.sv[m[0]]=m[1]}else S.tab=v}
function ic(n,z){z=z||22;return'<svg width="'+z+'" height="'+z+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+IC[n]+'"/></svg>'}
function seg(k,o){return'<div class="seg">'+o.map(function(x){return'<button data-a="sv" data-t="'+k+'" data-v="'+x[0]+'" class="'+(S.sv[k]===x[0]?"on":"")+'">'+x[1]+"</button>"}).join("")+"</div>"}
function robanner(){var d="",nm=S.name?esc(S.name)+"’s":"Shared";S.log.forEach(function(l){if(l.d>d)d=l.d});
 return'<div class="card" style="background:var(--acs)"><b>👀 '+nm+' study progress</b><div class="mu" style="margin:4px 0 8px">View only'+(d?" · latest study entry "+fd(d):"")+'. Nothing you tap here changes it.</div><div class="form"><button class="btn" data-a="own">Start my own tracker</button><button class="btn ghost" data-a="adopt">Copy this to my device</button></div></div>'}
var LH="",LT="";function setH(e,h){if(e._h!==h){e.innerHTML=h;e._h=h}}
function chrome(){
 var m=S.tm,busy=m.mode==="focus"||m.mode==="break",f=document.getElementById("fab"),sb=document.getElementById("sb"),g=document.getElementById("gr"),
 it=NAV.map(function(n){var on=S.tab===n[0];return'<button class="ni'+(on?" on":"")+'" data-a="tab" data-v="'+n[0]+'" title="'+n[1]+'" aria-label="'+n[1]+'"'+(on?' aria-current="page"':"")+">"+ic(n[2])+'<span class="lb">'+n[1]+"</span></button>"}).join("");
 sb.className="sbar"+(S.sb?" c":"");
 setH(sb,'<div class="brand"><span class="lg">CA</span><span class="lb">Final prep</span></div>'+it+'<span class="grow"></span><button class="ni" data-a="sbt" aria-label="Collapse or expand sidebar" title="Collapse">'+ic("chev")+'<span class="lb">Collapse</span></button>');
 setH(document.getElementById("bn"),it);
 document.getElementById("ttl").textContent=TTL[S.tab];
 var sc=document.getElementById("sc");setH(sc,"⭐ "+bal());sc.className="stc"+(S.tab==="rew"?" on":"");
 g.className="ni gear"+(S.tab==="set"?" on":"");setH(g,ic("gear"));
 f.style.display=S.tab==="timer"?"none":"";
 setH(f,ic("timer",20)+'<span id="fl">'+(busy?blab()+fmtT(tLeft()):"Start Focus")+"</span>");
}
function planv(){return seg("pln",[["cal","Calendar"],["tasks","Tasks"],["ph","Phases"]])+({cal:calv,tasks:tasksv,ph:plan})[S.sv.pln]()}
function progv(){return seg("prog",[["ana","Analytics"],["mock","Mocks"],["log","Study log"]]) +({ana:ana,mock:mock,log:logv})[S.sv.prog]()}
function sylv(){var c=[0,0,0,0],rv=S.tasks.filter(function(t){return t.st<2&&t.t===2}).length;S.subs.forEach(function(s){s.c.forEach(function(x){c[x.s]++})});
 return'<div class="card"><h2>Revision centre</h2><div class="grid" style="grid-template-columns:repeat(4,1fr)">'+ST.map(function(n,i){return"<div><b>"+c[i]+'</b><span class="mu">'+n+"</span></div>"}).join("")+'</div><div class="form"><button class="btn ghost" data-a="hrev">'+rv+" revision task"+(rv===1?"":"s")+" open</button></div></div>"+syl()}
function ana(){return wkp()}
function nextSub(){var td=today(),L=tl(),f=function(k){return L.filter(function(x){return x.k===k})[0]},u=S.tasks.filter(function(x){return x.st<2&&x.d<td&&x.p===0})[0],x=f("prog")||(u&&{t:u})||f("up")||f("miss"),g=sgst();return x?"t:"+x.t.id:"s:"+(g?g.i:0)}
function coachCard(){var pc=0,sum=0,i;S.subs.forEach(function(s){s.c.forEach(function(x){if(x.s===0)pc++})});for(i=0;i<14;i++)sum+=hrs(addD(today(),-i));
 var avg=sum/14,need=pc*S.cfg.hc/Math.max(days(today(),S.exam)-25,1),m=pc===0?"Every chapter has had a first pass.":!S.log.length?"Log a few sessions and I will project your finish date.":avg>=need*.9?"On pace: "+r1(avg)+" h/day against "+r1(need)+" h/day needed for first reading.":"Behind pace: first reading needs "+r1(need)+" h/day, you are averaging "+r1(avg)+".";
 return'<button class="card lk" data-a="tab" data-v="mentor" style="margin-top:12px"><h2>Coach says</h2><p style="margin:0 0 4px">'+m+'</p><span class="mu">Open full analysis</span></button>'}
var QT=["Your future self is counting on the little efforts you make today.","One chapter at a time. One revision at a time. You are getting closer.","You don’t have to be perfect today. Just show up.","Remember why you started.","Small, steady sessions build a rank-worthy preparation.","Rest is part of the plan, not a break from it.","A calm mind remembers more than a rushed one.","You have already finished chapters you once feared.","Done is better than perfect, and today’s done is enough.","Progress counts even when it feels slow.","Every question you solve is one the exam can’t surprise you with.","Start with ten minutes. The rest usually follows.","You are building a habit, and habits outlast motivation.","Be patient with yourself. Hard things take time.","Look at how far you’ve come, not only how far there is to go.","Today’s effort is a gift to the version of you in the exam hall.","It’s okay to go slowly. Just don’t stop.","Focus on the next hour, not the whole syllabus.","The best preparation is the one you can sustain.","Mistakes in practice are lessons you won’t repeat in the exam.","Confidence grows one revised topic at a time.","You can have an off day and still be on track.","Think of the signature you are working toward.","Quiet consistency beats loud intensity.","Choose the next small task and begin.","Learning is a slow harvest. Keep watering.","Take a deep breath. You know more than you think.","Every session you finish makes tomorrow lighter.","Trust your preparation. You have been putting in the work.","Clear one pending topic and feel the lightness.","Wherever you are today, the next session moves you forward.","A gentle morning makes for a steadier evening.","Mock tests are rehearsals. Each one makes the real day calmer.","Celebrate small wins. They are the real milestones.","Be kind to yourself while you work hard.","Courage is opening the book on a tired day.","Revision turns knowing into remembering.","The syllabus is big, but it is made of small chapters.","Your effort today is quietly adding up.","You’ve got this, one steady step at a time.","Show up for yourself today. That is plenty."];
function seed(s){var h=0,i;for(i=0;i<s.length;i++)h=(h*31+s.charCodeAt(i))%9973;return h}
function gap1(){var d=today(),i;for(i=1;i<60;i++)if(hrs(addD(d,-i))>0)return i;return 99}
function pmsg(){var td=today(),c=S.cfg,hd=hrs(td),yd=hrs(addD(td,-1)),gp=gap1(),st=streak(),M=[],tot=0,cov=0,nm=S.name?S.name+", ":"";
 S.subs.forEach(function(s){s.c.forEach(function(x){tot++;if(x.s>0)cov++})});
 var hard=S.tasks.filter(function(t){return t.st===2&&t.d===td&&(t.p===0||t.e>=90)}).length;
 if(hard)M.push("Well done, "+nm+"you finished "+(hard>1?hard+" demanding tasks":"a demanding task")+" today. That took real focus, and it counts.");
 if(S.log.length&&hd===0&&gp>=2&&gp<99)M.push("Welcome back. A few quiet days don’t undo your progress. One session today restarts the rhythm.");
 else if(S.log.length&&hd>0&&gp>=3&&gp<99)M.push("Welcome back! You returned after "+(gp-1)+" days away, and that takes courage. Every session from here counts.");
 else if(S.log.length&&hd===0&&yd>0&&yd<c.tgt*.5)M.push("Yesterday was lighter than planned, and that’s okay. Today is a fresh page. Start with one session.");
 if(hd>=c.tgt)M.push("Today’s study target is done. Anything more is a bonus, so rest well.");
 if(st>=3)M.push(st+" days in a row. That steady rhythm is what carries a preparation to the finish.");
 if(cov>0)M.push("You have started "+cov+" of "+tot+" chapters ("+pct(cov/tot)+"%). Each one is progress you can build on.");
 if(hd>0&&hd<c.tgt)M.push("You’ve studied "+r1(hd)+" h so far today. A good start, with time still ahead.");
 if(!M.length)M.push("A new day and a fresh start. One focused session is a lovely place to begin.");
 return M}
function chd(){var td=today(),c=S.cfg,hd=hrs(td),ns=sesToday(),ph=curPh(),pd=days(S.start,td)+1,st=streak(),yd=hrs(addD(td,-1)),cut=addD(td,-14),tt=tOn(td),dn=function(a){return a.filter(function(t){return t.st===2}).length},
 hard=tt.filter(function(t){return t.p===0||t.e>=90}),rv=tt.filter(function(t){return t.t===2}),pq=tt.filter(function(t){return t.t===3}),
 pz=S.fl.filter(function(f){return f.d===td&&(f.t==="pause"||f.t==="stop")}).length,L=[],ln=0;
 S.cd=S.cd||{};S.subs.forEach(function(s){s.c.forEach(function(x){if(x.s>0)ln++})});
 var P=function(k,ic,t,v,n,m){L.push({k:k,ic:ic,t:t,v:Math.min(v,n),n:n,m:m?td+":"+k:""})};
 P("ses","⏱","Complete two focus sessions",ns,2);
 if(tt.length){var n1=Math.min(tt.length,4);P("tgt","🎯","Finish "+n1+" of today’s planned task"+(n1>1?"s":""),dn(tt),n1)}
 if(hard.length)P("hd","🧗","Finish one difficult topic",dn(hard),1);
 if(rv.length){var n2=Math.min(5,rv.length);P("rv","🔁","Revise "+n2+" previously studied topic"+(n2>1?"s":""),dn(rv),n2)}
 if(pq.length)P("pq","✏️","Finish today’s question practice",dn(pq),pq.length);
 if(ln>0)P("q20","📝","Solve 20 practical questions",S.cd[td+":q20"]?1:0,1,1);
 var sh=S.subs.map(function(s,i){var h=0,ht=0;S.log.forEach(function(l){if(l.s===s.n){if(l.d>cut)h+=+l.h;if(l.d===td)ht+=+l.h}});return{i:i,h:h,ht:ht,o:sp(s)<1}}).filter(function(x){return x.o}),av=sh.reduce(function(a,x){return a+x.h},0)/(sh.length||1),wo=sh.sort(function(a,b){return a.h-b.h})[0];
 if(pd>7&&S.log.length&&wo&&wo.h<av*.5)P("av","🌱","Give "+sub1(S.subs[wo.i])+" a session, you’ve spent less time there lately",wo.ht>0?1:0,1);
 if(st>0)P("sk","🔥",hd>0?"Keep your "+st+"-day streak going":"Protect your "+st+"-day streak with any study time",hd>0?1:0,1);
 if(ph>=2&&(S.mocks.some(function(m){return m.d===td})||!S.mocks.some(function(m){return m.d>addD(td,-4)})))P("mk","📝","Complete a mock test",S.mocks.some(function(m){return m.d===td})?1:0,1);
 if(pz===0)P("nd","🧘","Finish a focus session without pausing or stopping",ns>0?1:0,1);
 var core=L.sort(function(a,b){return seed(a.k+td)-seed(b.k+td)}).slice(0,3);
 if(yd>0&&yd<c.tgt){var bt=Math.min(r1(yd+.5),c.tgt);core.push({k:"bt",ic:"🚀",t:"Bonus: study "+bt+" h, a little more than yesterday’s "+r1(yd)+" h",v:Math.min(hd,bt),n:bt,m:"",f:1})}
 return core}
function chw(){var td=today(),c=S.cfg,ph=curPh(),mon=addD(td,-((new Date().getDay()+6)%7)),sun=addD(mon,6),j,wh=0,sd=0,p1=0,p2=0,h=0,L=[],tw=S.tasks.filter(function(t){return t.d>=mon&&t.d<=sun}),dn=function(a){return a.filter(function(t){return t.st===2}).length},st=streak(),cap=c.tgt*6;
 for(j=0;j<7;j++){var v=hrs(addD(mon,j));wh+=v;if(v>0)sd++;p1+=hrs(addD(mon,j-7));p2+=hrs(addD(mon,j-14))}
 S.log.forEach(function(l){h+=+l.h});
 var pw=(p1+p2)/(p2>0&&p1>0?2:1),tg=pw>0?Math.min(Math.max(Math.round(pw*1.05*2)/2,2),cap):c.tgt*4;
 var P=function(k,ic,t,v,n,f){L.push({k:k,ic:ic,t:t,v:Math.min(v,n),n:n,f:f,m:""})};
 P("wh","📚","Study "+r1(tg)+" h this week",wh,tg);
 P("sd","📅","Study on 5 days this week",sd,5);
 if(ph>=2)P("mk","📝","Write one mock test this week",S.mocks.filter(function(m){return m.d>=mon&&m.d<=sun}).length,1);
 if(tw.length){var n3=Math.min(3,tw.length);P("ct","🧩","Clear "+n3+" topic"+(n3>1?"s":"")+" from this week’s plan",dn(tw),n3,1)}
 var wr=tw.filter(function(t){var g=new Date(t.d+"T00:00").getDay();return t.t===2&&(g===0||g===6)});
 if(wr.length){var n4=Math.min(2,wr.length);P("we","🌤️","Weekend revision: finish "+n4+" revision task"+(n4>1?"s":""),dn(wr),n4,1)}
 P("c7","🗓️","7-day consistency: study 7 days in a row",st,7,1);
 var M=[25,50,100,150,200,300,400,500,750,1000].filter(function(x){return x>h})[0];
 if(M&&(M-h)<=Math.max(tg,pw)*3)P("ml","🏅","Reach "+M+" total study hours",h,M,1);
 return L}
function chrow(x){var ok=x.v>=x.n,k=x.m?'<button class="ck" data-a="chd" data-k="'+x.m+'" aria-label="'+(ok?"Mark not done":"Mark done")+'">'+(ok?"✓":"")+"</button>":'<span class="ck">'+(ok?"✓":"")+"</span>";
 return'<div class="chx'+(ok?" ok":"")+'"><span class="ico" aria-hidden="true">'+x.ic+'</span><div class="grow"><b>'+esc(x.t)+'</b>'+bar(x.v/x.n)+'<span class="mu">'+r1(x.v)+" of "+r1(x.n)+(x.f?" · optional":"")+(x.m?" · tick when done":"")+"</span></div>"+k+"</div>"}
function chal(){var v=S.sv.ch||"d",L=v==="d"?chd():chw(),dn=L.filter(function(x){return x.v>=x.n}).length;
 return'<div class="sec">Mini challenges<span class="mu">'+dn+"/"+L.length+' done</span></div><div class="card"><div class="seg" style="margin-bottom:6px"><button data-a="chv" data-v="d" class="'+(v==="d"?"on":"")+'">Daily</button><button data-a="chv" data-v="w" class="'+(v==="w"?"on":"")+'">Weekly</button></div>'+L.map(chrow).join("")+'<p class="mu" style="margin:10px 0 0">Built from your plan and recent pace, so they change as your plan does.</p></div>'}
/* ===== Achievements, Study Stars and Reward Store ===== */
var CEL=[],NEWS=[],TQ=[],CF="",HC=null,TT=0;
var TIER={bronze:["#f6c79b","#d38a4e","#9a5a28","#ffe9d4","#f2b987"],silver:["#f4f7fd","#b4bfd6","#7e8aa6","#ffffff","#dbe2f1"],gold:["#fff0a8","#f0bd3c","#b8801a","#fff8d6","#ffd966"],plat:["#e6dcff","#a58df0","#6d4fd0","#f3eeff","#cbbaff"]};
var BD=[
{id:"focus1",n:"First Focus",ic:"🎯",tier:"bronze",d:"Complete your first full focus session.",t:1,v:function(M){return M.fs}},
{id:"h10",n:"First 10 Hours",ic:"⏳",tier:"bronze",d:"Log 10 hours of study in total.",t:10,u:"h",v:function(M){return M.h}},
{id:"st7",n:"7-Day Streak",ic:"🔥",tier:"silver",d:"Study 7 days in a row.",t:7,u:"days",v:function(M){return M.run}},
{id:"c30",n:"30-Day Consistency",ic:"🗓️",tier:"gold",d:"Study on 25 days within any 30-day window.",t:25,u:"days",v:function(M){return M.w30}},
{id:"ch10",n:"10 Chapters",ic:"📘",tier:"silver",d:"Take 10 chapters to Learned or beyond.",t:10,v:function(M){return M.ln}},
{id:"sub1",n:"Subject Complete",ic:"🏆",tier:"gold",d:"Finish the first pass of every chapter in one subject.",t:1,v:function(M){return M.sub}},
{id:"rev1",n:"First Revision",ic:"🔁",tier:"bronze",d:"Complete a revision task or mark a chapter Revised.",t:1,v:function(M){return M.rc}},
{id:"mock1",n:"First Mock",ic:"📝",tier:"bronze",d:"Log your first mock test score.",t:1,v:function(M){return M.mk}},
{id:"h100",n:"100 Focus Hours",ic:"💎",tier:"plat",d:"Log 100 hours of study in total.",t:100,u:"h",v:function(M){return M.h}},
{id:"bl10",n:"Backlog Crusher",ic:"⚔️",tier:"gold",d:"Finish 10 tasks that had slipped past their planned date.",t:10,v:function(M){return M.bl}},
{id:"rc25",n:"Revision Champion",ic:"👑",tier:"plat",d:"Complete 25 revisions: revision tasks plus chapters marked Revised.",t:25,v:function(M){return M.rc}},
{id:"cb",n:"Comeback Star",ic:"🌟",tier:"silver",d:"Return to study after 3 or more missed days.",t:1,v:function(M){return M.cb}}];
var RULES=[["⏱","Finish a full focus session","10","up to 6 a day"],["✌️","Two focus sessions in a day","+10","once a day"],["🎯","All daily targets: hours, sessions and planned tasks","20","once a day"],["🔁","Complete a revision task","10","up to 5 a day"],["🏁","Clear the week’s core challenges","50","once a week"],["🔥","Study 7 days in a row","50","every 7 days of a streak"],["📝","Log a mock test","30","up to 2 a day"]];
function defRw(){return[[30,"🎧","15-minute guilt-free entertainment break"],[50,"🍫","Favourite snack"],[75,"📺","One episode of a favourite show"],[100,"🧖","A small self-care treat"],[150,"☕","A solo cafe date"],[250,"🎁","A special personal reward"]].map(function(r,i){return{id:"d"+i,c:r[0],ic:r[1],n:r[2],m:DEFM["d"+i]||0}})}
function bal(){var b=0;S.led.forEach(function(l){b+=l.n});return b}
function earned(){var b=0;S.led.forEach(function(l){if(l.n>0)b+=l.n});return b}
function metrics(){
 var M={ct:0,fs:0,h:0,run:0,w30:0,ln:0,rc:0,sub:0,mk:S.mocks.length,bl:0,cb:0},ds={},i,j=0;
 S.log.forEach(function(l){M.h+=+l.h||0;if(+l.h>0&&l.d)ds[l.d]=1});
 M.fs=S.fl.filter(function(f){return f.t==="done"}).length;
 var a=Object.keys(ds).map(function(d){return Math.round(Date.parse(d+"T00:00:00Z")/864e5)}).filter(function(x){return x===x}).sort(function(x,y){return x-y}),r=0;
 for(i=0;i<a.length;i++){r=i&&a[i]-a[i-1]===1?r+1:1;if(r>M.run)M.run=r;if(i&&a[i]-a[i-1]>=4)M.cb=1}
 for(i=0;i<a.length;i++){while(a[i]-a[j]>=30)j++;if(i-j+1>M.w30)M.w30=i-j+1}
 S.subs.forEach(function(s){var all=s.c.length>0;M.ct+=s.c.length;s.c.forEach(function(c){if(c.s>=1)M.ln++;else all=false;if(c.s>=2)M.rc++});if(all)M.sub=1});
 S.tasks.forEach(function(t){if(t.st===2){if(t.t===2)M.rc++;if(t.cd&&t.o&&t.cd>t.o)M.bl++}});
 return M}
function bv(b,M){return Math.min(b.v(M)/b.t,1)}
function ptx(b,M){var v=Math.min(b.v(M),b.t);return b.t===1?"Not yet":(b.u?r1(v):Math.floor(v))+" / "+b.t+(b.u?" "+b.u:"")}
function nextBd(M){return BD.filter(function(b){return!S.bd[b.id]}).map(function(b){return{b:b,p:bv(b,M)}}).sort(function(x,y){return y.p-x.p})[0]}
function initRw(){
 S.led=S.led||[];S.pk=S.pk||{};S.bd=S.bd||{};S.red=S.red||[];S.lvh=S.lvh||{};S.dcs=S.dcs||{};S.wrd=S.wrd||{};S.ev=S.ev||[];S.lv=S.lv||1;S.rk=S.rk||{};if(!S.rw)S.rw=defRw();S.rw.forEach(function(r){if(r.m===undefined)r.m=DEFM[r.id]||0});S.red.forEach(function(r){if(r.m===undefined)r.m=0});if(!S.rw)S.rw=defRw();
 if(S.sa)return;
 S.sa=today();S.lvh[1]=today();
 S.tasks.forEach(function(t){if(t.st===2){t.cd="";S.pk["rv:"+t.id]=1}});
 S.mocks.forEach(function(m){m.id=m.id||nid();S.pk["mk:"+m.id]=1});
 S.fl.forEach(function(f){if(f.t==="done")S.pk["fs:"+f.ts]=1});
 var M=metrics();BD.forEach(function(b){if(b.v(M)>=b.t)S.bd[b.id]={d:today(),ts:Date.now(),old:1}})}
function grant(k,n,why,cat,cap){
 if(S.pk[k])return;S.pk[k]=1;
 var td=today();
 if(cap&&S.led.filter(function(l){return l.d===td&&l.c===cat}).length>=cap)return;
 S.led.unshift({ts:Date.now(),d:td,n:n,why:why,c:cat});NEWS.push({n:n,why:why})}
function sync(){
 if(!S.sa)return;
 HC=null;
 var td=today(),i;
 S.tasks.forEach(function(t){
  if(t.st===2){if(t.cd===undefined)t.cd=td;if(t.t===2)grant("rv:"+t.id,10,"Revision done: "+t.c,"rv",5)}});
 var dn=S.fl.filter(function(f){return f.t==="done"&&f.d===td});
 dn.forEach(function(f){grant("fs:"+f.ts,10,"Focus session completed","fs",6)});
 if(dn.length>=2)grant("s2:"+td,10,"Two focus sessions today","fs2");
 var c=S.cfg;
 var dy=dayStats(td);if(dy.ok)grant("dt:"+td,20,"All daily targets complete","dt");
 S.mocks.forEach(function(m){if(!m.id)m.id=nid();grant("mk:"+m.id,30,"Mock test logged: "+sub1(S.subs.filter(function(s){return s.n===m.s})[0]||{n:m.s||"Mock"}),"mk",2)});
 var s=streak();
 if(s>=7){var e=hrs(td)?td:addD(td,-1),st=addD(e,-(s-1));for(i=1;i<=Math.floor(s/7);i++)if(addD(st,7*i-1)>=S.sa)grant("st7:"+st+":"+i,50,"7-day study streak"+(i>1?" ×"+i:""),"st")}
 var wl=chw().filter(function(x){return!x.f});
 if(wl.length&&wl.every(function(x){return x.v>=x.n}))grant("wk:"+addD(td,-((new Date().getDay()+6)%7)),50,"Weekly challenge cleared","wk");
 if(BD.some(function(b){return!S.bd[b.id]})){var M=metrics();BD.forEach(function(b){if(!S.bd[b.id]&&b.v(M)>=b.t){S.bd[b.id]={d:td,ts:Date.now()};CEL.push(b.id)}})}
 var Mx=metrics(),lnw=lvNow(Mx);while((S.lv||1)<lnw){S.lv=(S.lv||1)+1;S.lvh[S.lv]=td;CEL.push("lv"+S.lv)}
 if(dy.ok&&!S.dcs[td]){S.dcs[td]=1;CEL.push("day:"+td)}
 if(dn.length>=c.dm&&!S.rk[td]){S.rk[td]=1;if(!dy.ok)CEL.push("rwu:"+td);try{if(window.Notification&&Notification.permission==="granted")new Notification("Reward break unlocked",{body:"You finished your daily focus sessions."})}catch(e){}}}
function bsvg(b,on,z){
 var T=TIER[b.tier],g="b"+b.id,h="50,9 90,32 90,78 50,101 10,78 10,32",q="50,19 81,37 81,73 50,91 19,73 19,37",
 df=on?'<defs><linearGradient id="'+g+'r" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="'+T[0]+'"/><stop offset=".5" stop-color="'+T[1]+'"/><stop offset="1" stop-color="'+T[2]+'"/></linearGradient><radialGradient id="'+g+'f" cx=".35" cy=".3" r=".85"><stop offset="0" stop-color="'+T[3]+'"/><stop offset="1" stop-color="'+T[4]+'"/></radialGradient></defs>':"",
 rb=on?T[2]:"var(--ln)";
 return'<svg class="bsv" width="'+z+'" height="'+Math.round(z*1.1)+'" viewBox="0 0 100 110" aria-hidden="true">'+df
 +'<polygon points="30,84 46,96 38,110 27,101" fill="'+rb+'"/><polygon points="70,84 54,96 62,110 73,101" fill="'+rb+'"/>'
 +'<polygon points="'+h+'" fill="'+(on?"url(#"+g+"r)":"var(--ln)")+'" stroke="'+(on?T[2]:"var(--ln)")+'" stroke-linejoin="round" stroke-width="2"/>'
 +'<polygon points="'+q+'" fill="'+(on?"url(#"+g+"f)":"var(--acs)")+'" stroke="rgba(255,255,255,.75)" stroke-width="1.5"/>'
 +(on?'<polygon points="50,19 81,37 50,52 19,37" fill="#fff" opacity=".3"/>':"")
 +'<text x="50" y="68" text-anchor="middle" font-size="34" opacity="'+(on?1:.28)+'">'+b.ic+'</text>'
 +(on?"":'<text x="75" y="94" text-anchor="middle" font-size="18">🔒</text>')+'</svg>'}
function toast(m){var e=document.getElementById("toast");if(!e)return;e.textContent=m;e.className="toast on";clearTimeout(TT);TT=setTimeout(function(){e.className="toast"},3400)}
function RM(){return window.matchMedia&&matchMedia("(prefers-reduced-motion:reduce)").matches}
function celShow(id,nw){
 if(/^lv\d/.test(id))return celLv(+id.slice(2));if(id.slice(0,4)==="day:")return celDay(id);if(id.slice(0,5)==="wrap:")return celWrap(id);if(id.slice(0,4)==="rwu:")return celRwu(id);
 var b=BD.filter(function(x){return x.id===id})[0],el=document.getElementById("cel");if(!b||!el)return;
 var on=S.bd[id],M=metrics(),cf="",i,C=["#7fa8ff","#c47be0","#f2a1c9","#6fd0b0","#f0bd3c","#ffb985"];
 if(nw&&!RM())for(i=0;i<32;i++)cf+='<i class="cf" style="left:'+Math.round(Math.random()*100)+'%;background:'+C[i%6]+';animation-delay:'+(Math.random()*.6).toFixed(2)+'s;animation-duration:'+(1.8+Math.random()*1.4).toFixed(2)+'s;--dx:'+Math.round(Math.random()*160-80)+'px"></i>';
 var stt=on?'<p class="mu" style="margin:0">'+(nw?"Added to your timeline just now.":on.old?"Unlocked from your earlier progress.":"Unlocked on "+fd(on.d)+".")+'</p>':bar(bv(b,M))+'<p class="mu" style="margin:6px 0 0">'+ptx(b,M)+'</p>';
 el.innerHTML='<div class="cfw">'+cf+'</div><div class="cc" role="dialog" aria-modal="true" aria-label="Achievement"><div class="ck2">'+(nw?"ACHIEVEMENT UNLOCKED":on?"UNLOCKED":"LOCKED")+'</div><div class="bw'+(nw?" nw":"")+'">'+bsvg(b,!!on,150)+'</div><h2>'+esc(b.n)+'</h2><p class="mu" style="margin:0 0 10px">'+esc(b.d)+'</p>'+stt+'<button class="btn" data-a="cls">'+(nw?"Awesome!":"Close")+'</button></div>';
 el.className="cel on";var bt=el.querySelector(".btn");if(bt)bt.focus()}
function celClose(){var el=document.getElementById("cel");if(!el)return;el.className="cel";el.innerHTML="";setTimeout(showNext,300)}
function showNext(){var el=document.getElementById("cel");if(!el||el.className.indexOf("on")>-1||!CEL.length)return;celShow(CEL.shift(),1)}
function flush(){
 if(NEWS.length){var t=0;NEWS.forEach(function(x){t+=x.n});TQ.unshift("⭐ +"+t+(NEWS.length===1?" · "+NEWS[0].why:" · "+NEWS.length+" rewards"));NEWS=[]}
 if(TQ.length){toast(TQ.join("   "));TQ=[]}
 showNext();checkWrap()}
function bcard(b,M){
 var o=S.bd[b.id],v=Math.min(b.v(M),b.t);
 return'<button class="bgd '+(o?"on":"off")+'" data-a="bdv" data-id="'+b.id+'" aria-label="'+esc(b.n)+(o?", unlocked":", locked")+'">'+bsvg(b,!!o,76)+'<b>'+esc(b.n)+'</b>'
 +(o?'<span class="mu">'+(o.old?"Earlier":fd(o.d))+'</span>':(b.t>1?bar(v/b.t)+'<span class="mu">'+ptx(b,M)+'</span>':'<span class="mu">Locked</span>'))+'</button>'}
function achv(){
 var M=metrics(),U=BD.filter(function(b){return S.bd[b.id]}),f=S.sv.af||"all",nx=nextBd(M),
 L=BD.filter(function(b){return f==="all"||(f==="on")===!!S.bd[b.id]});
 var hero='<div class="card"><div style="display:flex;gap:16px;align-items:center;flex-wrap:wrap">'+ring(U.length/BD.length,"var(--gr)")+'<div class="grow"><h2>'+U.length+" of "+BD.length+' unlocked</h2>'+(nx?'<div class="mu">Closest: '+esc(nx.b.n)+" · "+ptx(nx.b,M)+'</div>':'<div class="mu">Every badge is yours.</div>')+'</div></div></div>';
 var grid='<div class="card"><h2>Badge collection</h2>'+seg("af",[["all","All"],["on","Unlocked"],["off","Locked"]])+(L.length?'<div class="bgrid">'+L.map(function(b){return bcard(b,M)}).join("")+'</div>':'<p class="mu">Nothing here yet.</p>')+'<p class="mu" style="margin:10px 0 0">Tap a badge to see how to earn it.</p></div>';
 var T=U.filter(function(b){return!S.bd[b.id].old}).sort(function(x,y){return S.bd[y.id].ts-S.bd[x.id].ts}).concat(U.filter(function(b){return S.bd[b.id].old})),
 row=function(b){var o=S.bd[b.id];return'<div class="tlx"><div class="bt">'+bsvg(b,true,38)+'</div><div class="grow"><b>'+esc(b.n)+'</b><div class="mu">'+esc(b.d)+'</div></div><span class="tm">'+(o.old?"Earlier":fd(o.d))+'</span></div>'},
 tl='<div class="card"><h2>Your achievement timeline</h2>'+(T.length?'<div class="tlw">'+T.map(row).join("")+'<div class="tlx st"><div class="bt">⭐</div><div class="grow"><b>Study Stars begin</b><div class="mu">Your journey is on the record from here.</div></div><span class="tm">'+fd(S.sa)+'</span></div></div>':'<p class="mu">Your first badge will appear here. Complete a focus session to start.</p>')+'</div>';
 return hero+grid+tl}
function storev(){
 var b=bal(),te=earned(),ps=te-b,R=S.rw.slice().sort(function(x,y){return x.c-y.c}),nx=R.filter(function(r){return r.c>b})[0];
 var hero='<div class="card sth"><div class="k2">STUDY STAR BALANCE</div><div class="bn">⭐ '+b+'</div>'+(nx?'<div class="mu" style="margin-bottom:6px">'+(nx.c-b)+" more for "+esc(nx.ic+" "+nx.n)+'</div>'+bar(b/nx.c):'<div class="mu">You can afford every reward. Treat yourself!</div>')+'<div class="mini3"><div><b>'+te+'</b><span class="mu">total earned</span></div><div><b>'+ps+'</b><span class="mu">spent</span></div><div><b>'+S.red.length+'</b><span class="mu">redeemed</span></div></div></div>';
 var av='<div class="card"><h2>Available rewards</h2>'+(R.length?'<div class="rwg">'+R.map(function(r){var ok=b>=r.c;return'<div class="rwc"><span class="em">'+esc(r.ic)+'</span><b>'+esc(r.n)+'</b><span class="cost">⭐ '+r.c+'</span>'+(r.m>0?'<span class="tagm">⏱ '+r.m+" min timer break</span>":"")+(ok?'<button class="btn" data-a="rdm" data-id="'+r.id+'">'+(CF===r.id?"Tap to confirm":"Redeem")+'</button>':bar(b/r.c)+'<button class="btn" disabled>'+(r.c-b)+' more ⭐</button>')+'</div>'}).join("")+'</div>':'<p class="mu">No rewards yet. Add one below.</p>')+'</div>';
 var rd='<div class="card"><h2>Redeemed rewards</h2>'+(S.red.length?S.red.slice(0,20).map(function(x){return'<div class="row"><span style="font-size:24px">'+esc(x.ic)+'</span><div class="grow"><b>'+esc(x.n)+'</b><div class="mu">'+fd(x.d)+" · ⭐ "+x.c+'</div></div><button class="chip'+(x.u?" s3":"")+'" data-a="rdu" data-id="'+x.id+'">'+(x.u?"Enjoyed ✓":"Mark enjoyed")+'</button>'+(!x.u&&x.m>0?'<button class="chip" data-a="tab" data-v="timer">Use in timer</button>':"")+'</div>'}).join(""):'<p class="mu">Nothing redeemed yet. Your first treat is waiting.</p>')+'</div>';
 var ed='<details class="card"><summary>Customise rewards</summary><p class="mu">Rename rewards, set star prices, or add your own. The last box is the timer break in minutes (0 for treats you enjoy outside study time, max 60).</p>'+S.rw.map(function(r){return'<div class="row rwe"><input class="em" type="text" maxlength="4" value="'+esc(r.ic)+'" data-a="rwi" data-id="'+r.id+'" aria-label="Emoji"><input type="text" class="grow" value="'+esc(r.n)+'" data-a="rwn" data-id="'+r.id+'" aria-label="Reward name"><input type="number" min="1" step="5" value="'+r.c+'" data-a="rwc" data-id="'+r.id+'" style="width:74px" aria-label="Star price"><input type="number" min="0" max="60" step="5" value="'+(r.m||0)+'" data-a="rwm" data-id="'+r.id+'" style="width:64px" aria-label="Timer minutes, 0 for untimed" title="Timer minutes (0 = untimed)"><button class="x" data-a="rwx" data-id="'+r.id+'" aria-label="Delete reward">×</button></div>'}).join("")
 +'<div class="form"><input type="text" id="rwe" maxlength="4" placeholder="🎁" style="width:56px" aria-label="Emoji"><input type="text" id="rwt" placeholder="New reward"><input type="number" id="rwv" min="1" placeholder="Stars" style="width:84px"><input type="number" id="rwm" min="0" max="60" placeholder="Min" style="width:70px" aria-label="Timer minutes"><button class="btn" data-a="rwa">Add</button></div><div class="form"><button class="chip" data-a="rwd">'+(CF==="rwd"?"Tap again to restore defaults":"Restore default rewards")+'</button></div></details>';
 return hero+av+rd+ed}
function hisv(){
 var L=S.led.slice(0,60);
 return'<div class="card"><h2>How you earn stars</h2>'+RULES.map(function(r){return'<div class="row"><span style="font-size:20px">'+r[0]+'</span><div class="grow">'+r[1]+'<div class="mu">'+r[3]+'</div></div><b class="cost">⭐ '+r[2]+'</b></div>'}).join("")+'<p class="mu" style="margin:10px 0 0">Stars are paid only after the work is recorded as done, and each task or day pays once. Opening the app, starting a timer, pausing or stopping early earns nothing.</p></div>'
 +'<div class="card"><h2>Star history</h2>'+(L.length?L.map(function(l){return'<div class="led"><span class="n '+(l.n>0?"p":"m")+'">'+(l.n>0?"+":"−")+Math.abs(l.n)+'</span><div class="grow">'+esc(l.why)+'<div class="mu">'+fd(l.d)+'</div></div></div>'}).join("")+(S.led.length>60?'<p class="mu" style="margin:8px 0 0">Showing the latest 60 entries.</p>':""):'<p class="mu">No stars yet. Finish a focus session to earn your first 10.</p>')+'</div>'}
function rewv(){return seg("rew",[["lvl","Levels"],["ach","Badges"],["sto","Store"],["his","History"]])+({lvl:lvlv,ach:achv,sto:storev,his:hisv})[S.sv.rew||"lvl"]()}
document.addEventListener("keydown",function(e){if(e.key==="Escape")celClose()});
/* ===== Levels, daily celebration and gentle check-in ===== */
var LVC=[["#d3dbea","#98a4c0"],["#a6e6cb","#4fae8a"],["#a9c9ff","#4f86e0"],["#d1b4ff","#8a5fe0"],["#ffbddb","#e0639d"],["#ffd986","#e0932f"],["#fff0a0","#c98a14"]];
var LV=[
{n:"Beginner",th:0,rq:[]},
{n:"Getting Started",th:40,rq:[["Complete a focus session",function(M){return M.fs},1]]},
{n:"Consistent Learner",th:150,rq:[["Study 7 days in a row",function(M){return M.run},7],["Log 15 study hours",function(M){return M.h},15]]},
{n:"Focus Master",th:400,rq:[["Log 50 study hours",function(M){return M.h},50],["Complete 20 focus sessions",function(M){return M.fs},20]]},
{n:"Syllabus Warrior",th:800,rq:[["Take 50% of chapters to Learned",function(M){return Math.floor(M.ln/Math.max(M.ct,1)*100)},50,"%"],["Log a mock test",function(M){return M.mk},1]]},
{n:"Revision Champion",th:1400,rq:[["Complete 25 revisions",function(M){return M.rc},25],["Log 3 mock tests",function(M){return M.mk},3]]},
{n:"CA Final Ready",th:2200,rq:[["Log 250 study hours",function(M){return M.h},250],["Take 90% of chapters to Learned",function(M){return Math.floor(M.ln/Math.max(M.ct,1)*100)},90,"%"],["Log 5 mock tests",function(M){return M.mk},5]]}];
var DAYM=["You showed up and did the work. That is how ranks are built.","Today’s effort is already part of your future signature.","Calm, steady and complete. Be proud of today.","Another day closed well. Rest, you have earned it.","Days like this are what a CA Final pass is made of."];
var LVM=["Your steady work is paying off.","Every level here comes from real study. Well earned.","You are not the same learner you were a few weeks ago.","Keep this rhythm. It is carrying you forward."];
var SUPM=["One day never decides an exam. What you did still counts.","Rest and reset are part of a long preparation. You are still on your way.","A lighter day does not erase your progress. Tomorrow is a fresh page.","You do not have to catch up all at once. Let’s make tomorrow gentle and doable."];
function lvNow(M){var l=1,i,e=earned();for(i=1;i<LV.length;i++){if(e>=LV[i].th&&LV[i].rq.every(function(r){return r[1](M)>=r[2]}))l=i+1;else break}return l}
function lvPct(i,M){var L=LV[i],p=[Math.min(earned()/Math.max(L.th,1),1)];L.rq.forEach(function(r){p.push(Math.min(r[1](M)/r[2],1))});return p.reduce(function(a,b){return a+b},0)/p.length}
function lvsvg(n,on,z){var C=LVC[n-1],g="l"+n;
 return'<svg class="bsv" width="'+z+'" height="'+z+'" viewBox="0 0 100 100" aria-hidden="true">'+(on?'<defs><linearGradient id="'+g+'" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="'+C[0]+'"/><stop offset="1" stop-color="'+C[1]+'"/></linearGradient></defs>':"")
 +'<circle cx="50" cy="50" r="46" fill="'+(on?"url(#"+g+")":"var(--ln)")+'"/><circle cx="50" cy="50" r="36" fill="'+(on?"rgba(255,255,255,.35)":"var(--acs)")+'" stroke="rgba(255,255,255,.85)" stroke-width="2"/>'
 +'<text x="50" y="65" text-anchor="middle" font-size="40" font-weight="700" font-family="Fraunces,Georgia,serif" fill="'+(on?"#fff":"var(--mu)")+'"'+(on?' stroke="rgba(70,45,130,.55)" stroke-width="1.6" paint-order="stroke"':"")+'>'+n+'</text>'+(n===7&&on?'<text x="50" y="20" text-anchor="middle" font-size="17">👑</text>':"")+'</svg>'}
function dayStats(d){var c=S.cfg,tk=tOn(d),h=hrs(d),ns=S.fl.filter(function(f){return f.t==="done"&&f.d===d}).length,dn=tk.filter(function(t){return t.st===2}).length;return{h:h,ns:ns,tk:tk.length,dn:dn,ok:h>=c.tgt&&ns>=c.dm&&dn===tk.length}}
function ovp(){var a=0;S.subs.forEach(function(s){a+=sp(s)});return a/(S.subs.length||1)}
function pickM(a,k){return a[seed(k)%a.length]}
function rwb(){
 var M=metrics(),cur=S.lv||1,n=BD.filter(function(b){return S.bd[b.id]}).length,nx=nextBd(M),pc=cur<LV.length?Math.round(lvPct(cur,M)*100):100;
 return'<button class="card lk" data-a="tab" data-v="rew" style="margin-top:12px"><div style="display:flex;gap:12px;align-items:center">'+lvsvg(cur,true,56)+'<div class="grow"><div style="display:flex;justify-content:space-between;align-items:baseline;gap:8px"><h2 style="margin:0">Level '+cur+' · '+LV[cur-1].n+'</h2><span class="mu">⭐ '+bal()+'</span></div>'
 +(cur<LV.length?'<div class="lvb sm"><i style="width:'+pc+'%"></i></div><span class="mu">'+pc+'% to '+LV[cur].n+'</span>':'<span class="mu">Top level reached</span>')+'</div></div>'
 +(nx?'<div style="display:flex;align-items:center;gap:12px;margin-top:10px">'+bsvg(nx.b,false,40)+'<div class="grow"><b>Next badge: '+esc(nx.b.n)+'</b><span class="mu" style="display:block">'+ptx(nx.b,M)+" · "+n+" of "+BD.length+' unlocked</span></div></div>':"")+'</button>'}
function lvlv(){
 var M=metrics(),cur=S.lv||1,e=earned(),nx=cur<LV.length?LV[cur]:null,pc=nx?Math.round(lvPct(cur,M)*100):100;
 var hero='<div class="card lvh"><div class="lvt">'+lvsvg(cur,true,92)+'<div class="grow"><div class="k2">YOUR LEVEL</div><h2>Level '+cur+' · '+LV[cur-1].n+'</h2><div class="mu">⭐ '+e+' stars earned in total</div></div></div>'
 +(nx?'<div class="lvl"><span>Level '+cur+'</span><span>Level '+(cur+1)+' · '+nx.n+'</span></div><div class="lvb" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="'+pc+'"><i style="width:'+pc+'%"></i><b>'+pc+'%</b></div><p class="mu" style="margin:0">Levels rise with real study: stars earned plus the milestones below. Spending stars never lowers your level.</p>':'<p style="margin:12px 0 0">You have reached the top level. Keep the rhythm going until exam day.</p>')+'</div>';
 var rq='';
 if(nx){var rw=function(l,v,t,u){var p=Math.min(v/t,1);return'<div style="margin:10px 0"><div style="display:flex;justify-content:space-between;gap:8px"><span>'+(p>=1?"✅ ":"")+l+'</span><span class="mu">'+Math.floor(Math.min(v,t))+" / "+t+(u||"")+'</span></div>'+bar(p)+'</div>'};
  rq='<div class="card"><h2>To reach Level '+(cur+1)+'</h2>'+rw("Study Stars earned",e,nx.th)+nx.rq.map(function(r){return rw(r[0],r[1](M),r[2],r[3])}).join("")+'</div>'}
 var jr='<div class="card"><h2>Your preparation journey</h2>'+LV.map(function(L,i){var n=i+1,on=n<=cur,rs=[L.th?"⭐ "+L.th+" stars":"Where it all begins"].concat(L.rq.map(function(r){return r[0]})).join(" · ");
  return'<div class="jr'+(n===cur?" cur":"")+(on?"":" lo")+'">'+lvsvg(n,on,46)+'<div class="grow"><b>'+n+". "+L.n+'</b><div class="mu">'+esc(rs)+'</div></div><span class="bd '+(on?(n===cur?"nt":"done"):"")+'">'+(n===cur?"You are here":on?"Reached":"Ahead")+'</span></div>'}).join("")+'</div>';
 return hero+rq+jr}
function celOpen(html,mode){var el=document.getElementById("cel"),cf="",i,C=["#7fa8ff","#c47be0","#f2a1c9","#6fd0b0","#f0bd3c","#ffb985"],n=mode==="soft"?16:32;
 if(mode&&!RM())for(i=0;i<n;i++)cf+='<i class="cf" style="left:'+Math.round(Math.random()*100)+'%;background:'+C[i%6]+';animation-delay:'+(Math.random()*(mode==="soft"?1.2:.6)).toFixed(2)+'s;animation-duration:'+(mode==="soft"?3.2+Math.random()*1.5:1.8+Math.random()*1.4).toFixed(2)+'s;--dx:'+Math.round(Math.random()*120-60)+'px"></i>';
 el.innerHTML='<div class="cfw'+(mode==="soft"?" soft":"")+'">'+cf+'</div><div class="cc" role="dialog" aria-modal="true">'+html+'</div>';el.className="cel on";var bt=el.querySelector(".btn");if(bt)bt.focus()}
function celLv(n){var M=metrics(),nx=n<LV.length,pc=nx?Math.round(lvPct(n,M)*100):100;
 celOpen('<div class="ck2">LEVEL UP</div><div class="bw nw">'+lvsvg(n,true,150)+'</div><h2>Level '+n+' · '+LV[n-1].n+'</h2><p class="mu" style="margin:0 0 10px">'+pickM(LVM,"lv"+n)+'</p>'+(nx?'<div class="lvb"><i style="width:'+pc+'%"></i><b>'+pc+'%</b></div><p class="mu" style="margin:4px 0 0">Next: Level '+(n+1)+' · '+LV[n].n+'</p>':'<p class="mu" style="margin:0">You are at the top. CA Final Ready!</p>')+'<button class="btn" data-a="cls">Keep going</button>',"full")}
function celDay(id){
 var d=id.slice(4),st=dayStats(d),c=S.cfg,nm=S.name||"Future CA",stars=0,ch={},tm=addD(d,1),tt=tOn(tm).filter(function(t){return t.st<2}),tmin=0,M=metrics();
 S.led.forEach(function(l){if(l.d===d&&l.n>0)stars+=l.n});(S.ev||[]).forEach(function(x){if(x.d===d)ch[x.n]=1});
 tt.forEach(function(t){tmin+=t.e});
 var nb=BD.filter(function(b){return S.bd[b.id]&&!S.bd[b.id].old&&S.bd[b.id].d===d}),lu=Object.keys(S.lvh||{}).filter(function(k){return S.lvh[k]===d&&+k>1}),
 b0=S.b0&&S.b0.d===d?S.b0:null,ov=Math.round(ovp()*100),dv=b0?ov-Math.round(b0.v*100):0,cur=S.lv||1,pc=cur<LV.length?Math.round(lvPct(cur,M)*100):100;
 var tg=function(ok,t){return'<div class="tg"><span>'+(ok?"✅":"◻️")+'</span><span>'+t+'</span></div>'};
 var tr=tg(st.h>=c.tgt,"Study hours: "+r1(st.h)+" of "+c.tgt+" h")+tg(st.ns>=c.dm,"Focus sessions: "+st.ns+" of "+c.dm)+(st.tk?tg(st.dn===st.tk,"Planned tasks: "+st.dn+" of "+st.tk):"");
 var bd=nb.length||lu.length?'<div class="nbd">'+nb.map(function(b){return'<div>'+bsvg(b,true,44)+'<span>'+esc(b.n)+'</span></div>'}).join("")+lu.map(function(k){return'<div>'+lvsvg(+k,true,40)+'<span>Level '+k+'</span></div>'}).join("")+'</div>':'<p class="mu" style="margin:8px 0 0">No new badges today. The next one is closer than it looks.</p>';
 celOpen('<div class="ck2">DAY COMPLETE</div><div style="font-size:40px;margin:4px 0">🎉</div><h2>Well done, '+esc(nm)+'!</h2><p class="mu" style="margin:0 0 8px">'+pickM(DAYM,d)+'</p>'
 +'<div class="dh">Daily targets completed</div>'+tr
 +'<div class="mini3"><div><b>'+r1(st.h)+' h</b><span class="mu">focus hours</span></div><div><b>'+Object.keys(ch).length+'</b><span class="mu">chapters moved</span></div><div><b>+'+stars+'</b><span class="mu">stars earned</span></div></div>'
 +'<div class="dh">New badges unlocked</div>'+bd
 +'<div class="dh">Progress made today</div><div class="dl"><span>Syllabus complete</span><b>'+ov+'%'+(dv>0?" (+"+dv+"%)":"")+'</b></div><div class="dl"><span>Study streak</span><b>'+streak()+' day'+(streak()===1?"":"s")+'</b></div><div class="dl"><span>Tasks completed today</span><b>'+S.tasks.filter(function(t){return t.cd===d}).length+'</b></div>'
 +(cur<LV.length?'<div class="lvb sm" style="margin-top:10px"><i style="width:'+pc+'%"></i></div><p class="mu" style="margin:0;text-align:left">'+pc+'% of the way to Level '+(cur+1)+'</p>':"")
 +'<div class="dh">Tomorrow</div><p class="mu" style="margin:0;text-align:left">'+(tt.length?tt.length+" task"+(tt.length>1?"s":"")+" planned, about "+r1(tmin/60)+" h.":"Nothing is scheduled yet. Suggested focus: "+esc(sug(tm))+".")+'</p>'
 +'<button class="btn" data-a="dnx">View tomorrow’s plan</button><button class="btn ghost" data-a="cls">Close</button>',"soft")}
function celWrap(id){
 var d=id.slice(5),st=dayStats(d),td=d===today(),pend=S.tasks.filter(function(t){return t.st<2&&t.d<=d}).length,P=[];
 if(st.h>0)P.push(r1(st.h)+" h studied");if(st.ns)P.push(st.ns+" focus session"+(st.ns>1?"s":""));if(st.dn)P.push(st.dn+" task"+(st.dn>1?"s":"")+" done");
 celOpen('<div class="ck2">GENTLE CHECK-IN</div><div style="font-size:42px;margin:4px 0">🌿</div><h2>'+(td?"Today didn’t go fully to plan":"Yesterday was a lighter day")+', and that’s okay</h2><p class="mu" style="margin:0 0 10px">'+pickM(SUPM,d)+'</p>'
 +'<p style="margin:0 0 8px">'+(P.length?"You still did this: <b>"+P.join(" · ")+"</b>. That counts.":"Rest days have their place in a long preparation.")+'</p>'
 +(pend?'<p class="mu" style="margin:0">'+pend+" task"+(pend>1?"s are":" is")+" still open. Want me to spread "+(pend>1?"them":"it")+" over the next few days without overloading any one day?</p>":"")
 +(pend?'<button class="btn" data-a="wrs" data-d="'+d+'">Reschedule '+pend+" task"+(pend>1?"s":"")+' gently</button><button class="btn ghost" data-a="cls">Keep them as they are</button>':'<button class="btn" data-a="cls">Thanks</button>'),null)}
function resched(from,upto){
 var cap=S.cfg.tgt*75,pend=S.tasks.filter(function(t){return t.st<2&&t.d<=upto}).sort(function(a,b){return a.p-b.p||(a.d<b.d?-1:1)}),L={},ds=[],i,n=0,last=from;
 for(i=0;i<10;i++){var x=addD(from,i);ds.push(x);L[x]=0}
 S.tasks.forEach(function(t){if(t.st<2&&L[t.d]!==undefined)L[t.d]+=rem(t)});
 pend.forEach(function(t){var r=rem(t),pk=null;for(i=0;i<ds.length;i++)if(L[ds[i]]+r<=cap){pk=ds[i];break}
  if(!pk){pk=ds[0];ds.forEach(function(y){if(L[y]<L[pk])pk=y})}
  t.d=pk;L[pk]+=r;n++;if(pk>last)last=pk});
 return{n:n,last:last}}
function checkWrap(){
 if(RO)return;
 if(!S.sa||CEL.length)return;var el=document.getElementById("cel");if(!el||el.className.indexOf("on")>-1)return;
 if(S.tm&&(S.tm.mode==="focus"||S.tm.mode==="break"))return;
 var td=today(),c=new Date().getHours()>=21?td:addD(td,-1);
 if(c<S.sa||S.wrd[c])return;
 S.wrd[c]=1;var st=dayStats(c),pend=S.tasks.filter(function(t){return t.st<2&&t.d<=c}).length;
 try{localStorage.setItem(K,JSON.stringify(S))}catch(e){}
 if(st.ok||(!pend&&!st.h))return;
 celShow("wrap:"+c,1)}
/* ===== Reward breaks and homepage companion ===== */
var BTL={s:"Short break",l:"Long break",r:"Reward break",x:"Extra 5 min"};
var DEFM={d0:15,d1:10,d2:40,d3:30,d4:0,d5:0};
function blab(){var m=S.tm;return m.mode==="focus"?"Focus ":m.bt==="r"?"Reward ":"Break "}
function rbState(){var td=today(),c=S.cfg,ns=sesToday(),un=S.red.filter(function(x){return!x.u});
 return{ns:ns,ok:ns>=c.dm,un:un,tm:un.filter(function(x){return x.m>0}),used:S.fl.filter(function(f){return f.t==="rew"&&f.d===td}).length}}
function rbDelay(min){
 var m=S.tm,td=today(),n=new Date(),nm=n.getHours()*60+n.getMinutes(),open=tOn(td).filter(function(t){return t.st<2}).sort(function(a,b){return a.p-b.p}),
 fx=open.filter(function(t){return t.tm&&hm(t.tm)>nm}).sort(function(a,b){return hm(a.tm)-hm(b.tm)})[0];
 if(fx&&nm+min>hm(fx.tm))return{dl:1,nt:fx.c+" at "+ap(hm(fx.tm))};
 if(m.mode==="over")return{dl:1,nt:open[0]?open[0].c:"your next focus session"};
 if(open.length)return{dl:1,nt:open[0].c};
 return{dl:0,nt:""}}
function tRew(r,d){
 var m=S.tm,now=Date.now(),mins=Math.min(r.m,60);
 if(m.mode==="over"&&m.overAt)S.fl.push({d:today(),t:"ret",ts:now,g:Math.round((now-m.overAt)/1000)});
 m.mode="break";m.bt="r";m.tot=mins*60000;m.end=now+m.tot;m.run=true;m.ext=1;m.overAt=0;
 r.u=1;r.ua=now;
 S.fl.push({d:today(),t:"rew",ts:now,min:mins,r:r.n,dl:d.dl,nt:d.nt})}
function rbcard(){
 var R=rbState(),c=S.cfg,m=S.tm,live=m.mode==="focus"||m.mode==="break",can=m.mode==="idle"||m.mode==="over";
 if(!R.ok){var left=c.dm-R.ns;return'<div class="card"><h2>🎁 Reward breaks</h2><p class="mu" style="margin:0 0 8px">Locked for now. Finish '+left+" more focus session"+(left>1?"s":"")+" today to unlock the rewards you have earned.</p>"+bar(R.ns/c.dm)+'<span class="mu">'+R.ns+" of "+c.dm+" sessions</span></div>"}
 var cfx=R.tm.filter(function(x){return CF==="rbs"+x.id})[0],note="";
 if(cfx){var d=rbDelay(cfx.m);note='<div class="al s1" style="margin:8px 0"><span class="ic">📝</span><div class="grow"><b>This will pause your plan</b><div class="mu">Next up is '+esc(d.nt)+". Tap Confirm and the change is recorded in your break log.</div></div></div>"}
 var why=live?"Available after your scheduled break, before your next session.":R.used>=2?"Daily limit of 2 reward breaks reached.":"";
 var rows=R.un.map(function(x){return'<div class="row"><span style="font-size:24px">'+esc(x.ic)+'</span><div class="grow"><b>'+esc(x.n)+'</b><div class="mu">'+(x.m>0?x.m+" min timed break":"Enjoy it outside study time")+'</div></div>'
  +(x.m>0?'<button class="btn" data-a="rbs" data-id="'+x.id+'"'+(can&&R.used<2?"":" disabled")+">"+(CF==="rbs"+x.id?"Confirm":"Use now")+"</button>":'<button class="chip" data-a="rdu" data-id="'+x.id+'">Mark enjoyed</button>')+"</div>"}).join("");
 return'<div class="card"><h2>🎁 Reward breaks unlocked</h2><p class="mu" style="margin:0 0 4px">You finished your '+c.dm+" daily sessions. Earned rewards can be used now"+(why?". "+why:"")+"</p>"+note
  +(rows||'<p class="mu" style="margin:8px 0 0">No unused rewards yet. You have ⭐ '+bal()+'. <button class="chip" data-a="rwo" data-v="sto">Open the Store</button></p>')+"</div>"}
function brkcard(){
 var td=today(),c=S.cfg,D=S.fl.filter(function(f){return f.d===td}),s=D.filter(function(f){return f.t==="done"&&f.b==="s"}).length,l=D.filter(function(f){return f.t==="done"&&f.b==="l"}).length,rw=D.filter(function(f){return f.t==="rew"}).length,
 rec=S.fl.filter(function(f){return f.t==="rew"}).slice(-5).reverse(),r=function(i,t,m){return'<div class="row"><span style="font-size:22px">'+i+'</span><div class="grow"><b>'+t+'</b><div class="mu">'+m+"</div></div></div>"};
 return'<div class="card"><h2>How breaks work</h2>'+r("☕","Scheduled short break",c.sb+" min after each session · "+s+" today")+r("🌿","Scheduled long break",c.lb+" min after every "+c.la+" sessions · "+l+" today")+r("🎁","Earned reward break","Bought with stars, unlocked after your "+c.dm+" daily sessions, up to 2 a day · "+rw+" today")
  +'<p class="mu" style="margin:8px 0 0">Reward breaks never replace a scheduled break. If one pauses your plan, it is recorded.</p>'
  +(rec.length?'<h3 style="margin-top:12px;font-size:15px">Reward break log</h3>'+rec.map(function(f){return'<div class="row"><div class="grow">'+esc(f.r)+" · "+f.min+' min<div class="mu">'+fd(f.d)+(f.dl?" · plan paused"+(f.nt?" before "+esc(f.nt):""):" · no change to your plan")+"</div></div></div>"}).join(""):"")+"</div>"}
function celRwu(id){
 var R=rbState(),nm=R.tm.slice(0,3).map(function(x){return esc(x.ic+" "+x.n)}).join(", ");
 celOpen('<div class="ck2">REWARD UNLOCKED</div><div style="font-size:44px;margin:4px 0">🎁</div><h2>You earned your break</h2><p class="mu" style="margin:0 0 8px">You finished '+R.ns+" focus sessions today, your daily minimum. Enjoy your scheduled break first.</p>"
  +(R.tm.length?'<p style="margin:0 0 4px"><b>Ready to use:</b> '+nm+'</p><p class="mu" style="margin:0">Start it from the Timer once your scheduled break ends.</p>':'<p class="mu" style="margin:0">You have ⭐ '+bal()+". Redeem a timed reward in the Store and it will be waiting here.</p>")
  +'<button class="btn" data-a="'+(R.tm.length?"tab":"rwo")+'" data-v="'+(R.tm.length?"timer":"sto")+'">'+(R.tm.length?"Open Timer":"Open the Store")+'</button><button class="btn ghost" data-a="cls">Later</button>',null)}
function wstreak(){var td=today(),mon=addD(td,-((new Date().getDay()+6)%7)),i,s="";
 for(i=0;i<7;i++){var d=addD(mon,i),on=hrs(d)>0;s+='<div class="wd'+(on?" on":"")+(d===td?" td":"")+(d>td?" fu":"")+'"><i>'+(on?"✓":"")+"</i>"+"MTWTFSS"[i]+"</div>"}
 return'<div class="wds" role="img" aria-label="Study days this week">'+s+"</div>"}
function rwb(){
 var M=metrics(),cur=S.lv||1,nx=nextBd(M),pc=cur<LV.length?Math.round(lvPct(cur,M)*100):100,st=streak(),R=rbState();
 return'<div class="card cmp"><div class="cmt"><button class="cmb" data-a="rwo" data-v="sto"><span class="cmn">⭐ '+bal()+'</span><span class="mu">Study Stars</span></button>'
 +'<button class="cmb" data-a="rwo" data-v="lvl">'+lvsvg(cur,true,34)+'<b style="font-size:13px">Level '+cur+'</b><span class="mu">'+LV[cur-1].n+'</span></button>'
 +'<div class="cmb" style="cursor:default"><span class="cmn">🔥 '+st+'</span><span class="mu">day streak</span></div></div>'
 +(cur<LV.length?'<div class="lvb sm" style="margin-top:12px"><i style="width:'+pc+'%"></i></div><span class="mu">'+pc+"% to Level "+(cur+1)+"</span>":"")
 +wstreak()
 +(nx?'<div style="display:flex;align-items:center;gap:12px;margin-top:10px">'+bsvg(nx.b,false,40)+'<div class="grow"><b>Next badge: '+esc(nx.b.n)+'</b>'+bar(nx.p)+'<span class="mu">'+ptx(nx.b,M)+"</span></div></div>":"")
 +(R.ok&&R.tm.length&&R.used<2?'<button class="chip" style="margin-top:10px" data-a="tab" data-v="timer">🎁 Reward break ready</button>':"")
 +'<button class="btn ghost" data-a="rwo" data-v="ach" style="width:100%;margin-top:10px">Achievements &amp; Rewards</button></div>'}
function motiv(){var td=today(),qi=(days("2024-01-01",td)*17)%QT.length,M=pmsg();
 return'<div class="card mv"><div class="qt">“'+QT[qi]+'”</div><p class="pm" style="margin:0">'+esc(M[0])+"</p></div>"}

var VIEW={home:home,pln:planv,syl:sylv,prog:progv,coach:mentor,timer:timerv,rew:rewv,set:setv};
function render(){
 HC=null;if(!VIEW[S.tab])S.tab="home";
 chrome();
 document.body.classList.toggle("ro",!!RO);
 var h=(RO?robanner():"")+(NS&&!RO?nsbanner():"")+VIEW[S.tab](),v=document.getElementById("v");
 if(h!==LH||LT!==S.tab){
  var op=[].map.call(v.querySelectorAll("details"),function(d){return d.open}),same=LT===S.tab,y=window.scrollY;
  v.innerHTML=h;LH=h;LT=S.tab;
  if(same){[].forEach.call(v.querySelectorAll("details"),function(d,i){if(op[i])d.open=true});if(window.scrollY!==y)window.scrollTo(0,y)}
 }
 flush();
}
function syl(){
 return'<p class="mu">Tap a status to move a chapter: To do, Learned, Revised, Tested.</p>'+S.subs.map(function(s,si){
  return'<details class="card"><summary>'+esc(s.n)+' <span class="mu">'+pct(sp(s))+"%</span></summary>"+bar(sp(s))+s.c.map(function(c,ci){
   return'<div class="row"><span class="grow">'+esc(c.n)+'</span><button class="chip s'+c.s+'" data-a="st" data-s="'+si+'" data-c="'+ci+'">'+ST[c.s]+'</button><button class="x" aria-label="Remove" data-a="dc" data-s="'+si+'" data-c="'+ci+'">×</button></div>'}).join("")
  +'<div class="form"><input type="text" id="nc'+si+'" placeholder="Add a chapter"><button class="btn" data-a="ac" data-s="'+si+'">Add</button></div></details>'}).join("");
}
function logv(){
 var opts=S.subs.map(function(s,i){return'<option value="'+i+'">'+esc(s.n)+"</option>"}).join("");
 var rows=S.log.slice().reverse().slice(0,30).map(function(l){var i=S.log.indexOf(l);return'<div class="row"><div class="grow"><b>'+l.h+' h</b> '+esc(l.s)+'<div class="mu">'+fd(l.d)+(l.t?" · "+esc(l.t):"")+'</div></div><button class="x" aria-label="Delete" data-a="dl" data-i="'+i+'">×</button></div>'}).join("")||'<p class="mu">No sessions yet. Log your first one above.</p>';
 return'<div class="card"><h2>Log a study session</h2><div class="form"><input type="date" id="ld" value="'+today()+'"><select id="ls">'+opts+'</select><input type="number" id="lh" min="0" step="0.5" placeholder="Hours" style="width:90px"><input type="text" id="lt" placeholder="What did you cover?"><button class="btn" data-a="al">Save session</button></div></div><div class="card"><h2>Recent sessions</h2>'+rows+"</div>";
}
function mock(){
 var opts=S.subs.map(function(s,i){return'<option value="'+i+'">'+esc(s.n)+"</option>"}).join("");
 var rows=S.mocks.slice().reverse().map(function(m){var i=S.mocks.indexOf(m),p=Math.round(m.g/m.o*100);return'<div class="row"><div class="grow"><b>'+m.g+"/"+m.o+" ("+p+'%)</b> '+esc(m.s)+'<div class="mu">'+fd(m.d)+(p<40?" · below pass mark":"")+'</div></div><button class="x" aria-label="Delete" data-a="dm" data-i="'+i+'">×</button></div>'}).join("")||'<p class="mu">No mocks yet. Aim for one full paper per subject in phase 3.</p>';
 var avg="";if(S.mocks.length){var t=0;S.mocks.forEach(function(m){t+=m.g/m.o});avg='<p class="mu">Average score: '+pct(t/S.mocks.length)+"% across "+S.mocks.length+" mocks. Pass mark is 40% per paper and 50% overall in a group.</p>"}
 return'<div class="card"><h2>Add a mock or test score</h2><div class="form"><input type="date" id="md" value="'+today()+'"><select id="ms">'+opts+'</select><input type="number" id="mg" placeholder="Marks" style="width:80px"><input type="number" id="mo" value="100" style="width:80px" aria-label="Out of"><button class="btn" data-a="am">Save score</button></div>'+avg+'</div><div class="card"><h2>Scores</h2>'+rows+"</div>";
}
function sub1(s){return s.n.split(" ")[0]}
function sug(d){var t=new Date(d+"T00:00");if(t.getDay()===0)return"Weekly test and review";var k=Math.floor(t/864e5)%3;return[S.subs[2*k],S.subs[2*k+1]].filter(Boolean).map(sub1).join(" + ")}
function dayOf(d){var o=S.cal[d]||{};return{f:o.f?o.f:sug(d),n:o.n||"",x:!!o.x}}
function phOf(d){if(d>S.exam)return -1;if(d<=today())return 0;var p=phases(),i;for(i=0;i<4;i++)if(d<=p[i].e)return i;return 3}
function calv(){
 var y=+S.cm.slice(0,4),mo=+S.cm.slice(5)-1,lead=(new Date(y,mo,1).getDay()+6)%7,nd=new Date(y,mo+1,0).getDate(),i,c="";
 var ml=new Date(y,mo,1).toLocaleDateString("en-IN",{month:"long",year:"numeric"});
 "MTWTFSS".split("").forEach(function(x){c+='<div class="h">'+x+"</div>"});
 for(i=0;i<lead;i++)c+="<div></div>";
 for(i=1;i<=nd;i++){
  var d=S.cm+"-"+("0"+i).slice(-2),o=dayOf(d),p=phOf(d);
  c+='<button class="cd'+(d===S.sel?" sel":"")+(d===today()?" td":"")+(o.x?" ok":"")+(d===S.exam?" ex":"")+'" style="border-top-color:'+(p<0?"var(--ln)":"var(--p"+p+")")+'" data-a="sd" data-d="'+d+'"><b>'+i+(o.x?" ✓":"")+"</b><small>"+(d===S.exam?"EXAM":esc(o.f))+"</small></button>";
 }
 var sel=S.sel,o2=dayOf(sel),p2=phOf(sel),hh=hrs(sel);
 var mk=S.mocks.filter(function(m){return m.d===sel}).map(function(m){return m.s+" "+m.g+"/"+m.o}).join(", ");
 var sl=new Date(sel+"T00:00").toLocaleDateString("en-IN",{weekday:"long",day:"numeric",month:"long",year:"numeric"});
 var ed='<div class="card"><h2>'+sl+'</h2><div class="mu">'+(p2<0?"After the exam":"Phase "+(p2+1)+": "+PH[p2][0])+(hh?" · "+hh+" h logged":"")+(mk?" · Mock: "+esc(mk):"")+'</div>'
  +'<div class="form"><input type="text" id="cf" value="'+esc(o2.f)+'" placeholder="Subjects for the day"></div>'
  +'<textarea id="cn" placeholder="Chapters, tasks and notes for this day">'+esc(o2.n)+'</textarea>'
  +'<label class="t"><input type="checkbox" data-a="cx"'+(o2.x?" checked":"")+'><span>Day completed</span></label>'
  +'<div class="form"><button class="btn" data-a="cs">Save day</button><button class="btn ghost" data-a="cr">Use suggested plan</button></div></div>';
 var pp=phases(),dn=0,k;for(k in S.cal)if(S.cal[k].x)dn++;
 var ov=pp.map(function(x,j){var n=days(x.a,x.e),dd=0;for(k in S.cal)if(S.cal[k].x&&k>x.a&&k<=x.e)dd++;
  return'<div class="row"><span class="sw" style="background:var(--p'+j+')"></span><span class="grow">'+PH[j][0]+'<div class="mu">'+fd(x.a)+" to "+fd(x.e)+'</div></span><span class="mu">'+n+" days · "+dd+" done</span></div>"}).join("");
 return'<div class="card"><div style="display:flex;align-items:center;gap:6px;margin-bottom:8px"><button class="btn ghost" data-a="cm" data-v="-1" aria-label="Previous month">‹</button><h2 class="grow" style="text-align:center;margin:0">'+ml+'</h2><button class="btn ghost" data-a="ct">Today</button><button class="btn ghost" data-a="cm" data-v="1" aria-label="Next month">›</button></div><div class="cal">'+c+'</div><p class="mu">Top edge colour shows the phase. Tap a day to edit it. Green means done.</p></div>'
  +ed+'<div class="card"><h2>Whole plan</h2>'+ov+'<p class="mu">Exam on '+fd(S.exam)+". Days marked done so far: "+dn+".</p></div>";
}
function dcfg(){return{fs:75,sb:15,lb:30,la:2,dm:2,tgt:6,hc:6,auto:0}}
function fix(){S.tasks=S.tasks||[];S.cfg=Object.assign(dcfg(),S.cfg||{});S.tm=S.tm||{mode:"idle",n:0};S.fl=S.fl||[];S.rl=S.rl||[];S.pr=null;S.dis=S.dis||{};S.name=S.name||"";if(!S.start){var ds=S.log.map(function(l){return l.d}).sort()[0];S.start=ds&&ds<today()?ds:today()}
 S.sv=Object.assign({pln:"cal",prog:"ana",rew:"lvl"},S.sv||{});if(S.sv.prog==="rwd")S.sv.prog="ana";S.sb=S.sb||0;initRw();go(S.tab)}
var TYP=["Lecture","Reading","Revision","Question practice","Test"],PRI=["High","Medium","Low"],TS=["To do","Partial","Done"],MODE=["Normal recovery","Priority recovery","Deadline recovery"];
function nid(){return Date.now().toString(36)+Math.random().toString(36).slice(2,5)}
function rem(t){return t.st===2?0:Math.max(t.e-t.a,15)}
function r1(x){return Math.round(x*10)/10}
function sub1(s){return s.n.split(" ")[0]}
function find(id){return S.tasks.filter(function(t){return t.id===id})[0]}
function tOn(d){return S.tasks.filter(function(t){return t.d===d})}
function sesToday(){return S.fl.filter(function(f){return f.d===today()&&f.t==="done"}).length}
function cnt(t,n){var a=addD(today(),-n);return S.fl.filter(function(f){return f.t===t&&f.d>a}).length}
function ring(p,c){var L=2*Math.PI*34;return'<svg width="84" height="84" viewBox="0 0 84 84"><defs><linearGradient id="gA" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#7fa8ff"/><stop offset="1" stop-color="#c47be0"/></linearGradient><linearGradient id="gG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#6fd0b0"/><stop offset="1" stop-color="#7fb2f5"/></linearGradient></defs><circle cx="42" cy="42" r="34" fill="none" stroke="var(--acs)" stroke-width="9"/><circle cx="42" cy="42" r="34" fill="none" stroke="'+(c==="var(--gr)"?"url(#gG)":"url(#gA)")+'" stroke-width="9" stroke-linecap="round" stroke-dasharray="'+L+'" stroke-dashoffset="'+L*(1-Math.min(p,1))+'" transform="rotate(-90 42 42)"/><text x="42" y="47" text-anchor="middle" font-size="15" font-weight="700" fill="var(--ink)">'+pct(p)+"%</text></svg>"}
function beep(){try{var C=window.AudioContext||window.webkitAudioContext,a=new C(),o=a.createOscillator(),g=a.createGain();o.connect(g);g.connect(a.destination);o.frequency.value=880;g.gain.value=.15;o.start();o.stop(a.currentTime+.6)}catch(e){}}
function note(m){beep();try{if(window.Notification&&Notification.permission==="granted")new Notification(m)}catch(e){}}
function subOf(v){if(v&&v.slice(0,2)==="t:"){var t=find(v.slice(2));if(t)return{si:t.s,t:t}}return{si:v&&v.slice(0,2)==="s:"?+v.slice(2):0,t:null}}
function logF(min){var m=S.tm,o=subOf(m.sub);if(min<0.5)return;S.log.push({d:today(),s:S.subs[o.si].n,h:Math.round(min/60*100)/100,t:o.t?o.t.c:"Focus timer"});if(o.t){o.t.a=Math.round((o.t.a||0)+min);if(o.t.st<2)o.t.st=o.t.a>=o.t.e?2:1}}
function adv(){var m=S.tm,c=S.cfg;
 if(m.mode==="focus"){var at=m.end;logF(m.tot/60000);var lg=m.n%c.la===0;S.fl.push({d:iso(new Date(at)),t:"done",ts:at,b:lg?"l":"s"});m.mode="break";m.bt=lg?"l":"s";m.tot=(lg?c.lb:c.sb)*60000;m.end=at+m.tot;note("Focus session done. Take your break.")}
 else{m.mode="over";m.run=false;m.overAt=m.end;note(m.bt==="r"?"Reward break over. Back to your plan.":"BREAK OVER. Start your next session now.")}}
function tLeft(){var m=S.tm;return m.mode==="focus"||m.mode==="break"?(m.run?Math.max(m.end-Date.now(),0):m.rem):S.cfg.fs*60000}
function fmtT(ms){var s=Math.ceil(ms/1000);return("0"+Math.floor(s/60)).slice(-2)+":"+("0"+s%60).slice(-2)}
function paint(){var fl=document.getElementById("fl");if(fl&&(S.tm.mode==="focus"||S.tm.mode==="break"))fl.textContent=blab()+fmtT(tLeft());var q=document.getElementById("mt");if(q)q.textContent=fmtT(tLeft());var e=document.getElementById("tt");if(!e)return;var m=S.tm,l=tLeft(),tot=(m.mode==="focus"||m.mode==="break")?m.tot:S.cfg.fs*60000,s=Math.ceil(l/1000),g=document.getElementById("rg");e.textContent=("0"+Math.floor(s/60)).slice(-2)+":"+("0"+s%60).slice(-2);if(g)g.style.strokeDashoffset=2*Math.PI*90*(1-l/tot)}
function tick(){var m=S.tm,ch=0;while(m.run&&(m.mode==="focus"||m.mode==="break")&&Date.now()>=m.end){adv();ch=1}if(ch){save();render()}if(!document.hidden)paint()}
function tStart(){var m=S.tm,c=S.cfg,e=document.getElementById("tsel");if(e)m.sub=e.value;if(m.mode==="over"&&m.overAt)S.fl.push({d:today(),t:"ret",ts:Date.now(),g:Math.round((Date.now()-m.overAt)/1000)});m.n=(m.n||0)+1;m.mode="focus";m.tot=c.fs*60000;m.end=Date.now()+m.tot;m.run=true;m.ext=0;m.overAt=0}
function tPause(){var m=S.tm;if(!m.run)return;m.rem=m.end-Date.now();m.run=false;if(m.mode==="focus")S.fl.push({d:today(),t:"pause",ts:Date.now()})}
function tStop(){var m=S.tm;if(m.mode==="focus"){logF((m.tot-(m.run?m.end-Date.now():m.rem))/60000);S.fl.push({d:today(),t:"stop",ts:Date.now()})}m.mode="idle";m.run=false;m.n=0}
var BI={s:[["💧","Drink a glass of water","Hydration helps focus more than another coffee."],["🧍","Stand up and stretch","Roll your shoulders and stretch your neck and wrists."],["👀","Rest your eyes","Look at something far away for 20 seconds."],["🌬️","Take five slow breaths","In for 4, out for 6. Let your shoulders drop."],["🚶","Walk to the window","A little daylight and a few steps reset your head."]],
l:[["🍎","Have a proper snack","Eat something small and real, away from your desk."],["🚶","Take a short walk","Even five minutes outside clears the mind."],["🎵","Play one favourite song","One song, then back. Enjoyable and controlled."],["🧘","Stretch your back and hips","Long sitting needs undoing."],["☀️","Step outside for fresh air","Look at the sky, not a screen."]],
x:[["⏳","Wrap up gently","Your extra minutes are running. The next session is waiting."]]};
function brkidea(){var m=S.tm;if(m.mode!=="break"||m.bt==="r")return"";var L=BI[m.bt]||BI.s,i=L[seed(today()+(m.n||0)+m.bt)%L.length];
 return'<div class="card brk"><div class="bt2"><span class="bi" aria-hidden="true">'+i[0]+'</span><div><b>'+(m.bt==="l"?"Long break idea":"Break idea")+": "+i[1]+'</b><div class="mu">'+i[2]+' Screens and scrolling make breaks feel shorter, so try to step away.</div></div></div></div>'}
function timerv(){return brkidea()+timerv0()}
function timerv0(){
 var m=S.tm,c=S.cfg,td=today(),o=subOf(m.sub),st=m.mode;
 var op='<optgroup label="Open tasks today">'+tOn(td).filter(function(t){return t.st<2}).map(function(t){var v="t:"+t.id;return'<option value="'+v+'"'+(m.sub===v?" selected":"")+">"+esc(sub1(S.subs[t.s])+" - "+t.c)+"</option>"}).join("")+'</optgroup><optgroup label="Subjects">'+S.subs.map(function(s,i){var v="s:"+i;return'<option value="'+v+'"'+(m.sub===v?" selected":"")+">"+esc(s.n)+"</option>"}).join("")+"</optgroup>";
 var nx=esc(S.subs[o.si].n)+(o.t?" - "+esc(o.t.c):"");
 var lab={idle:"READY",focus:"FOCUS",break:(BTL[m.bt||"s"]||"Break").toUpperCase(),over:m.bt==="r"?"REWARD BREAK OVER":"BREAK OVER"}[st],col=st==="break"?"var(--gr)":"var(--ac)";
 var ctl;
 if(st==="idle")ctl='<select id="tsel" style="max-width:100%">'+op+'</select><button class="btn" data-a="t1">Start focus session</button>';
 else if(st==="over")ctl='<button class="btn" data-a="t1">Start next session now</button>'+(m.ext?"":'<button class="btn ghost" data-a="t5">+5 min (once)</button>')+'<div class="form" style="width:100%"><input type="text" id="sr" placeholder="Reason for skipping the next session"><button class="btn ghost" data-a="t6">Skip session</button></div>';
 else ctl=(m.run?'<button class="btn" data-a="t2">Pause</button>':'<button class="btn" data-a="t3">Resume</button>')+'<button class="btn ghost" data-a="t4">Stop</button>'+(st==="break"?'<button class="btn ghost" data-a="t7">End break</button>':"");
 var rt=S.fl.filter(function(f){return f.t==="ret"}),av=rt.length?Math.round(rt.reduce(function(a,f){return a+f.g},0)/rt.length/60*10)/10:0;
 var sk=S.fl.filter(function(f){return f.t==="skip"}).slice(-3).map(function(f){return esc(f.r)}).join("; ");
 var ns=sesToday(),np=typeof Notification!=="undefined"?Notification.permission:"unavailable";
 return(st==="over"?'<div class="ov">BREAK OVER<div style="font:500 14px IBM Plex Sans,sans-serif;margin-top:4px">Next: '+nx+". Resume now.</div></div>":"")
 +'<div class="card tr"><div class="mu" style="font-weight:600;letter-spacing:.1em">'+lab+(st==="focus"||st==="break"?" - SESSION "+m.n:"")+'</div><svg width="240" height="240" viewBox="0 0 240 240"><defs><linearGradient id="gA" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#7fa8ff"/><stop offset="1" stop-color="#c47be0"/></linearGradient><linearGradient id="gG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#6fd0b0"/><stop offset="1" stop-color="#7fb2f5"/></linearGradient></defs><circle cx="120" cy="120" r="90" fill="none" stroke="var(--acs)" stroke-width="14"/><circle id="rg" cx="120" cy="120" r="90" fill="none" stroke="'+(st==="break"?(m.bt==="r"?"var(--or)":"url(#gG)"):"url(#gA)")+'" stroke-width="14" stroke-linecap="round" stroke-dasharray="'+2*Math.PI*90+'" transform="rotate(-90 120 120)"/><text id="tt" x="120" y="132" text-anchor="middle" font-size="46" font-weight="700" font-family="Bricolage Grotesque,sans-serif" fill="var(--ink)">00:00</text></svg><div class="mu">'+(st==="idle"?"Plan: "+c.fs+" min focus, "+c.sb+" min break, "+c.lb+" min long break after every "+c.la+" sessions":nx)+'</div><div class="form" style="justify-content:center">'+ctl+"</div></div>"
 +'<div class="card"><h2>Daily minimum: '+ns+" of "+c.dm+" sessions</h2>"+bar(Math.min(ns/c.dm,1))+'<p class="mu">'+(ns>=c.dm?"Minimum done. Everything else today is a bonus.":"Finish "+(c.dm-ns)+" more focus session"+(c.dm-ns>1?"s":"")+" to keep the day alive.")+'</p></div>'
 +rbcard()+brkcard()+'<div class="card"><h2>Focus tracker (last 7 days)</h2><div class="grid"><div><b>'+cnt("done",7)+'</b><span class="mu">sessions done</span></div><div><b>'+cnt("pause",7)+'</b><span class="mu">pauses</span></div><div><b>'+cnt("stop",7)+'</b><span class="mu">stopped early</span></div><div><b>'+cnt("skip",7)+'</b><span class="mu">skipped</span></div></div><p class="mu">Return after breaks: '+rt.length+" times, avg delay "+av+" min."+(sk?" Recent skip reasons: "+sk+".":"")+'</p><p class="mu">Break time is never counted as study time. Notifications: '+np+'. <button class="chip" data-a="nt">Enable</button></p></div>';
}
function trow(t){var od=t.st<2&&t.d<today();return'<div class="row"><div class="grow"><b>'+esc(t.c)+'</b><div class="mu">'+esc(sub1(S.subs[t.s]))+" - "+TYP[t.t]+" - "+PRI[t.p]+" - "+t.a+"/"+t.e+" min"+(t.d!==t.o?" - was "+fd(t.o):"")+(t.n?" - "+esc(t.n):"")+'</div><input type="date" value="'+t.d+'" data-a="td" data-id="'+t.id+'" style="margin-top:4px;'+(od?"border-color:var(--rd)":"")+'"></div><button class="chip s'+[0,1,3][t.st]+'" data-a="ts" data-id="'+t.id+'">'+TS[t.st]+'</button><button class="x" aria-label="Delete task" data-a="dt" data-id="'+t.id+'">×</button></div>'}
function tasksv(){
 var td=today(),o=function(a){return a.map(function(x,i){return'<option value="'+i+'">'+esc(x)+"</option>"}).join("")};
 var f='<div class="card"><h2>Add a task</h2><div class="form"><select id="tsb">'+o(S.subs.map(function(s){return s.n}))+'</select><input type="text" id="tc" placeholder="Chapter or topic"><select id="tty">'+o(TYP)+'</select><select id="tpr">'+o(PRI)+'</select><input type="date" id="tdt" value="'+td+'"><input type="number" id="tmn" value="60" min="15" step="15" style="width:84px" aria-label="Estimated minutes"><input type="time" id="tmt" aria-label="Start time (optional)"><button class="btn" data-a="at">Add task</button></div></div>';
 var op=S.tasks.filter(function(t){return t.st<2&&(S.tf!=="rev"||t.t===2)}).sort(function(a,b){return a.d<b.d?-1:a.d>b.d?1:a.p-b.p}),bl=op.filter(function(t){return t.d<td}).length,mv=S.tasks.filter(function(t){return t.d!==t.o}).length;
 var pv="";if(S.pr)pv='<h3 style="margin-top:10px">Proposed changes ('+MODE[S.pr.mode]+')</h3>'+S.pr.moves.map(function(x){return'<div class="row"><span class="grow">'+esc(x.name)+'<div class="mu">'+fd(x.from)+" to "+fd(x.to)+" - "+x.e+' min</div></span></div>'}).join("")+'<div class="form"><button class="btn" data-a="ap">Apply changes</button><button class="btn ghost" data-a="dp">Discard</button></div>';
 var lg=S.rl[0]?'<p class="mu">Last recovery: '+MODE[S.rl[0].mode]+", "+S.rl[0].n+" sessions placed on "+new Date(S.rl[0].ts).toLocaleDateString("en-IN")+". Original dates are kept on every task.</p>":"";
 var rc='<div class="card"><h2>Recover missed work</h2><p class="mu">'+bl+" overdue open tasks, "+mv+" moved from the original plan. Daily capacity is your "+S.cfg.tgt+" h target; big tasks are split into sessions of 90 min or less; the last 10 days before the exam are protected except in deadline recovery.</p>"+'<div class="form"><button class="btn" data-a="rs" data-m="0">Normal</button><button class="btn" data-a="rs" data-m="1">Priority</button><button class="btn" data-a="rs" data-m="2">Deadline</button></div>'+pv+lg+"</div>";
 var dn=S.tasks.filter(function(t){return t.st===2}).slice(-8).reverse();
 return (S.tf==="rev"?'<div class="card">Showing revision tasks only. <button class="chip" data-a="hall">Show all</button></div>':"")+f+rc+'<div class="card"><h2>Open tasks ('+op.length+")</h2>"+(op.slice(0,40).map(trow).join("")||'<p class="mu">No open tasks. Add one above.</p>')+"</div>"+(dn.length?'<div class="card"><h2>Recently completed</h2>'+dn.map(trow).join("")+"</div>":"");
}
function plan2(mode){
 var td=today(),ex=S.exam,cap=S.cfg.tgt*60*(mode===2?1.25:1);
 var pend=S.tasks.filter(function(t){return t.st<2&&t.d<td});if(!pend.length)return null;
 pend.sort(function(a,b){return mode===0?(a.d<b.d?-1:1):(a.p-b.p)||((b.pc||0)-(a.pc||0))||(a.d<b.d?-1:1)});
 var last=mode===2?addD(ex,-1):addD(ex,-10);if(mode===0&&addD(td,21)<last)last=addD(td,21);if(last<td)last=td;
 var ds=[],d=td,L={};while(d<=last){ds.push(d);L[d]=0;d=addD(d,1)}
 S.tasks.forEach(function(t){if(L[t.d]!==undefined&&t.st<2&&t.d>=td)L[t.d]+=rem(t)});
 var out=[];
 pend.forEach(function(t){var r=rem(t),n=Math.ceil(r/90),c=Math.ceil(r/n/5)*5,i;
  for(i=0;i<n;i++){var pick=null,j;
   if(mode>0)for(j=0;j<ds.length;j++)if(L[ds[j]]+c<=cap){pick=ds[j];break}
   if(!pick){pick=ds[0];ds.forEach(function(x){if(L[x]<L[pick])pick=x})}
   L[pick]+=c;out.push({id:t.id,name:t.c,from:t.d,to:pick,e:c,first:i===0})}});
 return{mode:mode,moves:out};
}
function applyP(p){var seen={};
 p.moves.forEach(function(x){var t=find(x.id);if(!t||t.st===2)return;
  if(x.first){t.d=x.to;t.e=(t.a||0)+x.e;t.pc=(t.pc||0)+1}
  else S.tasks.push({id:nid(),s:t.s,c:t.c,t:t.t,p:t.p,d:x.to,e:x.e,a:0,st:0,n:"Split from "+fd(t.o),o:t.o,pc:t.pc||0})});
 S.rl.unshift({ts:Date.now(),mode:p.mode,n:p.moves.length});S.rl=S.rl.slice(0,5);S.pr=null}
function todayCard(){
 var td=today(),pl=0,i,wk=0;tOn(td).forEach(function(t){pl+=t.e});for(i=0;i<7;i++)wk+=hrs(addD(td,-i));
 var hd=hrs(td),c=S.cfg,bl=S.tasks.filter(function(t){return t.st<2&&t.d<td}).length,pc=0,ns=sesToday(),ph=curPh(),pp=phases();
 S.subs.forEach(function(s){s.c.forEach(function(x){if(x.s===0)pc++})});
 var msg=hd===0?"One focus session is enough to begin. Start small.":ns>=c.dm?"Daily minimum done. Anything more is a bonus.":"Good start. Another session keeps the streak safe.";
 return'<div class="card"><h2>Today</h2><div style="display:flex;gap:14px;align-items:center;flex-wrap:wrap">'+ring(hd/c.tgt,"var(--ac)")+'<div class="grow"><b>'+r1(hd)+" of "+c.tgt+' h target</b><div class="mu">Planned tasks: '+r1(pl/60)+" h - Sessions: "+ns+"/"+c.dm+'</div><p style="margin:6px 0">'+msg+'</p><button class="btn" data-a="tab" data-v="timer">Start studying</button></div></div><div class="grid" style="margin-top:12px"><div><b style="color:'+(bl?"var(--rd)":"var(--gr)")+'">'+bl+'</b><span class="mu">backlog tasks</span></div><div><b>'+pc+'</b><span class="mu">chapters to start</span></div><div><b>'+streak()+'</b><span class="mu">day streak</span></div><div><b>'+r1(wk)+" / "+c.tgt*6+'</b><span class="mu">h this week</span></div></div><p class="mu">Next milestone: phase '+(ph+1)+" ("+PH[ph][0]+") ends "+fd(pp[ph].e)+".</p></div>";
}
var MSG=["Small steps every day add up to a CA rank.","Consistency beats intensity. Show up today.","Every chapter you finish is one less to worry about.","You don’t need motivation, just the next session.","Revise what you know, learn what you don’t.","One focused hour now beats three tired ones later.","Progress, not perfection. Close one task today.","Trust the plan. Do the next thing on it.","Mocks are rehearsals. Learn from every one.","Tired? Do one session. Momentum does the rest.","Your future signature is built in these sessions.","Be the one who clears the backlog first."],MI=0;
function greet(){var h=new Date().getHours();return h<12?"Good morning":h<17?"Good afternoon":"Good evening"}
function doy(){var n=new Date();return Math.floor((n-new Date(n.getFullYear(),0,0))/864e5)}
function ap(m){var h=Math.floor(m/60)%24;return(h%12||12)+":"+("0"+m%60).slice(-2)+(h<12?" am":" pm")}
function hm(s){var p=s.split(":");return+p[0]*60+ +p[1]}
function tl(){var td=today(),d=new Date(),now=d.getHours()*60+d.getMinutes(),m=S.tm,ct=m.mode==="focus"||m.mode==="break"?subOf(m.sub).t:null,L=function(t){return Math.max(t.e,15)},
a=tOn(td).map(function(t,i){return{t:t,s:t.tm?hm(t.tm):(t.st===2?-1+i/1e3:null)}}),fx=a.filter(function(x){return x.s!==null}),c=Math.max(420,Math.ceil(now/15)*15);
a.filter(function(x){return x.s===null}).sort(function(p,q){return p.t.p-q.t.p}).forEach(function(x){fx.sort(function(p,q){return p.s-q.s});fx.forEach(function(f){if(f.s>=0&&c<f.s+L(f.t)&&c+L(x.t)>f.s)c=f.s+L(f.t)+10});x.s=c;fx.push(x);c+=L(x.t)+10});
return fx.sort(function(p,q){return p.s-q.s}).map(function(x){var t=x.t;x.en=x.s+L(t);x.fl=!t.tm;x.k=t.st===2?"done":ct===t||(t.st===1&&(x.fl||now<x.en))?"prog":(x.fl?now>=1320:now>x.en)?"miss":"up";return x})}
function sgst(){return S.subs.map(function(s,i){return{i:i,v:sp(s),ch:s.c.filter(function(x){return x.s===0})[0]}}).filter(function(x){return x.ch}).sort(function(a,b){return a.v-b.v})[0]}
function alerts(){var td=today(),hr=new Date().getHours(),c=S.cfg,A=[],open=S.tasks.filter(function(t){return t.st<2}),od=open.filter(function(t){return t.d<td}),hd=hrs(td),ns=sesToday(),pd=days(S.start,td)+1,ph=curPh(),pp=phases(),sg=sgst(),i;
 function add(k,sv,ic,t,m,b){if(S.dis[k]!==td)A.push({k:k,sv:sv,ic:ic,t:t,m:m,b:b})}
 var B=function(l,a,x){return'<button class="chip" data-a="'+a+'"'+(x||"")+'>'+l+'</button>'};
 if(od.length){var oh=od.reduce(function(s,t){return s+rem(t)},0)/60;add("od",od.length>=8?0:1,"⏰",od.length+" overdue task"+(od.length>1?"s":"")+(od.length>=8?" · backlog is building":""),od.slice(0,3).map(function(t){return t.c}).join(", ")+(od.length>3?"…":"")+". About "+r1(oh)+" h of work, roughly "+r1(oh/c.tgt)+" study days.",B("Reschedule","hrec"))}
 var rv=open.filter(function(t){return t.t===2&&t.d>=td&&t.d<=addD(td,3)});
 if(rv.length)add("rv",2,"🔁",rv.length+" revision"+(rv.length>1?"s":"")+" due within 3 days",rv.slice(0,3).map(function(t){return sub1(S.subs[t.s])+": "+t.c}).join("; "),B("Open","hrev"));
 var ln=0,pc=0;S.subs.forEach(function(s){s.c.forEach(function(x){if(x.s===1)ln++;if(x.s===0)pc++})});
 if(ph>=1&&ln>0)add("ln",2,"📘",ln+" learned chapter"+(ln>1?"s":"")+" not yet revised","Revision is under way. Mark chapters Revised as you finish them.",B("Syllabus","tab",' data-v="syl"'));
 if((hr>=17&&hd<c.tgt*.6)||(hr>=18&&ns<c.dm))add("tg",hr>=20?0:1,"🎯","Daily target at risk: "+r1(hd)+" of "+c.tgt+" h","About "+r1(Math.max(c.tgt-hd,0))+" h to go."+(ns<c.dm?" "+(c.dm-ns)+" focus session"+(c.dm-ns>1?"s":"")+" left for your daily minimum.":""),B("Start focus","tab",' data-v="timer"'));
 var left=days(td,pp[ph].e);
 if(ph===0&&left<=14&&pc>0)add("ph",left<=5?0:1,"🚩",pc+" chapters still unstarted","Phase 1 ends in "+left+" day"+(left===1?"":"s")+". Plan sessions for the rest.",B("Planner","tab",' data-v="cal"'));
 var av=0;S.subs.forEach(function(s){av+=sp(s)});av/=S.subs.length;
 var bh=S.subs.filter(function(s){return pd>7&&(sp(s)<av-.15||(pd>10&&sp(s)<.5&&!S.log.some(function(l){return l.s===s.n&&l.d>addD(td,-10)})))}).map(function(s){return sub1(s)+" "+pct(sp(s))+"%"});
 if(bh.length)add("sb",1,"📉","Falling behind: "+bh.slice(0,3).join(", "),"Overall average is "+pct(av)+"%. Give these subjects the next sessions.",B("Subjects","tab",' data-v="syl"'));
 var h14=0;for(i=0;i<14;i++)h14+=hrs(addD(td,-i));var need=pc*c.hc/Math.max(days(td,S.exam)-25,1);
 if(pc>0&&S.log.length&&h14/14<need*.9)add("pc",1,"🐢","Pace is short of the plan","First reading needs about "+r1(need)+" h/day; your 14-day average is "+r1(h14/14)+" h/day.",B("Ask mentor","tab",' data-v="mentor"'));
 var oh2=tOn(td).filter(function(t){return t.st<2}).reduce(function(s,t){return s+t.e},0);
 if(oh2>c.tgt*75)add("ld",1,"🧭","Today is overloaded: "+r1(oh2/60)+" h open vs "+c.tgt+" h target","Move the lower-priority tasks to tomorrow.",B("Move to tomorrow","hmv"));
 if(!tOn(td).length&&hr<20&&sg)add("nt",2,"📝","Nothing scheduled today","Suggested: "+sg.ch.n+" ("+sub1(S.subs[sg.i])+").",B("Add to today","hsg",' data-s="'+sg.i+'"'));
 if(ph>=2&&!S.mocks.some(function(m){return m.d>addD(td,-7)}))add("mk",1,"📝","No mock test in 7 days","This phase needs one timed paper per subject.",B("Mocks","tab",' data-v="mock"'));
 var yd=addD(td,-1);if(S.log.length&&days(S.start,td)>0&&hrs(yd)<c.tgt*.5&&od.length)add("yd",1,"🔄","Yesterday's target was missed","You logged "+r1(hrs(yd))+" of "+c.tgt+" h. Spread the "+od.length+" overdue task"+(od.length>1?"s":"")+" over the coming days?",B("See suggestion","hrec"));
 var rbs=rbState();
 if(rbs.ok&&rbs.tm.length&&rbs.used<2&&S.tm.mode!=="focus")add("rb",2,"🎁","Reward break ready","You have "+rbs.tm.length+" earned reward"+(rbs.tm.length>1?"s":"")+" to use, starting with "+rbs.tm[0].n+".",B("Open timer","tab",' data-v="timer"'));
 var sk0=streak();if(sk0>=3&&hd===0&&hr>=18)add("sk",1,"🔥","Protect your "+sk0+"-day streak","Any study time today keeps it alive. One session is enough.",B("Start focus","tab",' data-v="timer"'));
 return A.sort(function(a,b){return a.sv-b.sv}).slice(0,5)}
function wkp(){var td=today(),c=S.cfg,i;var mon=addD(td,-((new Date().getDay()+6)%7)),vals=[],tot=0,el=0,sd=0,mx=c.tgt;
 for(i=0;i<7;i++){var dd=addD(mon,i),v=hrs(dd);vals.push([dd,v]);tot+=v;if(dd<=td){el++;if(v>0)sd++}if(v>mx)mx=v}
 var wt=c.tgt*6,sy=function(v){return Math.min(84-v/mx/1.1*70,82)};
 var svg='<svg viewBox="0 0 300 108" width="100%" role="img" aria-label="Study hours this week">'+vals.map(function(a,j){var x=j*42+8,y=sy(a[1]);return'<rect x="'+x+'" y="'+y+'" width="28" height="'+(84-y)+'" rx="5" fill="'+(a[1]>=c.tgt?"var(--gr)":"var(--ac)")+'" opacity="'+(a[0]>td?.25:1)+'"/>'+(a[1]?'<text x="'+(x+14)+'" y="'+(y-4)+'" text-anchor="middle" font-size="10" fill="var(--mu)">'+r1(a[1])+"</text>":"")+'<text x="'+(x+14)+'" y="100" text-anchor="middle" font-size="11" fill="var(--mu)">'+"MTWTFSS"[j]+"</text>"}).join("")+'<line x1="0" x2="300" y1="'+sy(c.tgt)+'" y2="'+sy(c.tgt)+'" stroke="var(--rd)" stroke-dasharray="4 4"/></svg>';
 var cols=["#6b5bb5","#5f9e7f","#e8955a","#3b82c4","#c4585c","#d49a2a"];
 var sr=S.subs.map(function(s,j){var h=S.log.filter(function(l){return l.s===s.n&&l.d>=mon}).reduce(function(a,l){return a+ +l.h},0);return'<div style="margin:9px 0"><div style="display:flex;justify-content:space-between;gap:8px"><span><span class="sw" style="background:'+cols[j%6]+'"></span>'+esc(s.n)+'</span><span class="mu">'+pct(sp(s))+"% · "+r1(h)+" h wk</span></div>"+bar(sp(s))+"</div>"}).join("");
 var wp='<div class="card"><div style="display:flex;justify-content:space-between;align-items:baseline"><h2>'+r1(tot)+" h this week</h2><span class=\"mu\">target "+wt+' h · <b style="color:var(--ink)">'+Math.min(pct(tot/wt),999)+"%</b></span></div>"+bar(Math.min(tot/wt,1))+svg+'<p class="mu" style="margin:0">Dashed line is your '+c.tgt+' h daily target. Green bars hit it.</p></div><div class="card"><h2>Consistency</h2><div class="grid"><div><b>'+sd+"/"+el+'</b><span class="mu">days studied this week</span></div><div><b>'+streak()+'</b><span class="mu">day streak</span></div></div></div><div class="card"><h2>Subject progress</h2>'+sr+"</div>";
 return wp}
function home(){
 var td=today(),L=tl(),m=S.tm,busy=m.mode==="focus"||m.mode==="break",c=S.cfg,dl=Math.max(days(td,S.exam),0),hd=hrs(td),ns=sesToday(),pl=0,dn=0,ov=0,i,
 open=S.tasks.filter(function(t){return t.st<2}),od=open.filter(function(t){return t.d<td}),sg=sgst(),cur=subOf(m.sub);
 L.forEach(function(x){pl+=x.t.e;if(x.t.st===2)dn+=x.t.e});S.subs.forEach(function(s){ov+=sp(s)});ov/=S.subs.length||1;
 var cp=Math.max(hd,dn/60),pk=function(k){return L.filter(function(x){return x.k===k})[0]},nx=pk("prog")||od.filter(function(x){return x.p===0}).sort(function(a,b){return a.d<b.d?-1:1}).map(function(x){return{t:x,k:"urgent",s:0}})[0]||pk("up")||pk("miss"),
 ms=MSG.concat(dl<=45?["Final stretch: "+dl+" days left. Protect every session."]:[]);
 var tp=busy?'<div class="k" style="margin-top:8px">'+(m.mode==="focus"?"FOCUSING":m.bt==="r"?"REWARD BREAK":"ON BREAK")+" · SESSION "+m.n+(m.run?"":" · PAUSED")+'</div><div class="mt" id="mt">'+fmtT(tLeft())+'</div><div>'+esc(S.subs[cur.si].n)+(cur.t?" – "+esc(cur.t.c):"")+'</div><div class="form"><button class="go g2" data-a="'+(m.run?"t2":"t3")+'">'+(m.run?"Pause":"Resume")+'</button><button class="go g2" data-a="t4">Stop</button><button class="go g2" data-a="tab" data-v="timer">Full timer</button></div>':"";
 var nc;
 if(nx){var t=nx.t;nc='<div class="nc"><div class="k">'+(nx.k==="prog"?"IN PROGRESS":nx.k==="urgent"?"URGENT · OVERDUE "+fd(t.d):nx.k==="miss"?"RUNNING LATE":"NEXT UP"+(t.tm?" · "+ap(nx.s):""))+'</div><h2>'+esc(t.c)+'</h2><span class="pl">'+esc(S.subs[t.s].n)+'</span><span class="pl">'+TYP[t.t]+'</span><span class="pl">'+t.e+" min"+(t.a?" ("+t.a+" done)":"")+"</span>"+(m.mode==="over"?'<div class="pl">Break over. Start your next session.</div>':"")+(busy?tp:'<button class="go" data-a="hs" data-id="'+t.id+'">▶ Start Focus</button>')+"</div>"}
 else if(sg&&!busy)nc='<div class="nc"><div class="k">NOTHING SCHEDULED · SUGGESTED</div><h2>'+esc(sg.ch.n)+'</h2><span class="pl">'+esc(S.subs[sg.i].n)+'</span><span class="pl">Weakest subject: '+pct(sg.v)+'% done</span><button class="go" data-a="hsub" data-s="'+sg.i+'">▶ Start Focus</button></div>';
 else nc='<div class="nc"><div class="k">'+(busy?"TIMER RUNNING":"ALL CAUGHT UP")+'</div>'+(busy?tp:'<h2>Nothing left to do today</h2><div>Add a task below or revise a chapter.</div>')+"</div>";
 var st3='<div class="st3"><button class="card lk" data-a="tab" data-v="cal"><b>'+r1(cp)+" / "+r1(pl/60)+' h</b><div class="bar" style="width:100%"><i style="width:'+(pl?Math.min(pct(cp/(pl/60)),100):0)+'%"></i></div><span class="mu">today</span></button><button class="card lk" data-a="tab" data-v="syl">'+ring(ov,"var(--gr)")+'<span class="mu">syllabus</span></button><button class="card lk" data-a="tab" data-v="tasks"><b>'+open.length+'</b><span class="mu">pending'+(od.length?' · <span style="color:var(--rd)">'+od.length+" overdue</span>":"")+"</span></button></div>";
 var lab={done:"Completed",prog:"In progress",up:"Upcoming",miss:"Missed"};
 var rows=L.map(function(x){var t=x.t,d=t.st===2;return'<div class="tl1 '+x.k+(x===nx?" hl":"")+'"><button class="ck" data-a="hd" data-id="'+t.id+'" aria-label="'+(d?"Mark not done":"Mark done")+'">'+(d?"✓":"")+'</button><div class="grow"><b>'+esc(t.c)+'</b><div class="mu">'+esc(sub1(S.subs[t.s]))+" · "+TYP[t.t]+" · "+t.e+' min · <span class="bd '+x.k+'">'+lab[x.k]+"</span>"+(x===nx?' <span class="bd nt">Next</span>':"")+'</div></div><div class="tm">'+(x.fl&&d?"":ap(x.s))+"</div>"+(d||busy?"":'<button class="play" data-a="hs" data-id="'+t.id+'" aria-label="Start focus on this task">▶</button>')+"</div>"}).join("")||'<p class="mu">No tasks scheduled for today yet.</p>';
 var o=function(a){return a.map(function(x,i){return'<option value="'+i+'">'+esc(x)+"</option>"}).join("")};
 var add='<details style="margin-top:10px"><summary style="font-size:14px">+ Add a task for today</summary><div class="form"><select id="hqs">'+o(S.subs.map(function(s){return s.n}))+'</select><input type="text" id="hqc" placeholder="Chapter or topic"><select id="hqt">'+o(TYP)+'</select><input type="number" id="hqm" value="60" min="15" step="15" style="width:76px" aria-label="Minutes"><input type="time" id="hqh" aria-label="Start time (optional)"><button class="btn" data-a="hadd">Add</button></div></details>';
 var al=alerts().slice(0,3),alh=al.length?al.map(function(a){return'<div class="al s'+a.sv+'"><span class="ic">'+a.ic+'</span><div class="grow"><b>'+a.t+'</b><div class="mu">'+esc(a.m)+"</div>"+a.b+'</div><button class="x" data-a="hdis" data-k="'+a.k+'" aria-label="Dismiss for today">×</button></div>'}).join(""):'<div class="card ok1">✓ All clear. Nothing needs your attention right now.</div>';
 var mon=addD(td,-((new Date().getDay()+6)%7)),wk=0,j,wt=c.tgt*6;for(j=0;j<7;j++)wk+=hrs(addD(mon,j));
 var wp='<button class="card lk" data-a="tab" data-v="ana"><div style="display:flex;justify-content:space-between;align-items:baseline"><h2>'+r1(wk)+' h this week</h2><span class="mu">target '+wt+' h</span></div>'+bar(Math.min(wk/wt,1))+'<span class="mu">'+streak()+" day streak. See full progress</span></button>";
 var nm=esc(S.name||"Future CA");
 return'<section class="wl"><div><div class="mu">'+greet()+'</div><h1>'+nm+'</h1><p data-a="hmi" title="Tap for another message">'+esc(ms[(doy()+MI)%ms.length])+'</p></div><button class="cn lk" data-a="tab" data-v="ana"><b>'+(days(S.start,td)+1)+'</b>prep day</button><button class="cn r lk" data-a="tab" data-v="set"><b>'+dl+"</b>days to exam<br>"+fd(S.exam)+"</button></section>"
 +nc+st3+rwb()
 +motiv()+chal()+'<div class="sec">Needs attention</div>'+alh
 +'<div class="sec">Today’s timeline<span class="mu">'+L.filter(function(x){return x.k==="done"}).length+"/"+L.length+' done</span></div><div class="card" style="padding:6px 10px 12px">'+rows+add+"</div>"
 +wp+coachCard();
}

function mentor(){
 var dl=Math.max(days(today(),S.exam),0),tc=0,pc=0,sa=[],t=today(),sum=0,i;
 S.subs.forEach(function(s){var p=0;s.c.forEach(function(c){tc++;if(c.s===0){pc++;p++}});sa.push({n:s.n,p:p,v:sp(s)})});
 var hc=S.cfg.hc,rH=pc*hc,av=Math.max(dl-25,1),need=rH/av;for(i=0;i<14;i++)sum+=hrs(addD(t,-i));var avg=sum/14,fin=avg>0?addD(t,Math.ceil(rH/avg)):null,ok=pc===0||(fin&&fin<=addD(S.exam,-25));
 var srt=sa.slice().sort(function(a,b){return a.v-b.v}),od=S.tasks.filter(function(x){return x.st<2&&x.d<t}).sort(function(a,b){return a.p-b.p||(a.d<b.d?-1:1)});
 var ms={};S.mocks.forEach(function(m){var k=m.s;ms[k]=ms[k]||[0,0];ms[k][0]+=m.g/m.o;ms[k][1]++});
 var mw=Object.keys(ms).sort(function(a,b){return ms[a][0]/ms[a][1]-ms[b][0]/ms[b][1]})[0];
 var rv=tc*hc*.35,cap=25*S.cfg.tgt;
 var q=[["Am I on track?",pc===0?"Every chapter has had a first pass.":!S.log.length?"No study hours are recorded yet, so I can't project. Time a few sessions first.":ok?"Yes. At your 14-day average of "+r1(avg)+" h/day, first reading ends about "+fd(fin)+", ahead of the revision window.":"Not yet. About "+r1(need)+" h/day is needed for "+pc+" unstarted chapters (at "+hc+" h each, set in Settings), but your 14-day average is "+r1(avg)+" h/day."],
 ["Which subjects are falling behind?",srt.slice(0,2).map(function(x){return x.n+" ("+pct(x.v)+"% done, "+x.p+" unstarted)"}).join("; ")+"."],
 ["What should I prioritise?",od.length?"Overdue first: "+od.slice(0,5).map(function(x){return x.c+" ("+fd(x.d)+")"}).join("; ")+".":"No overdue tasks. Start chapters in "+srt[0].n+", your least complete subject."],
 ["Hours for next week?","About "+Math.ceil(Math.max(need,avg)*7)+" h ("+r1(Math.max(need,avg))+" h/day). Your target is "+S.cfg.tgt*6+" h/week."],
 ["When does first reading finish?",pc===0?"It is finished.":fin?"Around "+fd(fin)+" at your current pace.":"Unknown until you log study hours."],
 ["Can I finish revisions?","Revision needs about "+Math.round(rv)+" h (35% of reading time). The last 25 days give about "+cap+" h at your daily target, so "+(rv<=cap?"it fits.":"it is tight. Finish reading earlier or raise the target.")],
 ["Where are my mocks weak?",mw?mw+" has the lowest average ("+pct(ms[mw][0]/ms[mw][1])+"%).":"No mock scores recorded yet."],
 ["If I miss several targets?",(od.length?"You have "+od.length+" overdue tasks. Use Priority recovery in My Plan, Tasks. ":"Nothing is overdue. ")+(cnt("skip",7)?"You skipped "+cnt("skip",7)+" sessions this week; check the reasons on the Timer tab.":"")]];
 return'<div class="card"><h2>Study mentor</h2><p class="mu">Rule-based analysis of your recorded data only. It is not connected to an external AI service and never assumes unrecorded work is done.</p></div>'+q.map(function(x){return'<div class="card"><h3>'+x[0]+'</h3><p style="margin:6px 0 0">'+esc(x[1])+"</p></div>"}).join("");
}
function setv(){return setv0()+'<div class="card"><h2>Share your progress</h2><p class="mu">Anyone with your site link sees a read-only copy of your progress. To update it: tap Create backup above and copy the text. In GitHub open progress.json, tap the pencil, select all, paste, and commit. The site updates in about a minute. It includes everything in the app, so share the link only with people you trust.</p></div>'}
function setv0(){
 var c=S.cfg,sel=function(k,a,l){return'<label class="row"><span class="grow">'+l+'</span><select data-a="cfg" data-k="'+k+'">'+a.map(function(x){return"<option"+(c[k]===x?" selected":"")+">"+x+"</option>"}).join("")+"</select></label>"};
 return'<div class="card"><h2>You and your exam</h2><label class="row"><span class="grow">Your name</span><input type="text" value="'+esc(S.name||"")+'" data-a="name"></label><label class="row"><span class="grow">Exam date</span><input type="date" value="'+S.exam+'" data-a="exam"></label><label class="row"><span class="grow">Preparation started</span><input type="date" value="'+S.start+'" data-a="start"></label></div><div class="card"><h2>Timer</h2>'+sel("fs",[45,60,75,90],"Focus session (min)")+sel("sb",[5,10,15],"Short break (min)")+sel("lb",[20,25,30],"Long break (min)")+sel("la",[2,3],"Long break after sessions")+sel("dm",[1,2,3,4,5,6],"Daily minimum sessions")+"</div>"
 +'<div class="card"><h2>Targets</h2>'+sel("tgt",[2,3,4,5,6,7,8,9,10],"Daily study target (h)")+sel("hc",[3,4,5,6,8,10,12],"Estimated hours per chapter")+'<label class="t"><input type="checkbox" data-a="cfg" data-k="auto"'+(c.auto?" checked":"")+"><span>Apply recovery automatically without review</span></label></div>"
 +'<div class="card"><h2>Backup</h2><p class="mu">Create a backup, copy the text somewhere safe, and paste it back here to restore.</p><textarea id="bk" placeholder="Backup text appears here"></textarea><div class="form"><button class="btn" data-a="bx">Create backup</button><button class="btn ghost" data-a="bi">Restore from text</button></div><p class="mu" id="bm"></p></div><div class="card"><h2>Reset</h2><p class="mu">Erase all progress and start over. Create a backup first.</p><button class="btn ghost" data-a="reset">'+(S.rs?"Tap again to erase":"Reset data")+'</button></div>';
}
function plan(){
 var p=phases(),cp=curPh();
 var ph=p.map(function(x,i){
  var tk=PH[i][2].map(function(t,j){var id=i+"-"+j;return'<label class="t"><input type="checkbox" data-a="pl" data-id="'+id+'"'+(S.plan[id]?" checked":"")+"><span>"+t+"</span></label>"}).join("");
  return'<div class="card ph'+(i===cp?" now":"")+'"><h2>Phase '+(i+1)+": "+PH[i][0]+'</h2><div class="mu">'+fd(x.a)+" to "+fd(x.e)+(i===cp?" · you are here":"")+"</div>"+tk+"</div>"}).join("");
 return'<p class="mu">Phases are spread from today to your exam date. Change the exam date in Settings and they adjust.</p>'+ph
 +'<div class="card"><h2>Daily rhythm</h2><div class="row"><span class="grow">Morning, 3 h</span><span>New chapter, subject A</span></div><div class="row"><span class="grow">Afternoon, 3 h</span><span>New chapter, subject B</span></div><div class="row"><span class="grow">Evening, 2 h</span><span>Practice questions</span></div><div class="row"><span class="grow">Night, 30 min</span><span>Recall the day from memory</span></div><div class="row"><span class="grow">Sunday</span><span>Weekly test and review</span></div></div>';
}
document.addEventListener("click",function(e){
 var b=e.target.closest("[data-a]");if(!b)return;var a=b.dataset.a,s=+b.dataset.s,c=+b.dataset.c,i=+b.dataset.i;
 if(RO){var okA={tab:1,sv:1,sbt:1,hmi:1,chv:1,cm:1,ct:1,sd:1,bdv:1,cls:1,rwo:1,own:1,adopt:1};if(!okA[a]||(a==="tab"&&/^(timer|set|mentor_x)$/.test(b.dataset.v))){toast("View only: this is a shared progress page.");return}}
 if(a!=="reset")S.rs=0;
 if(!S.b0||S.b0.d!==today())S.b0={d:today(),v:ovp()};
 if(a!=="rdm"&&a!=="rwd"&&a!=="rbs")CF="";
 if(a==="tab"){go(b.dataset.v);S.tf="";celClose()}
 else if(a==="st"){var q=S.subs[s].c[c];q.s=(q.s+1)%4;if(q.s>0){S.ev=S.ev||[];S.ev.push({d:today(),n:q.n,s:q.s});if(S.ev.length>300)S.ev.shift()}}
 else if(a==="dc")S.subs[s].c.splice(c,1);
 else if(a==="ac"){var inp=document.getElementById("nc"+s),v=inp.value.trim();if(!v)return;S.subs[s].c.push({n:v,s:0});var op=s}
 else if(a==="al"){var h=+document.getElementById("lh").value;if(!(h>0))return;if(h>12){toast("Please log up to 12 h per entry.");return}S.log.push({m:1,d:document.getElementById("ld").value||today(),s:S.subs[+document.getElementById("ls").value].n,h:h,t:document.getElementById("lt").value.trim()})}
 else if(a==="dl")S.log.splice(i,1);
 else if(a==="am"){var g=+document.getElementById("mg").value,o=+document.getElementById("mo").value;if(!(o>0)||isNaN(g)||document.getElementById("mg").value==="")return;S.mocks.push({d:document.getElementById("md").value||today(),s:S.subs[+document.getElementById("ms").value].n,g:g,o:o})}
 else if(a==="dm")S.mocks.splice(i,1);
 else if(a==="cm"){var dm=new Date(+S.cm.slice(0,4),+S.cm.slice(5)-1+ +b.dataset.v,1);S.cm=dm.getFullYear()+"-"+("0"+(dm.getMonth()+1)).slice(-2)}
 else if(a==="ct"){S.cm=today().slice(0,7);S.sel=today()}
 else if(a==="sd")S.sel=b.dataset.d;
 else if(a==="cs"){var cf=document.getElementById("cf").value.trim(),pr=S.cal[S.sel]||{};S.cal[S.sel]={f:cf===sug(S.sel)?"":cf,n:document.getElementById("cn").value.trim(),x:!!pr.x}}
 else if(a==="cr")delete S.cal[S.sel];
else if(a==="at"){var tc=document.getElementById("tc").value.trim();if(!tc)return;S.tasks.push({id:nid(),tm:(document.getElementById("tmt")||{}).value||"",s:+document.getElementById("tsb").value,c:tc,t:+document.getElementById("tty").value,p:+document.getElementById("tpr").value,d:document.getElementById("tdt").value||today(),e:+document.getElementById("tmn").value||60,a:0,st:0,n:"",o:document.getElementById("tdt").value||today(),pc:0})}
 else if(a==="ts"){var k=find(b.dataset.id);if(k)k.st=(k.st+1)%3}
 else if(a==="dt")S.tasks=S.tasks.filter(function(t){return t.id!==b.dataset.id});
 else if(a==="rs"){var pr=plan2(+b.dataset.m);if(!pr)S.pr=null;else if(S.cfg.auto)applyP(pr);else S.pr=pr}
 else if(a==="ap"){if(S.pr)applyP(S.pr)}
 else if(a==="dp")S.pr=null;
 else if(a==="t1")tStart();
 else if(a==="t2")tPause();
 else if(a==="t3"){var m=S.tm;m.end=Date.now()+m.rem;m.run=true}
 else if(a==="t4")tStop();
 else if(a==="t5"){var m5=S.tm;m5.mode="break";m5.bt="x";m5.tot=3e5;m5.end=Date.now()+3e5;m5.run=true;m5.ext=1;S.fl.push({d:today(),t:"ext",ts:Date.now()})}
 else if(a==="t6"){var rr=document.getElementById("sr").value.trim();if(!rr)return;S.fl.push({d:today(),t:"skip",ts:Date.now(),r:rr});S.tm.mode="idle";S.tm.run=false}
 else if(a==="t7"){S.tm.mode="over";S.tm.run=false;S.tm.overAt=Date.now()}
 else if(a==="nt"){try{Notification.requestPermission().then(render)}catch(x){}}
 else if(a==="bx"){var ta=document.getElementById("bk");ta.value=JSON.stringify(S);ta.select();try{navigator.clipboard.writeText(ta.value)}catch(x){}document.getElementById("bm").textContent="Backup created. Copy it and keep it safe.";return}
 else if(a==="bi"){try{var nv=JSON.parse(document.getElementById("bk").value);if(!nv.subs||!nv.exam)throw 0;S=nv;fix()}catch(x){document.getElementById("bm").textContent="That text is not a valid backup.";return}}
 else if(a==="reset"){if(S.rs){S=def();fix()}else{S.rs=1}}
 else if(a==="hs"){if(S.tm.mode==="focus"||S.tm.mode==="break")return;S.tm.sub="t:"+b.dataset.id;tStart()}
 else if(a==="hsub"){if(S.tm.mode==="focus"||S.tm.mode==="break")return;S.tm.sub="s:"+s;tStart()}
 else if(a==="hd"){var k2=find(b.dataset.id);if(k2)k2.st=k2.st===2?0:2}
 else if(a==="hdis")S.dis[b.dataset.k]=today();
 else if(a==="hrec"){S.pr=plan2(1);go("tasks");S.tf=""}
 else if(a==="hmv"){var tm2=addD(today(),1),lim=S.cfg.tgt*75,sm=0;tOn(today()).filter(function(t){return t.st<2}).sort(function(x,y){return x.p-y.p}).forEach(function(t){sm+=t.e;if(sm>lim&&t.p>0)t.d=tm2})}
 else if(a==="hsg"){var ch=S.subs[s].c.filter(function(x){return x.s===0})[0];if(!ch)return;S.tasks.push({id:nid(),tm:"",s:s,c:ch.n,t:0,p:1,d:today(),e:60,a:0,st:0,n:"Suggested",o:today(),pc:0})}
 else if(a==="hadd"){var q=document.getElementById("hqc").value.trim();if(!q)return;S.tasks.push({id:nid(),tm:document.getElementById("hqh").value||"",s:+document.getElementById("hqs").value,c:q,t:+document.getElementById("hqt").value,p:1,d:today(),e:+document.getElementById("hqm").value||60,a:0,st:0,n:"",o:today(),pc:0})}
 else if(a==="hrev"){go("tasks");S.tf="rev"}
 else if(a==="hall")S.tf="";
 else if(a==="sv")S.sv[b.dataset.t]=b.dataset.v;
 else if(a==="sbt")S.sb=S.sb?0:1;
 else if(a==="fab"){var fm=S.tm.mode;if(fm!=="focus"&&fm!=="break"){S.tm.sub=nextSub();tStart()}S.tab="timer"}
 else if(a==="hmi")MI++;
 else if(a==="chv")S.sv.ch=b.dataset.v;
 else if(a==="chd"){S.cd=S.cd||{};var kq=b.dataset.k;if(S.cd[kq])delete S.cd[kq];else S.cd[kq]=1}
 else if(a==="cls"){celClose();return}
 else if(a==="own"){RO=0;S=def();fix()}
 else if(a==="adopt"){RO=0;S.tm={mode:"idle",n:0};S.rs=0;toast("Saved to this device. You can now edit it.")}
 else if(a==="rwo"){S.tab="rew";S.sv.rew=b.dataset.v;celClose()}
 else if(a==="rbs"){var rb=S.red.filter(function(x){return x.id===b.dataset.id})[0],RS=rbState();if(!rb||rb.u||!(rb.m>0)||!RS.ok||RS.used>=2||(S.tm.mode!=="idle"&&S.tm.mode!=="over"))return;var rdl=rbDelay(rb.m);if(rdl.dl&&CF!=="rbs"+rb.id){CF="rbs"+rb.id;render();return}CF="";tRew(rb,rdl);TQ.push("🎁 Reward break started: "+rb.m+" min")}
 else if(a==="wrs"){var wd=b.dataset.d,wf=wd>=today()?addD(wd,1):today(),wr=resched(wf,wd);TQ.push("🗓 Moved "+wr.n+" task"+(wr.n===1?"":"s")+" to "+fd(wf)+(wr.last>wf?" – "+fd(wr.last):""));celClose()}
 else if(a==="dnx"){S.sel=addD(today(),1);S.cm=S.sel.slice(0,7);celClose();go("cal")}
 else if(a==="bdv"){celShow(b.dataset.id,0);return}
 else if(a==="rdm"){var rw1=S.rw.filter(function(x){return x.id===b.dataset.id})[0];if(!rw1||bal()<rw1.c)return;if(CF!==rw1.id){CF=rw1.id;render();return}CF="";S.led.unshift({ts:Date.now(),d:today(),n:-rw1.c,why:"Redeemed: "+rw1.n,c:"sp"});S.red.unshift({id:nid(),m:rw1.m||0,n:rw1.n,ic:rw1.ic,c:rw1.c,ts:Date.now(),d:today(),u:0});TQ.push("🎉 Enjoy: "+rw1.n)}
 else if(a==="rdu"){var rd1=S.red.filter(function(x){return x.id===b.dataset.id})[0];if(rd1)rd1.u=rd1.u?0:1}
 else if(a==="rwa"){var rn1=document.getElementById("rwt").value.trim(),rc1=Math.round(+document.getElementById("rwv").value);if(!rn1||!(rc1>0))return;S.rw.push({id:nid(),m:Math.max(0,Math.min(60,Math.round(+document.getElementById("rwm").value)||0)),n:rn1,c:rc1,ic:document.getElementById("rwe").value.trim()||"🎁"})}
 else if(a==="rwx")S.rw=S.rw.filter(function(x){return x.id!==b.dataset.id});
 else if(a==="rwd"){if(CF!=="rwd"){CF="rwd";render();return}CF="";S.rw=defRw()}
 else return;
 save();render();if(/^(tab|sv|fab|hrec|hrev|dnx|rwo)$/.test(a))window.scrollTo(0,0);
 if(a==="ac"){var det=document.querySelectorAll("details")[op];if(det)det.open=true}
});
document.addEventListener("change",function(e){
 var t=e.target;if(RO)return;
 if(t.dataset.a==="exam"&&t.value){S.exam=t.value;save();render()}
 if(t.dataset.a==="start"&&t.value){S.start=t.value;save();render()}
 if(t.dataset.a==="name"){S.name=t.value.trim();save()}
 if(t.dataset.a==="cx"){var q=S.cal[S.sel]||{};q.x=t.checked;S.cal[S.sel]=q;save();render()}
 if(t.dataset.a==="td"){var tk=find(t.dataset.id);if(tk&&t.value){tk.d=t.value;save();render()}}
 if(t.dataset.a==="cfg"){S.cfg[t.dataset.k]=t.type==="checkbox"?(t.checked?1:0):+t.value;save();render()}
 if(/^rw[ncim]$/.test(t.dataset.a)){var rw2=S.rw.filter(function(x){return x.id===t.dataset.id})[0];if(rw2){var k3=t.dataset.a;if(k3==="rwn"&&t.value.trim())rw2.n=t.value.trim();if(k3==="rwc"&&+t.value>0)rw2.c=Math.round(+t.value);if(k3==="rwm")rw2.m=Math.max(0,Math.min(60,Math.round(+t.value)||0));if(k3==="rwi")rw2.ic=t.value.trim()||"🎁";save();render()}}
 if(t.dataset.a==="pl"){S.plan[t.dataset.id]=t.checked;save()}
});
function boot(){
 var has=false;try{has=!!localStorage.getItem(K);localStorage.setItem("ca-probe","1");localStorage.removeItem("ca-probe")}catch(e){NS=1}
 try{if(navigator.storage&&navigator.storage.persist)navigator.storage.persist()}catch(e){}
 var go1=function(j){if(j){S=j;RO=1;S.tm={mode:"idle",n:0};S.cal=S.cal||{};S.cm=today().slice(0,7);S.sel=today();S.tab="home";fix();S.tm={mode:"idle",n:0}}else{load();fix()}render();setInterval(tick,1000);tick();if(RO)toast("Viewing shared progress")};
 if(has){go1(null);return}
 try{fetch("progress.json",{cache:"no-store"}).then(function(r){return r.ok?r.json():null}).then(function(j){go1(j&&j.subs&&j.exam&&Array.isArray(j.log)?j:null)}).catch(function(){go1(null)})}catch(e){go1(null)}}
boot();
document.addEventListener("visibilitychange",function(){if(!document.hidden){tick();render()}});
setInterval(function(){var a=document.activeElement;if(!document.hidden&&S.tab==="home"&&!(a&&/INPUT|SELECT|TEXTAREA/.test(a.tagName)))render()},60000);
