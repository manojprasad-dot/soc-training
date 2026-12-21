
// Each record keeps a link to the corresponding study unit.
const extraWords=[
[1,'CPU (processor)','The part of the computer that carries out instructions. When you press a key, it helps the app show your letter.'],
[1,'RAM (memory)','Temporary working space for open apps. Your computer loses the contents of RAM when it loses power.'],
[1,'Disk or SSD','Storage that keeps saved files even after you shut down. SSD means solid-state drive.'],
[1,'Input','Something you give a computer, like a key press or a tap.'],
[1,'Data','Information, such as text, photos and numbers.'],
[1,'Cybersecurity','Protecting devices, accounts and information from harm or unwanted access.'],
[1,'Blue team','The people who protect an organisation’s systems and respond to attacks.'],
[1,'Reboot','Turn a device off and start it again. You might lose unsaved work.'],
[2,'Byte','A small unit for measuring data. Eight bits make one byte. A bit is a 0 or 1.'],
[3,'Kernel','The part of an operating system that manages memory, running programs and devices.'],
[4,'User','A person or account using a computer or app.'],
[5,'Command Prompt (CMD)','A Windows tool for typing text commands. In these lessons we also use PowerShell.'],
[6,'Local address','Your side of a connection. In a listening row, 0.0.0.0 means all local IPv4 addresses.'],
[6,'Foreign address','The other end of a connection. The word foreign does not mean another country.'],
[6,'Socket','One end of a network conversation, often described by an IP address and port.'],
[6,'0.0.0.0','In the local column of a listening row, the program waits on all local IPv4 addresses. Seeing this alone does not indicate an attack.'],
[7,'Client','A device or app asking a server for something. A browser asking for a web page is a client.'],
[7,'LAN','A local area network. Your home Wi-Fi and connected devices are an example.'],
[7,'WAN','A wide area network connects networks over larger distances, such as two offices in different cities.'],
[8,'ARP','A way to find the local MAC address linked to an IPv4 address on the same network.'],
[9,'Loopback','An address that points back to the same computer. 127.0.0.1 is one example.'],
[10,'CIDR','A way to write an address range using a slash and a number, like 10.0.0.0/24.'],
[10,'Broadcast','A message sent to every device in a local broadcast area.'],
[12,'Handshake','The opening exchange between devices before they start sending their main data.'],
[12,'ICMP','Messages used by network devices to report problems or check whether another device responds.'],
[13,'Cache','A saved result an app can use again instead of asking the same question immediately.'],
[14,'200 OK','A web response saying the request succeeded.'],
[14,'404','A web response saying the requested item could not be found.'],
[18,'Traffic','The data moving between devices.'],
[19,'Asset owner','The person or team responsible for an important device, service or piece of information.'],
[20,'Access','Permission or ability to use something, like a file or a website.'],
[20,'Credentials','Information used to sign in, such as a username and password. Keep real passwords private.'],
[21,'Encoding','Changing the way information is written so another tool can read it. Encoding alone does not keep a secret.'],
[22,'Virus','A type of harmful program that attaches to other files and can spread when they run.'],
[22,'Worm','Harmful software that can copy itself from one system to others.'],
[25,'Host','A device or system on a network. In the practice logs, this column tells you which system recorded an event.'],
[14,'403','A web response that means the server understood the request but refused to allow it.'],
[25,'4624','Windows Security event for a successful sign-in. Check the account and type to understand it.'],
[25,'4625','Windows Security event for a failed sign-in attempt. A simple typing error can cause it.'],
[25,'Logon type 10','A person signed in interactively from another computer, often using Remote Desktop.'],
[26,'Group','A collection of accounts that can be given the same permissions together.'],
[27,'GUID','A long identifier used to tell one item apart from others, even when their names are the same.'],
[30,'Timestamp','The recorded date and time of an event. Check the time zone before comparing two records.'],
[31,'Benign','Harmless or expected in this situation, like an approved update.'],
[31,'Suspicious','Unusual enough to check. You still need evidence before saying anything bad happened.'],
[31,'Malicious','Intended to cause harm or get access without permission.'],
[31,'Severity','How serious a problem could be. Priority also considers how quickly you need to deal with it.'],
[32,'Dashboard','A screen showing useful information from several records in one place.'],
[32,'Ingestion','Getting records into a tool so you can search them.'],
[32,'Wazuh','A security platform that can collect activity from computers and warn analysts about possible problems.'],
[33,'Microsoft Sentinel','Microsoft’s cloud service for searching security records and investigating alerts.'],
[34,'Filter','A way to show only matching information. For example, show only failed sign-ins.'],
[35,'Precision','Of the alerts you raised, how many were right? Seven correct out of ten is 70%.'],
[35,'Recall','Of the real problems that happened, how many did the tool catch?'],
[36,'ITSM','A way for an IT team to track requests, changes and problems using tickets.'],
[36,'Debrief','A short review of what happened, what you learned and what to do next.'],
[36,'Disposition','The decision about a case, like closing it or asking for more help.'],
[38,'Alignment','In email checks, whether a verified sender domain matches the visible sender domain closely enough under the mail policy.'],
[40,'Blocked','The tool refused that particular action. Other attempts need to be checked separately.'],
[43,'Device isolation','Limiting a device’s network access to prevent harm while specialists investigate.'],
[46,'Botnet','A group of devices secretly controlled together by someone else.'],
[48,'MB','Megabyte, a unit for the amount of data stored or sent.'],
[49,'Virtual machine (VM)','A computer created by software inside a physical computer. It can run its own operating system.'],
[50,'Identity provider','A service that checks who you are when you sign in to other apps.'],
[53,'Audit log','A record of actions, often showing who did what, when and whether it worked.'],
[54,'Kubernetes','Software that keeps groups of containerised apps running and replaces stopped copies when needed.'],
[56,'Runbook','Your team’s instructions for carrying out a particular task safely.'],
[57,'Integrity check','A way to check that data stayed the same, such as comparing the hashes of a file and its copy.'],
[61,'Enrichment','Adding useful context to an alert, like the owner of a laptop or the age of a report.'],
[63,'Signature','In a detection tool, a known pattern it looks for in data. A digital signature on a file has a different meaning.'],
[64,'JSON','A text format that labels values. For example, {"User":"Mira"} tells you the user is Mira.'],
[64,'Regex','A way to describe a text pattern, such as four digits in a row.'],
[70,'Sanitised report','A report with sensitive details removed, such as real user names and private addresses.']
];
const extras={0:['inside','ram'],2:['process'],5:['port','listen'],16:['packet','filtering'],32:['count'],36:['phish'],62:['detect']};
const unitAt=n=>n+Math.floor(n/6);
const dictionary=new Map();
for(let [i,g] of guideRows.entries()) for(let [name,meaning] of g.words)dictionary.set(name,{name,meaning,u:unitAt(i)});
for(let [n,name,meaning] of extraWords)dictionary.set(name,{name,meaning,u:unitAt(n-1)});
const entriesAZ=Array.from(dictionary.values()).sort((a,b)=>a.name.localeCompare(b.name));
const simpleCases=[
['listen','A port is waiting for a connection. Find the program that owns it and check whether the IT team expects it.','Port','PID (process ID)','LISTENING'],
['dhcp','Two laptops used one IP address at different times. Find the laptop that held it when the warning happened.','Lease','IP address','Gateway'],
['http','Someone looked up a website. Check whether the request for the page actually went through.','DNS','Proxy','403'],
['ad','A new person was added to a group with special access. Check whether the change was allowed.','Group','Approval','Authorization'],
['signin','A login failed, then a login worked. Match the account and ask whether the owner recognises the successful login.','4624','4625','Logon type 10'],
['false','An automatic service kept failing to sign in. Compare the times with planned work by the IT team.','Service','False positive','Log'],
['trace','A suspicious email arrived. Find out who received it, who visited the site and who says they entered a password.','Phishing','Recipient','Disclosure'],
['hunt','An app connects about once a minute. Compare the app with the list of approved programs.','Beaconing','Baseline','Updater'],
['auth','An app got permission to read someone’s email. Check which sign-in led to the change and whether it was expected.','Consent','Session ID','MFA'],
['ransom','Staff cannot open shared files. Find which laptop made the changes and describe the effect on work.','File share','Impact','Containment'],
['rule','A practice rule missed one of the changes it should catch. Compare the list of changes with the list of alerts.','False negative','Detection rule','Field'],
['ticket','Check a login and a file export. Find out what is confirmed, what was blocked and who should help next.','Evidence','Session ID','Escalate']
];
const termFocus=[
'What did you touch? What ran on the screen?',
'Find where the file is saved.',
'What does Windows do for an app?',
'Notice which apps are running. You do not need to stop anything.',
'Watch how a command gives an answer.',
'Compare the local and remote columns.'
];

termFocus.push(...`Which device sends your request to another network?
What is a MAC address used for on your Wi-Fi?
Which address can a website see when you use your home router?
Focus on the /24 example. Leave the other numbers for later.
Who gives a new device its network settings?
What can happen when a small piece of a message goes missing?
What does the computer look up when you type a website name?
Find the browser’s question and the server’s reply.
What gets protected while a page travels to your browser?
Listen for one example of traffic being allowed or blocked.
Find the row number and the two addresses on the packet list.
Which tool can warn you? Which one can also block?
Which of the three goals keeps your marks private?
Think about signing in with a password and a phone.
How would you check whether a file changed?
Pick one type of harmful software. What can it do?
What is the difference between a weakness and a threat?
Choose one action from the chart. You can skip the codes for now.
Where does Windows keep the records you can read?
How does grouping people make it easier to give permissions?
Follow one program starting. Skip the setup instructions for now.
Find the letters r, w and x. Say what each one allows.
Find one line with a time and an account name.
Focus on why a shared clock helps people in different places.
What does the analyst do when a warning arrives?
Why would a team bring several logs together?
Find the word “where”. What rows stay after that step?
Look for how the presenter narrows a list of results.
Can a warning appear when nobody did anything wrong?
Which facts would help a teammate continue the work?
Which details of the sender would you check?
Find the sender domain. Start with that one detail.
Which part tells you the name of the website?
What can this firewall do with a request?
Think about what the file could do if it ran.
Which user or website does the analyst check first?
Which details about a laptop could help explain an alert?
Look for one program starting another.
Find the two ends of a conversation.
What would make repeated traffic worth checking?
Think of how a support worker uses a computer from far away.
What kind of information should stay inside the company?
Think of an app you can use without installing it.
What details help a company check who is signing in?
Which permission does the app ask for?
What could you do to check who requested a payment?
Find who did something, what they tried and the result.
What is packed together so the program can run?
What should a team do after learning that something went wrong?
Which decision needs more information or permission?
How can you keep a record of who handled a file?
What might people lose access to?
Why should you test a backup before you need it?
Separate the time to get back online from the work you could lose.
How can a report from another team help with today’s warning?
What question starts the search?
What needs to happen for the rule to give a warning?
What changes when the presenter groups the rows?
Watch how the program reads one row at a time.
Which repeated job could a tool do for a person?
How does the analyst choose what to check first?
Follow one account through the sign-in records.
Look for the step that connects the email to the browser.
What example could you show from your own practice?
Notice how the speaker explains one example in order.
Pick one skill to demonstrate in a job application.`.split('\n'));
const caseSteps=[
 'Find 5040 in the Detail column. Follow the number after PID to the row that names the program. Look for a separate record saying what the IT team expected.',
 'Find 12:05 in the Time column. Look back to see when each laptop got the address and when it gave it up. Check whether we know which app made the connection.',
 'Find R17 and read what the proxy did. A name lookup and a request for a page are two separate steps. Check if any records are missing.',
 'Find the group that was changed. Compare its exact name with the approved work and what the person responsible said.',
 'Find a successful sign-in marked Type 10. Read the label after LogonId and check what the same account owner reported.',
 'Look at the User and Event columns together. Count failures for svc_sync. Check when the planned work started and who confirmed the service was working again.',
 'Find the browser visit made by a person. Compare the user name with each person’s report. An automatic safety check does not tell you what a person did.',
 'Compare the times of the repeated connections. Find the program label that repeats, then compare the program with the approved list.',
 'Find the line where the app received permission to read email. Follow its session label back to the matching sign-in. Check for confirmation from the user.',
 'Find the device that changed many file names. Check what the people trying to open those files reported.',
 'Make a list of changes that had no approval. Cross off each one that has an alert. Check which change is left.',
 'Find the successful export, then follow its session label to the sign-in. Check what the owner said and separate confirmed actions from blocked ones. Try the optional 20-minute timer.'
];
const simpleAsks=[
 'On the row with port 5040, what number comes after PID?',
 'Which laptop had 10.0.0.8 at 12:05 UTC?',
 'What three-digit reply did the proxy give for R17?',
 'What is the exact name of the group that gained a member?',
 'What LogonId is on the successful Type 10 sign-in?',
 'How many times did sign-in fail for svc_sync in this case?',
 'Which user says they typed in a password?',
 'Which program ID, called a GUID, appears on the repeated connections?',
 'Which session gave the app permission to read mail?',
 'Which computer changed many file names?',
 'What is the ID of the change that should have raised a warning but did not?',
 'Which disputed session ID appears on the successful export?'
];
