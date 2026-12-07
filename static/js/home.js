{
/* ===== Edit everything about you here ===== */
const ME={
  name:"Elliot Harris",
  role:"Software engineer: systems, backend and security",
  bio:"I build software close to the metal: low-level Windows security components, cross-platform endpoint agents and high-throughput backend services, tested rigorously. I’ve worked at McAfee, SenseOn and Provide Technologies, and lately I’m building DoubleAgent, an open-source scanner that protects AI coding agents.",
  meta:[["Based in","Aylesbury, Buckinghamshire, UK"],["Works in","C++, Go, Python, Rust, C#"],["Focus","Endpoint security, Windows internals, backend"]],
  projects:[
    {t:"DoubleAgent",cat:"Security",y:"2026",feat:true,logo:"/img/doubleagent-jade.svg",r:"Open source · Rust",d:"A security scanner that finds AI agent instruction files (AGENTS.md, CLAUDE.md, .cursorrules, Copilot instructions, skills, hooks and more) and flags planted or tampered ones that could hijack coding agents.",
     pts:["Scores each file 0–100 from content rules, provenance and shadowing of trusted parent files","Detects prompt injection, hidden text, credential exfiltration and safety bypasses, mapped to MITRE ATLAS","CLI with watch, TUI and SARIF output for CI, plus baselines, git hooks and reversible quarantine","VS Code extension for live diagnostics; builds for Windows, Linux and macOS"],
     tags:["Rust","SARIF","VS Code","CI"],links:[["Source on GitHub","https://github.com/blam23/DoubleAgent"]]},
    {t:"Broadside",cat:"Games",img:"/img/broadside.webp",y:"2026",r:"GMTK Game Jam 2026 · with NeonNewt",d:"A pirate-ship auto-battler: kit out your boat, then wait for the ships to collide. Builds are uploaded automatically, so other players end up fighting yours.",tags:["Godot","Auto battler","Online"],links:[["Play in browser","https://blambear.itch.io/broadside-gmtk-2026"]]},
    {t:"In The Loop (About Aliens)",cat:"Games",img:"/img/in-the-loop.webp",y:"2025",r:"GMTK Game Jam 2025 · programming",d:"A hand-drawn roguelike bullet hell. An alien trapped in Area 51 puts you in a time loop until you set it free. Art by NeonNewt, music by Joe Black.",tags:["Godot","Bullet hell","Roguelike"],links:[["Play in browser","https://blambear.itch.io/gmtk-2025"]]},
    {t:"Murmurs of Awakening",cat:"Games",img:"/img/murmurs.webp",y:"2024",r:"GMTK Game Jam 2024 · with NeonNewt",d:"A space roguelike: hunt enemy ships, salvage their parts and bolt them onto your own in a ship editor, then push on to the bosses. Updated after the jam with performance fixes and a debug console.",tags:["Godot","Physics","Roguelike"],links:[["Play in browser","https://blambear.itch.io/murmurs-of-awakening"],["Jam write-up","/posts/gmtk-game-jam-2024/"]]},
    {t:"Cookie Factory",cat:"Games",img:"/img/cookie-factory.webp",y:"2023",r:"GMTK Game Jam 2023 · with NeonNewt",d:"For the theme Roles Reversed: a rhythm clicker that flips the idle genre. No idling here, you work hard producing cookies to appease your boss.",tags:["C#","Rhythm","Windows"],links:[["Download on itch.io","https://blambear.itch.io/cookie-factory"],["Jam write-up","/posts/gmtk-game-jam-2023/"],["Source","https://github.com/blam23/gmtk-2023-cookie-factory-src"]]},
    {t:"Down the Rabbit Hole",cat:"Games",img:"/img/rabbit-hole.webp",y:"2026",r:"Brackeys Game Jam 2026.1",d:"A collection of short minigames, made with my niece as a hands-on way to teach her game development.",tags:["Godot","Minigames","Teaching"],links:[["Play in browser","https://blambear.itch.io/down-the-rabbit-hole"]]},
    {t:"AxEng",cat:"Engines",logo:"/img/axeng.svg",g:["#26242e","#17161d","#ff6c2f"],y:"2026",r:"Game engine",d:"A game engine in C++ with Lua scripting, rendering through Dawn, the WebGPU implementation.",tags:["C++","Lua","WebGPU"],links:[["Source","https://github.com/blam23/AxEng"]]},
    {t:"QuickVolumeBar",cat:"Tools",logo:"/img/quickvolumebar.svg",g:["#ff6cc0","#ff48b0","#17161d"],y:"2026",r:"Windows utility",d:"Quickly change volume for Windows overall, or for specific applications.",tags:["C#","Windows"],links:[["Source","https://github.com/blam23/QuickVolumeBar"]]},
    {t:"Janus",cat:"Tools",logo:"/img/janus.svg",g:["#1a8ad0","#0068a8","#ffe800"],y:"2018",r:"Desktop tool",d:"A simple one-way directory synchronisation tool.",tags:["C#","File sync"],links:[["Source","https://github.com/blam23/Janus"]]}
  ],
  xp:[
    {from:"2023",to:"Now",t:"AI training contractor",co:"DataAnnotation · Remote",b:["Train and improve large language models through self-selected, hourly remote projects","Review and compare responses from competing models for accuracy, helpfulness and quality","Stress-test models with hands-on use and adversarial prompting (red teaming) to uncover errors and unsafe outputs"]},
    {from:"2022",to:"Feb – Aug 2022",t:"Senior C++ engineer",co:"SenseOn",b:["Maintained a cross-platform C++ endpoint agent for Windows, Linux and macOS, with Python-based TDD","Helped integrate antivirus alongside endpoint detection and response (EDR)","Worked with security researchers on network connection detection; coached and delegated to junior engineers","Azure Pipelines, containers, Azure SQL Database and Azure Monitor for CI and monitoring"]},
    {from:"2021",to:"Jul 2021 – Feb 2022",t:"Software engineer",co:"Provide Technologies Inc",b:["Built a high-throughput Go messaging system, handling gigabytes per second, that chunked, transmitted and reliably reassembled large payloads for Web3 smart-contract workflows","Built TypeScript and React front ends across several products at a DeFi start-up, with Docker and AWS deployments"]},
    {from:"2018",to:"Jul 2018 – Jul 2021",t:"Software engineer",co:"McAfee",b:["Maintained and extended low-level C++ Windows security components protecting millions of endpoints, with Python for TDD","Designed and built an endpoint event database, profiled and tuned to process and store hundreds of thousands of local events per second","Fixed performance issues across products, helping McAfee first achieve, then maintain, top scores in independent AV-TEST testing"]},
    {from:"2016",to:"Aug 2016 – Sep 2017",t:"Software engineering intern",co:"McAfee (Intel Security)",b:["Built C# and Python tooling for test automation and performance measurement","Worked with support teams to reproduce customer-reported issues"]}
  ],
  skills:[["Languages",["C++","C#","Go","Python","Rust","TypeScript","Lua"]],["Systems and debugging",["Win32 APIs","IPC","Kernel integration","Multithreading","WinDbg","ETW","Profiling"]],["Data and cloud",["PostgreSQL","SQLite","MySQL","LMDB","Azure","AWS","Google Cloud","Docker","Kubernetes"]],["Practice",["TDD","CI and build automation","Agile","Mentoring","Claude Code","Codex"]]],
  edu:[["BSc Computer Science, First Class Honours","Brunel University London · 2014 – 2018"],["Specialisms","Network computing, cybersecurity and artificial intelligence"]],
  awards:[["Game jams","Four GMTK Game Jam entries, 2023 to 2026, made with NeonNewt"],["Teaching","Made Down the Rabbit Hole with my niece for Brackeys Game Jam 2026.1, to teach her game development"],["Game engines","AxEng, my own engine in C++ and Lua on WebGPU"]],
  pitch:"Interested in systems, backend or security work? I’d be glad to hear from you.",
  mail:[97,[4,4,3,31,18,240,227,243,235,210,206,221,245,208,170,188,180,246,188,137,195,129,144]], // obfuscated so the address never appears in the page source
  links:[["GitHub","https://github.com/blam23"],["LinkedIn","https://www.linkedin.com/in/elliotjamesharris"],["itch.io","https://blambear.itch.io"],["elliotharris.co.uk","https://elliotharris.co.uk/"]]
};
/* ========================================== */

const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const hash=s=>{let h=7;for(const c of s)h=(h*31+c.charCodeAt(0))%2147483647;return h||1};

$("name").textContent=ME.name;$("role").textContent=ME.role;$("bio").textContent=ME.bio;
$("meta").innerHTML=ME.meta.map(([k,v])=>`<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join("");

/* --- risograph art generator --- */
const INKS=["var(--pink)","var(--blue)","var(--yel)","var(--org)"];
function art(seed,W,H,id,n){
  let s=seed%2147483647||1;const r=()=>(s=s*16807%2147483647)/2147483647;
  const pick=a=>a[Math.floor(r()*a.length)],M=Math.min(W,H);
  let defs="",body="";
  const order=[...INKS].sort(()=>r()-.5);
  for(let i=0;i<n;i++){
    const c=order[i%order.length],x=r()*W,y=r()*H,sz=M*(.28+r()*.42),rot=Math.round(r()*8)*45,k=pick(["circle","half","stripes","dots","arch","tri","circle","half"]);
    const pid=`${id}p${i}`;
    if(k==="stripes"||k==="dots"){
      const g=6+Math.round(r()*6);
      defs+=k==="stripes"?`<pattern id="${pid}" width="${g*2}" height="${g*2}" patternUnits="userSpaceOnUse" patternTransform="rotate(${rot+45})"><rect width="${g}" height="${g*2}" fill="${c}"/></pattern>`
        :`<pattern id="${pid}" width="${g*2}" height="${g*2}" patternUnits="userSpaceOnUse" patternTransform="rotate(${rot})"><circle cx="${g}" cy="${g}" r="${g*.55}" fill="${c}"/></pattern>`;
      body+=r()<.5?`<circle class="ink" cx="${x}" cy="${y}" r="${sz*.6}" fill="url(#${pid})"/>`
        :`<rect class="ink" x="${x-sz*.7}" y="${y-sz*.45}" width="${sz*1.4}" height="${sz*.9}" fill="url(#${pid})" transform="rotate(${rot%90} ${x} ${y})"/>`;
    }else if(k==="circle")body+=`<circle class="ink" cx="${x}" cy="${y}" r="${sz/2}" fill="${c}"/>`;
    else if(k==="half")body+=`<path class="ink" d="M${-sz/2} 0A${sz/2} ${sz/2} 0 0 1 ${sz/2} 0Z" fill="${c}" transform="translate(${x} ${y}) rotate(${rot})"/>`;
    else if(k==="arch"){const w=sz*.18;body+=`<path class="ink" d="M${-sz/2} 0A${sz/2} ${sz/2} 0 0 1 ${sz/2} 0" fill="none" stroke="${c}" stroke-width="${w}" transform="translate(${x} ${y}) rotate(${rot})"/>`}
    else body+=`<path class="ink" d="M0 ${-sz/2}L${sz*.5} ${sz*.4}L${-sz*.5} ${sz*.4}Z" fill="${c}" transform="translate(${x} ${y}) rotate(${rot})"/>`;
  }
  /* one small solid anchor dot, like a registration mark */
  body+=`<circle class="ink" cx="${W*(.15+r()*.7)}" cy="${H*(.15+r()*.7)}" r="${M*.05}" fill="${order[0]}"/>`;
  return `<defs>${defs}</defs><g style="isolation:isolate">${body}</g>`;
}

/* hero poster, drawn at real size */
let pSeed=hash(ME.name);
const ps=$("posterSvg");
const drawPoster=fresh=>{const W=ps.clientWidth||600,H=ps.clientHeight||420;ps.setAttribute("viewBox",`0 0 ${W} ${H}`);ps.innerHTML=art(pSeed,W,H,"h"+pSeed,W<520?6:8);ps.classList.toggle("fresh",!!fresh)};
const posterRO=new ResizeObserver(()=>drawPoster(false));posterRO.observe(ps);
$("reprint").addEventListener("click",()=>{pSeed=(pSeed*48271)%2147483647;drawPoster(true)});

/* projects */
const cats=["All",...new Set(ME.projects.map(p=>p.cat))];
let cur="All";
$("grid").innerHTML=ME.projects.map((p,i)=>`<article class="proj${p.feat?" feat":""}" data-cat="${esc(p.cat)}">
  ${p.logo?`<div class="art logoart"${p.g?` style="--g1:${esc(p.g[0])};--g2:${esc(p.g[1])};--d:${esc(p.g[2])}"`:""}><img src="${esc(p.logo)}" alt="${esc(p.t)} logo"></div>`:p.img?`<div class="art"><img src="${esc(p.img)}" alt="${esc(p.t)} cover art" loading="lazy"></div>`:`<div class="art"><svg viewBox="0 0 630 500" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Print artwork for ${esc(p.t)}">${art(hash(p.t),630,500,"a"+i,5)}</svg></div>`}
  <div class="body"><div class="top"><h3>${esc(p.t)}</h3><span class="yr">${esc(p.y)} · ${esc(p.cat)}</span></div>
  <p><b class="out">${esc(p.r)}.</b> ${esc(p.d)}</p>${p.pts?`<ul class="pts">${p.pts.map(x=>`<li>${esc(x)}</li>`).join("")}</ul>`:""}
  <ul class="tags">${p.tags.map(t=>`<li>${esc(t)}</li>`).join("")}</ul><div class="plinks">${p.links.map(([l,u])=>(u.startsWith("http")?`<a href="${esc(u)}" target="_blank" rel="noopener">${esc(l)} ↗</a>`:`<a href="${esc(u)}">${esc(l)} →</a>`)).join("")}</div></div></article>`).join("")+`<p class="empty" id="none" hidden>No projects in this category yet.</p>`;
const renderChips=()=>{$("chips").innerHTML=cats.map(c=>`<button class="chip" type="button" data-c="${esc(c)}" aria-pressed="${c===cur}">${esc(c)}</button>`).join("")};
const filter=()=>{let n=0;document.querySelectorAll(".proj").forEach(el=>{const on=cur==="All"||el.dataset.cat===cur;el.hidden=!on;n+=on});$("none").hidden=n>0};
renderChips();
$("chips").addEventListener("click",e=>{const b=e.target.closest(".chip");if(!b)return;cur=b.dataset.c;renderChips();filter();try{localStorage.setItem("pf-cat",cur)}catch(_){}});
try{const saved=localStorage.getItem("pf-cat");if(saved&&cats.includes(saved)){cur=saved;renderChips();filter()}}catch(_){}

/* experience, skills, education */
$("xp").innerHTML=ME.xp.map(x=>`<li><div class="when">${esc(x.from)}<small>${esc(/\d{4}.*\d{4}|–/.test(x.to)?x.to:"to "+x.to)}</small></div>
  <div><h3>${esc(x.t)}</h3><p class="co">${esc(x.co)}</p></div>
  <ul>${x.b.map(b=>`<li>${esc(b)}</li>`).join("")}</ul></li>`).join("");
$("sk").innerHTML=ME.skills.map(([h,l])=>`<div class="sk"><h3>${esc(h)}</h3><ul>${l.map(s=>`<li>${esc(s)}</li>`).join("")}</ul></div>`).join("");
const pairs=a=>a.map(([b,s])=>`<li><b>${esc(b)}</b><span>${esc(s)}</span></li>`).join("");
$("ed").innerHTML=pairs(ME.edu);$("aw").innerHTML=pairs(ME.awards);

/* contact */
$("pitch").textContent=ME.pitch;
/* the address is decoded only when someone clicks, so scrapers never see it */
const mailAddr=()=>{const[k,e]=ME.mail;return String.fromCharCode(...e.map((c,i)=>c^((k+i*7)&255)))};
$("mailto").addEventListener("click",()=>{location.href="mailto:"+mailAddr()});
$("links").innerHTML=ME.links.map(([l,u])=>`<li><a href="${esc(u)}" target="_blank" rel="noopener">${esc(l)} ↗</a></li>`).join("");
$("copy").addEventListener("click",async e=>{const b=e.currentTarget;try{await navigator.clipboard.writeText(mailAddr());b.textContent="Copied ✓"}catch(_){b.textContent=mailAddr()}setTimeout(()=>b.textContent="Copy email",2200)});
}
