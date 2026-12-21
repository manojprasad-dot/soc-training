from struct import pack,unpack
import socket, pathlib
out=pathlib.Path('dist/data')
cap=open(out/'shiftlab.pcap','wb')
cap.write(pack('<IHHIIII',0xa1b2c3d4,2,4,0,0,65535,1))
client='10.0.0.8'
server='192.0.2.20'
resolver='10.0.0.53'
c=socket.inet_aton
def checksum(data):
    if len(data)%2: data+=bytes(1)
    tot=sum(unpack('!%dH'%(len(data)//2),data))
    while tot>>16: tot=(tot>>16)+(tot&65535)
    return (~tot)&65535
number=0
def frame(src,dst,body,proto):
    global number
    number+=1
    ip=pack('!BBHHHBBH4s4s',69,0,20+len(body),number,16384,64,proto,0,c(src),c(dst))
    ip=ip[:10]+pack('!H',checksum(ip))+ip[12:]
    dest=bytes.fromhex('020000000001')
    cmac=bytes.fromhex('020000000008')
    if src==resolver or dst==resolver: dest=bytes.fromhex('020000000035')
    record=(dest+cmac if src==client else cmac+dest)+bytes.fromhex('0800')+ip+body
    record=record.ljust(60,b'\0')
    cap.write(pack('<IIII',1794301260,number*50000,len(record),len(record))+record)
def dns(name,ident,ip=None):
    question=b''.join(bytes([len(n)])+n.encode() for n in name.split('.'))+b'\0\0\1\0\1'
    for reply in (0,1):
        msg=pack('!6H',ident,256 if not reply else (0x8180 if ip else 0x8183),1,int(bool(ip) and reply),0,0)+question
        if reply and ip:msg+=pack('!HHHIH4s',0xc00c,1,1,60,4,c(ip))
        src,dst=(resolver,client) if reply else (client,resolver)
        sport,dport=(53,51000+ident) if reply else (51000+ident,53)
        udp=pack('!4H',sport,dport,8+len(msg),0)+msg
        frame(src,dst,udp,17)
def tcp(reply,seq,ack,flags,data=b''):
    src,dst=(server,client) if reply else (client,server)
    segment=pack('!HHIIBBHHH',80 if reply else 51512,51512 if reply else 80,seq,ack,80,flags,65535,0,0)+data
    verify=checksum(c(src)+c(dst)+pack('!BBH',0,6,len(segment))+segment)
    frame(src,dst,segment[:16]+pack('!H',verify)+segment[18:],6)
dns('portal.example.test',101,server)
dns('ghost.example.test',102)
tcp(False,100,0,2)
tcp(True,800,101,18)
tcp(False,101,801,16)
req=b'GET /status HTTP/1.1\r\nHost: portal.example.test\r\nConnection: close\r\n\r\n'
res=b'HTTP/1.1 200 OK\r\nContent-Type: text/plain\r\nContent-Length: 2\r\nConnection: close\r\n\r\nOK'
tcp(False,101,801,24,req)
tcp(True,801,101+len(req),24,res)
a=101+len(req); b=801+len(res)
tcp(False,a,b,16)
tcp(True,b,a,17)
tcp(False,a,b+1,17)
tcp(True,b+1,a+1,16)
cap.close()
import json,csv,subprocess
rows=json.loads(subprocess.check_output(['node','-e',open('dist/cases.js').read()+'console.log(JSON.stringify(events))']))
with open(out/'events.csv','w',newline='') as f:
    w=csv.DictWriter(f,fieldnames=list(rows[0]))
    w.writeheader()
    w.writerows(rows)
(out/'events.json').write_text(json.dumps(rows,indent=2))
print(len(rows),'events')
for r in rows: assert len(r)==8
(out/'mail-headers.txt').write_text("""Received: from outbound.outside.example.org (192.0.2.10) by mx.example.test with ESMTP id M7
Authentication-Results: mx.example.test; spf=pass smtp.mailfrom=outside.example.org; dkim=none; dmarc=fail header.from=benefits.example.test
Return-Path: <dispatch@outside.example.org>
From: Payroll <pay@benefits.example.test>
To: Dev <dev@example.test>
Reply-To: inbox@outside.example.test
Subject: Payroll review needed
Message-ID: <training-7@benefits.example.test>
Date: Mon, 16 Nov 2026 10:01:00 +0000

Training message. Inert, fictional destination below.
hxxps://outside[.]example[.]test/review
""")
