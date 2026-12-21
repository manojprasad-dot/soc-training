const ytSymbol='<svg class="yticon" aria-hidden="true" viewBox="0 0 28 20"><rect x="0" y="1" width="28" height="18" rx="5.5" fill="#f73745"/><path d="M11 5.6 19 10l-8 4.4Z" fill="white"/></svg>';
const ytURL=k=>'https://www.youtube.com/watch?v='+clips[k].id+(clips[k].start?'&t='+clips[k].start+'s':'');
function linkVideo(k,label='Watch on YouTube',style='ytLink'){
 let v=clips[k];return '<a class="'+style+'" href="'+esc(ytURL(k))+'" rel="noopener noreferrer" target="_blank" aria-label="'+esc(label+' • '+v.title+' • opens YouTube in a new tab')+'">'+ytSymbol+label+'</a>'
}
function videoCard(k,small=false){
 let v=clips[k];
 return '<div class="watchcard '+(small?'compact':'')+'"><div class="fill"><div class="row"><b>'+esc(v.title)+'</b></div><small>'+esc(v.channel)+(v.clip?' &nbsp;·&nbsp; <span class="mint">'+(v.clip.includes('–')?'Watch ':'Start at ')+v.clip+'</span>':'')+'</small></div>'+linkVideo(k,small?'YouTube':'Watch on YouTube')+'</div>'
}
const expansions={'CPU (processor)':'Central processing unit','RAM (memory)':'Random access memory','PID (process ID)':'Process identifier','IP address':'Internet Protocol address','MAC address':'Media Access Control address','DHCP':'Dynamic Host Configuration Protocol','DNS':'Domain Name System','HTTP':'Hypertext Transfer Protocol','HTTPS':'Hypertext Transfer Protocol Secure','TLS':'Transport Layer Security','TCP':'Transmission Control Protocol','UDP':'User Datagram Protocol','MFA':'Multi-factor authentication','VPN':'Virtual private network','NAT':'Network address translation','VLAN':'Virtual local area network','IDS':'Intrusion detection system','IPS':'Intrusion prevention system','SSH':'Secure Shell','RDP':'Remote Desktop Protocol','SMB':'Server Message Block','SLA':'Service level agreement','SOC (Security Operations Centre)':'Security Operations Center','SOAR':'Security orchestration, automation and response','API':'Application programming interface','URL':'Uniform resource locator','AWS':'Amazon Web Services','SPF':'Sender Policy Framework','DKIM':'DomainKeys Identified Mail','DMARC':'Domain-based Message Authentication, Reporting and Conformance','RTO':'Recovery time objective','RPO':'Recovery point objective','SQL':'Structured Query Language','CSV':'Comma-separated values','PCAP':'Packet capture','SaaS':'Software as a service','ID':'Identifier','UID':'Unique identifier','EDR (Endpoint Detection and Response)':'Endpoint detection and response','Logon':'Login','ARP':'Address Resolution Protocol','CVE':'Common Vulnerabilities and Exposures','CVSS':'Common Vulnerability Scoring System','GUID':'Globally unique identifier','ICMP':'Internet Control Message Protocol','JSON':'JavaScript Object Notation','UTC':'Coordinated Universal Time','ITSM':'IT service management','L1 analyst':'Level 1 analyst','L2 analyst':'Level 2 analyst'};
function wordList(rows,links=false){
 return '<dl class="wordlist">'+rows.map(({name,meaning,u})=>'<div><dt>'+esc(name)+'</dt><dd>'+esc(meaning)+(links&&expansions[name]?'<small>'+esc(expansions[name])+'</small>':'')+(links?goBtn('See example · Day '+(dOf(u)+1),toUnit(u),'book','ghost'):'')+'</dd></div>').join('')+'</dl>'
}
function dictionaryPage(){
 return head('Word finder','Search a word or number for its meaning in easy English.')+'<div class="box pad stack"><input type="search" aria-label="Search technical words" placeholder="Try RAM, DNS, 4625 or phishing" id="lookupBox" oninput="showWords(this.value)">'+suggestions()+'<div id="wordResults">'+wordResults('')+'</div></div>'
}
function suggestions(){return '<div class="wrap">'+['SOC','RAM','IP address','MAC address','DNS','Log','SIEM','4625','Alert'].map(q=>btn(q,"$('lookupBox').value='"+q+"';showWords('"+q+"')",'','btn smallbtn')).join('')+'</div>'}
function wordResults(q){
 const norm=s=>s.toLowerCase().replace(/[^a-z0-9]+/g,' ').trim(),k=norm(q);
 let scored=entriesAZ.map(item=>{
 const n=norm(item.name),score=!k?0:n===k?5:n.startsWith(k+' ')?4:n.startsWith(k)?3:n.includes(k)||norm(expansions[item.name]||'').includes(k)?2:norm(item.meaning).includes(k)?1:0;return {item,score}
 }).filter(obj=>!k||obj.score).sort((a,b)=>b.score-a.score).map(o=>o.item);
 return !scored.length?tip('Try one word, such as login, file or port.'):('<small>'+scored.length+' '+(scored.length===1?'meaning':'meanings')+'</small>'+wordList(scored,true))
}
function showWords(q){$('wordResults').innerHTML=wordResults(q)}
function lookup(q=''){
 if(route==='words'&&!$('modal').open){$('lookupBox').value=q;showWords(q);$('lookupBox').focus();return}
 dialog('Word finder','<input type="search" aria-label="Search technical words" placeholder="Type a word or event number" id="lookupBox" value="'+esc(q)+'" oninput="showWords(this.value)">'+suggestions()+'<div id="wordResults">'+wordResults(q)+'</div>');$('lookupBox').focus()
}
function related(u){
 const n=lessonNo(u);
 if([2,4,5,7,8].includes(n)){
 const step={0:1,1:1,2:1,3:0,4:0,5:4,7:2,8:2,11:4,24:6}[n];
 return btn('Try in the practice terminal','terminalLab('+step+')','terminal')
 }
 if(n===9)return btn('Try the subnet calculator','subnetDialog()','network');
 if([12,13,16].includes(n))return btn('Open packet exercise','packetLab()','activity');
 if([31,32,33,63,64].includes(n))return btn('Open Log explorer','scope=-1;query="Events";go("logs")','logs');
 if([36,37].includes(n))return '<a class="btn" href="data/mail-headers.txt" target="_blank" rel="noopener">'+icon('mail')+' Read the practice email</a>';
 if(n===70)return goBtn('Interview prep','interview','interview');
 if(n===71)return goBtn('Job tracker','jobs','brief');
 return ''
}
function subnetDialog(){dialog('Subnet calculator','<div class="wrap"><label class="fill">IPv4 address<input id="addr" value="10.0.0.8" oninput="calc()"></label><label class="dock">Prefix<select id="bits" onchange="calc()">'+Array.from({length:33},(_,i)=>'<option value="'+i+'" '+(i===24?'selected':'')+'>/'+i+'</option>').join('')+'</select></label></div><div id="calcResult"></div>');calc()}
function taskLink(n){let m=Math.floor(n/6);return n===67?goBtn('Open Case 05','case/4','lab'):n===68?goBtn('Open Case 07','case/6','lab')+goBtn('Open Case 08','case/7','lab'):n===61?goBtn('Open Case 08','case/7','lab'):n===69?goBtn('Find reports','notes','note'):n===24?goBtn('Sample logins','case/4','lab'):''}
function easyQuiz(u){
 let g=guideRows[lessonNo(u)],a=lessons[lessonNo(u)];
 return [g.title,g.story,a[2],g.tryIt,'',g.q,g.right,g.wrong,g.other,g.why]
}
function deepPractice(u){
 let n=lessonNo(u),a=lessons[n],m=mod(u);
 return '<details class="box pad more"><summary>More practice · '+esc(a[0])+'</summary><div class="prose space"><p>'+esc(a[1])+'</p><pre>'+esc(a[2].replaceAll('\\n','\n'))+'</pre><ol><li>'+esc(a[3])+'</li><li>'+esc(a[4])+'</li></ol><div class="wrap">'+goBtn('Tool guides','tools','tools')+goBtn('Related case','case/'+m,'lab')+'</div>'+((extras[n]||[]).map(k=>videoCard(k,true)).join(''))+'<h3>One more question</h3><p>'+esc(a[5])+'</p><details><summary>Check my answer</summary><p>'+esc(a[6])+' · '+esc(a[9])+'</p></details><h3>Practice files</h3>'+fileLinks()+'<h3>Read more</h3>'+resources(m)+'</div></details>'
}
const classify=[['Laptop screen',0,'The screen is a physical part that shows information.'],['Notepad',1,'Notepad is an app that runs on the computer.'],['Windows',1,'Windows is software that manages the computer.'],['Mouse',0,'You can hold the mouse and click its buttons.']];
let drillNo=0;
function drill(){let r=classify[drillNo];if(!r)return tip('All four sorted. You can now tell the parts you can touch from the programs you use.')+btn('Practise again','drillNo=0;$("sorter").innerHTML=drill()','','ghost');
 return '<div class="spread"><span class="eyebrow">Try it here</span><small>'+(drillNo+1)+' of 4</small></div><h3>'+r[0]+'</h3><div id="sortPicks" class="wrap">'+btn('Hardware','sortPick(0)','cpu')+btn('Software','sortPick(1)','monitor')+'</div><div id="sortReply" aria-live="polite"></div>'}
function sortPick(i){let r=classify[drillNo],ok=r[1]===i;
 $('sortReply').innerHTML=tip((ok?'Correct. ':'Have another try. ')+r[2],!ok);
 if(ok)$('sortPicks').innerHTML=btn(drillNo===3?'Finish activity':'Next item','drillNo++;$("sorter").innerHTML=drill()','check','btn sel')
}
function dayOneExtra(){
 return '<details class="box pad more"><summary>What do CPU, RAM and storage mean?</summary><div class="space stack"><p>Imagine writing notes at a desk. You do the work, the desk holds your open pages, and a drawer keeps the pages you save.</p>'+wordList(extraWords.slice(0,3).map(([,name,meaning])=>({name,meaning})))+videoCard('inside')+'<p>Try this small model. Saving puts a copy in storage. Turning off the model clears only its temporary memory. Nothing happens to your real computer.</p><div class="ramdemo stack"><label>RAM · working copy<input id="mem" maxlength="60" placeholder="Type a short sentence" value="My first note"></label><div class="wrap">'+btn('Save a copy','saveCopy()','file')+btn('Power off model','powerOff()','bolt')+'</div><div><small>Storage · saved copy</small><b id="diskText">Nothing saved yet</b></div><div id="powerResult" aria-live="polite"></div></div></div></details>'
}
function saveCopy(){let value=$('mem').value.trim();if(!value){$('powerResult').textContent='Type something first.';return}$('diskText').textContent=value;$('diskText').dataset.saved='yes';$('powerResult').textContent='Saved. Edit your sentence without saving again. Then power off the model.'}
function powerOff(){$('mem').value='';$('powerResult').innerHTML=tip($('diskText').dataset.saved?'RAM cleared. The last saved version stayed in storage.':'RAM cleared. There was no saved copy. Type a note, save it and try again.')}
function lesson(u){
 let n=lessonNo(u),g=guideRows[n],mask=state.checks[u]||0,m=mod(u),keys=g.words.map(([name])=>dictionary.get(name));
 let self=n===0?'I can name one physical part and one app on my laptop.':'I can explain “'+g.words[0][0]+'” in my own words.';
 let action=[g.tryIt,self].map((s,j)=>'<label class="checkrow"><input type="checkbox" '+(mask&(1<<j)?'checked':'')+' onchange="toggleStep('+u+','+j+')"><span>'+esc(s)+'</span></label>').join('');
 drillNo=0;
 return topUnit(u)+head(esc(g.title),'Lesson '+(n+1)+' of 72 · Easy English',btn('Look up a word','lookup()','search'))+
 '<div class="split learnscreen"><div class="column mainlearn">'+
 block('Start here','<p class="story">'+esc(g.story)+'</p>'+videoCard(g.vid)+'<small>'+esc(termFocus[n])+' '+(clips[g.vid].clip.includes('–')?'Pause at '+clips[g.vid].clip.split('–')[1]+'. ':'')+'YouTube opens in a new tab.</small>','firstidea')+
 '<div class="mobilewords">'+block('Words for this lesson',wordList(keys))+'</div>'+
 (n===0?'<section id="sorter" class="box pad stack">'+drill()+'</section>':'')+
 block('Your turn',action+'<div class="wrap">'+(n===0?'':related(u))+taskLink(n)+'</div><details><summary>Add a note</summary><div class="space">'+noteField(u)+'</div></details>')+
 block('Quick check','<div id="quiz" aria-live="polite">'+choices(u)+'</div><div id="finish">'+finish(u)+'</div>')+
 (n===0?dayOneExtra():'')+deepPractice(u)+'</div>'+
 '<div class="column learnside"><div class="desktopwords">'+block('Words for this lesson',wordList(keys)+btn('Find another word','lookup()','book','ghost'))+'</div>'+
 (n===0?block('What is a SOC?','<p>A Security Operations Centre is a team that checks warnings about computers and accounts.</p><p>Imagine you get a login message while you are asleep. An analyst checks when it happened, on which device, and whether you recognise it.</p>'+videoCard('soc',true)):'')+
 '<details class="box pad more"><summary>Plan your study time</summary><div class="stack space"><p>'+(days[dOf(u)].length===2?'Start with one example. Today has two lessons. You can split your study time between them and take a break in the middle.':'Start with the example and the quick check. If you have three hours for study today, use the extra time to repeat the activity, make notes or try More practice.')+'</p><p>Take a break after each short task. If a word is confusing, use Word finder before continuing.</p><h3>Career task</h3><p>'+esc(modules[m][3])+'</p>'+goBtn('Job tracker','jobs','brief','ghost')+'</div></details></div></div>'
}
function casePrimer(i){
 const [vid,desc,...names]=simpleCases[i];
 return block('What to check','<p>'+esc(desc)+'</p><details '+(i===0?'open':'')+'><summary>Explain the words</summary><div class="space">'+wordList(names.map(n=>dictionary.get(n)))+btn('Look up a word','lookup()','search','ghost')+'</div></details>'+videoCard(vid))
}
const clipRows = Object.entries(clips).map(([k,v])=>{
 const idx=guideRows.findIndex((g,n)=>g.vid===k||extras[n]?.includes(k));const target=idx>=0?unitAt(idx):6;return {...v,k,target}
}).sort((a,b)=>a.target-b.target);
function videoRow(c){let v=clips[c.k];return '<div class="vidrow"><div class="fill"><small>Day '+(dOf(c.target)+1)+' · '+esc(v.channel)+'</small><h3>'+esc(c.title)+'</h3><div class="wrap">'+(v.clip?'<span class="timecode">'+v.clip+'</span>':'')+goBtn('Open lesson',toUnit(c.target),'book','ghost')+'</div></div><div class="vidbuttons">'+linkVideo(c.k,'Watch on YouTube')+'<label class="checkline"><input type="checkbox" onchange="state.videos[\'yt_'+c.k+'\']=this.checked;save()" '+(state.videos['yt_'+c.k]?'checked':'')+'> Watched</label></div></div>'}
function videoRows(q='',w=-1){
 let list=clipRows.filter(c=>(w<0||Math.floor(dOf(c.target)/7)===w)&&[c.title,c.channel,unitName(c.target),...guideRows[lessonNo(c.target)].words.map(w=>w[0])].join(' ').toLowerCase().includes(q.trim().toLowerCase()));
 return list.length?list.map(videoRow).join(''):tip('No videos matched. Try another word or choose all weeks.')
}
function filterVideos(){$('ytList').innerHTML=videoRows($('ytSearch').value,+$('ytWeek').value)}
function videos(){return head('YouTube lessons','Choose one topic. Where you see two times, pause at the second time.')+
 '<div class="column">'+block('Today’s topic',videoCard(isCase(current)?simpleCases[mod(current)][0]:guideRows[lessonNo(current)].vid)+'<small>Keep this tab open for your activity. YouTube opens separately. Choose the original English audio and use 0.75× speed if the speaker is fast.</small>')+
 '<section class="box pad stack"><div class="wrap"><input type="search" class="fill" aria-label="Find YouTube video" oninput="filterVideos()" placeholder="Find a topic or channel" id="ytSearch"><select class="weekfilter" id="ytWeek" aria-label="Choose a week" onchange="filterVideos()"><option value="-1">All weeks</option>'+Array.from({length:state.pace},(_,w)=>'<option value="'+w+'">Week '+(w+1)+'</option>').join('')+'</select></div><div id="ytList">'+videoRows()+'</div></section></div>'}
function watch(i){
 let v=clipRows[i]||clipRows[0];return '<div class="short column">'+goBtn('YouTube lessons','videos','videos','ghost')+block(esc(v.title),videoCard(v.k)+goBtn('Try this lesson',toUnit(v.target),'book','action'))+'</div>'
}
function help(){dialog('Start with one idea','<h3>What does an analyst do?</h3><p>Imagine your laptop shows a login you do not recognise. The analyst checks the time, the account and which computer was used. Then they decide if someone needs help.</p>'+videoCard('soc')+'<h3>How to use a lesson</h3><ol class="steps"><li>Read the short example and watch the linked YouTube section.</li><li>Check the meanings of new words. Use Word finder whenever you get stuck.</li><li>Try the activity, tick both boxes and answer one question. You can try again.</li></ol><p>Open More practice when you want the full technical steps. Settings lets you save a backup of your progress.</p>'+goBtn('Start learning',toUnit(current),'book','action'))}
