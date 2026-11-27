(()=>{
const LS=localStorage,J=(k,d)=>{try{return JSON.parse(LS.getItem(k))||d}catch(e){return d}};
const users=()=>J("iq_users",[]),save=u=>LS.setItem("iq_users",JSON.stringify(u));
const hash=async s=>{try{return[...new Uint8Array(await crypto.subtle.digest("SHA-256",new TextEncoder().encode("iq:"+s)))].map(x=>x.toString(16).padStart(2,"0")).join("")}catch(e){return btoa(s)}};
const esc=v=>String(v==null?"":v).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const safe=u=>u&&{...u,name:esc(u.name),bio:esc(u.bio),city:esc(u.city),phone:esc(u.phone),email:esc(u.email)};
const me=()=>safe(users().find(u=>u.email===LS.getItem("iq_me")));
const upd=f=>{const a=users(),u=a.find(x=>x.email===LS.getItem("iq_me"));if(u){f(u);save(a)}return safe(u)};
window.IQ={$:(s,r=document)=>r.querySelector(s),me,hash,upd,out:()=>{LS.removeItem("iq_me");location.href="index.html"},
 C:["Pakistan","Saudi Arabia","Egypt","United Arab Emirates","United Kingdom","United States","Canada","Australia","Malaysia","Other"],
 TZ:["Asia/Karachi","Asia/Riyadh","Africa/Cairo","Asia/Dubai","Europe/London","America/New_York","America/Chicago","America/Los_Angeles","Australia/Sydney"],
 T:["Recitation","Arabic","Hifz","Tajweed"]};
/* open student.html?demo or tutor-dashboard.html?demo to preview without signing up */
const r=document.body.dataset.role;
if(location.search.includes("demo")&&!me()){const em=`demo.${r}@iqra.online`;let a=users();
 if(!a.some(u=>u.email===em)){a.push({role:r,name:"Demo "+(r==="tutor"?"Tutor":"Student"),email:em,pw:"",gender:"Female",phone:"",country:"Pakistan",tz:"Asia/Karachi",city:"Lahore",teach:["Recitation","Tajweed"],credit:30,onboard:r==="student",inv:[],sched:[],bio:"",rate:8});save(a)}
 LS.setItem("iq_me",em)}
})();
