(()=>{
const $=(s,r=document)=>r.querySelector(s);

/* ================= SITE SETTINGS: change these when the client's details arrive ================= */
const SITE={
  name:"Iqra Online",
  logo:"",                         /* e.g. "images/logo.svg"  (leave empty to show the text logo) */
  email:"hello@example.com",       /* TODO: real email */
  phone:"+00 000 0000000",         /* TODO: real phone / WhatsApp */
  social:{facebook:"",instagram:"",youtube:""},   /* full URLs; empty = icon shows but goes nowhere */
  playStore:""                     /* Google Play link */
};

/* ================= translations ================= */
const L={
en:{home:"Home",about:"About",courses:"Courses",teachers:"Teachers",pricing:"Pricing",blog:"Blog",faq:"FAQs",contact:"Contact",trial:"Free trial",teach:"Become a tutor",
hero_h:"Learn Quran online with a tutor who fits you",hero_p:"One-to-one live classes in Tajweed, recitation, Hifz and Arabic. Choose from hand-picked teachers, male or female, for kids and adults.",
find:"Find tutors",free_lesson:"Try a free lesson",nocard:"No credit card required.",
s_rating:"Average rating from 3,748 reviews",s_students:"Registered students",s_tutors:"Quran tutors available",s_classes:"Online Quran classes",
steps_h:"3 steps to learn Quran online",steps_p:"From browsing to your first class takes a few minutes.",st1:"Find a tutor",st2:"Select your plan",st3:"Start learning",
meet_h:"Meet our tutors",meet_p:"Choose a tutor and book a free trial with the one you like.",all_t:"View all teachers",
trust_h:"Most trusted platform to learn Quran",trust_p:"Everything you need for a classroom that feels like sitting next to your teacher.",
app_h:"Your Quran class, in your pocket",app_p:"Message your tutor, join live classes and replay recordings from your phone.",
say_h:"What they say about us",say_p:"Swipe, tap the dots, or use the arrow keys.",
room_h:"Advanced classroom to learn Quran online",room_p:"Tools built for teaching recitation, not just video calls.",
check_h:"Check your system compatibility",check_p:"Online classes work best when you and your tutor can hear and see each other. Test your device before your first lesson.",check_btn:"Check your system now",
reg_h:"Register as a tutor",reg_p:"Teach from home and set your own hourly rate.",reg_btn:"Sign up as tutor",
about_h:"About Iqra Online",courses_h:"Our courses",teachers_h:"Our teachers",pricing_h:"Simple pricing",faq_h:"Frequently asked questions",blog_h:"Blog",contact_h:"Contact us",trial_h:"Book a free trial class",
name:"Name",email:"Email",phone:"Phone",course:"Course",time:"Preferred time",msg:"Message",gender:"Gender",male:"Male",female:"Female",password:"Password",confirm:"Confirm password",country:"Country",timezone:"Timezone",select:"Select",
submit:"Request free trial",send:"Send message",create:"Create tutor account",fill:"Please fill in all fields correctly.",sent:"Thank you. Your request has been received.",
tag:"Live one-to-one Quran classes with qualified tutors.",company:"Company",links:"Useful links",legal:"Legal",follow:"Follow us",rights:"All rights reserved.",
profile:"View profile",book:"Book a free trial",readmore:"Learn more",back:"Back",about_p:"Quran learning with qualified teachers, wherever you live.",courses_p:"From first letters to full memorization, pick the course that fits your level.",teachers_p:"Every tutor is verified. Filter by course and open a profile to see qualifications and languages.",pricing_p:"Start with a free trial class. Sibling and referral discounts are available.",blog_p:"Advice for students, parents and teachers.",contact_p:"Book a free trial or ask us anything.",privacy:"Privacy policy",terms:"Terms of service",refund:"Refund policy"},
ar:{home:"الرئيسية",about:"من نحن",courses:"الدورات",teachers:"المعلمون",pricing:"الأسعار",blog:"المدونة",faq:"الأسئلة الشائعة",contact:"اتصل بنا",trial:"حصة تجريبية مجانية",teach:"كن معلمًا",
hero_h:"تعلّم القرآن عبر الإنترنت مع معلم يناسبك",hero_p:"حصص مباشرة فردية في التجويد والتلاوة والحفظ واللغة العربية. اختر من بين معلمين ومعلمات مختارين بعناية للأطفال والكبار.",
find:"ابحث عن معلم",free_lesson:"جرّب حصة مجانية",nocard:"لا حاجة لبطاقة ائتمان.",
s_rating:"متوسط التقييم من 3,748 تقييمًا",s_students:"طلاب مسجلون",s_tutors:"معلمو قرآن متاحون",s_classes:"حصص قرآن عبر الإنترنت",
steps_h:"3 خطوات لتعلّم القرآن عبر الإنترنت",steps_p:"من التصفح إلى حصتك الأولى في دقائق قليلة.",st1:"ابحث عن معلم",st2:"اختر خطتك",st3:"ابدأ التعلّم",
meet_h:"تعرّف على معلمينا",meet_p:"اختر معلمًا واحجز حصة تجريبية مجانية مع من يعجبك.",all_t:"عرض كل المعلمين",
trust_h:"المنصة الأكثر ثقة لتعلّم القرآن",trust_p:"كل ما تحتاجه لفصل دراسي يشبه الجلوس بجانب معلمك.",
app_h:"حصتك القرآنية في جيبك",app_p:"راسل معلمك، وانضم إلى الحصص المباشرة، وأعد مشاهدة التسجيلات من هاتفك.",
say_h:"ماذا يقولون عنا",say_p:"اسحب أو اضغط على النقاط أو استخدم مفاتيح الأسهم.",
room_h:"فصل دراسي متقدم لتعلّم القرآن عبر الإنترنت",room_p:"أدوات مصممة لتعليم التلاوة، وليس مجرد مكالمات فيديو.",
check_h:"تحقق من توافق جهازك",check_p:"تعمل الحصص عبر الإنترنت بأفضل شكل عندما تسمع معلمك وتراه ويسمعك ويراك. اختبر جهازك قبل حصتك الأولى.",check_btn:"افحص جهازك الآن",
reg_h:"سجّل كمعلم",reg_p:"درّس من المنزل وحدد سعر ساعتك بنفسك.",reg_btn:"سجّل كمعلم",
about_h:"عن إقرأ أونلاين",courses_h:"دوراتنا",teachers_h:"معلمونا",pricing_h:"أسعار واضحة",faq_h:"الأسئلة الشائعة",blog_h:"المدونة",contact_h:"اتصل بنا",trial_h:"احجز حصة تجريبية مجانية",
name:"الاسم",email:"البريد الإلكتروني",phone:"الهاتف",course:"الدورة",time:"الوقت المفضل",msg:"الرسالة",gender:"الجنس",male:"ذكر",female:"أنثى",password:"كلمة المرور",confirm:"تأكيد كلمة المرور",country:"الدولة",timezone:"المنطقة الزمنية",select:"اختر",
submit:"اطلب الحصة التجريبية",send:"إرسال الرسالة",create:"إنشاء حساب معلم",fill:"يرجى تعبئة جميع الحقول بشكل صحيح.",sent:"شكرًا لك. لقد استلمنا طلبك.",
tag:"حصص قرآنية مباشرة فردية مع معلمين مؤهلين.",company:"الشركة",links:"روابط مفيدة",legal:"قانوني",follow:"تابعنا",rights:"جميع الحقوق محفوظة.",
profile:"عرض الملف",book:"احجز حصة تجريبية",readmore:"اعرف المزيد",back:"رجوع",about_p:"تعلّم القرآن مع معلمين مؤهلين، أينما كنت.",courses_p:"من الحروف الأولى إلى الحفظ الكامل، اختر الدورة المناسبة لمستواك.",teachers_p:"جميع المعلمين موثّقون. صفِّ حسب الدورة وافتح الملف لرؤية المؤهلات واللغات.",pricing_p:"ابدأ بحصة تجريبية مجانية. تتوفر خصومات للإخوة والإحالة.",blog_p:"نصائح للطلاب وأولياء الأمور والمعلمين.",contact_p:"احجز حصة تجريبية مجانية أو اسألنا أي شيء.",privacy:"سياسة الخصوصية",terms:"شروط الخدمة",refund:"سياسة الاسترداد"},
ur:{home:"ہوم",about:"ہمارے بارے میں",courses:"کورسز",teachers:"اساتذہ",pricing:"قیمتیں",blog:"بلاگ",faq:"عمومی سوالات",contact:"رابطہ",trial:"مفت ٹرائل",teach:"استاد بنیں",
hero_h:"اپنے لیے موزوں استاد کے ساتھ آن لائن قرآن سیکھیں",hero_p:"تجوید، تلاوت، حفظ اور عربی میں لائیو ون ٹو ون کلاسز۔ بچوں اور بڑوں کے لیے منتخب اساتذہ اور استانیوں میں سے چنیں۔",
find:"استاد تلاش کریں",free_lesson:"مفت سبق آزمائیں",nocard:"کریڈٹ کارڈ کی ضرورت نہیں۔",
s_rating:"3,748 جائزوں کی اوسط ریٹنگ",s_students:"رجسٹرڈ طلبہ",s_tutors:"دستیاب قرآن اساتذہ",s_classes:"آن لائن قرآن کلاسز",
steps_h:"آن لائن قرآن سیکھنے کے 3 مراحل",steps_p:"تلاش سے پہلی کلاس تک چند منٹ لگتے ہیں۔",st1:"استاد تلاش کریں",st2:"اپنا پلان چنیں",st3:"سیکھنا شروع کریں",
meet_h:"ہمارے اساتذہ سے ملیں",meet_p:"استاد چنیں اور پسندیدہ استاد کے ساتھ مفت ٹرائل بک کریں۔",all_t:"تمام اساتذہ دیکھیں",
trust_h:"قرآن سیکھنے کا سب سے قابلِ اعتماد پلیٹ فارم",trust_p:"وہ سب کچھ جو ایسی کلاس کے لیے چاہیے جو استاد کے ساتھ بیٹھنے جیسی لگے۔",
app_h:"آپ کی قرآن کلاس، آپ کی جیب میں",app_p:"اپنے استاد کو پیغام بھیجیں، لائیو کلاسز میں شامل ہوں اور ریکارڈنگز اپنے فون پر دیکھیں۔",
say_h:"ہمارے بارے میں وہ کیا کہتے ہیں",say_p:"سوائپ کریں، نقطوں پر ٹیپ کریں یا تیر والی کیز استعمال کریں۔",
room_h:"آن لائن قرآن سیکھنے کے لیے جدید کلاس روم",room_p:"تلاوت سکھانے کے لیے بنائے گئے ٹولز، صرف ویڈیو کال نہیں۔",
check_h:"اپنے سسٹم کی مطابقت جانچیں",check_p:"آن لائن کلاسز اس وقت بہترین چلتی ہیں جب آپ اور آپ کے استاد ایک دوسرے کو سن اور دیکھ سکیں۔ پہلی کلاس سے پہلے اپنا ڈیوائس جانچ لیں۔",check_btn:"ابھی اپنا سسٹم جانچیں",
reg_h:"بطور استاد رجسٹر ہوں",reg_p:"گھر سے پڑھائیں اور اپنی فی گھنٹہ فیس خود طے کریں۔",reg_btn:"بطور استاد سائن اپ کریں",
about_h:"اقرأ آن لائن کے بارے میں",courses_h:"ہمارے کورسز",teachers_h:"ہمارے اساتذہ",pricing_h:"سادہ قیمتیں",faq_h:"اکثر پوچھے گئے سوالات",blog_h:"بلاگ",contact_h:"ہم سے رابطہ کریں",trial_h:"مفت ٹرائل کلاس بک کریں",
name:"نام",email:"ای میل",phone:"فون",course:"کورس",time:"پسندیدہ وقت",msg:"پیغام",gender:"جنس",male:"مرد",female:"خاتون",password:"پاس ورڈ",confirm:"پاس ورڈ کی تصدیق",country:"ملک",timezone:"ٹائم زون",select:"منتخب کریں",
submit:"ٹرائل کی درخواست کریں",send:"پیغام بھیجیں",create:"استاد اکاؤنٹ بنائیں",fill:"براہ کرم تمام خانے درست طریقے سے پُر کریں۔",sent:"شکریہ۔ ہمیں آپ کی درخواست موصول ہو گئی ہے۔",
tag:"مستند اساتذہ کے ساتھ لائیو ون ٹو ون قرآن کلاسز۔",company:"کمپنی",links:"مفید لنکس",legal:"قانونی",follow:"ہمیں فالو کریں",rights:"جملہ حقوق محفوظ ہیں۔",
profile:"پروفائل دیکھیں",book:"مفت ٹرائل بک کریں",readmore:"مزید جانیں",back:"واپس",about_p:"مستند اساتذہ کے ساتھ قرآن سیکھیں، آپ جہاں بھی ہوں۔",courses_p:"پہلے حروف سے مکمل حفظ تک، اپنے درجے کے مطابق کورس چنیں۔",teachers_p:"تمام اساتذہ تصدیق شدہ ہیں۔ کورس کے مطابق فلٹر کریں اور قابلیت و زبانیں دیکھنے کے لیے پروفائل کھولیں۔",pricing_p:"مفت ٹرائل کلاس سے شروع کریں۔ بہن بھائیوں اور ریفرل پر رعایت دستیاب ہے۔",blog_p:"طلبہ، والدین اور اساتذہ کے لیے مشورے۔",contact_p:"مفت ٹرائل بک کریں یا ہم سے کچھ بھی پوچھیں۔",privacy:"پرائیویسی پالیسی",terms:"سروس کی شرائط",refund:"ریفنڈ پالیسی"}
};
let lang="en";try{lang=localStorage.getItem("lang")||"en"}catch(e){}
if(!L[lang])lang="en";
const t=k=>(L[lang]&&L[lang][k])||L.en[k]||"";
const FONT={ar:"Noto+Naskh+Arabic",ur:"Noto+Nastaliq+Urdu"};
function apply(){
  const h=document.documentElement;h.lang=lang;h.dir=lang==="en"?"ltr":"rtl";
  if(FONT[lang]&&!$("#fl-"+lang)){const l=document.createElement("link");l.id="fl-"+lang;l.rel="stylesheet";l.href="https://fonts.googleapis.com/css2?family="+FONT[lang]+"&display=swap";document.head.append(l)}
  document.querySelectorAll("[data-i18n]").forEach(e=>{const v=t(e.dataset.i18n);if(v)e.textContent=v});
}

/* ================= sample data (replace with real data / backend later) =================
   TEACHERS: optional  p:"images/tutors/name.jpg" (photo)  and  v:"videos/name.mp4" (intro video). */
const COURSES=[
{s:"noorani-qaida",n:"Noorani Qaida",lv:"Beginner",d:"8–12 weeks",sh:"Letters, sounds and the first rules of reading.",lg:"Start here if you or your child has never read Arabic script. Your tutor teaches each letter and its sound, how letters join, and then moves on to short words.",pts:["Arabic letters and their sounds","Joining letters into words","Short and long vowels","First rules of reading"]},
{s:"nazra",n:"Nazra",lv:"Beginner",d:"3–6 months",sh:"Read the Quran correctly with a tutor beside you.",lg:"Learn to read the Quran fluently from the Mushaf. Your tutor listens, corrects and keeps your pace steady.",pts:["Reading from the Mushaf","Correct pronunciation","Steady reading speed","Regular tutor feedback"]},
{s:"hifz",n:"Hifz",lv:"All levels",d:"Flexible",sh:"Memorize with daily revision and a clear plan.",lg:"Build a memorization plan that fits your schedule, with new lessons and revision in every class.",pts:["A personal memorization plan","New lesson and revision each class","Progress notes after class","Recorded classes to replay"]},
{s:"tajweed",n:"Tajweed",lv:"Intermediate",d:"3–4 months",sh:"Apply the rules of recitation, letter by letter.",lg:"Learn where each letter comes from and how the rules of recitation change the sound, then practice them aloud.",pts:["Points of articulation","Rules of noon and meem","Elongation rules","Applying rules in recitation"]},
{s:"tafseer",n:"Tafseer",lv:"Advanced",d:"Flexible",sh:"Understand meaning and context, surah by surah.",lg:"Study the meaning, background and lessons of the Quran with a teacher, one surah at a time.",pts:["Meaning of the verses","Background and context","Lessons for daily life","Guided discussion"]},
{s:"arabic",n:"Arabic",lv:"All levels",d:"6+ months",sh:"Speak, read and understand Quranic Arabic.",lg:"Build vocabulary and grammar so you can follow what you recite and read Arabic with confidence.",pts:["Everyday and Quranic vocabulary","Core grammar","Reading and listening practice","Speaking practice"]},
{s:"kids-quran",n:"Kids Quran",lv:"Ages 5–12",d:"Flexible",sh:"Short, friendly classes with a patient teacher.",lg:"Short, gentle classes that keep children engaged. Parents can stay close and follow progress.",pts:["Short, friendly lessons","Letters, reading and short surahs","Patient, kind teachers","Progress updates for parents"]}];
const TEACHERS=[
{n:"Ahmad Al-Sayed",c:["Tajweed","Nazra"],g:"Male",r:8,l:"Egypt",rt:4.9,lg:"Arabic, English",q:"Ijazah in Hafs recitation. 9 years of teaching experience.",h:"#1f6f8b"},
{n:"Maryam Siddiqui",c:["Hifz","Kids Quran"],g:"Female",r:7,l:"Pakistan",rt:4.8,lg:"Urdu, English",q:"Hafiza of the Quran. Specializes in teaching children.",h:"#a24a6b"},
{n:"Yusuf Rahman",c:["Arabic","Tajweed"],g:"Male",r:9,l:"Saudi Arabia",rt:4.9,lg:"Arabic, English",q:"Arabic language graduate. 11 years of teaching experience.",h:"#3a7d44"},
{n:"Fatima Noor",c:["Hifz","Tajweed","Noorani Qaida"],g:"Female",r:8,l:"United Kingdom",rt:4.7,lg:"English, Arabic",q:"Ijazah in Hafs recitation. Teaches adult beginners.",h:"#7a5ea8"},
{n:"Ibrahim Khalil",c:["Tafseer","Arabic"],g:"Male",r:6,l:"Egypt",rt:4.6,lg:"Arabic, French",q:"Tafseer and Islamic studies graduate.",h:"#b5651d"},
{n:"Aisha Karim",c:["Nazra","Noorani Qaida","Kids Quran"],g:"Female",r:7,l:"United States",rt:4.8,lg:"English, Urdu",q:"Teaches kids and sisters-only classes.",h:"#2f6f9f"}];
const POSTS=[
{t:"How to start learning Quran as an adult beginner",d:"12 Nov 2026",x:"It is never too late to begin. Here is a gentle way to start.",b:["Many adults feel shy about starting from the letters. You are not alone, and a good tutor will make the first lessons feel easy.","Begin with Noorani Qaida. Short daily practice of ten to fifteen minutes works better than one long weekly session.","Choose a tutor you feel comfortable with, and use the free trial to check the pace suits you."]},
{t:"5 tips to help your child stay focused in online class",d:"5 Nov 2026",x:"Small changes at home make a big difference to a child's attention.",b:["Pick a quiet spot with good light and keep the screen at eye level.","Keep classes short and at the same time each day so they become a habit.","Sit nearby for the first few lessons, then step back as your child gains confidence."]},
{t:"Hifz revision: a simple weekly plan",d:"28 Oct 2026",x:"Memorizing is only half the work. Revision keeps it strong.",b:["Divide your week into new lesson days and revision days, and never skip revision.","Recite what you learned aloud to your tutor first, before adding anything new.","Use class recordings to listen again and catch small mistakes."]}];
const REVIEWS=[["Wajid P","United States","The lessons are clear and my daughter looks forward to every class."],["Shahira R","Egypt","My Tajweed has improved a lot since I started with my tutor."]];
const slug=n=>(COURSES.find(c=>c.n===n)||COURSES[0]).s;
const avatar=(x,c="")=>x.p?`<div class="av ${c}" style="background:${x.h}"><img src="${x.p}" alt="${x.n}" loading="lazy"></div>`:`<div class="av ${c}" style="background:${x.h}">${x.n[0]}</div>`;
const tcard=(x,i)=>`<div class="tutor">${avatar(x)}<h3>${x.n}</h3><div class="meta">${x.c.join(" · ")} · ${x.l}</div><div class="rate">★ ${x.rt} · $${x.r}/hour</div><a class="btn alt" href="teacher.html?id=${i}" data-i18n="profile">View profile</a></div>`;
window.IQRA={$,t,apply,COURSES,TEACHERS,tcard,slug};

/* ================= header + footer ================= */
const nav=[["index.html","home"],["about.html","about"],["courses.html","courses"],["teachers.html","teachers"],["pricing.html","pricing"],["blog.html","blog"],["faq.html","faq"],["contact.html","contact"]];
const here=location.pathname.split("/").pop()||"index.html";
$("#hdr").innerHTML=`<div class="wrap"><nav><a class="logo${SITE.logo?" has-img":""}" href="index.html">${SITE.logo?`<img src="${SITE.logo}" alt="${SITE.name}">`:SITE.name}</a><button class="burger" type="button" aria-label="Menu" aria-expanded="false">☰</button><div class="links">${nav.map(n=>`<a href="${n[0]}" class="${n[0]===here?"on":""}" data-i18n="${n[1]}">${n[1]}</a>`).join("")}<select id="lang" aria-label="Language"><option value="en">English</option><option value="ar">العربية</option><option value="ur">اردو</option></select><button class="btn ghost auth-nav" type="button" data-auth-open="login">Log In</button><button class="btn alt auth-nav" type="button" data-auth-open="signup">Sign Up</button></div></nav></div>`;
$("#ftr").innerHTML=`<div class="wrap"><div><div class="logo${SITE.logo?" has-img":""}" style="color:#fff">${SITE.logo?`<img src="${SITE.logo}" alt="${SITE.name}">`:SITE.name}</div><p style="opacity:.85;font-size:15px" data-i18n="tag">Live one-to-one Quran classes with qualified tutors.</p></div>
<div><h4 data-i18n="company">Company</h4><a href="about.html" data-i18n="about">About</a><a href="blog.html" data-i18n="blog">Blog</a><a href="faq.html" data-i18n="faq">FAQs</a><a href="contact.html" data-i18n="contact">Contact</a></div>
<div><h4 data-i18n="courses">Courses</h4>${COURSES.slice(0,5).map(c=>`<a href="course.html?c=${c.s}">${c.n}</a>`).join("")}</div>
<div><h4 data-i18n="legal">Legal</h4><a href="privacy.html" data-i18n="privacy">Privacy policy</a><a href="terms.html" data-i18n="terms">Terms of service</a><a href="refund.html" data-i18n="refund">Refund policy</a></div>
<div><h4 data-i18n="follow">Follow us</h4><div class="soc">${[["facebook","f","Facebook"],["instagram","ig","Instagram"],["youtube","yt","YouTube"]].map(([k,l,n])=>`<a href="${SITE.social[k]||"#"}" aria-label="${n}"${SITE.social[k]?' target="_blank" rel="noopener"':""}>${l}</a>`).join("")}</div><a href="#" data-open data-i18n="teach">Become a tutor</a></div></div>
<div class="copy">© ${new Date().getFullYear()} ${SITE.name}. <span data-i18n="rights">All rights reserved.</span></div>`;
$("#lang").value=lang;{const pl=$(".play");if(pl&&SITE.playStore){pl.href=SITE.playStore;pl.target="_blank";pl.rel="noopener"}}
$("#lang").onchange=e=>{lang=e.target.value;try{localStorage.setItem("lang",lang)}catch(x){}apply()};
$(".burger").onclick=()=>{const o=$("#hdr").classList.toggle("open");$(".burger").setAttribute("aria-expanded",o)};
$(".links").addEventListener("click",e=>{if(e.target.closest("a"))$("#hdr").classList.remove("open")});

/* ================= tutor sign-up modal (available on every page) ================= */
document.body.insertAdjacentHTML("beforeend",`<dialog id="dlg"><div class="mh"><h3 data-i18n="reg_btn">Sign up as tutor</h3><button type="button" id="x" aria-label="Close">×</button></div>
<form id="f" novalidate>
<label><span data-i18n="name">Name</span><input name="name" autocomplete="name"></label>
<label><span data-i18n="email">Email</span><input name="email" type="email" autocomplete="email"></label>
<label><span data-i18n="gender">Gender</span><select name="gender"><option value="" data-i18n="select">Select</option><option value="Male" data-i18n="male">Male</option><option value="Female" data-i18n="female">Female</option></select></label>
<label><span data-i18n="password">Password</span><input name="pw" type="password" autocomplete="new-password"></label>
<label><span data-i18n="confirm">Confirm password</span><input name="pw2" type="password" autocomplete="new-password"></label>
<label><span data-i18n="phone">Phone</span><input name="phone" type="tel" autocomplete="tel"></label>
<label><span data-i18n="country">Country</span><select name="country"><option value="" data-i18n="select">Select</option><option>Pakistan</option><option>Egypt</option><option>Saudi Arabia</option><option>United Kingdom</option><option>United States</option><option>Other</option></select></label>
<label><span data-i18n="timezone">Timezone</span><select name="tz"></select></label>
<div class="err" id="err" role="alert"></div>
<button class="btn" type="submit" data-i18n="create">Create tutor account</button></form>
<div class="ok" id="ok" hidden><h3>Request received</h3><p style="color:var(--muted)">We will email you to verify your address and finish your profile.</p><button class="btn alt" type="button" id="done">Close</button></div></dialog>`);
const dlg=$("#dlg"),f=$("#f");
const zones=["Asia/Karachi","Africa/Cairo","Asia/Riyadh","Europe/London","America/New_York","America/Los_Angeles","Asia/Dubai"];
let me="";try{me=Intl.DateTimeFormat().resolvedOptions().timeZone}catch(e){}
f.tz.innerHTML='<option value="">—</option>'+[...new Set([me,...zones].filter(Boolean))].map(z=>`<option${z===me?" selected":""}>${z}</option>`).join("");
document.addEventListener("click",e=>{if(e.target.closest("[data-open]")){e.preventDefault();$("#ok").hidden=true;f.hidden=false;$("#err").textContent="";dlg.showModal()}});
$("#x").onclick=$("#done").onclick=()=>dlg.close();
dlg.onclick=e=>{if(e.target===dlg)dlg.close()};
f.onsubmit=e=>{e.preventDefault();const v=Object.fromEntries(new FormData(f));let m="";
  if(!v.name.trim())m="Enter your name.";
  else if(!/^\S+@\S+\.\S+$/.test(v.email))m="Enter a valid email address.";
  else if(!v.gender)m="Select your gender.";
  else if(v.pw.length<8)m="Password must be at least 8 characters.";
  else if(v.pw!==v.pw2)m="Passwords do not match.";
  else if(v.phone.replace(/\D/g,"").length<7)m="Enter a valid phone number.";
  else if(!v.country||!v.tz)m="Select your country and timezone.";
  $("#err").textContent=m;if(m)return;f.hidden=true;$("#ok").hidden=false;f.reset()};

/* ================= student account forms ================= */
document.body.insertAdjacentHTML("beforeend",`<dialog id="auth-dialog" class="auth-dialog" aria-labelledby="auth-title">
  <div class="auth-head"><div><p class="auth-kicker">IQRA ONLINE</p><h2 id="auth-title">Welcome</h2></div><button type="button" class="auth-close" aria-label="Close">×</button></div>
  <div class="auth-tabs" role="tablist" aria-label="Account forms"><button type="button" class="auth-tab active" data-auth-tab="login" role="tab" aria-selected="true">Log In</button><button type="button" class="auth-tab" data-auth-tab="signup" role="tab" aria-selected="false">Sign Up</button></div>
  <form id="login-form" class="auth-form">
    <label>Email address<input name="email" type="email" autocomplete="email" placeholder="you@example.com" required></label>
    <label>Password<input name="password" type="password" autocomplete="current-password" placeholder="Enter your password" minlength="8" required></label>
    <p class="auth-message" id="login-message" role="status"></p>
    <button class="btn auth-submit" type="submit">Log In</button>
    <p class="auth-switch">New to Iqra Online? <button type="button" data-auth-tab="signup">Create an account</button></p>
  </form>
  <form id="signup-form" class="auth-form" hidden>
    <label>Full name<input name="name" autocomplete="name" placeholder="Your full name" required></label>
    <label>Email address<input name="email" type="email" autocomplete="email" placeholder="you@example.com" required></label>
    <label>Password<input name="password" type="password" autocomplete="new-password" placeholder="At least 8 characters" minlength="8" required></label>
    <label>Confirm password<input name="confirm" type="password" autocomplete="new-password" placeholder="Re-enter your password" minlength="8" required></label>
    <p class="auth-message" id="signup-message" role="status"></p>
    <button class="btn auth-submit" type="submit">Create Account</button>
    <p class="auth-switch">Already have an account? <button type="button" data-auth-tab="login">Log in</button></p>
  </form>
  <p class="auth-demo-note">Demo forms only. Account creation and login will work after a secure backend is connected.</p>
</dialog>`);
const authDlg=$("#auth-dialog");
const setAuthMode=mode=>{
  const isSignup=mode==="signup";
  $("#auth-title",authDlg).textContent=isSignup?"Create your account":"Welcome back";
  $("#login-form",authDlg).hidden=isSignup;$("#signup-form",authDlg).hidden=!isSignup;
  authDlg.querySelectorAll("[data-auth-tab]").forEach(b=>{const active=b.dataset.authTab===mode;b.classList.toggle("active",active);if(b.getAttribute("role")==="tab")b.setAttribute("aria-selected",String(active))});
};
document.addEventListener("click",e=>{
  const opener=e.target.closest("[data-auth-open]");if(opener){setAuthMode(opener.dataset.authOpen);$("#login-message").textContent="";$("#signup-message").textContent="";authDlg.showModal();}
  const tab=e.target.closest("[data-auth-tab]");if(tab){setAuthMode(tab.dataset.authTab)}
});
$(".auth-close",authDlg).onclick=()=>authDlg.close();
authDlg.onclick=e=>{if(e.target===authDlg)authDlg.close()};
$("#login-form").onsubmit=e=>{e.preventDefault();$("#login-message").textContent="The form looks good. Connect a secure backend to verify your account."};
$("#signup-form").onsubmit=e=>{e.preventDefault();const data=new FormData(e.currentTarget);const msg=$("#signup-message");if(data.get("password")!==data.get("confirm")){msg.textContent="Your passwords do not match.";return;}msg.textContent="The form looks good. Connect a secure backend to create your account."};

/* ================= page logic ================= */
const page=document.body.dataset.page;
const qs=new URLSearchParams(location.search);

if(page==="courses"){
  $("#courses").innerHTML=COURSES.map(c=>`<div class="card"><span class="tag">${c.lv}</span><h3>${c.n}</h3><p>${c.sh}</p><p><small>${c.d}</small></p><a class="btn alt" href="course.html?c=${c.s}" data-i18n="readmore">Learn more</a></div>`).join("");
}

if(page==="course"){
  const c=COURSES.find(x=>x.s===qs.get("c"))||COURSES[0];
  document.title=c.n+" – Online Quran Course | Iqra Online";
  const md=$('meta[name="description"]');if(md)md.content=c.sh;
  $("#ctitle").textContent=c.n;$("#csub").textContent=c.sh;
  $("#cbody").innerHTML=`<span class="tag">${c.lv}</span><p>${c.lg}</p><h3>What you will learn</h3><ul>${c.pts.map(p=>`<li>${p}</li>`).join("")}</ul><p><b>Typical length:</b> ${c.d}</p><a class="btn" href="contact.html?course=${c.s}#trial" data-i18n="book">Book a free trial</a>`;
  const tt=TEACHERS.map((x,i)=>[x,i]).filter(([x])=>x.c.includes(c.n));
  $("#ctutors").innerHTML=tt.length?tt.map(([x,i])=>tcard(x,i)).join(""):'<p class="empty">Teachers for this course will be listed soon.</p>';
}

if(page==="teachers"){
  const cats=["All",...COURSES.map(c=>c.n)];let cur=cats.includes(qs.get("course"))?qs.get("course"):"All";
  const draw=()=>{
    $("#tabs").innerHTML=cats.map(c=>`<button aria-pressed="${c===cur}" data-c="${c}">${c}</button>`).join("");
    const list=TEACHERS.map((x,i)=>[x,i]).filter(([x])=>cur==="All"||x.c.includes(cur));
    $("#tutors").innerHTML=list.length?list.map(([x,i])=>tcard(x,i)).join(""):'<p class="empty">No teachers for this course yet.</p>';
    apply();
  };
  $("#tabs").onclick=e=>{const b=e.target.closest("button");if(b){cur=b.dataset.c;draw()}};
  draw();
}

if(page==="teacher"){
  const id=parseInt(qs.get("id"),10),x=TEACHERS[id]||TEACHERS[0];
  document.title=x.n+" – Quran Teacher | Iqra Online";
  const md=$('meta[name="description"]');if(md)md.content=x.n+": "+x.q;
  $("#tn").textContent=x.n;$("#tl").textContent=x.g+" tutor · "+x.l;
  $("#tp").innerHTML=`<div class="two wide">
  <div class="card" style="text-align:center">${avatar(x,"big")}<h3>${x.n}</h3><p>★ ${x.rt} · ${x.l}</p><div class="price">$${x.r}<small> / hour</small></div><a class="btn" href="contact.html?course=${slug(x.c[0])}#trial" data-i18n="book">Book a free trial</a></div>
  <div class="card prose"><h3>Qualifications</h3><p>${x.q}</p><h3>Languages</h3><p>${x.lg}</p><h3>Courses</h3><p>${x.c.map(n=>`<a href="course.html?c=${slug(n)}">${n}</a>`).join(", ")}</p><h3>Intro video</h3>${x.v?`<video class="vid" controls preload="metadata" src="${x.v}"></video>`:`<div class="vid">▶ Intro video</div>`}<h3>Student reviews</h3>${REVIEWS.map(r=>`<div class="rev"><b>${r[0]}</b><span>${r[1]}</span><p>${r[2]}</p></div>`).join("")}</div></div>`;
}

if(page==="pricing"){
  const P=[["Starter",8,30],["Standard",12,42,1],["Intensive",20,65]];
  const CUR={USD:1,GBP:.79,PKR:280}; /* sample rates only */
  const money=(v,c)=>new Intl.NumberFormat("en",{style:"currency",currency:c,maximumFractionDigits:0}).format(v*CUR[c]);
  const draw=()=>{const c=$("#cur").value;
    $("#plans").innerHTML=P.map(p=>`<div class="card plan ${p[3]?"hot":""}"><h3>${p[0]}</h3><div class="price">${money(p[2],c)}<small> / month</small></div><ul><li>${p[1]} one-to-one classes a month</li><li>30 minutes per class</li><li>Every class recorded</li><li>Monthly progress report</li></ul><a class="btn ${p[3]?"":"alt"}" href="contact.html#trial" data-i18n="book">Book a free trial</a></div>`).join("");apply()};
  $("#cur").onchange=draw;draw();
}

if(page==="blog"){
  $("#posts").innerHTML=POSTS.map((p,i)=>`<div class="card"><div class="meta-line">${p.d}</div><h3>${p.t}</h3><p>${p.x}</p><a class="btn alt" href="post.html?id=${i}" data-i18n="readmore">Learn more</a></div>`).join("");
}

if(page==="post"){
  const p=POSTS[parseInt(qs.get("id"),10)]||POSTS[0];
  document.title=p.t+" | Iqra Online Blog";
  const md=$('meta[name="description"]');if(md)md.content=p.x;
  $("#ptitle").textContent=p.t;
  $("#pbody").innerHTML=`<div class="meta-line">${p.d}</div>${p.b.map(x=>`<p>${x}</p>`).join("")}<p><a href="blog.html" data-i18n="back">Back</a></p>`;
}

if(page==="contact"){
  $("#cinfo").textContent=SITE.email+" · "+SITE.phone;
  const tz=(()=>{try{return Intl.DateTimeFormat().resolvedOptions().timeZone}catch(e){return""}})();
  $("#tzn").textContent=tz;
  $("#tcourse").innerHTML=COURSES.map(c=>`<option value="${c.s}">${c.n}</option>`).join("");
  const pre=qs.get("course");if(COURSES.some(c=>c.s===pre))$("#tcourse").value=pre;
  const bind=(id,keys)=>{const fm=$(id);fm.onsubmit=e=>{e.preventDefault();
    const v=Object.fromEntries(new FormData(fm));const bad=keys.some(k=>!(v[k]||"").trim())||!/^\S+@\S+\.\S+$/.test(v.email||"");
    const m=$(".err",fm);m.classList.toggle("good",!bad);m.textContent=t(bad?"fill":"sent");if(!bad)fm.reset()}};
  bind("#tf",["name","email","phone","time"]);bind("#cf",["name","email","msg"]);
  if(location.hash==="#trial")setTimeout(()=>$("#trial").scrollIntoView(),60);
}

apply();
})();

/* dashboard bridge: the original sign-up / log-in forms stay exactly as they were; on success they open the dashboards */
(()=>{const LS=localStorage,J=(k,d)=>{try{return JSON.parse(LS.getItem(k))||d}catch(e){return d}};
const hs=async s=>{try{return[...new Uint8Array(await crypto.subtle.digest("SHA-256",new TextEncoder().encode("iq:"+s)))].map(x=>x.toString(16).padStart(2,"0")).join("")}catch(e){return btoa(s)}};
const say=(id,t)=>{const m=document.getElementById(id);if(m){m.textContent=t;m.classList.remove("good")}};
document.addEventListener("submit",async e=>{const f=e.target,id=f.id;if(!["f","signup-form","login-form"].includes(id))return;
 const v=Object.fromEntries(new FormData(f)),a=J("iq_users",[]),em=(v.email||"").trim().toLowerCase();
 if(id==="login-form"){e.preventDefault();e.stopPropagation();const u=a.find(x=>x.email===em);
  if(!u||u.pw!==await hs(v.password))return say("login-message","Invalid email or password.");
  LS.setItem("iq_me",em);return location.href=u.role==="tutor"?"tutor-dashboard.html":"student.html"}
 const tutor=id==="f",pw=tutor?v.pw:v.password,pw2=tutor?v.pw2:v.confirm;
 const ok=tutor?(v.name.trim()&&/^\S+@\S+\.\S+$/.test(v.email)&&v.gender&&pw.length>=8&&pw===pw2&&v.phone.replace(/\D/g,"").length>=7&&v.country&&v.tz):(v.name.trim()&&pw.length>=8&&pw===pw2);
 if(!ok)return;e.preventDefault();e.stopPropagation();
 if(a.some(x=>x.email===em))return say(tutor?"err":"signup-message","Email has already been taken");
 const role=tutor?"tutor":"student";a.push({role,name:v.name.trim(),email:em,pw:await hs(pw),gender:v.gender||"",phone:v.phone||"",country:v.country||"",tz:v.tz||"",city:"",teach:[],credit:tutor?0:30,onboard:!tutor,inv:[],sched:[],bio:"",rate:8});
 LS.setItem("iq_users",JSON.stringify(a));LS.setItem("iq_me",em);location.href=tutor?"tutor-dashboard.html":"student.html"},true);
})();

/* Sign Up -> choose "Sign up as Student" or "Sign up as Tutor" (as in the reference flow) */
(()=>{
document.body.insertAdjacentHTML("beforeend",`<dialog id="role-dlg" class="auth-dialog"><div class="auth-head"><div><p class="auth-kicker">IQRA ONLINE</p><h2>Create your account</h2></div><button type="button" class="auth-close" aria-label="Close">×</button></div><div class="pick"><p>Claim your free 30-minute trial as a student, or join our team of Quran tutors.</p><button type="button" class="btn auth-submit" data-role="student">Sign up as Student</button><button type="button" class="btn auth-submit dark" data-role="tutor">Sign up as Tutor</button><p class="auth-switch">Already registered? <button type="button" data-role="login">Log in</button></p></div></dialog>`);
const rd=document.getElementById("role-dlg"),ad=document.getElementById("auth-dialog");let pass=0;
const fire=a=>{const b=document.createElement("button");b.setAttribute(a[0],a[1]);document.body.append(b);pass=1;b.click();pass=0;b.remove()};
document.addEventListener("click",e=>{
 if(!pass&&e.target.closest('[data-auth-open="signup"],[data-auth-tab="signup"]')){e.preventDefault();e.stopPropagation();if(ad&&ad.open)ad.close();if(!rd.open)rd.showModal();return}
 const r=e.target.closest("[data-role]");
 if(r&&rd.contains(r)){rd.close();const k=r.dataset.role;fire(k==="tutor"?["data-open",""]:k==="login"?["data-auth-open","login"]:["data-auth-open","signup"])}
 if(e.target===rd||e.target.closest("#role-dlg .auth-close"))rd.close();
 if(e.target.closest("[data-to-tutor]")){if(ad.open)ad.close();fire(["data-open",""])}
},true);
const sf=document.getElementById("signup-form");
if(sf)sf.querySelector(".auth-message").insertAdjacentHTML("beforebegin",`<p style="margin:0;font-size:13px;color:var(--muted)">You are signing up as a student. <b>You will not be able to teach online.</b> If you are a tutor, <button type="button" data-to-tutor style="border:0;background:none;color:var(--brand);font:800 13px var(--font-body);cursor:pointer;padding:0;text-decoration:underline">click here</button> instead.</p>`);
})();
