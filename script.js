(()=>{
if(document.body.dataset.page!=="home")return;
const {$,apply,COURSES,TEACHERS,tcard}=window.IQRA;

/* hero search */
$("#course").innerHTML='<option value="all">Find Quran tutors</option>'+COURSES.map(c=>`<option>${c.n}</option>`).join("");
$("#find").onclick=()=>{const v=$("#course").value;location.href="teachers.html"+(v!=="all"?"?course="+encodeURIComponent(v):"")};

/* tutors preview */
$("#tutors").innerHTML=TEACHERS.slice(0,3).map(tcard).join("");

/* trust features */
const ic=p=>`<div class="ico"><svg viewBox="0 0 24 24">${p}</svg></div>`;
$("#feats").innerHTML=[
 ['<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/>','Advanced classroom','Video, whiteboard and chat, like sitting next to a teacher.'],
 ['<path d="M4 5h9M8.5 3v2M6 5c1 4 4 7 8 8M12 5c-1 4-3 7-7 9M13 21l4-10 4 10M14.5 18h5"/>','Learn in your language','Study with tutors who teach in your native language.'],
 ['<circle cx="9" cy="8" r="3"/><circle cx="17" cy="9" r="2.5"/><path d="M3 20c0-4 3-6 6-6s6 2 6 6M15 15c3 0 6 1.5 6 5"/>','Multiple teachers','Hire a different tutor for each subject.'],
 ['<circle cx="12" cy="8" r="4"/><path d="M5 21c0-4 3-7 7-7s7 3 7 7"/>','Female Quran teachers','Qualified female tutors are available.'],
 ['<path d="M3 5h18v14H3zM3 9h18"/>','Hand-picked tutors','Choose from vetted Quran tutors.'],
 ['<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="m8.5 12 2.5 2.5 4.5-5"/>','Safe for kids and adults','Parents can stay involved and observe classes.']
].map(f=>`<div class="feat">${ic(f[0])}<div><h3>${f[1]}</h3><p>${f[2]}</p></div></div>`).join("");

/* classroom */
const R=[['Interactive Quran','Follow the text on screen while your tutor highlights letters and marks for you.','one'],['Enhanced learning','Video and audio streaming, text chat and a whiteboard make Tajweed easy to teach online.','grid'],['Parental watch','Parents can watch short video snippets to see how their child is learning.','grid'],['Archiving','Record every class and play it back to practice Tajweed and Hifz.','grid']];
$("#rooms").innerHTML=R.map(r=>`<div class="room"><div class="shot"><div class="scr ${r[2]==='one'?'one':''}">${r[2]==='one'?'سورة الفاتحة':'<span></span>'.repeat(9)}</div></div><div><h3>${r[0]}</h3><p>${r[1]}</p></div></div>`).join("");

/* counters (once, when visible) */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;io.unobserve(e.target);
  const t=+e.target.dataset.n,d=+e.target.dataset.d||0,s=performance.now(),rm=matchMedia("(prefers-reduced-motion:reduce)").matches;
  (function f(n){const p=rm?1:Math.min((n-s)/1400,1);e.target.textContent=(t*p).toLocaleString("en",{minimumFractionDigits:d,maximumFractionDigits:d});if(p<1)requestAnimationFrame(f)})(s)}),{threshold:.6});
document.querySelectorAll("[data-n]").forEach(el=>io.observe(el));

/* testimonials */
const Q=[["Wajid P","United States","#1f6f8b","Alhamdulillah, we are pleased to continue the Quran lessons for my daughter with our tutor. Please let me know how to renew my package."],
["Shahira R","Egypt","#a24a6b","This is perfect for me and I recommend it to my friends. I do one-to-one Hifz classes from home and my Tajweed has improved."],
["Mariam S","United Kingdom","#3a7d44","I would like to thank you for your site, which I am now using to support myself and my son with our Quran study."],
["Firdaous Y","Morocco","#7a5ea8","My Arabic lessons are going great. I am very thankful that I found my tutor, a great way to learn Arabic."],
["A. Islam","Kuwait","#b5651d","My overall experience has been very good. JazakAllah Khair for what you are doing to help others with the Quran."]];
let i=1,timer;const tr=$("#track");
tr.innerHTML=Q.map(q=>`<div class="slide"><div class="card"><div class="av" style="background:${q[2]}">${q[0][0]}</div><h3>${q[0]}</h3><div class="role">Student · ${q[1]}</div><p>${q[3]}</p></div></div>`).join("");
$("#dots").innerHTML=Q.map((q,k)=>`<button aria-label="Show testimonial ${k+1}" data-k="${k}"></button>`).join("");
function go(k){i=(k+Q.length)%Q.length;const sl=tr.children,w=sl[0].offsetWidth,vw=$("#car").offsetWidth;
  tr.style.transform=`translateX(${vw/2-w*(i+.5)}px)`;
  [...sl].forEach((s,n)=>s.classList.toggle("on",n===i));
  [...$("#dots").children].forEach((d,n)=>d.setAttribute("aria-current",n===i));}
function auto(){clearInterval(timer);if(!matchMedia("(prefers-reduced-motion:reduce)").matches)timer=setInterval(()=>go(i+1),5000)}
$("#dots").onclick=e=>{const b=e.target.closest("button");if(b){go(+b.dataset.k);auto()}};
tr.onclick=e=>{const s=e.target.closest(".slide");if(s){go([...tr.children].indexOf(s));auto()}};
$("#car").onkeydown=e=>{if(e.key==="ArrowRight"){go(i+1);auto()}if(e.key==="ArrowLeft"){go(i-1);auto()}};
let sx=null;$("#car").addEventListener("pointerdown",e=>sx=e.clientX);
$("#car").addEventListener("pointerup",e=>{if(sx!==null&&Math.abs(e.clientX-sx)>40){go(i+(e.clientX<sx?1:-1));auto()}sx=null});
addEventListener("resize",()=>go(i));addEventListener("load",()=>{go(i);auto()});go(i);

/* system check (camera and microphone need localhost or https) */
$("#runcheck").onclick=async()=>{
  const ul=$("#results");ul.className="results show";ul.innerHTML="<li><span>Running checks…</span></li>";
  const rows=[];const add=(k,ok,v)=>rows.push(`<li><span>${k}</span><b>${ok?"✓":"✕"} ${v}</b></li>`);
  add("Browser",!!window.RTCPeerConnection,window.RTCPeerConnection?"Supports live video":"Use a recent Chrome, Edge, Firefox or Safari");
  const c=navigator.connection;add("Connection",navigator.onLine&&(!c||!c.downlink||c.downlink>=1.5),navigator.onLine?(c&&c.downlink?c.downlink+" Mbps":"Online"):"Offline");
  try{const d=await navigator.mediaDevices.enumerateDevices();
    const s=await navigator.mediaDevices.getUserMedia({audio:true,video:true});s.getTracks().forEach(t=>t.stop());
    add("Camera",d.some(x=>x.kind==="videoinput"),"Working");add("Microphone",d.some(x=>x.kind==="audioinput"),"Working");
  }catch(e){add("Camera and microphone",false,"Allow access in your browser and try again")}
  ul.innerHTML=rows.join("");};

apply();
})();
