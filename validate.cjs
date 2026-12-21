const fs=require('fs'),vm=require('vm'),assert=require('assert');
const src=['course','cases','watch','easy','plain','resources','console','practice','learning','app'].map(s=>fs.readFileSync('dist/'+s+'.js','utf-8')).join('\n');
const nodes={},localStorage={getItem(){return null},setItem(){}};
const get=id=>nodes[id]??={classList:{add(){},toggle(){},remove(){}},addEventListener(){},style:{},showModal(){},focus(){},play(){return Promise.resolve()},scrollIntoView(){},close(){}};
let context={console,document:{getElementById:get,body:get('body')},window:{addEventListener(){},scrollTo(){}},location:{hash:'#home'},localStorage,assert,clearInterval(){},clearTimeout(){},setTimeout(){}};
vm.runInNewContext(src+`
assert.equal(lessons.length,72);assert(lessons.every(a=>a.length===10));assert.equal(events.length,75);assert.equal(guideRows.length,72);assert.equal(clipRows.length,81);assert.equal(termFocus.length,72);assert.equal(simpleAsks.length,12);assert.equal(caseSteps.length,12);for(const [k,desc,...words] of simpleCases){assert(clips[k]);for(const word of words)assert(dictionary.has(word),word)}
console.log(entriesAZ.length,'word definitions');
assert.equal(new Set(clipRows.map(v=>v.id)).size,65);
for(const [i,g] of guideRows.entries()){
 assert(clips[g.vid]);assert(g.story&&g.q&&g.tryIt&&g.why);assert.equal(new Set([g.right,g.wrong,g.other]).size,3);
 for(let [n,d] of g.words)assert(n&&d);
 assert(!isCase(unitAt(i))); assert.equal(lessonNo(unitAt(i)),i);assert(ytURL(g.vid).includes('www.youtube.com/watch?v='));
}
for(const c of clipRows){if(c.clip){const [min,sec]=c.clip.split('–')[0].split(':').map(Number);assert.equal(c.start,min*60+sec)}assert(c.id.match(/^[a-zA-Z0-9_-]{11}$/));assert(c.channel&&c.title);assert(!isCase(c.target))}
for (let i=0;i<7;i++){cliId=i;$('cli').value=terminalTasks[i][2];runTerminal();assert(ran)}

for(const pace of [8,12]){
state.pace=pace;calendar();assert.equal(units.length,84);assert.equal(days.length,pace*7);assert(days.every(d=>d.length===1||!d.some(isCase)));for(let u of units){
 location.hash='#'+toUnit(u);render();assert($('view').innerHTML.includes(unitName(u)),toUnit(u));
 assert($('view').innerHTML.includes('youtube.com/watch?v='));if(!isCase(u)){state.checks[u]=3;choose(u,6);complete(u)}else{let c=cases[mod(u)],d=draft(mod(u));d.decision=''+c.verdict;d.answer=c.answer;d.ids=c.proof;d.finding=d.next='This is a very long and good ticket.';gradeCase(mod(u))};assert(state.done[u]);}
 assert.equal(doneCount(days),days.length);assert.equal(totals,84);state=empty();
}
for(let r of ['home','path','videos','words','lab','logs','tools','notes','cards','interview','jobs','watch/1']){location.hash='#'+r;if(r==='tools'){$('addr').value='10.0.0.70';$('bits').value=26}render();console.log(r,$('view').innerHTML.length)}
for(const [,t,q] of challenges){let rs=execute(q,events);assert(rs.length,t);console.log(t,rs.length)}
assert.equal(execute('Events | where Event == "4625" | summarize count() by User',events).find(r=>r.User==='svc_sync').count,3);
assert.equal(execute('index=training Event="4625" | stats count by User',events).find(r=>r.User==='mira').count,2);
for(let i=0;i<clipRows.length;i++)assert(watch(i).includes('www.youtube.com/watch?v='))
assert(wordResults('ram').includes('Temporary working space'))
assert(wordResults('4625').includes('failed sign-in'))
assert(wordResults('DNS').includes('looks up'))
assert(videoRows('wireshark').includes('Chris Greer'))
console.log('Schedule, grading, routes, query tests passed')
`,context)
