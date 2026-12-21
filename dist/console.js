const terminalTasks=[
['Identify your account','Run whoami. Enter just the username after the backslash.','whoami','mira','This is the security context of the current terminal. Another process on this device may use a different account.'],
['Find the running editor','Use tasklist to find the process ID of notepad.exe.','tasklist','4420','A process is one running instance of a program. Multiple instances can have different IDs.'],
['Find the next hop','Use ipconfig /all. Enter the default gateway for this laptop.','ipconfig /all','10.0.0.1','The laptop sends traffic for destinations outside its subnet to this gateway unless a more specific route applies.'],
['Link an IP to a MAC','Run arp -a. Find the local link address associated with the default gateway.','arp -a','02-00-00-00-00-01','ARP maps local IPv4 neighbours to MAC addresses. This is the gateway’s MAC on this link.'],
['Investigate a connection','Use netstat -ano. Find the process ID with an established TCP session to port 443.','netstat -ano','4412','The remote port is 443. A listening socket has no connected peer in that row.'],
['Validate the process','Filter the process list by the connected PID. Enter the full image name including .exe.','tasklist /FI "PID eq 4412"','browser.exe','A browser connection is plausible. Check the full path, session time and destination before judging it.'],
['Read an event log','Read the sample System log in PowerShell. Which provider is listed next to the warning?','Get-WinEvent -LogName System -MaxEvents 3','Disk','A disk warning is an operational lead. It does not establish malicious activity.']
];
const processList=[['System','4'],['InventoryAgent.exe','12332'],['browser.exe','4412'],['notepad.exe','4420'],['explorer.exe','2108']];
const termOutput=[
'LAB\\mira',
'Image name                PID\n'+processList.map(([name,p])=>name.padEnd(23)+p.padStart(6)).join('\n'),
'Wireless LAN adapter Wi-Fi\n   Host Name . . . . . . . . LAB1\n   Physical Address. . . . . 02-00-00-00-00-08\n   DHCP Enabled. . . . . . . Yes\n   IPv4 Address. . . . . . . 10.0.0.8\n   Subnet Mask . . . . . . . 255.255.255.0\n   Default Gateway . . . . . 10.0.0.1\n   DNS Servers . . . . . . . 10.0.0.53',
'Interface 10.0.0.8\nInternet Address    Physical Address      Type\n10.0.0.1            02-00-00-00-00-01    dynamic\n10.0.0.53           02-00-00-00-00-35    dynamic',
'Proto  Local address      Foreign address      State          PID\nTCP    0.0.0.0:445        0.0.0.0:0            LISTENING      4\nTCP    0.0.0.0:5040       0.0.0.0:0            LISTENING      12332\nTCP    10.0.0.8:51410     192.0.2.8:443        ESTABLISHED    4412\nTCP    127.0.0.1:9000     0.0.0.0:0            LISTENING      780',
'Image name                PID\nbrowser.exe              4412',
'TimeCreated   Id      Level          ProviderName\n09:15:12      153     Warning        Disk\n09:14:08      7036    Information    Service Control Manager\n09:12:40      6005    Information    EventLog'
];
let cliId=0,ran=false;
function terminalLab(n=-1){
 if(n===-1){n=terminalTasks.findIndex((_,i)=>!state.prep['term'+i]);if(n<0)n=0}
 cliId=n;ran=false;let t=terminalTasks[n];
 dialog('Windows command lab','<small>Simulated Windows laptop · Commands use fixed practice data and never run on your machine.</small>'+
 '<select aria-label="Terminal exercise" onchange="terminalLab(+this.value)">'+terminalTasks.map(([q],i)=>'<option '+(i===n?'selected':'')+' value="'+i+'">'+pad(i+1)+' · '+q+(state.prep['term'+i]?' (done)':'')+'</option>').join('')+'</select>'+
 '<p>'+t[1]+'</p><div class="row"><button class="ghost" onclick="document.getElementById(\'cli\').value=terminalTasks[cliId][2];document.getElementById(\'cli\').focus()">'+icon('terminal')+' Insert command</button><code>'+esc(t[2])+'</code></div>'+
 '<form class="wrap" onsubmit="event.preventDefault();runTerminal()"><input class="fill mono" autocomplete="off" id="cli" aria-label="Windows command" placeholder="Enter a command" spellcheck="false"><button class="action">Run</button></form>'+
 '<pre id="output" aria-live="polite" style="min-height:90px;overflow:auto;white-space:pre">PS C:\\Lab&gt; _</pre>'+
 '<form class="stack" onsubmit="event.preventDefault();checkTerminal()"><label>Your finding<input id="resultCli" autocomplete="off" placeholder="Enter the value you found"></label><button class="btn">Check finding</button></form><div id="cliFeedback" aria-live="polite"></div>',true)
}
function runTerminal(){
 const command=$('cli').value.trim(),q=command.toLowerCase().replace(/\s+/g,' ').replaceAll("'",'"');let pos=terminalTasks.findIndex(t=>t[2].toLowerCase()===q);
 if(q==='ipconfig')pos=2;let answer=termOutput[pos],filter=q.match(/^tasklist \/fi "pid eq (\d+)"$/);
 if(filter){let r=processList.find(row=>row[1]===filter[1]);answer=r?'Image name                PID\n'+r[0].padEnd(23)+r[1].padStart(6):'No matching process in this snapshot.'}
 if(q==='help')answer=terminalTasks.map(t=>t[2]).join('\n');
 if(pos===cliId||cliId===5&&filter?.[1]==='4412')ran=true;
 $('output').textContent='PS C:\\Lab> '+command+'\n\n'+(answer||'This practice command is unavailable. Type help for the list or use Insert command.');
 $('cliFeedback').innerHTML=''
}
function checkTerminal(){let t=terminalTasks[cliId],v=$('resultCli').value.toLowerCase().trim().replaceAll(':','-');let ok=ran&&v===t[3];
 if(ok){state.prep['term'+cliId]=true;save()}
 $('cliFeedback').innerHTML=ok?tip('Correct. '+t[4])+'<div class="space">'+(cliId<6?btn('Next exercise','terminalLab('+(cliId+1)+')','terminal','action'):goBtn('Investigate Case 01','case/0','lab','action'))+'</div>':tip(ran?'Compare your answer with the requested row and column. Enter only the value.':'Run the command for this exercise first.',true);
 if(ok)$('cliFeedback').scrollIntoView({block:'nearest'})
}
