const verdicts=['Close as expected activity','Investigate further','Escalate to incident response'];
const cases=String.raw`
The unknown listener|Endpoint|A support ticket says port 5040 means somebody is controlling a laptop. Identify the owner of that listener and see whether the evidence supports the claim.|Which PID owns the listener on port 5040?|12332|0|1,3,5|Look for the local port in the socket list. Match its PID at the same time, then check whether this software is expected.|At 08:10 UTC on LAB1 the listener belongs to an approved inventory agent. The established browser row is separate. Close this alert as expected and retain the baseline. This does not establish that every connection on the host is safe.
08:10:00|LAB1|system|Local|Socket|TCP 0.0.0.0:5040 LISTENING PID 12332
08:10:00|LAB1|dev|192.0.2.8|Socket|TCP local port 51410 remote 443 ESTABLISHED PID 4412
08:10:01|LAB1|system|Local|Process|PID 12332 InventoryAgent.exe signed, running since 07:10
08:10:01|LAB1|dev|Local|Process|PID 4412 browser.exe
08:10:05|LAB1|it|Inventory|Baseline|Approved InventoryAgent version and hash confirmed. Expected listener TCP 5040.
08:10:09|LAB1|system|Local|Socket|TCP 127.0.0.1:9000 LISTENING PID 780

A shared address|Network|The gateway flagged an outbound flow at 12:05. Two laptops held the same internal address today. Identify the device and decide whether the flow is explained.|Which host held 10.0.0.8 at 12:05 UTC?|PC-B|1|3,4|Compare the lease end with the event, then check whether any process information is missing.|The fresh lease points to PC-B. Its mapped outbound connection was allowed, but the application and purpose remain unknown. Request endpoint history and proxy evidence for that minute before deciding.
08:00:00|PC-A|dev|10.0.0.8|Lease|DHCP lease granted until 11:55
11:55:00|PC-A|dev|10.0.0.8|Release|Lease released
12:00:00|PC-B|mira|10.0.0.8|Lease|DHCP lease granted until 15:00
12:05:00|GW1|unknown|10.0.0.8|Allow|TCP source port 51512 translated to 198.51.100.2:63001 for 192.0.2.20:443
12:05:02|PC-A|dev|10.0.0.9|Lease|DHCP lease granted
12:06:00|PC-B|mira|Sensor|Gap|Process data unavailable from 12:01 to 12:05

Did the browser get through?|Web|A DNS alert names a newly observed website. Establish what actually happened to the request. The rule calls for checking any unresolved user impact.|Which HTTP status did the proxy return for R17?|403|1|2,4|Find the proxy action linked to R17. Check whether coverage includes other possible sessions.|A DNS reply was followed by a proxy denial for R17. There is no successful transfer for this request. Resolve the endpoint gap and check alternate attempts before closing the broader alert.
09:01:02|PC2|sara|10.0.0.4|DNS|A portal.example.test
09:01:03|PC2|sara|10.0.0.53|Reply|portal.example.test returned 192.0.2.20
09:01:04|PC2|sara|10.0.0.4|Allow|Firewall permits connection to proxy
09:01:05|PC2|sara|Proxy|Deny|R17 portal.example.test HTTP 403 blocked by policy
09:01:11|PC2|sara|Proxy|Allow|R18 intranet.example.test HTTP 200
09:01:34|PC2|sara|Sensor|Gap|Endpoint monitoring missing for previous hour

A disputed group change|Access|An account has been added to a privileged group. The approved maintenance work is limited to printer support. Verify the new group and who authorized it.|Which privileged group received the new member?|FinanceAdmins|2|3,5|Compare the exact target group against the ticket and the change owner’s response.|At 13:03 UTC ops1 added temp7 to FinanceAdmins outside the authorized work. The owner disputes the change. Escalate for approved access review, session preservation and a search for subsequent use. No data loss is established.
13:00:00|DC1|ops1|ITSM|Change|CH-14 authorizes printer support group only
13:02:00|DC1|ops1|10.0.0.12|4728|Added temp7 to PrinterUsers
13:03:00|DC1|ops1|10.0.0.12|4728|Added temp7 to FinanceAdmins
13:04:00|DC1|ops1|10.0.0.12|Logoff|Session ended
13:06:00|DC1|lead|Callback|Verification|Change owner denies approval for FinanceAdmins
13:08:00|DC1|system|Audit|Coverage|Finance file-read audit still pending

After the failed logons|Windows|A sign-in alert fires on FIN4. Determine whether a remote interactive session succeeded and whether the account owner recognizes it.|What is the successful remote session’s LogonId?|0x91|2|4,6|Match the account, type 10 and success event. Confirm the session with a separate source.|After two failures, mira logged on remotely to FIN4 from 192.0.2.12 at 09:06 UTC. Mira disputes the session. Escalate urgently and request session activity and MFA evidence. The method of access remains uncertain.
09:02:00|FIN4|mira|192.0.2.12|4625|Type 10 failure
09:03:00|FIN4|mira|192.0.2.12|4625|Type 10 failure
09:04:00|FIN4|backup|10.0.0.5|4624|Type 3 success LogonId 0x50
09:06:00|FIN4|mira|192.0.2.12|4624|Type 10 success LogonId 0x91
09:06:25|FIN4|mira|Local|4688|Session 0x91 explorer.exe started
09:11:00|FIN4|mira|Callback|Verification|User denies any remote access today

The noisy service account|SIEM|A rule flags several failures by the same identity. Check the change record and the recovery evidence. Count failures for the service account only.|How many 4625 events involve svc_sync in this case?|3|0|1,7|Filter on both the event code and User. The other failure belongs to someone else. Compare the change and validation notes.|The three svc_sync failures coincide with approved maintenance. The expected service logon resumes and an independent owner confirms recovery with no unexpected access. Close as a benign positive, attaching the change ID.
02:00:00|APP3|ops|ITSM|Change|CH-51 approved service credential rotation from 02:00 to 02:10
02:01:00|APP3|svc_sync|10.0.0.20|4625|Service failure, old credential
02:02:00|APP3|svc_sync|10.0.0.20|4625|Service failure
02:02:30|APP3|dev|10.0.0.13|4625|Interactive sign-in failure
02:03:00|APP3|svc_sync|10.0.0.20|4625|Service failure
02:04:00|APP3|svc_sync|10.0.0.20|4624|Type 5 success from approved host
02:09:00|APP3|ops|ITSM|Verification|CH-51 confirmed by owner. Service healthy after stored credential updated. No unexpected sessions.

Payroll message|Email|An employee reports a suspicious payroll email. Separate the link scanner from actual user activity. Identify any direct report of disclosure.|Which user reports entering a password?|dev|2|4,6|Distinguish the automatic scanner identity from the browser user and the helpdesk caller.|The proxy ties a browser visit to dev and the user reports entering a password. Request immediate identity response under the playbook. Preserve the message and scope all recipients. A 200 response alone would not prove submission.
10:01:00|MX1|dev|Gateway|Mail|Message M7 Payroll from benefits.example.test DMARC fail delivered
10:01:02|MX1|scanner|Gateway|Visit|Automatic sandbox checks outside.example.test
10:02:00|MX1|amy|Gateway|Mail|M7 also delivered to amy
10:06:00|PC4|dev|Proxy|Visit|Browser request outside.example.test HTTP 200
10:07:00|PC2|amy|Helpdesk|Report|User reported message unopened
10:08:00|PC4|dev|Callback|Report|Employee reports entering their password on the linked page

A connection every minute|Endpoint|An alert flags possible beaconing. Compare the connecting process, timing, destination and the approved deployment baseline.|What is the recurring process GUID?|G7|0|1,6|Look for a stable identifier, then compare the package and schedule to the verified baseline.|Agent G7 contacted its documented update service about once per minute. Inventory verifies the signed package, service and schedule. Close as expected activity. Restrict any tuning to the verified context.
09:00:00|PC8|system|EDR|Process|Signed HealthAgent.exe GUID G7 package=A77
09:00:01|PC8|system|192.0.2.44|Connect|G7 updates.example.test TCP 443 bytes 220
09:01:02|PC8|system|192.0.2.44|Connect|G7 updates.example.test TCP 443 bytes 218
09:02:01|PC8|system|192.0.2.44|Connect|G7 updates.example.test TCP 443 bytes 224
09:03:01|PC8|system|192.0.2.44|Connect|G7 updates.example.test TCP 443 bytes 221
09:04:30|PC8|it|Inventory|Baseline|A77 hash and signature match. HealthAgent checks updates.example.test every minute on 50 managed hosts.

An unexpected app grant|Cloud|Two sign-ins appear far apart geographically. Determine which session needs attention based on changes made after the sign-in.|Which session granted Mail.Read?|S2|2|4,6|A change to delegated access is stronger evidence than a location label. Find the session and owner confirmation.|S2 granted an unapproved application email access. The account owner denies the action. Escalate for authorized grant and token response, then check mailbox and API activity. Reading messages remains unconfirmed.
10:01:00|Cloud|dev|192.0.2.4|SignIn|S1 managed device city A
10:04:00|Cloud|dev|198.51.100.9|SignIn|S2 unknown device city B
10:04:08|Cloud|dev|Identity|MFA|S2 satisfied by existing claim
10:05:00|Cloud|dev|Audit|Consent|S2 NotesPro Mail.Read permission granted
10:06:00|Cloud|dev|Network|Baseline|City B also hosts an approved VPN exit
10:08:00|Cloud|dev|Callback|Report|User denies consent and does not recognize NotesPro

Files suddenly unavailable|Response|A shared drive is failing during business hours. Identify the host associated with the changes. Decide how quickly an authorized responder should be involved.|Which workstation is the origin of the mass renames?|PC9|2|2,4|Compare the file server client field with the user impact reports. Distinguish the file server from the source workstation.|An account on PC9 made 900 rapid renames on FILE1 followed by staff access failures. Escalate suspected active impact immediately for authorized containment, scope and preservation. The exact cause and recovery point are unknown.
11:59:00|FILE1|backup|Backup|Health|Last restore validation date unknown
12:00:00|FILE1|nina|PC9|Rename|900 files renamed in 120 seconds from client PC9
12:01:00|FILE1|ops|ITSM|Change|No approved migration or bulk rename
12:02:10|FILE1|staff|Helpdesk|Outage|Multiple staff cannot open shared documents
12:02:25|PC9|nina|EDR|Alert|Unusual file modification rate, prevention unconfirmed
12:03:00|FILE1|staff|Helpdesk|Report|Other team shares under review

A rule that missed an event|Detection|A test compares a detection against known ground truth. Exclude authorized changes from the target. Find the missed unauthorized change. The exercise ran in an isolated test tenant.|Which unauthorized change ID failed to alert?|C4|1|4,6|Compare the audit list to the alert list. The missing item is a test failure, so consider which team should investigate.|C4 is an unalerted positive test. Document a detection gap for engineering, inspect the parser and retest all four scenarios. No real tenant was affected. Keep the ticket open until verified.
14:00:00|TEST|qa|Audit|Test|C1 unauthorized global group add
14:01:00|TEST|qa|Audit|Test|C2 approved group add
14:02:00|TEST|qa|Audit|Test|C3 unauthorized global group add
14:03:00|TEST|qa|Audit|Test|C4 unauthorized change via second log source
14:04:00|TEST|qa|SIEM|Health|Second source has unmapped member field
14:05:00|TEST|qa|SIEM|Result|Full alert list C1, C2 and C3 only

Final shift • finance alert|Capstone|You have 20 minutes. An executive needs an update on possible misuse of Finance access. Ignore unrelated noise. Identify the disputed session, actual business impact and what remains unconfirmed.|What is the disputed session ID attached to the successful export?|FX9|2|5,7|Follow a stable session across sign-in and business activity. Check what the user says and what the network record actually proves.|At 16:06 UTC FX9 exported 78 internal records after remote access on FIN7. The user disputes the session. Escalate urgently to response and the data owner. Request approved containment and preserve the audit trail. A blocked upload leaves external disclosure unconfirmed. Assign a named owner and next update.
16:00:00|TEST|qa|10.0.0.9|4625|Lab logon failure
16:01:00|FIN7|ana|192.0.2.70|4625|Remote login failed
16:01:30|FIN7|backup|10.0.0.6|4624|Approved service session BX3
16:02:00|FIN7|ana|192.0.2.70|4624|Type 10 success, correlated session FX9
16:06:00|FIN7|ana|ERP|Export|FX9 export completed 78 internal finance records
16:07:00|FIN7|ana|Proxy|Deny|FX9 external upload blocked, zero body bytes sent
16:09:00|FIN7|ana|Callback|Report|Employee denies remote login and export
16:10:00|FIN7|ops|ITSM|Status|No containment confirmation. Finance owner available.
`.trim().split(/\n\n/).map((block,i)=>{
const [header,...lines]=block.split('\n'),[title,type,brief,ask,answer,verdict,proof,hint,model]=header.split('|');
const rows=lines.map((ln,j)=>{let [time,Host,User,Source,Event,Detail]=ln.split('|');return {Case:String(i+1).padStart(2,'0'),ID:'E'+(j+1),Time:'2026-11-'+String(10+i).padStart(2,'0')+'T'+time+'Z',Host,User,Source,Event,Detail}});
return {title,type,brief,ask,answer,verdict:+verdict,proof:proof.split(',').map(Number),hint,model,rows};
});
const events=cases.flatMap(c=>c.rows);
