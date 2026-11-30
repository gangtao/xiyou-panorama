#!/usr/bin/env python3
import glob,subprocess,base64,os,sys
root=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))  # 输出到 src 的上一级
tpl=open(root+'/src/index.template.html',encoding='utf8').read()
js='\n'.join(open(f,encoding='utf8').read() for f in sorted(glob.glob(root+'/src/*.js')))
html=tpl.replace('/*__JS__*/',js)
chars=sorted(set(c for c in html if ord(c)>0x2000)|set(chr(i) for i in range(0x20,0x7f)))
open(root+'/chars.txt','w',encoding='utf8').write(''.join(chars))
FONT=os.environ.get('FONT','LXGWWenKai-Regular.woff2')  # 霞鹜文楷，github.com/lxgw/LXGWWenKai
subprocess.check_call(['pyftsubset',FONT,'--text-file='+root+'/chars.txt','--flavor=woff2','--output-file='+root+'/sub.woff2','--layout-features=*','--no-hinting'])
from fontTools.ttLib import TTFont
cm=TTFont(root+'/sub.woff2').getBestCmap()
miss=[c for c in chars if ord(c) not in cm and ord(c)>0x2000]
if miss: print('MISSING GLYPHS:',''.join(miss))
b64=base64.b64encode(open(root+'/sub.woff2','rb').read()).decode()
html=html.replace('/*__FONT__*/',b64)
open(root+'/index.html','w',encoding='utf8').write(html)
print('index.html',len(html)//1024,'KB; font',len(b64)//1024,'KB; chars',len(chars))
