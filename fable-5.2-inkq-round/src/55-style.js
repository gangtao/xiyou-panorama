// ============ 其它画风：剪纸 paper / 黏土定格 clay（?style=paper|clay） ============
if (STYLE !== 'ink') {
  const FS0 = postMat.fragmentShader, HEAD = FS0.slice(0, FS0.indexOf('void main(){'));
  const COMMON = `
float sat(vec3 c){float a=max(c.r,max(c.g,c.b)),b=min(c.r,min(c.g,c.b));return a-b;}
vec3 rgb2hsv(vec3 c){vec4 K=vec4(0.,-1./3.,2./3.,-1.);vec4 p=mix(vec4(c.bg,K.wz),vec4(c.gb,K.xy),step(c.b,c.g));vec4 q=mix(vec4(p.xyw,c.r),vec4(c.r,p.yzx),step(p.x,c.r));float d=q.x-min(q.w,q.y);float e=1.0e-10;return vec3(abs(q.z+(q.w-q.y)/(6.*d+e)),d/(q.x+e),q.x);}
vec3 hsv2rgb(vec3 c){vec3 p=abs(fract(c.xxx+vec3(0.,2./3.,1./3.))*6.-3.);return c.z*mix(vec3(1.),clamp(p-1.,0.,1.),c.y);}
`;
  const PAPER_MAIN = `
void main(){
 vec2 px=1./res;vec4 c0=texture2D(tC,vUv);float d0=texture2D(tD,vUv).x;float w0=W(d0);
 bool sky=d0>.9999995;vec3 P=wpos(vUv,d0);vec3 N=normalize(cross(dFdx(P),dFdy(P)));
 vec3 fib=texture2D(tP,gl_FragCoord.xy/(380.*pxs)).rgb;vec3 fib2=texture2D(tP,gl_FragCoord.xy/(90.*pxs)).rgb;
 vec3 BG=vec3(.93,.87,.74);
 // 纸层投影：朝光源反方向偏移，若那里的纸层更靠前，就落下一层影子
 float sh=0.;
 for(int i=1;i<=7;i++){vec2 o=vec2(-.62,.78)*float(i)*2.0*pxs*px;float w=W(texture2D(tD,vUv+o).x);sh+=step(w0*1.035+.0004,w)*(1.-float(i)/8.);}
 sh=clamp(sh/2.0,0.,1.);
 // 纸边：深度断层或类别变化处，靠前的一侧留一圈白边（剪刀剪开的毛边）
 float edge=0.;float a0=c0.a;
 for(int i=0;i<8;i++){float a=float(i)*.7853982;vec2 o=vec2(cos(a),sin(a))*px*1.6*pxs;float w=W(texture2D(tD,vUv+o).x);vec4 c=texture2D(tC,vUv+o);
  if(w<w0*.965-.0003)edge=1.;
  if(length(c.rgb-c0.rgb)>.35&&w<=w0*1.001)edge=max(edge,.6);}
 vec3 col;
 if(sky){col=BG*(.94+.10*fib.r);}
 else{
  vec3 c=pow(clamp(c0.rgb,0.,1.),vec3(1./2.2));
  vec3 h=rgb2hsv(c);
  float lv=h.z;
  h.y=clamp(h.y*2.0+.12,0.,.9);
  if(h.y<.2)h.y*=.6;
  h.z=lv<.22?.22:lv<.50?.50:lv<.74?.70:.88;   // 色纸只有几档深浅
  col=hsv2rgb(h);
  // 中国红：偏红的颜色往正红靠
  float red=smoothstep(.10,.0,min(h.x,1.-h.x))*step(.3,h.y);col=mix(col,vec3(.78,.12,.10)*(h.z+.15),red*.6);
  float isPk=step(.62,a0)*step(a0,.87);
  float wv=P.y*.16+sin(P.x*.09+P.z*.07)*.8+sin(P.z*.13+P.x*.05)*.35;float fw=fract(wv);
  float groove=smoothstep(.07,.035,min(fw,1.-fw))*isPk;

  col=mix(col,col*.5,groove);col=mix(col,vec3(.98,.95,.88),smoothstep(.10,.07,min(fw,1.-fw))*isPk*(1.-groove)*.7);
  col*=.88+.16*fib.r;col*=1.-.05*smoothstep(.55,.9,fib2.b);
  float dist=length(P-cam);float fog=smoothstep(cdist*1.15+40.,cdist*2.3+250.,dist)*.9;
  float bd=262.-length(P.xz)-texture2D(tP,P.xz*.004).g*22.;float bf=1.-smoothstep(2.,14.,bd);fog=max(fog,bf);
  col=mix(col,BG,fog);
  col=mix(col,col*.62,sh*(1.-fog));
  col=mix(col,vec3(.98,.95,.88),edge*.85*(1.-fog));
 }
 vec2 q=vUv-.5;col*=1.-.12*pow(length(q)*1.35,3.);
 gl_FragColor=vec4(col,1.);
}`;
  const CLAY_MAIN = `
void main(){
 vec2 px=1./res;vec4 c0=texture2D(tC,vUv);float d0=texture2D(tD,vUv).x;float w0=W(d0);float z0=1./w0;
 bool sky=d0>.9999995;vec3 P=wpos(vUv,d0);vec3 N=normalize(cross(dFdx(P),dFdy(P)));
 float fz=length(focus-cam);
 // 移轴：离焦点越远越糊，像在拍桌面上的小模型
 float coc=sky?1.:clamp(abs(z0-fz)/(fz*.55),0.,1.);
 coc=coc*coc*7.*pxs;
 vec3 acc=vec3(0.);float wsum=0.;
 for(int i=0;i<12;i++){float a=float(i)*2.3999632;float r=sqrt((float(i)+.5)/12.);vec2 o=vec2(cos(a),sin(a))*r*coc*px;
  vec4 c=texture2D(tC,vUv+o);float dz=texture2D(tD,vUv+o).x;float zz=1./W(dz);float cz=dz>.9999995?1.:clamp(abs(zz-fz)/(fz*.55),0.,1.);
  float wt=dz<d0-.00001?cz*cz:1.;acc+=c.rgb*wt;wsum+=wt;}
 vec3 base=acc/max(wsum,1e-4);
 // 环境光遮蔽：周围比自己靠前的越多越暗（缝隙、脚下）
 float ao=0.;
 for(int i=0;i<10;i++){float a=float(i)*2.3999632+.7;float r=(3.+float(i)*2.2)*pxs;vec2 o=vec2(cos(a),sin(a))*r*px;float w=W(texture2D(tD,vUv+o).x);ao+=smoothstep(0.,.06,(w-w0)/w0);}
 ao=1.-ao/10.*.75;
 vec3 col;
 if(sky){float g=vUv.y;col=mix(vec3(.86,.83,.78),vec3(.72,.80,.86),g);}
 else{
  col=pow(clamp(base,0.,1.),vec3(1./2.2));
  vec3 h=rgb2hsv(col);h.y=clamp(h.y*1.7+.08,0.,.92);h.z=pow(h.z,.92);col=hsv2rgb(h);
  vec3 fp=tri(P,N,.9);vec3 fp2=tri(P,N,.23);   // 指纹和压痕
  float rings=sin((fp.g*6.+fp2.r*3.)*6.2832*1.7);
  col*=.90+.12*rings*(1.-coc/(7.*pxs))+.12*(fp2.g-.5);
  float spec=pow(max(dot(N,normalize(normalize(vec3(-.42,1.,.58))+normalize(cam-P))),0.),18.);col+=vec3(1.,.97,.9)*spec*.10;
  col*=ao;
  col=mix(col,col*vec3(1.05,.98,.9),.5);
  float dist=length(P-cam);float fog=smoothstep(cdist*1.15+40.,cdist*2.3+250.,dist)*.85;
  float bd=262.-length(P.xz)-texture2D(tP,P.xz*.004).g*22.;float bf=1.-smoothstep(2.,24.,bd);
  col=mix(col,vec3(.80,.81,.80),fog);col=mix(col,mix(vec3(.86,.83,.78),vec3(.72,.80,.86),vUv.y),bf);
 }
 vec2 q=vUv-.5;col*=1.-.22*pow(length(q)*1.35,2.5);
 gl_FragColor=vec4(col,1.);
}`;
  postMat.fragmentShader = HEAD + COMMON + (STYLE === 'clay' ? CLAY_MAIN : PAPER_MAIN);
  postMat.needsUpdate = true;
  if (STYLE === 'clay') { renderer.shadowMap.type = THREE.PCFSoftShadowMap; sun.shadow.radius = 6; }
}
