{
$('list').innerHTML=S.map(([k,n,d])=>`<button data-g="${k}">${tr(n)}<span>${tr(d)}</span></button>`).join('');
const pick=k=>{lightHouse(k);[...$('list').children].forEach(b=>b.setAttribute('aria-pressed',b.dataset.g===k))};
for(const i of['house','list'])$(i).onclick=e=>{const g=e.target.closest('[data-g]');if(g)pick(g.dataset.g)};
pick('pos');

// Sample site and app
const tx=(x,y,s,t,f='#fff',w=600,a='start')=>`<text x="${x}" y="${y}" font-size="${s}" fill="${f}" font-weight="${w}" text-anchor="${a}" letter-spacing="${s>24?-s*.04:0}">${tr(t)}</text>`;
const defs=i=>`<defs><linearGradient id="s${i}" x2="0" y2="1"><stop stop-color="#0a3fd0"/><stop offset="1" stop-color="#a9cbff"/></linearGradient></defs>`;
const hills='<path d="M0 330C90 300 130 200 210 180c60 20 90 90 150 110 70-40 110-170 190-190 80 20 120 120 190 150 60-20 100-60 160-70v340H0z" fill="#7fabfa"/><path d="M550 100c80 20 120 120 190 150-60 10-90 60-150 50-30-40-10-120-40-200z" fill="#4f84ec"/><path d="M550 100c-28 8-50 30-70 58 26-6 36 10 52 4 18-6 34 14 62 0-14-30-26-52-44-62z" fill="#fff"/><path d="M0 400c120-60 220-50 340 0s260 20 360-30 140-30 200-20v170H0z" fill="#1f56cf"/><path d="M0 470c160-50 300-10 440 0s300-50 460-20v70H0z" fill="#082a80"/>';
const tent='<path d="M610 452l64-92 92 84z" fill="#fff"/><path d="M674 360l92 84-70 4z" fill="#b8cff8"/><path d="M640 451l34-91 14 89z" fill="#0a1f5c"/>';
$('lap').innerHTML=defs(1)+`<rect width="900" height="520" fill="url(#s1)"/><circle cx="730" cy="120" r="42" fill="#fff"/>${hills}${tent}`+tx(40,48,20,'Northline')+['Tents','Packs','Repairs','Visit'].map((t,i)=>tx(570+i*78,48,15,t,'#fff',500)).join('')+tx(40,165,56,'Sleep above')+tx(40,222,56,'the clouds')+'<rect x="40" y="252" width="150" height="46" rx="23" fill="#fff"/>'+tx(115,281,16,'Shop tents','#082a80',600,'middle');
$('ph').innerHTML=defs(2)+`<rect width="200" height="410" fill="#fff"/><g transform="translate(-213 -30) scale(.46)"><rect x="440" width="520" height="560" fill="url(#s2)"/>${hills}${tent}</g><rect y="212" width="200" height="198" fill="#fff"/><rect x="70" y="8" width="60" height="15" rx="7" fill="#000"/>`+tx(16,242,19,'Ridge tent','#0a1230')+tx(16,264,14,'Two people, 1.8 kg','#4a5575',400)+['S','M','L'].map((t,i)=>`<rect x="${16+i*44}" y="280" width="36" height="34" rx="9" fill="${i==1?'#0a55ff':'#e6ecf9'}"/>`+tx(34+i*44,302,14,t,i==1?'#fff':'#0a1230',600,'middle')).join('')+'<rect x="16" y="334" width="168" height="46" rx="23" fill="#0a55ff"/>'+tx(100,362,16,'Add to bag','#fff',600,'middle')+'<rect x="70" y="395" width="60" height="4" rx="2" fill="#0a1230"/>';

// POS terminal
const items=[['Trail pack, 30 L','$96.00'],['Wool socks × 2','$28.00'],['Steel bottle','$24.00']];
$('till').innerHTML=`<defs><linearGradient id="m"><stop stop-color="#0a0d16"/><stop offset=".45" stop-color="#3c4660"/><stop offset="1" stop-color="#0a0d16"/></linearGradient></defs><path d="M60 462h540l20 38H20z" fill="#04218033"/><path d="M190 370h120l22 92H168z" fill="url(#m)"/><rect x="130" y="456" width="240" height="16" rx="8" fill="#0a0d16"/><rect x="10" y="20" width="480" height="358" rx="26" fill="#05070d"/><rect x="10.500" y="20.500" width="479" height="357" rx="25.500" fill="none" stroke="#8fb2ff"/><rect x="26" y="36" width="448" height="326" rx="12" fill="#fff"/>`+tx(48,74,20,'Current sale','#0a1230')+items.map(([a,b],i)=>tx(48,120+i*44,18,a,'#0a1230',500)+tx(422,120+i*44,18,b,'#0a1230',500,'end')+`<path d="M48 ${136+i*44}h374" stroke="#dfe5f2"/>`).join('')+tx(48,268,20,'Total','#0a1230')+tx(422,274,38,'$148.00','#0a1230',600,'end')+'<rect x="48" y="296" width="374" height="50" rx="25" fill="#0a55ff"/>'+tx(235,327,18,'Take payment','#fff',600,'middle')+`<g><path d="M446 474h150l14 12H434z" fill="#0423804d"/><rect x="440" y="222" width="150" height="256" rx="24" fill="#05070d"/><rect x="440.500" y="222.500" width="149" height="255" rx="23.500" fill="none" stroke="#8fb2ff"/><rect x="454" y="238" width="122" height="150" rx="12" fill="#0a55ff"/>${tx(515,284,16,'Tap to pay','#fff',500,'middle')}${tx(515,316,25,'$148.00','#fff',600,'middle')}<path d="M500 338q8 10 0 24M511 333q13 17 0 34M522 328q18 22 0 44" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/>${[0,1,2,3,4,5].map(i=>`<rect x="${460+i%3*40}" y="${406+(i>>1>1?1:i>2?1:0)*28}" width="30" height="19" rx="6" fill="#2b3348"/>`).join('')}</g>`;

// Falcon drawn in strands of light
const cv=$('bird'),c=cv.getContext('2d'),still=matchMedia('(prefers-reduced-motion:reduce)').matches;
let W,H,seen=true;
const size=()=>{const d=Math.min(devicePixelRatio||1,2);W=cv.clientWidth;H=cv.clientHeight;cv.width=W*d;cv.height=H*d;c.setTransform(d,0,0,d,0,0)};
const q=(a,b,d,t)=>(1-t)**2*a+2*t*(1-t)*b+t*t*d;
const bird=ms=>{
 const T=ms/1000,m=W<=700,R=m?W*.5:Math.min(W*.31,H*.62),f=Math.sin(T*.9);
 c.clearRect(0,0,W,H);c.save();c.translate(m?W*.54:W*.71,m?H*.245:H*.47);c.rotate(-.2);c.scale(R,R);c.lineCap='round';
 const N=m?90:150;
 for(const s of[-1,1]){c.save();c.scale(s,1);
  for(let L=0;L<2;L++)for(let i=0;i<=N;i++){
   const t=i/N,up=f*.05*t,x=q(.05,.42,1.02,t),y=q(-.12,-.66,-.2,t)-up;
   const a=(1.62-1.18*t**1.5)+Math.sin(T*1.1+t*5)*.025;
   const tooth=.93+.07*Math.cos(t*N/N*2*Math.PI*11),len=(L?.24:.46+.24*Math.sin(t*2.6))*tooth;
   const ex=x+Math.cos(a)*len,ey=y+Math.sin(a)*len,bend=.16*len;
   const g=c.createLinearGradient(x,y,ex,ey);
   g.addColorStop(0,L?'#ffffff':'#9cc2ff');g.addColorStop(.4,L?'#6ea4ffcc':'#2468ffcc');g.addColorStop(1,'#0a55ff14');
   c.strokeStyle=g;c.lineWidth=(L?1.3:1.5)/R;c.beginPath();c.moveTo(x,y);
   c.quadraticCurveTo((x+ex)/2+Math.sin(a)*bend,(y+ey)/2-Math.cos(a)*bend,ex,ey);c.stroke();}
  c.strokeStyle='#fff';c.lineWidth=2.6/R;c.beginPath();c.moveTo(.05,-.12);c.quadraticCurveTo(.42,-.66,1.02,-.2-f*.05);c.stroke();
  c.restore();}
 for(let i=-22;i<=22;i++){const t=i/22,g=c.createLinearGradient(0,.12,0,.82);g.addColorStop(0,'#6ea4ff00');g.addColorStop(.25,'#8db7ff');g.addColorStop(.5,'#2468ffcc');g.addColorStop(1,'#0a55ff14');
  c.strokeStyle=g;c.lineWidth=1.5/R;c.beginPath();c.moveTo(t*.085,.12);c.quadraticCurveTo(t*.07,.42,t*.24+Math.sin(T*.8)*.012,.8-Math.abs(t)*.06);c.stroke();}
 for(let i=-20;i<=20;i++){const t=i/20,g=c.createLinearGradient(0,-.3,0,.36);g.addColorStop(0,'#ffffff');g.addColorStop(.5,`hsl(220 100% ${76-t*12}%)`);g.addColorStop(1,'#2468ff00');
  c.strokeStyle=g;c.lineWidth=1.7/R;c.beginPath();c.moveTo(t*.045,-.27);c.bezierCurveTo(t*.16,-.1,t*.13,.14,t*.05,.42);c.stroke();}
 const b=c.createLinearGradient(-.06,0,.06,0);b.addColorStop(0,'#fff');b.addColorStop(1,'#6ea4ff');
 c.fillStyle=b;c.beginPath();c.moveTo(-.05,-.25);c.bezierCurveTo(-.068,-.32,-.045,-.355,-.018,-.368);c.quadraticCurveTo(-.008,-.385,.004,-.402);c.quadraticCurveTo(.012,-.385,.018,-.368);c.bezierCurveTo(.045,-.355,.068,-.32,.05,-.25);c.quadraticCurveTo(0,-.225,-.05,-.25);c.fill();
 c.restore();
};
let last=0;
const loop=t=>{if(!seen)return;if(t-last>30){last=t;bird(t)}requestAnimationFrame(loop)};
const ro=new ResizeObserver(()=>{size();bird(performance.now())});ro.observe(cv);size();bird(0);
if(!still){const io=new IntersectionObserver(([e])=>{const was=seen;seen=e.isIntersecting;if(seen&&!was)requestAnimationFrame(loop)});io.observe(cv);requestAnimationFrame(loop)}

}
