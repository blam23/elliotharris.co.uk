/* Elliot Harris: homepage content and the liquid-glass effects shared by every page. */
{
const ME={
  name:"Elliot Harris",
  role:"Software engineer: systems, backend and security",
  bio:"I build software close to the metal: low-level Windows security components, cross-platform endpoint agents and high-throughput backend services, tested rigorously. I’ve worked at McAfee, SenseOn and Provide Technologies, and lately I’m building DoubleAgent, an open-source scanner that protects AI coding agents.",
  place:"Aylesbury, Buckinghamshire",
  glance:[["Experience","8+ years"],["Focus","Systems, security and backend"],["Now",["Building DoubleAgent →","#g-projects"]],["Education","BSc Computer Science, First"]],
  mail:[60,[89,47,38,56,55,43,14,12,6,9,235,250,208,251,247,211,201,157,217,174,230,186,189]], // obfuscated so the address never appears in the page source
  links:[["GitHub","https://github.com/blam23"],["LinkedIn","https://www.linkedin.com/in/elliotjamesharris"],["itch.io","https://blambear.itch.io"]],
  projects:[
    {t:"DoubleAgent",k:"Security",y:"2026",logo:"/img/doubleagent-jade.svg",bg:"#10241c",feat:true,d:"A security scanner that finds AI agent instruction files (AGENTS.md, CLAUDE.md, .cursorrules, skills, hooks) and flags planted or tampered ones that could hijack coding agents.",pts:["Scores each file 0–100 from content rules, provenance and shadowing","Detects prompt injection, hidden text and credential exfiltration, mapped to MITRE ATLAS","CLI with SARIF output for CI, a VS Code extension, and reversible quarantine"],s:"Rust",l:[["Website","https://blam23.github.io/DoubleAgent/"],["Source","https://github.com/blam23/DoubleAgent"],["Write-up","/posts/doubleagent/"]]},
    {t:"minimini",k:"Tool",y:"2026",logo:"/img/minimini.svg",bg:"#684b9b",feat:true,d:"A fast, LLM-free context compactor that shrinks coding agent conversation histories to a token target without calling a model.",pts:["Deterministic rules run in milliseconds, keeping the GPU free for your local model","Supports OpenAI-compatible chat and Pi AgentMessage[] formats, copying untouched messages byte-for-byte","Prefix-stable by default so llama.cpp prompt caches stay warm between turns"],s:"Rust",l:[["Website","https://blam23.github.io/minimini/"],["Source","https://github.com/blam23/minimini"],["Write-up","/posts/minimini/"]]},
    {t:"AxEng",k:"Engine",y:"2026",img:"/img/axeng-shot.webp",vid:"/vid/axeng.mp4",alt:"AxEng: a top-down factory-building game running on the engine, with machines lit up at night",d:"A game engine in C++ with Lua scripting, rendering through Dawn (WebGPU).",s:"C++ · Lua · WebGPU",l:[["Source","https://github.com/blam23/AxEng"]]},
    {t:"Broadside",k:"Game jam",y:"2026",img:"/img/broadside.webp",vid:"/vid/broadside.mp4",d:"Pirate-ship auto-battler where you fight other players’ uploaded builds. GMTK Game Jam 2026.",s:"Godot",l:[["Play","https://blambear.itch.io/broadside-gmtk-2026"],["Write-up","/posts/gmtk-game-jam-2026/"]]},
    {t:"Down the Rabbit Hole",k:"Game jam",y:"2026",img:"/img/rabbit-hole.webp",vid:"/vid/rabbit-hole.mp4",d:"Short minigames made with my niece to teach her game development. Brackeys Game Jam 2026.1.",s:"Godot",l:[["Play","https://blambear.itch.io/down-the-rabbit-hole"]]},
    {t:"In The Loop (About Aliens)",k:"Game jam",y:"2025",img:"/img/in-the-loop.webp",vid:"/vid/in-the-loop.mp4",d:"Hand-drawn roguelike bullet hell. An alien keeps you in a time loop until you free it. GMTK Game Jam 2025.",s:"Godot",l:[["Play","https://blambear.itch.io/gmtk-2025"],["Write-up","/posts/gmtk-game-jam-2025/"]]},
    {t:"Murmurs of Awakening",k:"Game jam",y:"2024",img:"/img/murmurs.webp",vid:"/vid/murmurs.mp4",d:"Space roguelike: salvage enemy ship parts and bolt them onto your own. GMTK Game Jam 2024.",s:"Godot",l:[["Play","https://blambear.itch.io/murmurs-of-awakening"],["Write-up","/posts/gmtk-game-jam-2024/"]]},
    {t:"Cookie Factory",k:"Game jam",y:"2023",img:"/img/cookie-factory.webp",vid:"/vid/cookie-factory.mp4",d:"A rhythm clicker that reverses the idle game: you do all the work. GMTK Game Jam 2023.",s:"Unity · C#",l:[["Download","https://blambear.itch.io/cookie-factory"],["Write-up","/posts/gmtk-game-jam-2023/"]]},
    {t:"QuickVolumeBar",k:"Tool",y:"2020",logo:"/img/quickvolumebar.svg",bg:"#ff48b0",d:"Quickly change volume for Windows overall, or per application.",s:"C# · Windows",l:[["Source","https://github.com/blam23/QuickVolumeBar"],["Write-up","/posts/quickvolumebar/"]]},
    {t:"Janus",k:"Tool",y:"2016",logo:"/img/janus.svg",bg:"#0068a8",d:"A simple one-way directory synchronisation tool.",s:"C#",l:[["Source","https://github.com/blam23/Janus"],["Write-up","/posts/janus/"]]} 
  ],
  xp:[
    {y:"2023 – now",t:"AI training contractor",c:"DataAnnotation",b:["Train, compare and red-team large language models for accuracy, helpfulness and safety"]},
    {y:"2022",w:"Feb – Aug",t:"Senior C++ engineer",c:"SenseOn",b:["Cross-platform C++ endpoint agent for Windows, Linux and macOS, with Python TDD","Antivirus alongside EDR; network connection detection with security researchers","Coached and delegated to junior engineers"]},
    {y:"2021 – 2022",t:"Software engineer",c:"Provide Technologies",b:["Go messaging system handling gigabytes per second for Web3 smart-contract workflows","TypeScript and React front ends, Docker and AWS deployments"]},
    {y:"2018 – 2021",t:"Software engineer",c:"McAfee",b:["Low-level C++ Windows security components protecting millions of endpoints","Built an endpoint event database storing hundreds of thousands of events per second","Performance work behind top scores in independent AV-TEST testing"]},
    {y:"2016 – 2017",t:"Software engineering intern",c:"McAfee (Intel Security)",b:["C# and Python tooling for test automation and performance measurement"]}
  ],
  skills:[["Languages","C++, C#, Go, Python, Rust, TypeScript, Lua"],["Systems","Win32, IPC, kernel integration, multithreading, WinDbg, ETW, profiling"],["Data and cloud","PostgreSQL, SQLite, MySQL, LMDB, Azure, AWS, Google Cloud, Docker, Kubernetes"],["Practice","TDD, CI and build automation, agile, mentoring"]],
  edu:"BSc Computer Science, First Class Honours, Brunel University London (2014 – 2018)",
};
/* latest posts, written into the homepage by Hugo */
ME.posts=(()=>{const d=document.getElementById("posts-data");try{return d?JSON.parse(d.textContent):[]}catch(e){return[]}})();
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const ext=(l,u,cls="")=>`<a${cls?` class="${cls}"`:""} href="${esc(u)}"${u.startsWith("/")?"":' target="_blank" rel="noopener"'}>${esc(l)}</a>`;
/* low-poly texture for logo tiles: a jittered grid split into triangles, shaded from the tile colour (lit from the top left) */
const lowpoly=(hex,seedStr)=>{let h=1779033703;for(const c of seedStr)h=Math.imul(h^c.charCodeAt(0),3432918353)>>>0;
  const rnd=()=>{h=(h+0x6D2B79F5)>>>0;let t=h;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296};
  const n=parseInt(hex.slice(1),16),R=n>>16,G=n>>8&255,B=n&255,W=630,H=500,cols=9,rows=7,cw=W/cols,ch=H/rows,P=[];
  for(let y=0;y<=rows;y++){P.push([]);for(let x=0;x<=cols;x++){const jx=x>0&&x<cols?(rnd()-.5)*cw*.8:0,jy=y>0&&y<rows?(rnd()-.5)*ch*.8:0;P[y].push([x*cw+jx,y*ch+jy])}}
  const shade=(pts)=>{const cx=(pts[0][0]+pts[1][0]+pts[2][0])/3,cy=(pts[0][1]+pts[1][1]+pts[2][1])/3;
    const k=.13*(1-(cx/W+cy/H))+(rnd()-.5)*.09,f=v=>Math.round(k>0?v+(255-v)*k:v*(1+k));return`rgb(${f(R)},${f(G)},${f(B)})`};
  let out="";const tri=(a,b,c)=>{const c_=shade([a,b,c]);out+=`<path d="M${a.map(v=>v.toFixed(1))}L${b.map(v=>v.toFixed(1))}L${c.map(v=>v.toFixed(1))}Z" fill="${c_}" stroke="${c_}" stroke-width=".8"/>`};
  for(let y=0;y<rows;y++)for(let x=0;x<cols;x++){const a=P[y][x],b=P[y][x+1],c=P[y+1][x],d=P[y+1][x+1];if((x+y)%2){tri(a,b,d);tri(a,d,c)}else{tri(a,b,c);tri(b,d,c)}}
  return`url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 ${W} ${H}' preserveAspectRatio='xMidYMid slice'>${out.replace(/"/g,"'")}</svg>`)}")`};
const pic=(p,cls="")=>p.img?`<div class="${cls}"${p.vid?` data-vid="${esc(p.vid)}"`:""}><img src="${esc(p.img)}" alt="${esc(p.alt||p.t+" cover")}" loading="lazy" decoding="async"></div>`:`<div class="${cls} logo" style="background:${esc(p.bg)} ${esc(lowpoly(p.bg,p.t))} center/cover no-repeat"><img src="${esc(p.logo)}" alt="${esc(p.t)} logo" decoding="async"></div>`;
const ICON={GitHub:"M12 .3a12 12 0 0 0-3.8 23.38c.6.12.83-.26.83-.57l-.02-2.04c-3.34.72-4.04-1.61-4.04-1.61-.55-1.39-1.33-1.76-1.33-1.76-1.09-.74.08-.73.08-.73 1.2.08 1.84 1.24 1.84 1.24 1.07 1.83 2.81 1.3 3.5 1 .1-.78.42-1.3.76-1.6-2.67-.3-5.47-1.34-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.14-.3-.54-1.52.1-3.18 0 0 1-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.28-1.55 3.29-1.23 3.29-1.23.64 1.66.24 2.88.12 3.18a4.65 4.65 0 0 1 1.23 3.22c0 4.61-2.81 5.62-5.48 5.92.43.37.82 1.1.82 2.22l-.02 3.29c0 .31.21.69.83.57A12 12 0 0 0 12 .3",LinkedIn:"M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z","itch.io":"M3.2 3h17.6l2.2 5.6a2.75 2.75 0 0 1-5.5.2 2.75 2.75 0 0 1-5.5 0 2.75 2.75 0 0 1-5.5 0A2.75 2.75 0 0 1 1 8.6zM3 12.2a4.4 4.4 0 0 0 3-.9 4.6 4.6 0 0 0 6 0 4.6 4.6 0 0 0 6 0 4.4 4.4 0 0 0 3 .9V20a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 20zm6.5 2.6-1.2 1.2H7v1.6h1.3l1.2 1.2h5l1.2-1.2H17V16h-1.3l-1.2-1.2z"};
const ilink=([l,u])=>`<a href="${esc(u)}" target="_blank" rel="noopener">${ICON[l]?`<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="currentColor" fill-rule="evenodd" d="${ICON[l]}"/></svg>`:""}${esc(l)}</a>`;
const pts=p=>p.pts?`<ul class="pts">${p.pts.map(x=>`<li>${esc(x)}</li>`).join("")}</ul>`:"";
const plinks=p=>p.l.map(([l,u])=>ext(l+" ↗",u)).join("");

const renderHome=()=>`<section class="gl hero"><div class="av"><img src="/img/avatar.webp" alt="Lego minifigure of Elliot at a laptop" width="168" height="168" decoding="async" fetchpriority="high"></div><div><h1>${esc(ME.name)}</h1><p class="role">${esc(ME.role)}</p><p class="bio">${esc(ME.bio)}</p><ul class="pills">${ME.links.map(x=>`<li>${ilink(x)}</li>`).join("")}<li class="here"><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M12 21s-6.5-6.2-6.5-11a6.5 6.5 0 0 1 13 0c0 4.8-6.5 11-6.5 11z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><circle cx="12" cy="10" r="2.3" fill="currentColor"/></svg>${esc(ME.place)}</li></ul></div><aside class="glance" aria-label="At a glance"><p class="avail"><i aria-hidden="true"></i>Open to work</p><dl>${ME.glance.map(([k,v])=>`<div><dt>${esc(k)}</dt><dd>${Array.isArray(v)?`<a href="${esc(v[1])}">${esc(v[0])}</a>`:esc(v)}</dd></div>`).join("")}</dl></aside></section>
<div class="gl sect" id="g-projects"><h2>Projects</h2><a class="back" href="${esc(ME.links[0][1])}">More on GitHub →</a></div>
<div class="grid">${ME.projects.map(p=>`<article class="gl card${p.feat?" big":""}">${pic(p,"im")}<div class="tx"><h3>${esc(p.t)}</h3><span class="k">${esc(p.k)} · ${esc(p.y)} · ${esc(p.s)}</span><p>${esc(p.d)}</p>${pts(p)}<div class="pl">${p.l.map(([l,u])=>ext(l,u)).join("")}</div></div></article>`).join("")}</div>
<div class="gl panel" id="g-experience"><h2>Experience</h2>${ME.xp.map(x=>`<div class="job"><div class="when">${esc(x.y)}${x.w?`<small>${esc(x.w)}</small>`:""}</div><div><h3>${esc(x.t)}</h3><p>${esc(x.c)}</p></div><ul>${x.b.map(b=>`<li>${esc(b)}</li>`).join("")}</ul></div>`).join("")}</div>
<div class="two"><div class="gl" id="g-skills"><h2>Skills</h2>${ME.skills.map(([k,v])=>`<div class="sk"><b>${esc(k)}</b><span>${esc(v)}</span></div>`).join("")}<div class="sk"><b>Education</b><span>${esc(ME.edu)}</span></div></div>
<div class="gl" id="g-writing"><h2>Blog</h2><ul class="posts">${ME.posts.map(p=>`<li><a href="${esc(p.u)}">${esc(p.t)}</a><time>${esc(p.d)}</time></li>`).join("")}</ul><p class="more"><a class="back" href="/posts/">All posts →</a><a class="back" href="/tags/">Browse by tag</a></p></div></div>
<div class="gl contact" id="g-contact"><h2>Get in touch</h2><ul class="pills"><li><button type="button" class="mailme"><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="m4 7 8 6 8-6" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg><span>Email me</span></button></li>${ME.links.map(x=>`<li>${ilink(x)}</li>`).join("")}</ul></div>`;


/* ---- liquid-glass edge refraction ----
   Chromium: GPU-accelerated SVG filter in backdrop-filter.
   Firefox / Safari: native GPU-accelerated CSS backdrop-filter: blur() saturate() (avoids CPU software fallback). */
const canRefract=!!(navigator.userAgentData&&navigator.userAgentData.brands.some(b=>/Chrom/.test(b.brand)))&&CSS.supports("backdrop-filter","url(#x)");
/* Firefox on Android struggles with the glass: no refraction, live blur or pre-blurred panels there (.lite in the CSS) */
const lite=/Android/.test(navigator.userAgent)&&/Firefox\//.test(navigator.userAgent);
const svgNS="http://www.w3.org/2000/svg";
let fxHost=null;
function dispMap(W,H,r,bz){
  const c=document.createElement("canvas");c.width=W;c.height=H;const g=c.getContext("2d");const im=g.createImageData(W,H),d=im.data;
  const cx=W/2,cy=H/2,hx=W/2-r,hy=H/2-r,hw=(W+1)>>1,hh=(H+1)>>1;
  for(let j=0;j<hh;j++){const py=j+.5-cy,ay=-py,qy=ay-hy,j2=H-1-j;
    for(let i=0;i<hw;i++){const px=i+.5-cx,qx=-px-hx;let sd,nx,ny;
      if(qx>0&&qy>0){const L=Math.hypot(qx,qy);sd=L-r;nx=-qx/L;ny=-qy/L}
      else{sd=Math.max(qx,qy)-r;if(qx>qy){nx=-1;ny=0}else{nx=0;ny=-1}}
      const dist=-sd;let m=0;if(dist>0&&dist<bz){const t=1-dist/bz;m=t*t*(3-2*t)}
      const dx=nx*m*127,dy=ny*m*127,i2=W-1-i;
      const k1=(j*W+i)*4,k2=(j*W+i2)*4,k3=(j2*W+i)*4,k4=(j2*W+i2)*4;
      d[k1]=128-dx;d[k1+1]=128-dy;d[k1+2]=128;d[k1+3]=255;
      d[k2]=128+dx;d[k2+1]=128-dy;d[k2+2]=128;d[k2+3]=255;
      d[k3]=128-dx;d[k3+1]=128+dy;d[k3+2]=128;d[k3+3]=255;
      d[k4]=128+dx;d[k4+1]=128+dy;d[k4+2]=128;d[k4+3]=255}}
  g.putImageData(im,0,0);return c.toDataURL();
}
let glassRO=null,glassN=0,glassIO=null;
function teardownGlass(){if(glassIO){glassIO.disconnect();glassIO=null}if(glassRO){glassRO.disconnect();glassRO=null}if(fxHost)fxHost.innerHTML=""}
function buildFilter(el){
  const W=Math.round(el.offsetWidth),H=Math.round(el.offsetHeight);if(W<2||H<2)return;
  if(el._fx&&el._fx.W===W&&el._fx.H===H)return;
  if(!fxHost){fxHost=document.createElementNS(svgNS,"svg");fxHost.setAttribute("width","0");fxHost.setAttribute("height","0");fxHost.setAttribute("aria-hidden","true");fxHost.style.position="absolute";document.body.appendChild(fxHost)}
  const cs=getComputedStyle(el);
  const r=Math.max(0,Math.min(parseFloat(cs.borderTopLeftRadius)||0,W/2,H/2));
  const bz=Math.min(30,H/2.3,W/2.3),S=Math.round(bz*3),id="gf"+(++glassN);
  const f=document.createElementNS(svgNS,"filter");
  for(const[a,v]of Object.entries({id,x:0,y:0,width:W,height:H,filterUnits:"userSpaceOnUse","color-interpolation-filters":"sRGB"}))f.setAttribute(a,v);
  f.innerHTML=`<feImage href="${dispMap(W,H,r,bz)}" x="0" y="0" width="${W}" height="${H}" preserveAspectRatio="none" result="map"/>
<feGaussianBlur in="SourceGraphic" stdDeviation="${parseFloat(cs.getPropertyValue("--refr-blur"))||3.5}" result="bl"/>
<feDisplacementMap in="bl" in2="map" scale="${S}" xChannelSelector="R" yChannelSelector="G" result="rgb"/>
<feColorMatrix in="rgb" type="saturate" values="1.7"/>`;
  if(el._fx)el._fx.f.remove();fxHost.appendChild(f);el._fx={W,H,f};
  el.style.backdropFilter=`url(#${id})`;el.classList.add("refr");
}
/* ---- pre-blurred panel backgrounds ----
   Draws the static aurora at 1/8 size, then applies what backdrop-filter:blur(26px) saturate(180%) plus the panel tint would,
   once per window size. Exported as a single shared image texture reused across every panel. */
function frostPixels(bg,land){
  const K=8,SIG=26/K,SAT=1.8,TINT=[20,22,38],TA=.64;
  const W=bg.clientWidth,H=bg.clientHeight,w=Math.ceil(W/K),h=Math.ceil(H/K);if(!w||!h)return null;
  const cols=e=>getComputedStyle(e).backgroundImage.match(/rgba?\([^)]+\)/g)||[];
  const c=document.createElement("canvas");c.width=w;c.height=h;const g=c.getContext("2d",{willReadFrequently:true});
  const base=cols(bg),lg=g.createLinearGradient(0,0,0,H/K);[0,.55,1].forEach((p,i)=>lg.addColorStop(p,base[i]));
  g.fillStyle=lg;g.fillRect(0,0,w,h);
  for(const e of bg.querySelectorAll("i")){const cs=getComputedStyle(e),m=new DOMMatrix(cs.transform),a=e.offsetWidth/2,b=e.offsetHeight/2,[c0,c1]=cols(e);
    const rg=g.createRadialGradient(0,0,0,0,0,1);rg.addColorStop(0,c0);rg.addColorStop(.55,c1);rg.addColorStop(1,c1.replace(/[\d.]+\)$/,"0)"));
    g.setTransform(1/K,0,0,1/K,0,0);g.translate(e.offsetLeft+a,e.offsetTop+b);g.transform(m.a,m.b,m.c,m.d,m.e,m.f);g.scale(a,b);
    g.globalAlpha=+cs.opacity;g.fillStyle=rg;g.beginPath();g.arc(0,0,1,0,7);g.fill()}
  // the landscape: same centred, repeating tile as .land in the CSS
  const le=bg.querySelector(".land");
  if(le&&land&&land.naturalWidth){const lh=le.offsetHeight,tw=lh*land.naturalWidth/land.naturalHeight;g.setTransform(1/K,0,0,1/K,0,0);g.globalAlpha=1;
    let x=(W-tw)/2;while(x>0)x-=tw;for(;x<W;x+=tw)g.drawImage(land,x,H-lh,tw,lh)}
  const im=g.getImageData(0,0,w,h),d=im.data,R=Math.ceil(SIG*3),k=[];let sum=0;
  for(let i=-R;i<=R;i++){const v=Math.exp(-i*i/(2*SIG*SIG));k.push(v);sum+=v}
  const pass=(src,n,step,lines,lstep)=>{const out=new Float32Array(src.length);
    for(let l=0;l<lines;l++)for(let x=0;x<n;x++){let r=0,gr=0,b=0;
      for(let i=-R;i<=R;i++){const q=(l*lstep+Math.min(n-1,Math.max(0,x+i))*step)*4,v=k[i+R];r+=src[q]*v;gr+=src[q+1]*v;b+=src[q+2]*v}
      const o=(l*lstep+x*step)*4;out[o]=r/sum;out[o+1]=gr/sum;out[o+2]=b/sum}
    return out};
  const f=pass(pass(d,w,1,h,w),h,w,w,1);
  for(let o=0;o<d.length;o+=4){const L=.213*f[o]+.715*f[o+1]+.072*f[o+2];
    for(let i=0;i<3;i++)d[o+i]=Math.min(255,Math.max(0,L+(f[o+i]-L)*SAT))*(1-TA)+TINT[i]*TA;
    d[o+3]=255}
  g.putImageData(im,0,0);
  return{url:c.toDataURL("image/jpeg",.92),w:w*K,h:h*K};
}
function frost(vg){
  const bg=document.getElementById("g-bgfx");if(!bg||!("ResizeObserver" in window))return;
  const panels=[...vg.querySelectorAll(".gl:not(.bar,.menu)")];
  if(!panels.length)return;
  for(const p of panels){const s=document.createElement(p.tagName==="UL"||p.tagName==="OL"?"li":"span");
    s.className="frost";s.setAttribute("aria-hidden","true");p.appendChild(s)}
  const land=new Image();let rt=0,drawn=false;
  const draw=()=>{const px=frostPixels(bg,land);if(!px)return;drawn=true;
    vg.style.setProperty("--frost-img",`url("${px.url}")`);
    vg.style.setProperty("--frost-w",px.w+"px");
    vg.style.setProperty("--frost-h",px.h+"px")};
  vg._frostDraw=draw;
  const le=bg.querySelector(".land"),u=le&&getComputedStyle(le).backgroundImage.match(/url\("?([^")]+)/);
  if(u){land.onload=draw;land.src=u[1]}
  new ResizeObserver(()=>{if(!drawn){draw();return}clearTimeout(rt);rt=setTimeout(draw,120)}).observe(bg);
}
function setupGlass(){
  const vg=document.querySelector(".v-glass");
  if(lite)vg.classList.add("lite");
  const rm=matchMedia("(prefers-reduced-motion: reduce)").matches;
  // nav: a glass highlight that slides to whichever link is hovered or focused
  const nav=vg.querySelector(".bar nav"),blob=nav.querySelector(".blob");let lastX=null;
  const goTo=a=>{const x=a.offsetLeft,y=a.offsetTop;
    blob.style.setProperty("--bx",x+"px");blob.style.setProperty("--by",y+"px");blob.style.setProperty("--bw",a.offsetWidth+"px");blob.style.setProperty("--bh",a.offsetHeight+"px");
    if(lastX===null){blob.style.transition="none";blob.offsetWidth;blob.style.transition=""}
    lastX=x;blob.classList.add("on")};
  nav.addEventListener("pointerover",e=>{const a=e.target.closest("a");if(a)goTo(a)});
  nav.addEventListener("focusin",e=>{const a=e.target.closest("a");if(a)goTo(a)});
  const hide=()=>{blob.classList.remove("on");lastX=null};
  nav.addEventListener("pointerleave",()=>{if(!nav.contains(document.activeElement))hide()});
  nav.addEventListener("focusout",e=>{if(!nav.contains(e.relatedTarget))hide()});
  // where a section should scroll to: layout position (ignores reveal transforms) minus the sticky-bar padding, clamped to the page
  const jumpDest=id=>{const t=document.getElementById(id);if(!t)return null;let y=0;for(let e=t;e;e=e.offsetParent)y+=e.offsetTop;
    const pad=parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop)||0,se=document.scrollingElement;
    return Math.max(0,Math.min(se.scrollHeight-innerHeight,y-pad))};
  // menu jump: once the scroll settles, make the target section glow
  const glowEls=id=>{const t=document.getElementById(id);if(!t)return[];
    const n=t.nextElementSibling;return[t,...(n&&n.classList.contains("grid")?n.children:[])]};
  // panels get a separate glow layer, so their own shadows are never touched and the fade ends cleanly
  const flash=id=>glowEls(id).forEach((el,i)=>{const d=Math.min(i,6)*.06+"s";
    el.querySelectorAll(":scope>.glowfx").forEach(g=>g.remove());
    const g=document.createElement("span");g.className="glowfx";g.setAttribute("aria-hidden","true");g.style.animationDelay=d;
    g.addEventListener("animationend",()=>g.remove(),{once:true});el.appendChild(g)});
  vg.querySelectorAll(".bar nav,.menu").forEach(n=>n.addEventListener("click",e=>{const a=e.target.closest('a[href^="#g-"]');if(!a)return;const id=a.getAttribute("href").slice(1);
    // scroll ourselves, to where the section sits once its fade-in has finished (the browser would aim at its offset start position)
    const dest=jumpDest(id);if(dest===null)return;
    e.preventDefault();history.pushState(null,"","#"+id);
    // no scroll needed (already there, or the page can't scroll further): glow at once
    if(Math.abs(dest-scrollY)<3){flash(id);return}
    scrollTo({top:dest,behavior:rm?"instant":"smooth"});
    // otherwise glow when the scroll settles: scrollend, or 120ms after the last scroll event where scrollend isn't supported
    let done=false,q=0;const go=()=>{if(done)return;done=true;clearTimeout(q);removeEventListener("scroll",onS);removeEventListener("scrollend",go);flash(id)};
    const onS=()=>{clearTimeout(q);q=setTimeout(go,"onscrollend" in window?400:120)};
    addEventListener("scroll",onS,{passive:true});addEventListener("scrollend",go);q=setTimeout(go,1500)}));
  // phones: hamburger toggles the dropdown; tapping a link, outside, or Escape closes it
  const tb=vg.querySelector(".topbar"),burger=tb&&tb.querySelector(".burger");
  if(burger){const menu=tb.querySelector(".menu");
    const set=o=>{tb.classList.toggle("open",o);burger.setAttribute("aria-expanded",o);burger.setAttribute("aria-label",o?"Close menu":"Open menu")};
    burger.addEventListener("click",()=>set(!tb.classList.contains("open")));
    menu.addEventListener("click",e=>{if(e.target.closest("a"))set(false)});
    document.addEventListener("click",e=>{if(!tb.contains(e.target))set(false)});
    addEventListener("keydown",e=>{if(e.key==="Escape"&&tb.classList.contains("open")){set(false);burger.focus()}});
    matchMedia("(min-width:641px)").addEventListener("change",()=>set(false))}
  if(!lite)frost(vg);
  // fade a section in; once its slide has finished, its panels can show the pre-blurred background
  const reveal=el=>{el.classList.add("in");setTimeout(()=>el.classList.add("done"),1150)};
  // arriving from another page via a menu link: jump to the section and make it glow
  if(/^#g-/.test(location.hash)){const id=location.hash.slice(1),t=document.getElementById(id);
    if(t){for(const c of vg.querySelector(".w").children){reveal(c);if(c.contains(t))break} // no fade-in offset above the target, so every jump lands in the same place
      requestAnimationFrame(()=>{scrollTo({top:jumpDest(id),behavior:"instant"});setTimeout(()=>flash(id),250)})}}
  // hidden constellation: joins up while the pointer is near it
  const cons=[...vg.querySelectorAll(".dacon")];let rs=cons.map(()=>null),cr=0,cx=0,cy=0;
  if(cons.length){addEventListener("resize",()=>{rs=cons.map(()=>null)});
    addEventListener("pointermove",e=>{if(e.pointerType==="touch"||innerWidth<=1379)return;cx=e.clientX;cy=e.clientY;
      if(!cr)cr=requestAnimationFrame(()=>{cr=0;cons.forEach((con,i)=>{const r=rs[i]=rs[i]||con.getBoundingClientRect();
        if(r.width>0)con.classList.toggle("on",Math.hypot(cx-r.left-r.width/2,cy-r.top-r.height/2)<r.width/2+45)})})},{passive:true})}
  /* ---- easter eggs ---- */
  const toast=(msg,ms=3200)=>{const t=document.createElement("div");t.className="eeg";t.setAttribute("role","status");t.textContent=msg;document.body.appendChild(t);
    requestAnimationFrame(()=>t.classList.add("on"));setTimeout(()=>{t.classList.remove("on");setTimeout(()=>t.remove(),400)},ms)};
  // konami code: flips the sky to a secret palette for 20s, or until the code is entered again
  const KC=["arrowup","arrowup","arrowdown","arrowdown","arrowleft","arrowright","arrowleft","arrowright","b","a"];let ki=0,skyT=0;
  const secretSky=()=>{vg.classList.toggle("secret");if(vg._frostDraw)vg._frostDraw();clearTimeout(skyT);
    if(vg.classList.contains("secret")){skyT=setTimeout(()=>{vg.classList.remove("secret");if(vg._frostDraw)vg._frostDraw();toast("Sky restored")},20000);toast("Secret sky unlocked: Gloop's night garden — enter the code again to end it early")}
    else toast("Sky restored")};
  addEventListener("keydown",e=>{if(e.metaKey||e.ctrlKey||e.altKey)return;const k=e.key.toLowerCase();
    ki=k===KC[ki]?ki+1:k===KC[0]?1:0;if(ki===KC.length){ki=0;secretSky()}});
  // a shooting star across the sky; skipped for reduced motion
  const shoot=()=>{if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;
    const s=document.createElement("div");s.className="shoot";s.setAttribute("aria-hidden","true");s.style.top=8+Math.random()*48+"vh";
    document.body.appendChild(s);s.addEventListener("animationend",()=>s.remove())};
  // triple-clicking the DoubleAgent constellation runs a mock scan of the page
  const da=cons[0];
  const hack=()=>{let fx=document.getElementById("eeg-hack"),lg=document.getElementById("eeg-log");
    if(!fx){fx=document.createElement("div");fx.id="eeg-hack";fx.className="hackfx";fx.setAttribute("aria-hidden","true");
      lg=document.createElement("div");lg.id="eeg-log";lg.className="hacklog";lg.setAttribute("aria-hidden","true");document.body.append(fx,lg)}
    fx.classList.add("on");lg.classList.add("on");lg.textContent="";
    const lines=["$ doubleagent --scan .","AGENTS.md ........ ok","CLAUDE.md ........ ok",".cursorrules ..... shadowed by ../hooks/setup.md","prompt injection . MITRE ATLAS AML.T0051","verdict: 1 planted directive -> quarantined"];
    let i=0;const iv=setInterval(()=>{if(i>=lines.length){clearInterval(iv);setTimeout(()=>{fx.classList.remove("on");lg.classList.remove("on")},1100);return}
      const d=document.createElement("div");d.textContent=lines[i++];lg.appendChild(d)},430)};
  // typing "gloop": a blessing from the 2025 jam's alien
  const bless=()=>{let b=document.getElementById("eeg-bless");
    if(!b){b=document.createElement("div");b.id="eeg-bless";b.className="bless";b.setAttribute("aria-hidden","true");b.innerHTML="<b>Gloop's Major Blessing</b>";document.body.appendChild(b)}
    b.classList.add("on");clearTimeout(b._t);b._t=setTimeout(()=>b.classList.remove("on"),3800)};
  let gt="";
  addEventListener("keydown",e=>{if(e.metaKey||e.ctrlKey||e.altKey||e.target.matches("input,textarea,[contenteditable]"))return;
    gt=(gt+e.key.toLowerCase()).slice(-5);if(gt==="gloop"){gt="";bless()}});
  // triple-clicks: near the DoubleAgent logo it runs the scan, anywhere else on empty sky it launches a shooting star
  let cc=0,ct=0;
  addEventListener("click",e=>{if(e.target.closest("a,button,input,.card,.bar,.topbar"))return;
    const near=da&&(()=>{const r=da.getBoundingClientRect();return r.width>0&&Math.hypot(e.clientX-r.left-r.width/2,e.clientY-r.top-r.height/2)<r.width/2+45})();
    cc++;clearTimeout(ct);ct=setTimeout(()=>cc=0,650);
    if(cc===3){cc=0;near?hack():shoot()}});
  // game cards: play a short silent clip over the still while hovered or focused; nothing downloads until then
  if(!rm&&!(navigator.connection&&navigator.connection.saveData))vg.querySelectorAll(".card").forEach(card=>{
    const im=card.querySelector("[data-vid]");if(!im)return;let v=null,wait=0,hov=false,foc=false;
    const start=()=>{if(!v){v=document.createElement("video");v.muted=v.loop=v.playsInline=true;v.disablePictureInPicture=true;v.tabIndex=-1;v.setAttribute("aria-hidden","true");
        v.addEventListener("playing",()=>{if(hov||foc)v.classList.add("on")});v.src=im.dataset.vid;im.appendChild(v)}
      v.currentTime=0;v.play().catch(()=>{})};
    const sync=()=>{clearTimeout(wait);if(hov||foc){if(!v||v.paused)wait=setTimeout(start,150);else v.classList.add("on")}
      else if(v){v.classList.remove("on");wait=setTimeout(()=>v.pause(),350)}}; // pause once faded out
    card.addEventListener("pointerenter",e=>{if(e.pointerType!=="touch"){hov=true;sync()}});
    card.addEventListener("pointerleave",()=>{hov=false;sync()});
    card.addEventListener("focusin",e=>{if(e.target.matches(":focus-visible")){foc=true;sync()}});
    card.addEventListener("focusout",()=>{foc=false;sync()})});
  // cards: a soft highlight that follows the pointer (cached rect + rAF to avoid per-event layout thrashing)
  const cards=[...vg.querySelectorAll(".card")];
  if(cards.length){const cRects=new WeakMap();let activeCard=null,pmx=0,pmy=0,pmRaf=0;
    const clearRects=()=>{for(const c of cards)cRects.delete(c)};
    addEventListener("scroll",clearRects,{passive:true});addEventListener("resize",clearRects);
    cards.forEach(c=>{
      c.addEventListener("pointerenter",e=>{if(e.pointerType!=="touch")cRects.set(c,c.getBoundingClientRect())},{passive:true});
      c.addEventListener("pointermove",e=>{if(e.pointerType==="touch")return;activeCard=c;pmx=e.clientX;pmy=e.clientY;
        if(!pmRaf)pmRaf=requestAnimationFrame(()=>{pmRaf=0;if(!activeCard)return;let r=cRects.get(activeCard);if(!r){r=activeCard.getBoundingClientRect();cRects.set(activeCard,r)}
          activeCard.style.setProperty("--mx",(pmx-r.left)+"px");activeCard.style.setProperty("--my",(pmy-r.top)+"px")})},{passive:true});
      c.addEventListener("pointerleave",()=>{if(activeCard===c)activeCard=null},{passive:true})})}
  // scroll reveal (skipped for reduced motion; content is visible without JS)
  if(!rm&&"IntersectionObserver" in window){vg.classList.add("rv");
    vg.querySelectorAll(".grid>.card").forEach((c,i)=>c.style.setProperty("--d",(i%3)*.08+"s"));
    const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){reveal(e.target);io.unobserve(e.target)}}),{rootMargin:"0px 0px -8% 0px",threshold:0});
    vg.querySelectorAll(".w>*").forEach(el=>io.observe(el));glassIO=io}
  if(!canRefract)return;
  const els=[...document.querySelectorAll(".v-glass .bar,.v-glass .menu")];let t=0;
  glassRO=new ResizeObserver(()=>{clearTimeout(t);t=setTimeout(()=>els.forEach(buildFilter),120)});
  els.forEach(e=>glassRO.observe(e));
}
/* email: decoded only on click, so scrapers reading the source or the rendered page never see it */
const mailAddr=()=>{const[k,e]=ME.mail;return String.fromCharCode(...e.map((c,i)=>c^((k+i*7)&255)))};
document.addEventListener("click",e=>{const b=e.target.closest(".mailme");if(!b)return;const a=mailAddr();
  b.querySelector("span").textContent=a;b.setAttribute("aria-label","Email "+a+" (opens your mail app)");location.href="mailto:"+a});
const home=document.getElementById("g-w");
if(home&&home.hasAttribute("data-home"))home.innerHTML=renderHome();
if(document.querySelector(".v-glass"))setupGlass();
}
