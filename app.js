(()=>{
const {$,me,hash,upd,out,C,TZ,T}=IQ,role=document.body.dataset.role;let U=me();
if(!U||U.role!==role){location.replace("index.html");return}
const S=role==="student";
const TUT=[["Roshan Alaa Madany","Recitation, Arabic, Tajweed","Arabic, English","Asia/Riyadh",12,"Female"],["Eman Muhamed","Recitation, Arabic, Tajweed","Arabic, English, Russian","Africa/Cairo",12,"Female"],["Ahmad Al-Sayed","Tajweed, Recitation","Arabic, English","Africa/Cairo",8,"Male"],["Maryam Siddiqui","Hifz, Recitation","Urdu, English","Asia/Karachi",7,"Female"],["Yusuf Rahman","Arabic, Tajweed","Arabic, English","Asia/Riyadh",9,"Male"]];
const STU=[["Mohamed Yusuf","United States","Recitation, Hifz, Tajweed","US/Central"],["Mohamed Soeb","Australia","Recitation, Tajweed","Australia/Sydney"],["Sara Ahmed","United Kingdom","Hifz","Europe/London"],["Hassan Raza","Canada","Arabic, Recitation","America/Toronto"]];
const NAV=S?["Dashboard","Find Quran Teachers","Plans & Pricing","Messages"]:["Dashboard","Find Students","Billing","Messages"];
const NK=S?["dashboard","teachers","plans","messages"]:["dashboard","students","billing","messages"];
const SIDE=S?[["dashboard","Dashboard"],["parental","Parental Watch"],["archives","Archives"],["profile","Edit Profile"],["revision","Quran for Revision"]]:[["dashboard","Dashboard"],["profile","Edit Profile"],["schedule","Schedule"],["settings","Account Settings"],["withdraw","Withdrawal Requests"],["demo","Classroom Demo"],["training","Training Area"]];
const hue=n=>"hsl("+[...n].reduce((a,c)=>a+c.charCodeAt(0),0)%360+",45%,40%)";
const av=n=>`<div class="av" style="background:${hue(n)}">${n[0]}</div>`;
const toast=m=>{const t=document.createElement("div");t.className="toast";t.textContent=m;document.body.append(t);setTimeout(()=>t.remove(),2600)};
const modal=h=>{let d=$("#md");if(!d){d=document.createElement("dialog");d.id="md";d.className="m";document.body.append(d);d.onclick=e=>{if(e.target===d)d.close()}}d.innerHTML=h;d.showModal();return d};
const sel=(n,a,v)=>`<select name="${n}"><option value="">Select</option>${a.map(x=>`<option${x===v?" selected":""}>${x}</option>`).join("")}</select>`;
const empty=m=>`<div class="emp">${m}</div>`;
let tab="rec",q="";
const CL=()=>{try{return JSON.parse(localStorage.getItem("iq_cls"))||[]}catch(e){return[]}};
const myCl=()=>CL().filter(c=>c.st!=="done"&&(S?c.s===U.email:true));
const clRows=()=>myCl().map(c=>`<div class="row">${av(S?c.tn:c.sn)}<div class="t"><b>${S?c.tn:c.sn}</b>${c.w} · ${c.st==="live"?"<span style='color:#14573a;font-weight:700'>● Live now</span>":"Scheduled"}</div><a class="btn" href="classroom.html?c=${c.id}&r=${role}">${S?"Join class":"Start class"}</a></div>`).join("")||empty(S?"No classes yet. Invite a tutor to book your free trial.":"No bookings yet. Student invites will appear here.");

const rows=()=>S?TUT.filter(t=>(!U.pg||t[5]===U.pg)&&(!q||t[1].includes(q))).map(t=>`<div class="row">${av(t[0])}<div class="t"><b>${t[0]}</b>★★★★★<br>Can teach: ${t[1]}<br>Languages: ${t[2]} · ${t[3]}<br>Hourly rate: US$ ${t[4]}.00/hr</div><button class="btn alt" data-inv="${t[0]}">${U.inv.some(i=>i.n===t[0])?"Invited ✓":"Invite to teach"}</button></div>`).join("")||empty("No tutors match your filters."):STU.map(s=>`<div class="row">${av(s[0])}<div class="t"><b>${s[0]}</b>Country: ${s[1]}<br>Wants to learn: ${s[2]}<br>Time zone: ${s[3]}</div><button class="btn alt" data-msg="${s[0]}">Message</button></div>`).join("");

const V={
dashboard(){
  const tabs=S?[["rec","Recommended"],["sent","Sent Invites ("+U.inv.length+")"],["past","Past Tutors"]]:[["rec","Recommended"],["recv","Received Invites"],["book","Bookings"]];
  const body=tab==="book"||tab==="recv"?clRows():tab==="rec"?`<p>${S?"Here are some suggested teachers. Connect with a tutor and get closer to the Quran.":"Suggested students who are looking for tutors with your skills and hourly rate."}</p>${rows()}`:tab==="sent"?(U.inv.map(i=>`<div class="row">${av(i.n)}<div class="t"><b>${i.n}</b>Trial requested for ${i.w}</div></div>`).join("")||empty("You have not invited any tutors yet.")):empty("Nothing here yet.");
  return `<h1>Dashboard</h1>${U.vd?"":`<div class="al warn"><span>We have sent a verification link to ${U.email}. Please verify your account (check your spam folder too).</span><button data-x="vd">×</button></div>`}${S?`<div class="al ok">Congratulations! You have received <b>${U.credit} minutes</b> of free classroom time. Tip: invite several tutors to do trial classes of 5 to 10 minutes each.</div>`:`<div class="al ok">Your Iqra wallet has $0.00 available. <a href="#withdraw">Withdraw</a></div><div class="al info">First, watch the <a href="#training">training videos</a>. Once done, you can attempt the test.</div>`}
  <div class="pn" style="margin-bottom:20px"><h3>My Classes</h3>${clRows()}</div><div class="cols"><div class="pn"><div class="tb">${tabs.map(t=>`<button data-tab="${t[0]}" class="${t[0]===tab?"on":""}">${t[1]}</button>`).join("")}</div>${body}</div>
  <div class="pn"><h3>${S?"Current Tutors":"Current Students"}</h3>${empty(S?"You have not hired anyone yet.":"Nobody has hired you yet.")}<a class="btn" href="#${S?"teachers":"students"}">${S?"Find a Tutor":"Find Students"}</a></div></div>`},
teachers(){return `<h1>Find Quran Teachers</h1><div class="pn"><div class="tb">${["",...T].map(x=>`<button data-q="${x}" class="${x===q?"on":""}">${x||"All"}</button>`).join("")}</div>${rows()}</div>`},
students(){return `<h1>Find Students</h1><div class="pn">${rows()}</div>`},
plans(){const P=[["Starter · 8 classes",30],["Standard · 12 classes",42],["Intensive · 20 classes",65]];return `<h1>Plans &amp; Pricing</h1><div class="pn"><div class="f"><p>You currently have <b>${U.credit} free minutes</b> in your account.</p><label>Choose monthly plan<select id="pl">${P.map((p,i)=>`<option value="${i}">${p[0]}</option>`).join("")}</select></label><div style="font:800 34px var(--font-head);color:var(--brand)" id="pp">$30 / month</div><label>Pay with<select><option>Credit / debit card</option><option>PayPal</option></select></label><button class="btn" data-sub>Subscribe</button><small>Credits renew monthly. Cancel any time. (Demo: no payment is taken.)</small></div></div>`},
billing(){return `<h1>Billing</h1><div class="pn"><h3>Earnings</h3><p>Total earned: <b>$0.00</b> · Pending: <b>$0.00</b></p>${empty("Your completed classes and payments will appear here.")}</div>`},
messages(){return `<h1>Messages (0)</h1><div class="pn">${U.inv.length?U.inv.map(i=>`<div class="row">${av(i.n)}<div class="t"><b>${i.n}</b>Waiting for a reply…</div></div>`).join(""):empty("No conversations yet. "+(S?"Invite a tutor to start chatting.":"Message a student to get started."))}</div>`},
parental(){return `<h1>Parental Watch</h1><div class="pn"><p>Follow your child's lessons, attendance and progress notes from here once classes begin.</p>${empty("No children linked yet.")}</div>`},
archives(){return `<h1>Archives</h1><div class="pn">${empty("Recorded classes will be stored here for replay.")}</div>`},
revision(){return `<h1>Quran for Revision</h1><div class="pn"><div class="tb">${Object.keys(Q).map(k=>`<button data-s="${k}" class="${k===cs?"on":""}">${k}</button>`).join("")}</div><div class="q ar">${Q[cs]}</div></div>`},
profile(){return S?V.settings():`<h1>Edit Profile</h1><div class="pn"><form class="f" data-form="prof"><label>About you<textarea name="bio" rows="4" placeholder="Qualifications, experience, teaching style">${U.bio||""}</textarea></label><label>Hourly rate (US$)<input name="rate" type="number" min="3" value="${U.rate}"></label><label>Intro video link<input name="vid" placeholder="https://" value="${U.vid||""}"></label><button class="btn">Save profile</button></form></div>`},
settings(){return `<h1>${S?"Edit Profile":"Account Settings"}</h1><div class="pn"><form class="f" data-form="pw"><h3>Change Password</h3><label>Old password<input type="password" name="o"></label><label>New password<input type="password" name="n"></label><label>Confirm password<input type="password" name="c"></label><button class="btn">Save</button></form><form class="f" data-form="info"><h3>Personal Info</h3><label>Name<input name="name" value="${U.name}"></label><label>Email<input value="${U.email}" disabled></label><label>Phone<input name="phone" value="${U.phone||""}"></label><label>Country${sel("country",C,U.country)}</label><label>Timezone${sel("tz",TZ,U.tz)}</label><label>City<input name="city" value="${U.city||""}"></label><button class="btn">Save</button></form></div>`},
schedule(){return `<h1>Availability Schedule</h1><div class="pn"><div id="sc">${U.sched.map((s,i)=>sr(s,i)).join("")}</div><button class="btn alt" data-add>Add Day</button> <button class="btn" data-save>Save</button></div>`},
withdraw(){return `<h1>Withdrawal Requests</h1><div class="pn"><p>Payouts happen every Friday. Requests made by Monday 12:00 UTC are paid that week; later requests roll to the next Friday.</p><div class="al info">You have not submitted any withdrawal requests yet.</div></div>`},
demo(){return `<h1>Classroom Demo</h1><div class="pn"><p>Try the live classroom: Quran viewer, whiteboard, Noorani Qaida, chat and uploads.</p><a class="btn" href="classroom.html">Open classroom demo</a></div>`},
training(){return `<h1>Training Area</h1><div class="pn">${["How do I create a tutor profile?","How do I create a teaching schedule?","How do I check my system setup?","Using the online classroom"].map(x=>`<div class="row"><div class="t"><b>${x}</b>Video lesson · coming soon</div></div>`).join("")}<p>Note: evaluations are conducted in English.</p></div>`}
};
const Q={"Al-Fatiha":"بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ ۝ ٱلْحَمْدُ لِلَّهِ رَبِّ ٱلْعَـٰلَمِينَ ۝ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ ۝ مَـٰلِكِ يَوْمِ ٱلدِّينِ ۝ إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ ۝ ٱهْدِنَا ٱلصِّرَٰطَ ٱلْمُسْتَقِيمَ ۝ صِرَٰطَ ٱلَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ ٱلْمَغْضُوبِ عَلَيْهِمْ وَلَا ٱلضَّآلِّينَ","Al-Ikhlas":"قُلْ هُوَ ٱللَّهُ أَحَدٌ ۝ ٱللَّهُ ٱلصَّمَدُ ۝ لَمْ يَلِدْ وَلَمْ يُولَدْ ۝ وَلَمْ يَكُن لَّهُۥ كُفُوًا أَحَدٌۢ"};
let cs="Al-Fatiha";
const D=["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"];
const sr=(s,i)=>`<div class="row" data-r="${i}">${sel("d",D,s.d)}<input type="time" name="a" value="${s.a}"><input type="time" name="b" value="${s.b}"><button class="btn alt" data-del="${i}">Remove</button></div>`;

const route=()=>(location.hash||"#dashboard").slice(1);
function draw(){
  const r=V[route()]?route():"dashboard";
  $("#app").innerHTML=`<div class="top"><div class="in"><a class="logo" href="index.html">Iqra Online</a><nav>${NAV.map((n,i)=>`<a href="#${NK[i]}" class="${NK[i]===r?"on":""}">${n}</a>`).join("")}</nav><div class="who"><span>${U.name}</span><button id="lo">Log out</button></div></div></div>
  <div class="shell"><aside class="side">${SIDE.map(s=>`<a href="#${s[0]}" class="${s[0]===r?"on":""}">${s[0]==="demo"||s[0]==="revision"?"▶ ":""}${s[1]}</a>`).join("")}</aside><main class="main">${V[r]()}</main></div>`;
  if(S&&U.onboard&&!$("#md"))onboard()
}
function onboard(){
  const d=modal(`<h3>Help us customise your experience</h3><form class="f" id="ob"><label>Gender${sel("g",["Male","Female"])}</label><label>Country${sel("c",C,U.country)}</label><label>Timezone${sel("z",TZ,U.tz)}</label><label>Would you like a male or female tutor?${sel("p",["Male","Female","No preference"])}</label><label>I want to learn<select name="l"><option value="">All</option>${T.map(x=>`<option>${x}</option>`).join("")}</select></label><button class="btn">Finish!</button></form>`);
  $("#ob").onsubmit=e=>{e.preventDefault();const v=Object.fromEntries(new FormData(e.target));U=upd(u=>{u.onboard=false;u.country=v.c;u.tz=v.z;u.pg=v.p==="No preference"?"":v.p;u.learn=v.l})||U;d.close();q=v.l;toast("Your details are updated");draw()}
}
document.addEventListener("click",e=>{
  const g=a=>e.target.closest(a);let x;
  if(x=g("[data-tab]")){tab=x.dataset.tab;draw()}
  else if(x=g("[data-q]")){q=x.dataset.q;draw()}
  else if(x=g("[data-s]")){cs=x.dataset.s;draw()}
  else if(x=g("[data-x]")){upd(u=>u[x.dataset.x]=1);U.vd=1;draw()}
  else if(x=g("[data-msg]")){toast("Message sent to "+x.dataset.msg+" (demo)")}
  else if(x=g("[data-sub]")){toast("Plan selected. Connect a payment gateway to go live.")}
  else if(x=g("[data-inv]")){const n=x.dataset.inv;if(U.inv.some(i=>i.n===n))return;
    const d=modal(`<h3>Invite ${n}</h3><form class="f" id="iv"><label>Preferred trial time${sel("w",D.map(y=>y+" 6:00 PM"))}</label><button class="btn">Send invite</button></form>`);
    $("#iv").onsubmit=ev=>{ev.preventDefault();const w=new FormData(ev.target).get("w")||"any time";U=upd(u=>u.inv.push({n,w}));localStorage.setItem("iq_cls",JSON.stringify([...CL(),{id:Date.now().toString(36),s:U.email,sn:U.name,tn:n,w,st:"scheduled"}]));d.close();toast("Invitation sent to "+n);draw()}}
  else if(g("[data-add]")){U=upd(u=>u.sched.push({d:"Monday",a:"16:00",b:"18:00"}));draw()}
  else if(x=g("[data-del]")){U=upd(u=>u.sched.splice(+x.dataset.del,1));draw()}
  else if(g("[data-save]")){const s=[...document.querySelectorAll("[data-r]")].map(r=>({d:$("select",r).value||"Monday",a:$("[name=a]",r).value,b:$("[name=b]",r).value}));U=upd(u=>u.sched=s);toast("Schedule saved")}
  else if(g("#lo"))out();
});
document.addEventListener("submit",async e=>{
  const f=e.target.dataset.form;if(!f)return;e.preventDefault();const v=Object.fromEntries(new FormData(e.target));
  if(f==="pw"){if(await hash(v.o)!==U.pw)return toast("Old password is incorrect");if((v.n||"").length<8||v.n!==v.c)return toast("New passwords must match (8+ characters)");const h=await hash(v.n);U=upd(u=>u.pw=h);e.target.reset();toast("Password changed")}
  else if(f==="info"){U=upd(u=>Object.assign(u,v));draw();toast("Profile saved")}
  else{U=upd(u=>Object.assign(u,v,{rate:+v.rate||u.rate}));toast("Profile saved")}
});
document.addEventListener("change",e=>{if(e.target.id==="pl")$("#pp").textContent="$"+[30,42,65][e.target.value]+" / month"});
addEventListener("hashchange",()=>{tab="rec";draw();scrollTo(0,0)});
draw();
})();
