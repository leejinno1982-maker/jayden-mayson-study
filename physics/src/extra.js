// Physics only: moving pictures and the graph tool used inside chapters.
// The frame calls extra(L) after it shows a page; L is 'en' or 'ko'.
const extra=(()=>{
const UI={en:{uni:"Uniform motion",
  fall:"Free fall",
  vt:"Velocity",
  xt:"Position",
  time:"Time (s)",
  none:"none",
  s0:"The acceleration is zero. The velocity-time graph is a horizontal line and the position-time graph is a straight line.",
  s1:t=>`The velocity reached zero at ${t} s and the direction reversed. Area after that counts as negative, so displacement and distance traveled differ.`,
  s2:"Velocity and acceleration have the same sign, so the speed is increasing.",
  s3:"Velocity and acceleration have opposite signs, so the speed is decreasing."},
 ko:{uni:"등속 운동",
  fall:"자유 낙하",
  vt:"속도",
  xt:"위치",
  time:"시간(s)",
  none:"없음",
  s0:"가속도가 0이다. 속도-시간 그래프는 수평선이고 위치-시간 그래프는 직선이다.",
  s1:t=>`${t}초에 속도가 0이 되어 방향이 바뀌었다. 그 뒤의 넓이는 음으로 세므로 변위와 이동 거리가 달라진다.`,
  s2:"속도와 가속도의 부호가 같아 속력이 커지고 있다.",
  s3:"속도와 가속도의 부호가 달라 속력이 줄고 있다."}};
let L='en';const T=()=>UI[L];
function strobe(){document.querySelectorAll('svg.strobe').forEach(el=>{let s=`<g fill="#d5e2f0"><text x="0" y="28">${T().uni}</text><text x="0" y="135">${T().fall}</text></g><path d="M0 70H560" stroke="#ffffff55" stroke-width="2"/>`;
 for(let i=0;i<8;i++)s+=`<circle cx="${30+i*70}" cy="70" r="13" fill="#fff" opacity="${.35+i*.09}"/>`;
 for(let i=0;i<5;i++)s+=`<circle cx="150" cy="${128+i*i*15}" r="11" fill="#ff8a6b" opacity="${.4+i*.15}"/>`;
 [1,3,5,7].forEach((k,i)=>{const y1=128+i*i*15,y2=128+(i+1)*(i+1)*15;s+=`<path d="M190 ${y1}V${y2}M182 ${y1}h16M182 ${y2}h16" stroke="#fff" stroke-width="2"/><text x="210" y="${(y1+y2)/2+7}" fill="#fff">${k}</text>`});el.innerHTML=s})}
const f=(x,d=1)=>(Math.abs(x)<.05?0:x).toFixed(d).replace('-','−');
const nice=m=>{const p=10**Math.floor(Math.log10(m)),r=m/p;return (r<=1?1:r<=2?2:r<=5?5:10)*p};
function chart(el,fn,ym,t,title,unit,extra){const X=s=>60+s*55,Y=v=>165-v*(135/ym);let p='';
 for(let i=0;i<=80;i++)p+=(i?'L':'M')+X(i/10).toFixed(1)+' '+Y(fn(i/10)).toFixed(1);
 el.innerHTML=`<g stroke="var(--line)"><path d="M60 20V310M60 165H510" fill="none" stroke-width="2"/>${[-1,-.5,.5,1].map(k=>`<path d="M60 ${Y(k*ym)}H510" stroke-width="1" opacity=".45"/>`).join('')}</g>
 <g fill="var(--soft)" style="font-size:18px">${[-1,1].map(k=>`<text x="52" y="${Y(k*ym)+6}" text-anchor="end">${f(k*ym,0)}</text>`).join('')}<text x="52" y="171" text-anchor="end">0</text>${[2,4,6,8].map(s=>`<text x="${X(s)}" y="190" text-anchor="middle">${s}</text>`).join('')}<text x="510" y="212" text-anchor="end">${T().time}</text><text x="68" y="18">${title} (${unit})</text></g>
 ${extra(X,Y)}<path d="${p}" fill="none" stroke="var(--mark)" stroke-width="4" stroke-linejoin="round"/><circle cx="${X(t)}" cy="${Y(fn(t))}" r="8" fill="var(--red)"/>`}
function graph(){if(!$('vt'))return;
 const draw=()=>{const v0=+$('v0').value,a=+$('a').value,t=+$('t').value,v=s=>v0+a*s,x=s=>v0*s+a*s*s/2,ts=a&&-v0/a>0&&-v0/a<8?-v0/a:null;
 $('v0v').textContent=f(v0,0)+' m/s';$('av').textContent=f(a)+' m/s²';$('tv').textContent=t.toFixed(1)+' s';
 const turned=ts!==null&&ts<t,dist=turned?Math.abs(x(ts))+Math.abs(x(t)-x(ts)):Math.abs(x(t));
 $('o1').textContent=f(v(t))+' m/s';$('o2').textContent=f(x(t))+' m';$('o3').textContent=f(dist)+' m';$('o4').textContent=ts===null?T().none:ts.toFixed(1)+' s';
 $('say').textContent=!a?T().s0:turned?T().s1(ts.toFixed(1)):v(t)*a>0||!v(t)?T().s2:T().s3;
 const vm=nice(Math.max(Math.abs(v0),Math.abs(v(8)),5)),xm=nice(Math.max(Math.abs(x(8)),ts===null?0:Math.abs(x(ts)),10));
 chart($('vt'),v,vm,t,T().vt,'m/s',(X,Y)=>{const tri=(s1,s2)=>`<path d="M${X(s1)} ${Y(0)}L${X(s1)} ${Y(v(s1))}L${X(s2)} ${Y(v(s2))}L${X(s2)} ${Y(0)}z" fill="${v((s1+s2)/2)>=0?'var(--mark)':'var(--red)'}" opacity=".3"/>`;return turned?tri(0,ts)+tri(ts,t):tri(0,t)});
 chart($('xt'),x,xm,t,T().xt,'m',(X,Y)=>{const k=v(t),d=1.2;return `<path d="M${X(t-d)} ${Y(x(t)-k*d)}L${X(t+d)} ${Y(x(t)+k*d)}" stroke="var(--red)" stroke-width="2.5"/>`})};
 ['v0','a','t'].forEach(i=>$(i).oninput=draw);draw()}

// Moving pictures. In a chapter write <div class="mo" data-mo="name"></div> followed by a caption.
// Each entry: d = length in seconds, h = height of the 600-wide drawing, f(t) = the drawing at time t.
// The numbers are the ones used in the chapter text, so a change there must be made here too.
const MU={en:{play:'Play',pause:'Pause',again:'Play again',pe:'potential energy',ke:'kinetic energy',mom:'momentum',rest:'at rest'},
 ko:{play:'재생',pause:'멈춤',again:'다시 보기',pe:'위치 에너지',ke:'운동 에너지',mom:'운동량',rest:'정지'}};
const M=()=>MU[L];
const ar=(x1,y1,x2,y2,c='var(--red)')=>{const d=Math.hypot(x2-x1,y2-y1);if(d<6)return'';const ux=(x2-x1)/d,uy=(y2-y1)/d,bx=x2-ux*10,by=y2-uy*10;
 return `<path d="M${x1} ${y1}L${bx} ${by}" stroke="${c}" stroke-width="4"/><path d="M${x2} ${y2}L${bx-uy*6} ${by+ux*6}L${bx+uy*6} ${by-ux*6}z" fill="${c}"/>`};
const tx=(x,y,s,a='middle',c='currentColor')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}">${s}</text>`;
const nn=(x,d=1)=>(Math.abs(x)<.05?0:x).toFixed(d).replace('-','−');
const box=(x,y,w,h,s)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="var(--bg)" stroke="var(--mark)" stroke-width="3"/>`+tx(x+w/2,y+h/2+6,s);
const ball=(x,y,r,s)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="var(--bg)" stroke="var(--mark)" stroke-width="3"/>`+tx(x,y+6,s);
const clock=t=>tx(585,24,'t = '+nn(t)+' s','end'),clockL=t=>tx(20,24,'t = '+nn(t)+' s','start');
const bar=(x,v,k,name,unit='J',d=0)=>`<rect x="${x}" y="${270-v*k}" width="70" height="${v*k}" fill="${name==M().pe?'var(--mark)':'var(--red)'}"/>`+tx(x+35,262-v*k,nn(v,d)+' '+unit)+tx(x+35,292,name);
const gasbox=(ox,W,n,sp,t,lab)=>{const H=170,w=W-14,h=H-14,fold=(u,m)=>{u=((u%(2*m))+2*m)%(2*m);return u>m?2*m-u:u};let hits=0,
  s=`<rect x="${ox}" y="50" width="${W}" height="${H}" fill="none" stroke="currentColor" stroke-width="3"/><path d="M${ox+W} 50V${50+H}" stroke="var(--red)" stroke-width="5"/>`;
 for(let i=0;i<n;i++){const a=i*2.399963+.7,vx=sp*Math.cos(a),vy=sp*Math.sin(a),u=((i*.754878+.13)%1)*w+vx*t,v=((i*.569840+.29)%1)*h+vy*t;
  hits+=vx>0?Math.floor((u+w)/(2*w)):Math.floor((w-u)/(2*w));
  s+=`<circle cx="${(ox+7+fold(u,w)).toFixed(1)}" cy="${(57+fold(v,h)).toFixed(1)}" r="6" fill="var(--mark)"/>`}
 return s+tx(ox+W/2,38,lab)+tx(ox+W/2,250,(L=='ko'?'오른쪽 벽에 부딪힌 횟수: ':'hits on the right wall: ')+hits)};
const MO={
 shadow:{d:8,h:310,f:t=>{const a=2*Math.PI*t/4,x=300+90*Math.cos(a),y=120-90*Math.sin(a);let p='M110 256';for(let i=0;i<20;i++)p+=`L${110+(x-22-110)*(i+.5)/20} ${256+(i%2?8:-8)}`;
  return clock(t)+`<circle cx="300" cy="120" r="90" fill="none" stroke="var(--line)" stroke-width="2"/><path d="M300 120L${x} ${y}" stroke="var(--line)" stroke-width="2"/><path d="M${x} ${y}V234" stroke="var(--red)" stroke-width="2" stroke-dasharray="5 5"/><circle cx="${x}" cy="${y}" r="9" fill="currentColor"/>`
   +`<path d="M110 226V280H500" fill="none" stroke="currentColor" stroke-width="3"/><path d="${p}L${x-22} 256" fill="none" stroke="currentColor" stroke-width="2"/><rect x="${x-22}" y="236" width="44" height="42" rx="4" fill="var(--bg)" stroke="var(--mark)" stroke-width="3"/><path d="M300 284v12" stroke="var(--line)" stroke-width="2"/>`}},
 floaters:{d:6,h:320,f:t=>{const ko=L=='ko',sink=Math.min(170,150*t*t/(1+1.2*t));
  const blk=(x,dep,n,pc)=>`<rect x="${x}" y="${130+dep-70}" width="70" height="70" rx="3" fill="var(--bg)" stroke="var(--mark)" stroke-width="3"/>`+tx(x+35,130+dep-32,pc)+tx(x+35,52,n);
  return `<rect x="40" y="130" width="520" height="170" fill="var(--mark)" opacity=".12"/><path d="M40 130H560" stroke="var(--mark)" stroke-width="2"/><path d="M40 300H560" stroke="currentColor" stroke-width="3"/>`
   +blk(100,42*(1-Math.exp(-1.2*t)*Math.cos(2*Math.PI*t/1.2)),ko?'나무':'wood',t>3.5?'60 %':'')
   +blk(265,64.4*(1-Math.exp(-2*t)*Math.cos(2*Math.PI*t/1.4)),ko?'얼음':'ice',t>3.5?'92 %':'')
   +blk(430,sink,ko?'철':'iron','')}},
 pipe:{d:6,h:220,f:t=>{const hh=x=>x<200?50:x<240?50-25*(x-200)/40:x<360?25:x<400?25+25*(x-360)/40:50,X=[20,200,240,360,400,580];
  let s=`<path d="M${X.map(x=>x+' '+(110-hh(x))).join('L')}" fill="none" stroke="currentColor" stroke-width="3"/><path d="M${X.map(x=>x+' '+(110+hh(x))).join('L')}" fill="none" stroke="currentColor" stroke-width="3"/>`;
  for(let k=0;k<24;k++){const a=(t+k*.4)%9.6,x=a<4?20+50*a:a<5.6?220+100*(a-4):380+50*(a-5.6);
   for(const j of[-.6,0,.6])s+=`<circle cx="${x.toFixed(1)}" cy="${(110+j*hh(x)).toFixed(1)}" r="4.5" fill="${k==0&&j==0?'var(--red)':'var(--mark)'}"/>`}
  return s+tx(110,40,'2 m/s')+tx(300,66,'4 m/s')+tx(490,40,'2 m/s')}},
 heatcurve:{d:12,h:330,f:t=>{const ko=L=='ko',E=3056*Math.min(1,t/11),P=[[0,-20],[42,0],[376,0],[796,100],[3056,100]],X=e=>70+e/3056*490,Y=T=>250-(T+20)*1.7;
  let T=100,st=ko?'물이 끓어 수증기가 된다':'water boils to steam';
  if(E<42){T=-20+E/42*20;st=ko?'얼음이 데워진다':'ice warms'}else if(E<376){T=0;st=ko?'얼음이 녹는다':'ice melts'}else if(E<796){T=(E-376)/420*100;st=ko?'물이 데워진다':'water warms'}
  return `<path d="M70 20V270H570" fill="none" stroke="currentColor" stroke-width="2"/><path d="M70 ${Y(0)}H570M70 ${Y(100)}H570" stroke="var(--line)" stroke-width="1.5" stroke-dasharray="5 5"/>`
   +`<path d="M${P.map(p=>X(p[0])+' '+Y(p[1])).join('L')}" fill="none" stroke="var(--mark)" stroke-width="3"/><circle cx="${X(E).toFixed(1)}" cy="${Y(T).toFixed(1)}" r="8" fill="var(--red)"/>`
   +tx(60,Y(0)+5,'0 °C','end')+tx(60,Y(100)+5,'100 °C','end')+tx(60,Y(-20)+5,'−20 °C','end')+tx(570,295,ko?'가한 에너지':'energy added','end')
   +tx(320,150,st,'middle','var(--red)')+tx(320,176,Math.round(E)+' kJ · '+Math.round(T)+' °C')}},
 rod:{d:10,h:240,f:t=>{const ko=L=='ko',erfc=z=>{const u=1/(1+.47047*z);return (.3480242*u-.0958798*u*u+.7478556*u*u*u)*Math.exp(-z*z)};
  let s=`<rect x="20" y="80" width="34" height="80" rx="4" fill="var(--red)"/>`+tx(37,184,ko?'뜨겁다':'hot')+tx(560,184,ko?'차갑다':'cold','end');
  for(let i=0;i<22;i++){const x=i/21,fr=t<.05?(i==0?1:0):erfc(x/(2*Math.sqrt(.02*t))),a=1.5+9*fr,px=78+i*22.5+a*Math.sin(17*t+i*2.1),py=120+a*Math.cos(13*t+i*3.7);
   s+=`<circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="8" fill="var(--mark)"/><circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="8" fill="var(--red)" opacity="${fr.toFixed(2)}"/>`}
  return s+clock(t)}},
 gasvol:{d:10,h:300,f:t=>{const ko=L=='ko';return gasbox(40,240,20,90,t,ko?'부피 V':'volume V')+gasbox(370,120,20,90,t,ko?'부피 V ÷ 2':'volume V ÷ 2')}},
 gastemp:{d:10,h:300,f:t=>gasbox(50,200,16,55,t,'150 K')+gasbox(350,200,16,110,t,'600 K')},
 piston:{d:9,h:320,f:t=>{const ko=L=='ko',k=Math.max(0,Math.min(1,t/7)),y=200-k*90,B=(x,v,c,n)=>`<rect x="${x}" y="${270-v*.4}" width="64" height="${v*.4}" fill="${c}"/>`+tx(x+32,262-v*.4,nn(v,0)+' J')+tx(x+32,292,n);
  return `<path d="M60 40V270H200V40" fill="none" stroke="currentColor" stroke-width="3"/><rect x="63" y="${y}" width="134" height="${268-y}" fill="var(--red)" opacity="${(.1+.18*k).toFixed(2)}"/><rect x="63" y="${y-14}" width="134" height="14" fill="var(--mark)"/><rect x="105" y="${y-40}" width="50" height="26" fill="var(--bg)" stroke="var(--mark)" stroke-width="3"/>`
   +(k<1?ar(130,312,130,278)+tx(146,306,ko?'열':'heat','start','var(--red)'):'')
   +tx(130,246,nn(2+2*k)+' L')+tx(130,224,nn(300+300*k,0)+' K')+tx(210,y-2,'100 kPa','start')
   +B(300,500*k,'var(--red)',ko?'열 Q':'heat Q')+B(405,200*k,'var(--mark)',ko?'일 W':'work W')+B(510,300*k,'currentColor','ΔU')}},
 cycle:{d:12,h:320,f:t=>{const ko=L=='ko',X=v=>60+v*70,Y=p=>270-p*.7,q=Math.max(0,Math.min(3.999,t/3)),i=Math.floor(q),f=q-i,
   C=[[1,100],[1,300],[3,300],[3,100],[1,100]],v=C[i][0]+(C[i+1][0]-C[i][0])*f,p=C[i][1]+(C[i+1][1]-C[i][1])*f,
   S=ko?['1 부피 일정, 가열: 압력이 오른다','2 팽창: 기체가 피스톤을 민다 (일 600 J)','3 부피 일정, 냉각: 압력이 내린다','4 압축: 피스톤이 기체를 민다 (일 200 J)']:['1 heated at fixed volume: pressure rises','2 expands: the gas pushes the piston (600 J)','3 cooled at fixed volume: pressure falls','4 squeezed: the piston pushes the gas (200 J)'],px=360+v*60;
  return `<path d="M60 30V270H300" fill="none" stroke="currentColor" stroke-width="2"/><rect x="${X(1)}" y="${Y(300)}" width="${X(3)-X(1)}" height="${Y(100)-Y(300)}" fill="var(--mark)" opacity=".2" stroke="var(--mark)" stroke-width="3"/><circle cx="${X(v).toFixed(1)}" cy="${Y(p).toFixed(1)}" r="8" fill="var(--red)"/>`
   +tx(X(2),Y(200)+6,ko?'알짜 일 400 J':'net work 400 J')+tx(52,Y(100)+5,'100','end')+tx(52,Y(300)+5,'300','end')+tx(52,34,'kPa','end')+tx(X(1),290,'1 L')+tx(X(3),290,'3 L')
   +`<path d="M560 110H360V190H560" fill="none" stroke="currentColor" stroke-width="3"/><rect x="363" y="113" width="${(px-363).toFixed(1)}" height="74" fill="var(--red)" opacity="${(.08+p/1200).toFixed(2)}"/><rect x="${px.toFixed(1)}" y="113" width="12" height="74" fill="var(--mark)"/><path d="M${(px+12).toFixed(1)} 150H585" stroke="var(--mark)" stroke-width="5"/>`
   +tx(460,90,nn(v)+' L, '+nn(p,0)+' kPa')+tx(330,312,S[i])}},
 wavetr:{d:8,h:300,f:t=>{const ko=L=='ko';let s='';for(let i=0;i<40;i++){const x=40+i*13.4,p=2*Math.PI*(x/160-t/2),c=i==18?'var(--red)':'var(--mark)',r=i==18?8:5;
   s+=`<circle cx="${x.toFixed(1)}" cy="${(95-32*Math.sin(p)).toFixed(1)}" r="${r}" fill="${c}"/><circle cx="${(x+15*Math.sin(p)).toFixed(1)}" cy="225" r="${r}" fill="${c}"/>`}
  return s+tx(300,34,ko?'횡파: 점은 위아래로만 움직인다':'transverse: each dot only moves up and down')+tx(300,176,ko?'종파: 점은 앞뒤로만 움직인다':'longitudinal: each dot only moves to and fro')+ar(240,275,360,275)+tx(300,266,ko?'파동의 진행 방향':'the wave travels this way')}},
 standing:{d:9,h:320,f:t=>{const ko=L=='ko';return [[1,70,'330 Hz'],[2,160,'660 Hz'],[3,250,'990 Hz']].map(([n,y,l])=>{let p='';for(let i=0;i<=80;i++)p+=(i?'L':'M')+(60+i*5.5).toFixed(1)+' '+(y-30*Math.sin(n*Math.PI*i/80)*Math.cos(2*Math.PI*n*.4*t)).toFixed(1);
   let d='';for(let k=0;k<=n;k++)d+=`<circle cx="${60+k*440/n}" cy="${y}" r="5" fill="var(--red)"/>`;
   return `<path d="${p}" fill="none" stroke="var(--mark)" stroke-width="4"/>`+d+tx(30,y+6,''+n)+tx(514,y+6,l,'start')}).join('')+tx(300,308,ko?'빨간 점: 마디':'red dots: nodes','middle','var(--red)')}},
 doppler:{d:8,h:300,f:t=>{const ko=L=='ko',sx=150+40*t;let s='';for(let k=0;k*0.5<=t;k++){const r=120*(t-k*.5);if(r<520)s+=`<circle cx="${150+20*k}" cy="150" r="${r.toFixed(1)}" fill="none" stroke="var(--mark)" stroke-width="2.5"/>`}
  return s+`<circle cx="${sx.toFixed(1)}" cy="150" r="9" fill="var(--red)"/>`+ar(sx+14,150,sx+54,150)+`<rect x="0" y="262" width="600" height="38" fill="var(--bg)"/>`+tx(10,288,ko?'뒤: 낮은 소리':'behind: lower pitch','start')+tx(590,288,ko?'앞: 높은 소리':'ahead: higher pitch','end')}},
 induct:{d:8,h:300,f:t=>{const ko=L=='ko',k=Math.max(0,Math.min(1,t/5)),rx=20+k*150,sh=34*k*k;let s=`<rect x="${rx.toFixed(1)}" y="135" width="130" height="30" rx="6" fill="var(--mark)"/>`;
   for(let i=0;i<5;i++)s+=tx(rx+18+i*24,156,'−','middle','#fff');
   s+=`<circle cx="430" cy="150" r="80" fill="none" stroke="currentColor" stroke-width="3"/>`;
   for(let i=0;i<8;i++){const a=i*Math.PI/4+.39,x=430+52*Math.cos(a),y=150+52*Math.sin(a);s+=tx(x,y+6,'+','middle','var(--red)')+tx(Math.min(498,x+10+sh),y+6,'−','middle','var(--mark)')}
   return s+tx(300,40,ko?'금속 공의 전자가 먼 쪽으로 밀린다':'electrons in the ball are pushed to the far side')+tx(300,272,ko?'공 전체의 전하는 변하지 않는다':'the ball as a whole is still neutral')}},
 plates:{d:6,h:300,f:t=>{const ko=L=='ko',k=Math.max(0,t),d=Math.min(150,.5*34*k*k),v=d<150?34*k:0;let s=`<rect x="80" y="40" width="440" height="12" fill="var(--red)"/><rect x="80" y="248" width="440" height="12" fill="var(--mark)"/>`;
   for(let x=110;x<=490;x+=76)s+=`<path d="M${x} 60V240" stroke="var(--line)" stroke-width="2"/><path d="M${x-6} 228L${x} 240L${x+6} 228" fill="none" stroke="var(--line)" stroke-width="2"/>`;
   for(let x=100;x<=500;x+=50)s+=tx(x,32,'+','middle','var(--red)')+tx(x,282,'−','middle','var(--mark)');
   return s+`<circle cx="220" cy="${(72+d).toFixed(1)}" r="14" fill="var(--red)"/>`+tx(220,78+d,'+','middle','#fff')+(v?ar(244,72+d,244,72+d+v*.45):'')
    +`<circle cx="380" cy="${(228-d).toFixed(1)}" r="14" fill="var(--mark)"/>`+tx(380,234-d,'−','middle','#fff')+(v?ar(404,228-d,404,228-d-v*.45):'')+tx(548,156,'E','middle')}},
 vfall:{d:6,h:320,f:t=>{const ko=L=='ko',k=Math.max(0,Math.min(1,t/4)),sd=k*k,x=82+sd*262,B=(bx,v,c,n)=>`<rect x="${bx}" y="${260-v*1.6}" width="56" height="${v*1.6}" fill="${c}"/>`+tx(bx+28,252-v*1.6,nn(v,0)+' eV')+tx(bx+28,284,n);
   let s=`<rect x="50" y="50" width="14" height="200" fill="var(--red)"/><rect x="362" y="50" width="14" height="200" fill="var(--mark)"/>`;
   [[135,'75 V'],[213,'50 V'],[291,'25 V']].forEach(([lx,l])=>{s+=`<path d="M${lx} 56V244" stroke="var(--line)" stroke-width="2" stroke-dasharray="7 6"/>`+tx(lx,272,l)});
   return s+tx(57,272,'100 V')+tx(369,272,'0 V')+`<circle cx="${x.toFixed(1)}" cy="150" r="13" fill="var(--red)"/>`+tx(x,156,'+','middle','#fff')+(k>0&&k<1?ar(x+16,150,x+16+60*k,150):'')
    +B(430,100*(1-sd),'var(--mark)',ko?'위치 E':'potential')+B(520,100*sd,'var(--red)',ko?'운동 E':'kinetic')+tx(213,34,ko?'양성자가 100 V에서 0 V로':'a proton falls from 100 V to 0 V')}},
 capch:{d:8,h:320,f:t=>{const ko=L=='ko',k=Math.max(0,Math.min(1,t/6)),n=Math.round(10*k),X=q=>290+q/.03*250,Y=v=>270-v/300*200;let s=`<rect x="70" y="70" width="12" height="170" fill="var(--red)"/><rect x="150" y="70" width="12" height="170" fill="var(--mark)"/>`;
   for(let i=0;i<n;i++)s+=tx(56,86+i*17,'+','middle','var(--red)')+tx(176,86+i*17,'−','middle','var(--mark)');
   return s+`<path d="M290 50V270H560" fill="none" stroke="currentColor" stroke-width="2"/><path d="M290 270L${X(.03*k).toFixed(1)} ${Y(300*k).toFixed(1)}V270Z" fill="var(--mark)" opacity=".25"/><path d="M290 270L${X(.03*k).toFixed(1)} ${Y(300*k).toFixed(1)}" stroke="var(--mark)" stroke-width="4"/><circle cx="${X(.03*k).toFixed(1)}" cy="${Y(300*k).toFixed(1)}" r="7" fill="var(--red)"/>`
    +tx(282,56,'300 V','end')+tx(540,292,'0.03 C')+tx(116,276,nn(300*k,0)+' V')+tx(116,300,(.03*k).toFixed(3)+' C')+tx(425,34,(ko?'저장된 에너지 ':'energy stored ')+nn(4.5*k*k)+' J')}},
 drift:{d:8,h:250,f:t=>{t=Math.max(0,t);const ko=L=='ko';let s=`<rect x="60" y="90" width="480" height="64" fill="var(--pale)" stroke="currentColor" stroke-width="2"/><path d="M300 78V166" stroke="currentColor" stroke-width="1.5" stroke-dasharray="6 5"/>`;
   for(let i=0;i<14;i++){const x=((80+i*34.3-12*t+6*Math.sin(t*9+i*2.3)-60)%480+480)%480+60,y=122+20*Math.sin(i*1.7)+4*Math.sin(t*11+i);s+=`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="8" fill="var(--mark)"/>`+tx(x,y+5,'−','middle','#fff')}
   return s+ar(240,64,360,64)+tx(300,50,ko?'전류 2 A':'current 2 A','middle','var(--red)')+ar(360,186,240,186,'var(--mark)')+tx(300,212,ko?'전자의 이동':'electrons drift','middle','var(--mark)')+tx(300,240,(ko?'점선을 지난 전하량 ':'charge past the dashed line ')+nn(2*t)+' C  ('+nn(t)+' s)')}},
 rc:{d:6,h:320,f:t=>{const ko=L=='ko',s=Math.max(0,Math.min(t,4.2)),V=u=>12*(1-Math.pow(.5,u/.7)),X=u=>110+u*100,Y=v=>270-v/12*200;let p='',g=`<path d="M110 50V270H550" fill="none" stroke="currentColor" stroke-width="2"/><path d="M110 70H550" stroke="var(--line)" stroke-width="2" stroke-dasharray="7 6"/>`+tx(102,76,'12 V','end')+tx(102,176,'6 V','end');
   for(let u=0;u<=s+1e-9;u+=.05)p+=(p?'L':'M')+X(u).toFixed(1)+' '+Y(V(u)).toFixed(1);
   for(let k=1;k<=6;k++){g+=`<path d="M${X(.7*k)} 270v6" stroke="currentColor" stroke-width="1.5"/>`+tx(X(.7*k),292,nn(.7*k)+' s');if(s>=.7*k)g+=`<path d="M${X(.7*k)} ${Y(V(.7*k)).toFixed(1)}V270" stroke="var(--line)" stroke-width="1.5" stroke-dasharray="4 5"/>`}
   return g+`<path d="${p}" fill="none" stroke="var(--mark)" stroke-width="4"/><circle cx="${X(s).toFixed(1)}" cy="${Y(V(s)).toFixed(1)}" r="7" fill="var(--red)"/>`+tx(330,34,(ko?'축전기 전압 ':'capacitor voltage ')+nn(V(s),2)+' V   '+(ko?'전류 ':'current ')+(1.2*Math.pow(.5,s/.7)).toFixed(2)+' mA')}},
 pend2:{d:8,h:320,f:t=>clock(t)+[[170,60,1,'0.25 m'],[420,240,2,'1 m']].map(([px,l,T,lab])=>{const a=Math.PI/9*Math.cos(2*Math.PI*t/T),x=px+l*Math.sin(a),y=30+l*Math.cos(a);
   return `<path d="M${px-50} 30H${px+50}" stroke="currentColor" stroke-width="3"/><path d="M${px} 30L${x} ${y}" stroke="currentColor" stroke-width="2"/><circle cx="${x}" cy="${y}" r="13" fill="var(--mark)"/>`+tx(px,306,lab+',  '+T+' s')}).join('')},
 cannon:{d:10,h:340,f:t=>{const R=90,cx=300,cy=185,r0=1.25,vc=Math.sqrt(1/r0),T=t*.95;
  return `<circle cx="${cx}" cy="${cy}" r="${R}" fill="var(--pale)" stroke="currentColor" stroke-width="3"/><path d="M${cx-7} ${cy-R}L${cx} ${cy-R*r0}L${cx+7} ${cy-R}" fill="currentColor"/>`
   +[[.6,'var(--line)'],[.85,'var(--mark)'],[1,'var(--red)']].map(([k,c])=>{let x=0,y=r0,vx=k*vc,vy=0,p=`M${cx} ${cy-R*r0}`,n=0;const dt=.004;
    while(n*dt<T){const r=Math.hypot(x,y);if(r<1)break;const g=-1/(r*r*r);vx+=g*x*dt;vy+=g*y*dt;x+=vx*dt;y+=vy*dt;n++;if(n%8==0)p+=`L${(cx+R*x).toFixed(1)} ${(cy-R*y).toFixed(1)}`}
    return `<path d="${p}" fill="none" stroke="${c}" stroke-width="3"/><circle cx="${cx+R*x}" cy="${cy-R*y}" r="6" fill="${c}"/>`}).join('')}},
 kepler:{d:8,h:330,f:t=>{const a=180,e=.6,b=144,cx=280,cy=172,fx=cx+a*e,P=m=>{let E=m;for(let i=0;i<30;i++)E-=(E-e*Math.sin(E)-m)/(1-e*Math.cos(E));return [cx+a*Math.cos(E),cy-b*Math.sin(E)]},k=Math.PI/6;
  let s='';for(let j=0;j<12;j+=2){let p=`M${fx} ${cy}`;for(let i=0;i<=16;i++){const q=P(k*(j-.5+i/16));p+=`L${q[0].toFixed(1)} ${q[1].toFixed(1)}`}s+=`<path d="${p}Z" fill="var(--mark)" opacity=".18"/>`}
  const q=P(2*Math.PI*t/8),r=Math.hypot(q[0]-fx,q[1]-cy)/a,v=Math.sqrt(2/r-1)/Math.sqrt(2/1.6-1);
  return s+`<ellipse cx="${cx}" cy="${cy}" rx="${a}" ry="${b}" fill="none" stroke="currentColor" stroke-width="2"/><path d="M${fx} ${cy}L${q[0]} ${q[1]}" stroke="var(--red)" stroke-width="2"/><circle cx="${fx}" cy="${cy}" r="12" fill="#e8a317"/><circle cx="${q[0]}" cy="${q[1]}" r="9" fill="var(--mark)"/>`
   +tx(20,24,(L=='en'?'speed: ':'속력: ')+nn(v)+(L=='en'?' × slowest':' × 가장 느릴 때'),'start')}},
 rollrace:{d:2.05,h:290,f:t=>clock(t)+[[3,'hoop','고리'],[4,'disc','원판'],[30/7,'ball','공']].map(([a,en,ko],i)=>{const x0=40+185*i,s=Math.min(10+20*a*t*t/2,190),x=x0+.8*s+7.2,y=70+.6*s-9.6,r=12,g=s/r*180/Math.PI;
   return `<path d="M${x0} 70V190H${x0+160}Z" fill="none" stroke="currentColor" stroke-width="3"/><g transform="translate(${x} ${y}) rotate(${g})"><circle r="${r}" fill="${i==0?'var(--bg)':i==1?'var(--pale)':'var(--mark)'}" stroke="var(--mark)" stroke-width="${i==0?5:3}"/><path d="M0 0H${r}" stroke="${i==2?'#fff':'var(--red)'}" stroke-width="3"/></g>`
    +tx(x0+80,225,L=='en'?en:ko)+tx(x0+80,255,nn(Math.min(a*t,Math.sqrt(18*a)))+' m/s')}).join('')},
 spinner:{d:8,h:300,f:t=>{const r=t<2?100:t<4?100-25*(t-2):50,turn=t<2?.25*t:t<4?.5+(1/(1-.25*(t-2))-1):1.5+(t-4),a=2*Math.PI*turn,c=Math.cos(a),q=Math.sin(a),n=.25*(100/r)**2;
  return clock(t)+`<path d="M${200-110*c} ${150+110*q}L${200+110*c} ${150-110*q}" stroke="currentColor" stroke-width="3"/><circle cx="200" cy="150" r="5" fill="var(--red)"/><circle cx="${200+r*c}" cy="${150-r*q}" r="16" fill="var(--mark)"/><circle cx="${200-r*c}" cy="${150+r*q}" r="16" fill="var(--mark)"/>`
   +tx(585,120,(L=='en'?'distance from centre: ':'중심에서의 거리: ')+nn(r/100,2)+' m','end')+tx(585,150,(L=='en'?'turns per second: ':'1초에 도는 횟수: ')+nn(n,2),'end')}},
 cars:{d:4.5,h:230,f:t=>{const a=50+25*4*t,b=50+25*t*t;
  return clock(t)+[[a,85,'4.0'],[b,195,nn(2*t)]].map(([x,y,v])=>`<path d="M20 ${y}H580" stroke="var(--line)" stroke-width="2"/>`+[0,5,10,15,20].map(k=>`<path d="M${50+25*k} ${y}v8" stroke="var(--line)" stroke-width="2"/>`+tx(50+25*k,y+26,k+' m')).join('')
   +`<rect x="${x-44}" y="${y-30}" width="44" height="24" rx="6" fill="var(--mark)"/>`+tx(x-22,y-40,v+' m/s')).join('')}},
 drop:{d:2,h:310,f:t=>{const Y=s=>40+12*5*s*s;
  return clock(t)+'<path d="M200 28V292" stroke="var(--line)" stroke-width="2"/>'+[.5,1,1.5,2].filter(s=>s<=t).map(s=>`<circle cx="260" cy="${Y(s)}" r="10" fill="var(--mark)" opacity=".35"/><path d="M194 ${Y(s)}h12" stroke="var(--line)" stroke-width="2"/>`+tx(186,Y(s)+6,nn(5*s*s,2).replace(/\.?0+$/,'')+' m','end')+tx(290,Y(s)+6,nn(s)+' s','start')).join('')
   +`<circle cx="260" cy="${Y(t)}" r="10" fill="var(--mark)"/>`+ar(330,Y(t)-5*t*4,330,Y(t)+5*t*4)+tx(585,52,nn(10*t)+' m/s','end')}},
 table:{d:2.5,h:300,f:t=>{const s=t/5,Y=u=>60+160*5*u*u,X=u=>210+160*2*u;
  return tx(585,24,'t = '+nn(s,2)+' s','end')+'<path d="M120 260V60H200V260M20 260H580" fill="none" stroke="currentColor" stroke-width="3"/>'
   +[0,.1,.2,.3,.4,.5].filter(u=>u<=s).map(u=>`<path d="M70 ${Y(u)-10}H${X(u)}" stroke="var(--line)" stroke-width="1.5" stroke-dasharray="5 5"/><circle cx="70" cy="${Y(u)-10}" r="9" fill="var(--red)" opacity=".35"/><circle cx="${X(u)}" cy="${Y(u)-10}" r="9" fill="var(--mark)" opacity=".35"/>`).join('')
   +`<circle cx="70" cy="${Y(s)-10}" r="9" fill="var(--red)"/><circle cx="${X(s)}" cy="${Y(s)-10}" r="9" fill="var(--mark)"/>`}},
 circle:{d:8,h:300,f:t=>{const a=2*Math.PI*t/4,c=Math.cos(a),q=Math.sin(a),x=300+100*c,y=150-100*q;
  return '<circle cx="300" cy="150" r="100" fill="none" stroke="var(--line)" stroke-width="2"/><circle cx="300" cy="150" r="4" fill="currentColor"/>'
   +ar(x,y,x-70*q,y-70*c,'var(--mark)')+ar(x,y,x-55*c,y+55*q)+`<circle cx="${x}" cy="${y}" r="11" fill="currentColor"/>`+tx(x-80*q,y-80*c+6,'v','middle','var(--mark)')+tx(x-70*c,y+70*q+6,'a','middle','var(--red)')}},
 fma:{d:3.2,h:250,f:t=>clock(t)+[[1,2,95,60],[2,1,205,90]].map(([m,a,y,w])=>{const x=90+35*a*t*t/2;
  return `<path d="M20 ${y}H580" stroke="var(--line)" stroke-width="2"/>`+box(x,y-42,w,38,m+' kg')+ar(x-36,y-23,x-4,y-23)+tx(x-40,y-17,'2 N','end')+tx(x+w/2,y-52,nn(a*t)+' m/s')}).join('')},
 skaters:{d:4.2,h:200,f:t=>{const p=Math.max(t-.8,0),a=270-45*p,b=330+67.5*p;
  return clockL(t)+'<path d="M20 140H580" stroke="var(--line)" stroke-width="2"/>'+ball(a,108,30,'60 kg')+ball(b,112,26,'40 kg')
   +(p?ar(a,70,a-40,70)+tx(a,58,'1 m/s')+ar(b,76,b+60,76)+tx(b+10,64,'1.5 m/s'):tx(300,64,M().rest))
   +tx(300,180,M().mom+': '+(p?'60 × (−1) + 40 × 1.5 = 0':'0 + 0 = 0'))}},
 atwood:{d:2,h:300,f:t=>{const y1=110+25*t*t,y2=210-25*t*t;
  return clock(t)+`<path d="M270 ${y1}V50A30 30 0 0 1 330 50V${y2}" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="300" cy="50" r="30" fill="var(--bg)" stroke="var(--line)" stroke-width="3"/><circle cx="300" cy="50" r="4" fill="currentColor"/><path d="M300 8V50" stroke="currentColor" stroke-width="3"/>`
   +box(242,y1,56,48,'3 kg')+box(308,y2,44,40,'2 kg')+ar(215,y1+4,215,y1+44)+ar(380,y2+40,380,y2)+tx(585,52,nn(2*t)+' m/s','end')}},
 slope:{d:1.58,h:310,f:t=>{const s=30+120*t*t,x=100+.8*s,y=40+.6*s;
  return clock(t)+'<path d="M100 40V280H420Z" fill="none" stroke="currentColor" stroke-width="3"/>'+tx(88,165,'6 m','end')+tx(260,302,'8 m')+tx(285,150,'10 m','start')
   +`<g transform="translate(${x} ${y}) rotate(36.87)"><rect x="-22" y="-40" width="44" height="40" rx="4" fill="var(--bg)" stroke="var(--mark)" stroke-width="3"/></g>`
   +tx(585,52,nn(6*t)+' m/s','end')+tx(585,80,nn(3*t*t)+' m','end')}},
 fall:{d:2,h:300,f:t=>{const h=20-5*t*t,y=270-11.5*h;
  return clock(t)+'<path d="M60 270H200M110 40V270" stroke="var(--line)" stroke-width="2"/>'+[0,5,10,15,20].map(k=>`<path d="M104 ${270-11.5*k}h12" stroke="var(--line)" stroke-width="2"/>`+tx(96,276-11.5*k,k+' m','end')).join('')
   +`<circle cx="150" cy="${y-12}" r="12" fill="var(--mark)"/>`+tx(585,52,nn(10*t)+' m/s','end')
   +'<path d="M270 70H530" stroke="var(--line)" stroke-width="2" stroke-dasharray="6 6"/><path d="M270 270H530" stroke="currentColor" stroke-width="2"/>'+tx(262,76,'200 J','end')
   +bar(290,10*h,1,M().pe)+bar(440,200-10*h,1,M().ke)}},
 pendulum:{d:5.62,h:300,f:t=>{const a=Math.PI/6*Math.cos(2*Math.PI*t/2.81),x=170+200*Math.sin(a),y=30+200*Math.cos(a),pe=20*(1-Math.cos(a)),top=20*(1-Math.cos(Math.PI/6));
  return `<path d="M110 30H230" stroke="currentColor" stroke-width="3"/><path d="M40 230H300" stroke="var(--line)" stroke-width="2" stroke-dasharray="6 6"/><path d="M170 30L${x} ${y}" stroke="currentColor" stroke-width="2"/><circle cx="${x}" cy="${y}" r="14" fill="var(--mark)"/>`
   +'<path d="M330 270H585" stroke="currentColor" stroke-width="2"/>'+bar(345,pe,60,M().pe,'J',1)+bar(495,top-pe,60,M().ke,'J',1)}},
 stick:{d:2.7,h:190,f:t=>{const p=Math.max(t-1.2,0),a=p?240+100*p:60+150*t,b=340+100*p;
  return clockL(t)+'<path d="M20 124H580" stroke="var(--line)" stroke-width="2"/>'+box(a,80,100,40,'2 kg')+box(b,80,70,40,'1 kg')
   +(p?ar(a+60,62,a+110,62)+tx(a+85,50,'2 m/s'):ar(a+20,62,a+80,62)+tx(a+50,50,'3 m/s')+tx(b+35,62,M().rest))
   +tx(20,158,M().mom+': '+(p?'3 × 2 = 6 kg m/s':'2 × 3 + 1 × 0 = 6 kg m/s'),'start')+tx(20,182,M().ke+': '+(p?'6 J':'9 J'),'start')}},
 bounce:{d:2.77,h:190,f:t=>{const c=228/180,p=Math.max(t-c,0),a=p?328-60*p:100+180*t,b=380+120*p;
  return clockL(t)+'<path d="M20 124H580" stroke="var(--line)" stroke-width="2"/>'+ball(a,100,22,'1 kg')+ball(b,92,30,'2 kg')
   +(p?ar(a+15,58,a-25,58)+tx(a-5,46,'2 m/s')+ar(b-20,46,b+40,46)+tx(b+10,34,'4 m/s'):ar(a-30,62,a+40,62)+tx(a+5,50,'6 m/s')+tx(b,46,M().rest))
   +tx(20,158,M().mom+': '+(p?'1 × (−2) + 2 × 4 = 6 kg m/s':'1 × 6 + 2 × 0 = 6 kg m/s'),'start')+tx(20,182,M().ke+': 18 J','start')}}
};
let moStop=[];
function motion(){moStop.forEach(f=>f());moStop=[];
 if(!document.getElementById('mo-css')){const c=document.createElement('style');c.id='mo-css';
  c.textContent='.mo{margin:18px 0 8px;padding:12px;border:1.5px solid var(--line);border-radius:10px;background:var(--bg)}.mo svg{display:block;width:100%;height:auto;font:16px Inter,"Noto Sans KR",sans-serif}.mo button{margin-top:8px;font:500 14px Inter,"Noto Sans KR",sans-serif;min-height:36px;padding:0 14px;border-radius:8px;border:1.5px solid var(--mark);background:transparent;color:var(--mark);cursor:pointer}';
  document.head.append(c)}
 const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
 document.querySelectorAll('.mo[data-mo]').forEach(el=>{const m=MO[el.dataset.mo];if(!m)return;
  el.innerHTML=`<svg viewBox="0 0 600 ${m.h}" aria-hidden="true"></svg><button type="button"></button>`;
  const svg=el.firstChild,btn=el.lastChild;let t=0,on=false,last=0,id=0;
  const show=()=>{svg.innerHTML=m.f(Math.min(t,m.d));btn.textContent=on?M().pause:t>=m.d?M().again:M().play};
  const step=now=>{if(!on)return;t+=Math.min((now-last)/1000,.05);last=now;if(t>m.d+1.5)t=0;show();id=requestAnimationFrame(step)};
  const go=()=>{on=true;if(t>=m.d)t=0;last=performance.now();id=requestAnimationFrame(step)};
  btn.onclick=()=>{if(on){on=false;cancelAnimationFrame(id);show()}else go()};
  show();if(!still)go();moStop.push(()=>{on=false;cancelAnimationFrame(id)})})}
return l=>{L=l;strobe();graph();motion()}})();
