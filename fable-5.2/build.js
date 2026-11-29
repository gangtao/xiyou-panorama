const fs=require('fs');const S=f=>fs.readFileSync(__dirname+'/src/'+f,'utf8');
const js=['core.js','engine.js','kit.js','cast.js','p1.js','p2.js','p3.js','p4.js','p9.js','ui.js'].filter(f=>fs.existsSync(__dirname+'/src/'+f)).map(S).join('\n');
try{new Function('THREE','document','window','devicePixelRatio','innerWidth','innerHeight','performance','requestAnimationFrame','addEventListener','localStorage',js);}catch(e){console.error('SYNTAX',e.message);process.exit(1);}
const mk=src=>S('head.html')+'<script src="'+src+'"></script>\n<script>\n'+js+'\n</script></body></html>\n';
fs.writeFileSync(__dirname+'/index.html',mk('https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js'));
fs.writeFileSync(__dirname+'/test.html',mk('three.min.js'));
console.log('built',fs.statSync(__dirname+'/index.html').size);
