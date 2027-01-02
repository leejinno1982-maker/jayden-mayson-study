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
return l=>{L=l;strobe();graph()}})();
