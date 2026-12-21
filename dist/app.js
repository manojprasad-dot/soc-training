const paths={
dashboard:'M3 3h7v8H3zM14 3h7v5h-7zM3 15h7v6H3zM14 12h7v9h-7z',
path:'M8 5h9a4 4 0 0 1 0 8H7a3 3 0 0 0 0 6h9M7 5a2 2 0 1 1-4 0 2 2 0 1 1 4 0M21 19a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0',
book:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',
videos:'M4 5h16q2 0 2 2v11q0 2-2 2H4q-2 0-2-2V7q0-2 2-2M10 9l5 3.5-5 3.5z',
lab:'M9 3h6m-5 0v7L4 19q-1 2 2 2h12q3 0 2-2l-6-9V3M8 14h8',
terminal:'M4 5l7 7-7 7m9 0h7',
logs:'M3 4h18v16H3zM6 9l3 3-3 3m6 0h5',
tools:'M14 6a5 5 0 0 0-6 6L3 17a2.7 2.7 0 0 0 4 4l5-5a6 6 0 0 0 7-7l-3 3-4-4 3-3z',
cards:'M7 6h14v14H7zM3 16 2 4l13-1M10 10h8m-8 4h5',
note:'M5 3h13a2 2 0 0 1 2 2v16H6a2 2 0 0 1-2-2V5q0-2 1-2M8 3v18m4-13h5m-5 5h4',
interview:'M20 11a8.5 8.5 0 0 1-9 8H9l-6 2 1.6-5A8.5 8.5 0 1 1 20 11M8 10h8m-8 4h5',
brief:'M4 7h16q2 0 2 2v10q0 2-2 2H4q-2 0-2-2V9q0-2 2-2M8 7V5q0-2 2-2h4q2 0 2 2v2M2 12q10 4 20 0M12 12v4',
settings:'M4 6h7m4 0h5M4 12h3m4 0h9M4 18h9m4 0h3M15 6a2 2 0 1 1-4 0 2 2 0 1 1 4 0M11 12a2 2 0 1 1-4 0 2 2 0 1 1 4 0M17 18a2 2 0 1 1-4 0 2 2 0 1 1 4 0',
panel:'M3 4h18v16H3zM9 4v16',
search:'M18 10a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0M16 16l5 5',
chev:'M9 6l6 6-6 6',down:'m6 9 6 6 6-6',close:'M6 6l12 12M18 6 6 18',
calendar:'M4 5h16v16H4zM8 3v4m8-4v4M4 10h16M8 14h1m3 0h1m3 0h1M8 17h1m3 0h1',
clock:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 7v5l3 2',
check:'M5 12l5 5L20 6',circle:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0',
play:'M6 4.5Q6 3 7.5 4L20 11q1.4 1 0 2L7.5 20Q6 21 6 19.5Z',
film:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M10 8.5l5.5 3.5-5.5 3.5Z',
cpu:'M5 5h14v14H5zM9 9h6v6H9zM9 2v3m6-3v3M9 19v3m6-3v3M2 9h3m-3 6h3m14-6h3m-3 6h3',
network:'M9 3h6v5H9zM3 16h6v5H3zM15 16h6v5h-6zM12 8v4M6 16v-4h12v4',
activity:'M2 12h5l3-9 4 18 3-9h5',
shield:'M12 2 3 6v6q0 5 9 10 9-5 9-10V6ZM8 12l3 3 5-6',
mail:'M3 5h18v14H3zM3 6l9 7 9-7',cloud:'M6 19a4 4 0 0 1-1-8 7 7 0 0 1 14-1 4.6 4.6 0 0 1 0 9Z',
file:'M5 2h10l5 5v15H5zM14 2v6h6M9 12h7m-7 4h5',
radar:'M21 12a9 9 0 1 1-9-9M17 12a5 5 0 1 1-5-5M12 12l8-8',
target:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 11v2',
download:'M12 3v12m-5-5 5 5 5-5M3 16v5h18v-5',plus:'M12 5v14m-7-7h14',
link:'M13 6l2-2a5 5 0 0 1 7 7l-4 4a5 5 0 0 1-7 0m0 3-2 2a5 5 0 0 1-7-7l4-4a5 5 0 0 1 7 0',
folder:'M2 6q0-2 2-2h5l3 3h8q2 0 2 2v9q0 2-2 2H4q-2 0-2-2Z',
monitor:'M3 4h18v13H3zM12 17v4m-4 0h8',
bolt:'M14 2 4 14h7l-1 8 10-12h-7Z',
flame:'M12 2q8 7 7 13a7 7 0 0 1-14 0q0-4 4-7l1 4q4-3 2-10Z',
trash:'M3 6h18M9 6V3h6v3M6 6l1 15h10l1-15m-8 4v7m4-7v7'
};
const $=id=>document.getElementById(id),pad=n=>String(n).padStart(2,'0'),esc=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'","&#39;"),icon=s=>'<svg aria-hidden="true" viewBox="0 0 24 24" fill="'+(s==='play'?'currentColor':'none')+'" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"><path d="'+(paths[s]||paths.book)+'"/></svg>';
const colors=['#54e4c2','#85adff','#b9a3ff','#ffbf79','#76cfff','#50e0c3','#f29daa','#b29cff','#7ecbfc','#f7bb80','#67d6cd','#8fabff'];
const tile=(i,n=0)=>'<span class="tile" style="--col:'+colors[n%12]+'">'+icon(i)+'</span>';
const btn=(text,func,i='',cls='btn',extra='')=>'<button class="'+cls+'" onclick="'+esc(func)+'" '+extra+'>'+(i?icon(i):'')+text+'</button>';
const goBtn=(text,hash,i,cls,extra)=>btn(text,"go('"+hash+"')",i,cls,extra);
const head=(t,p='',right='')=>'<div class="heading"><div><h1>'+t+'</h1>'+(p?'<p>'+p+'</p>':'')+'</div>'+right+'</div>';
const block=(t,inner,cl='')=>'<section class="box pad stack '+cl+'"><h2>'+t+'</h2>'+inner+'</section>';
const tag=(s,cl='')=>'<span class="chip '+cl+'">'+s+'</span>';
const external=(name,url,detail='')=>'<a class="source" href="'+esc(url)+'" target="_blank" rel="noopener noreferrer"><div><strong>'+esc(name)+'</strong>'+(detail?'<small>'+esc(detail)+'</small>':'')+'</div>'+icon('link')+'</a>';
const tip=(msg,w=false)=>'<div class="hint '+(w?'warn':'')+'">'+msg+'</div>';
const empty=()=>({pace:8,done:{},checks:{},answers:{},notes:{},cases:{},videos:{},jobs:[],cards:{},interviews:{},prep:{},wrong:{},last:0});
let state=empty(),key='shiftlab.v1',storage=true;
try{const data=localStorage.getItem(key);if(data)state={...state,...JSON.parse(data)}}catch{storage=false}
function save(){try{localStorage.setItem(key,JSON.stringify(state));storage=true}catch{storage=false} $('warning').hidden=storage;$('warning').textContent=storage?'':'Browser storage unavailable. Export your progress from Settings before closing.'}
let toastTimeout;
function toast(s){$('toast').textContent=s;clearTimeout(toastTimeout);toastTimeout=setTimeout(()=>$('toast').textContent='',2850)}
function dialog(title,content,wide=false){let d=$('modal');d.className=wide?'wide':'';d.innerHTML='<div class="boxhead spread"><h2>'+title+'</h2>'+btn('','closeDialog()','close','iconbtn','aria-label="Close"')+'</div><div class="pad stack">'+content+'</div>';if(!d.open)d.showModal();d.scrollTop=0}
function closeDialog(){$('modal').close()}
$('modal').addEventListener('close',()=>{if(!$('modal').open)$('modal').innerHTML=''});
$('modal').addEventListener('click',e=>{if(e.target!==$('modal'))return;let b=e.target.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)closeDialog()});
function download(name,body,type='text/plain'){let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([body],{type:type+';charset=utf-8'}));a.download=name;document.body.append(a);a.click();let link=a.href;a.remove();setTimeout(()=>URL.revokeObjectURL(link),3500)}
const nav=[['Training',[['home','Dashboard','dashboard'],['path','Learning path','path'],['videos','YouTube lessons','videos'],['lab','Case lab','lab'],['logs','Log explorer','logs']]],['Study tools',[['words','Word finder','book'],['tools','Tool guides','tools'],['cards','Flashcards','cards'],['notes','Notebook','note']]],['Career',[['interview','Interview prep','interview'],['jobs','Job tracker','brief']]]];
const weekNames=['Computer & network fundamentals','Network protocols & packet analysis','Security fundamentals & Windows','Linux, SOC operations & SIEM','Phishing & endpoint defence','Network defence & cloud security','Incident response & threat hunting','Detection engineering & job prep'];
let days=[],units=[],week=0,day=0,current=0,totals=0,route='home',index=0;
const mod=u=>Math.floor(u/7),isCase=u=>u%7===6,lessonNo=u=>u-mod(u),unitName=u=>isCase(u)?cases[mod(u)].title:guideRows[lessonNo(u)].title,toUnit=u=>isCase(u)?'case/'+mod(u):'lesson/'+u;
const unitIcons=['monitor','folder','cpu','shield','terminal','activity'];
function calendar(){
  const lens=state.pace===8?Array(4).fill([1,2,2,1,1,2,2,2,1,1,2,2,1,1]).flat():Array(84).fill(1);let a=0;
  days=lens.map(n=>Array.from({length:n},()=>a++));units=days.flat();totals=units.filter(u=>state.done[u]).length;current=units.find(u=>!state.done[u])??83;day=days.findIndex(d=>d.includes(current));week=Math.floor(day/7)
}
const doneCount=ds=>ds.filter(d=>d.every(u=>state.done[u])).length;
const wkName=w=>state.pace===8?weekNames[w]:modules[w][0];
const dOf=u=>days.findIndex(d=>d.includes(u));
const doneU=u=>state.done[u]?tag(icon('check')+' Done'):u===current?tag('Up next'):''; 
function go(r){closeMenu();closeDialog();if(location.hash==='#'+r){render();return}location.hash=r}
function closeMenu(){document.body.classList.remove('showmenu')}
function toggleNav(){document.body.classList.toggle(matchMedia('(max-width:1040px)').matches?'showmenu':'fold')}
function render(){
  calendar();clearInterval(window.tick);let [r,n]=location.hash.slice(1).split('/');route=r||'home';index=Number(n);if(!Number.isInteger(index)||index<0||index>83)index=0;
  let active=({case:'lab',lesson:'path',watch:'videos'})[route]||route;
  let title=(nav.flatMap(g=>g[1]).find(x=>x[0]===active)||['','Dashboard'])[1];
  document.title=title+' • Shiftlab';
  $('side').innerHTML='<button class="brand" onclick="go(\'home\')"><img alt="" src="mark.svg">Shiftlab</button>'+nav.map(([group,items])=>'<div class="navgroup"><div class="navcap">'+group+'</div>'+items.map(([r,t,i])=>goBtn(t,r,i,'navitem '+(r===active?'active':''),r===active?'aria-current="page"':'')).join('')+'</div>').join('')+'<div class="sidebar-end">'+btn('Getting started','help()','film','navitem')+'<button class="profile" aria-label="Profile and settings" title="Profile and settings" onclick="settings()"><span class="avatar">M</span><span><strong>Maczz</strong><small>SOC trainee</small></span>'+icon('settings')+'</button></div>';
  $('bar').innerHTML=btn('','toggleNav()','panel','iconbtn','id="menu" aria-label="Toggle menu"')+'<span class="sep"></span><div class="breadcrumb"><span class="trail">SOC training</span><span class="trail">'+icon('chev')+'</span><strong>'+title+'</strong></div>'+btn('<span>Search training</span><kbd>Ctrl K</kbd>','searchBox()','search','searchbtn','aria-label="Search training"')+btn('','lookup()','book','iconbtn','aria-label="Look up a word" title="Word finder"')+btn('','settings()','settings','iconbtn','aria-label="Settings" title="Settings"');
  const pages={home:dashboard,path:learning,lesson:()=>isCase(index)?casePage(mod(index)):lesson(index),videos:videos,words:dictionaryPage,watch:()=>watch(index),lab:caseList,case:()=>casePage(Math.min(index,11)),logs:logPage,tools:toolsPage,notes:notesPage,cards:cardsPage,interview:interviewPage,jobs:jobsPage};
  if(!Object.hasOwn(pages,route))route='home';
  $('view').innerHTML=pages[route]();window.scrollTo(0,0);
  if(route==='logs')run();
  if(route==='tools')calc();

  if(route==='path'&&n!==undefined)setTimeout(()=>$('week'+Math.min(index,state.pace-1))?.scrollIntoView({block:'start'}),20);
  if(!storage)save()
}
const planButton=()=>btn(state.pace+'-week plan '+icon('down'),'settings()','calendar');
function dashDay(d,i){
 const u=d.find(u=>!state.done[u])??d[0],complete=d.every(u=>state.done[u]),cs=isCase(u),on=d.includes(current)&&!complete;
 const desc=d.length===2?unitName(d.find(v=>v!==u)):cs?'Case lab • '+cases[mod(u)].type:modules[mod(u)][0];
 return btn('<span class="d">Day '+pad(i+1)+'</span>'+tile(complete?'check':cs?'lab':mod(u)===0?unitIcons[u%7]:modules[mod(u)][1],complete?0:i)+'<span class="fill"><span class="ititle">'+unitName(u)+'</span><small>'+(d.length>1?(complete?'Also completed • ':state.done[d[0]]?'Completed • ':'Then · '):'')+desc+'</small></span>'+(complete?tag('Done'):on?tag('Today'):cs?tag('Case lab','neutral'):'')+icon('chev'),"go('"+toUnit(u)+"')",'','item weekrow '+(on?'current':''))
}
function shortcut(r,t,d,i,n){return goBtn(tile(i,n)+'<span class="fill"><strong>'+t+'</strong><small>'+d+'</small></span>'+icon('chev'),r,'','item')}
function dashboard(){
 let m=mod(current),finished=totals===84,count=doneCount(days),percent=Math.round(totals/84*100),l=units.filter(u=>!isCase(u)&&state.done[u]).length,cs=isCase(current);
 let desc=current===0?'Learn the difference between the parts you can touch and the apps you use.':cs?simpleCases[m][1]:guideRows[lessonNo(current)].story.split('. ')[0].replace(/\.$/,'')+'.';
 let clip=cs?simpleCases[m][0]:guideRows[lessonNo(current)].vid;
 return head(finished?'Course complete, Maczz':'Welcome, Maczz',finished?'Revisit a case or practice a handover.':'Week '+(week+1)+' of '+state.pace+' &nbsp;·&nbsp; Day '+(day+1)+' of '+days.length,planButton())+
 '<div class="grid"><section class="box hero"><img class="art" src="workstation.webp" alt=""><div class="herocopy"><div class="eyebrow">'+icon(cs?'lab':'book')+(finished?'Mock shift':cs?'Today’s case':'Today’s lesson')+'</div><h2>'+unitName(current)+'</h2><p>'+desc+'</p><div class="wrap">'+goBtn(finished?'Review case':cs?'Open case':state.checks[current]?'Resume lesson':'Start lesson',toUnit(current),'play','action')+linkVideo(clip,'YouTube','ghost')+'</div></div></section>'+
 '<section class="box progress"><h2>Course progress</h2><div class="prog-body"><div class="ring"><svg aria-hidden="true" viewBox="0 0 100 100"><circle cx="50" cy="50" r="43" fill="none" stroke="#273649" stroke-width="9"/><circle cx="50" cy="50" r="43" fill="none" stroke="#54e4c2" stroke-width="9" stroke-dasharray="'+(270.18*totals/84)+' 271" stroke-linecap="round"/></svg><b>'+percent+'%</b></div><div><div class="metric">'+count+' <span class="muted">/ '+days.length+'</span></div><small>Days completed</small></div></div><div class="statgrid"><div><div class="row">'+iconColor('book',1)+'<strong>'+l+' <span class="muted">/ 72</span></strong></div><small>Lessons</small></div><div><div class="row">'+iconColor('lab',2)+'<strong>'+(totals-l)+' <span class="muted">/ 12</span></strong></div><small>Cases solved</small></div></div></section></div>'+
 '<div class="grid space"><section class="box timeline"><div class="boxhead spread"><h2>This week</h2>'+goBtn('View full path','path/'+week,'','ghost')+'</div><div class="boxlist">'+days.slice(week*7,week*7+7).map((d,i)=>dashDay(d,week*7+i)).join('')+'</div></section>'+
 '<div class="column"><section class="box pad quick"><h2>Quick practice</h2>'+btn(tile('terminal',1)+'<span class="fill"><strong>Windows command lab</strong><small>Practice seven tasks</small></span>'+icon('chev'),'terminalLab()','','item')+shortcut('lab','Case lab','Check practice warnings','lab',2)+shortcut('logs','Log explorer','Find answers in sample logs','logs',0)+shortcut('cards','Flashcards','Test what you remember','cards',3)+shortcut('interview','Mock interview','Practice a timed answer','interview',6)+'</section>'+
 (current===0?block('What does SOC mean?', '<p>SOC means Security Operations Centre. It’s a team that checks security warnings. If someone signs in to your account while you’re asleep, an analyst finds out what happened.</p>'+btn('Watch the SOC introduction','showIntro()','film','ghost'),'focuspanel'):'<section class="box pad stack focuspanel"><div class="eyebrow">'+icon('brief')+'Career task</div><p>'+modules[m][3]+'</p>'+goBtn('Open job tracker','jobs','','ghost')+'</section>')+'</div></div>'
}
function iconColor(i,n){return '<span style="color:'+colors[n]+'">'+icon(i)+'</span>'}
function learning(){
 let sel=location.hash.includes('/')?Math.min(index,state.pace-1):week;
 return head('Learning path',days.length+' study days  ·  72 lessons  ·  12 case investigations',planButton())+'<div class="stack">'+Array.from({length:state.pace},(_,w)=>{
 const local=days.slice(w*7,w*7+7);return '<details id="week'+w+'" class="box" '+(w===sel?'open':'')+'><summary class="weekheader"><span class="tile" style="--col:'+colors[w]+'">'+pad(w+1)+'</span><div class="fill"><small>Week '+(w+1)+' &nbsp;·&nbsp; Days '+(w*7+1)+'–'+(w*7+7)+'</small><h3>'+wkName(w)+'</h3></div>'+tag(doneCount(local)+' / 7 days','neutral')+icon('down')+'</summary><div class="boxlist">'+local.map((d,i)=>'<div class="taskday"><span class="num">Day '+pad(w*7+i+1)+'</span><div class="fill">'+d.map(u=>goBtn(tile(isCase(u)?'lab':modules[mod(u)][1],isCase(u)?2:mod(u))+'<span class="fill"><strong>'+unitName(u)+'</strong><small>'+(isCase(u)?'Case '+pad(mod(u)+1):modules[mod(u)][0])+'</small></span>'+doneU(u)+icon('chev'),toUnit(u),'','item')).join('')+'</div></div>').join('')+'</div></details>'}).join('')+'</div>'
}
function topUnit(u){let d=dOf(u);return '<div class="topline">'+goBtn('Learning path','path/'+Math.floor(d/7),'path','ghost')+icon('chev')+'<span class="small">Week '+(Math.floor(d/7)+1)+' &nbsp;·&nbsp; Day '+(d+1)+'</span>'+doneU(u)+'</div>'}
function noteField(u){return '<label>Analyst notes<textarea placeholder="What did you observe? What would you check next?" oninput="state.notes['+u+']=this.value;save()">'+esc(state.notes[u])+'</textarea></label><small>Saved in this browser. Use fictional or redacted details.</small>'}
function choices(u){let a=easyQuiz(u),picked=state.prep['easy'+u];let ids=[[7,6,8],[8,7,6],[6,8,7],[7,8,6],[6,7,8],[8,6,7]][(u*5+mod(u)*3)%6];return '<h3>'+a[5]+'</h3>'+ids.map((ix,j)=>btn('<span class="num">'+('ABC'[j])+'</span>'+esc(a[ix]),'choose('+u+','+ix+')','','choice '+(ix===picked?(ix===6?'chosen':'wrong'):''),picked===6?'aria-disabled="true"':'')).join('')+(picked?'<div class="space">'+(picked===6?tip('<strong>Correct.</strong> '+esc(a[9])):tip('Try again. Read the short example above or use this hint. <details><summary>Show hint</summary>'+esc(a[9])+'</details>',true))+'</div>':'')}
function choose(u,i){if(state.prep['easy'+u]===6)return;state.prep['easy'+u]=i;state.answers[u]=i;if(i!==6)state.wrong[u]=true;save();$('quiz').innerHTML=choices(u);$('finish').innerHTML=finish(u)}
function finish(u){if(state.done[u])return nextBlock(u);let ok=state.checks[u]===3&&state.prep['easy'+u]===6;return '<div class="stack">'+(!ok?'<small>Tick both steps in Your turn and answer the question correctly to finish.</small>':'')+btn('Complete lesson','complete('+u+')','check','action',ok?'':'disabled')+'</div>'}
function nextBlock(u){let next=units.find(v=>v>u&&!state.done[v])??units.find(v=>!state.done[v]);return '<div class="stack">'+tag(icon('check')+' Completed')+'<div>'+(next!==undefined?goBtn('Next · '+unitName(next),toUnit(next),'book','action'):goBtn('Review job readiness','jobs','brief','action'))+'</div></div>'}
function complete(u){if(state.checks[u]!==3||state.prep['easy'+u]!==6)return;state.done[u]=true;save();calendar();$('finish').innerHTML=nextBlock(u);toast('Lesson complete')}
function toggleStep(u,i){state.checks[u]=(state.checks[u]||0)^(1<<i);if(state.checks[u]!==3)delete state.done[u];save();$('finish').innerHTML=finish(u)}
function resources(m){return docs[m].map(([n,url])=>external(n,'https://'+url)).join('')}
function fileLinks(){return '<div class="toolbox">'+[['shiftlab.pcap','Packet capture'],['events.csv','CSV events'],['events.json','JSON events'],['mail-headers.txt','Email headers']].map(([f,t])=>'<a class="btn" download href="data/'+f+'">'+icon('download')+t+'</a>').join('')+'</div>'}
function settings(){dialog('Study settings','<h3>Training pace</h3><p>Choose how to spread the same 72 lessons and 12 cases across your schedule. Completed work carries over.</p>'+[8,12].map(p=>btn('<span class="fill"><b>'+p+' weeks · '+(p*7)+' days</b><small>'+(p===8?'Intensive · One or two lessons, or a case, per day':'Extended · One lesson or case each day')+'</small></span>'+(p===state.pace?icon('check'):''),'state.pace='+p+';save();closeDialog();go("home")','','choice '+(p===state.pace?'chosen':''))).join('')+
 '<hr><h3>Progress backup</h3><p>Work is stored locally in this browser. Export a backup before clearing browser data or switching devices. It contains notes, drafts and job entries. Keep the file private.</p><div class="wrap">'+btn('Export backup','download("shiftlab-backup.json",JSON.stringify({format:1,state},null,2),"application/json")','download','action')+btn('Restore backup','$("restore").click()','folder')+'<input hidden id="restore" type="file" accept=".json,application/json" onchange="restore(this.files[0])"></div><div id="importStatus" role="status"></div>')}
let imported;
async function restore(f){if(!f)return;try{
 if(f.size>8000000)throw Error();let o=JSON.parse(await f.text());let s=o.state;if(o.format!==1||![8,12].includes(s.pace)||!Array.isArray(s.jobs))throw Error();
 const record=x=>x&&Object.getPrototypeOf(x)===Object.prototype;
 for(let k in empty())if(!['jobs','pace','last'].includes(k)&&!record(s[k]))throw Error();
 for(let [k,c] of Object.entries(s.cases)){if(!/^([0-9]|10|11)$/.test(k)||!record(c)||!Array.isArray(c.ids)||!c.ids.every(n=>Number.isInteger(n)&&n>=1&&n<=cases[k].rows.length)||!['answer','finding','decision','next'].every(a=>typeof c[a]==='string'))throw Error()}
 if(!s.jobs.every(j=>record(j)&&Object.values(j).every(v=>typeof v==='string'))||!Object.values(s.notes).every(x=>typeof x==='string'))throw Error();
 imported=s;$('importStatus').innerHTML='<p>This will replace the current browser’s progress with the selected backup.</p>'+btn('Confirm restore','state=imported;save();closeDialog();go("home");toast("Backup restored")','check','action')
 }catch{$('importStatus').innerHTML=tip('Please choose a valid Shiftlab JSON backup under 8 MB.',true)}}
function searchBox(){dialog('Search training','<input id="searchInput" type="search" placeholder="Try DNS, 4625 or phishing" aria-label="Search lessons and cases" oninput="findItems(this.value)"><div id="matchList"></div>');findItems('');$('searchInput').focus()}
function findItems(term){let s=term.trim().toLowerCase();const entries=[...nav.flatMap(g=>g[1].map(([r,t,i])=>[t,r,i,'Workspace',''])),...units.map(u=>[unitName(u),toUnit(u),isCase(u)?'lab':'book','Day '+(dOf(u)+1)+' · '+modules[mod(u)][0],isCase(u)?cases[mod(u)].brief:lessons[lessonNo(u)].slice(0,5).join(' ')]),...clipRows.map((v,i)=>[v.title,'watch/'+i,'film','YouTube · '+v.channel,v.channel])];
 let hits=entries.filter(e=>e.join(' ').toLowerCase().includes(s)).sort((a,b)=>Number(b[0].toLowerCase().includes(s))-Number(a[0].toLowerCase().includes(s)));
 $('matchList').innerHTML=hits.slice(0,20).map(([t,r,i,d])=>shortcut(r,t,d,i,0)).join('')||'<p>No match. Try a tool, protocol or event ID.</p>'}
const time=t=>Math.floor(t/60)+':'+pad(Math.floor(t%60));
function showIntro(){dialog('What is a SOC?',videoCard('soc')+'<p>Focus on one question. When a warning appears, what does an analyst check first?</p>'+goBtn('First lesson','lesson/0','book','action'))}
window.addEventListener('hashchange',render);
window.addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();searchBox()}if(e.key==='Escape')closeMenu()});
render()
