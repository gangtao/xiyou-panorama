import base64,subprocess,re,os
p=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','index.html');s=open(p,encoding='utf-8').read()
chars=set(c for c in s if ord(c)>127)|set(chr(i) for i in range(32,127))|set('，。、：；！？“”‘’（）《》·—…＋－⟲⟳')
open('/tmp/xyj-ink-chars.txt','w',encoding='utf-8').write(''.join(sorted(chars)))
subprocess.run(['pyftsubset',os.environ.get('FONT','LXGWWenKai-Regular.woff2'),'--text-file=/tmp/xyj-ink-chars.txt','--flavor=woff2','--output-file=/tmp/xyj-ink.woff2','--no-hinting'],check=True)
b=open('/tmp/xyj-ink.woff2','rb').read();print('font bytes',len(b))
face='@font-face{font-family:"LXGW WenKai";font-weight:400 900;font-display:swap;src:url(data:font/woff2;base64,'+base64.b64encode(b).decode()+') format("woff2")}\n'
s=s.replace('--kai:"Kaiti SC"','--kai:"LXGW WenKai","Kaiti SC"',1)
s=s.replace('<style>','<style>/* 霞鹜文楷 LXGW WenKai（SIL OFL 1.1），只嵌入本页用到的字 */\n'+face,1)
open(p,'w',encoding='utf-8').write(s);print('size',len(s))
