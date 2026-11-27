IQRA ONLINE - frontend (HTML / CSS / JavaScript only, no backend)

HOW TO OPEN
1. Unzip and open this folder in VS Code (File > Open Folder).
2. Install the "Live Server" extension, right-click index.html > Open with Live Server.
   (No Node.js needed.)

PAGES
Public : index, about, courses, course (?c=hifz), teachers, teacher (?id=0), pricing,
         blog, post (?id=0), faq, contact, privacy, terms, refund
App    : student.html, tutor-dashboard.html, classroom.html
Quick preview of dashboards without signing up: student.html?demo and tutor-dashboard.html?demo

WHERE TO PUT CLIENT CONTENT
common.js  -> top: SITE settings (logo, email, phone, social links, Google Play link)
           -> COURSES, TEACHERS, POSTS, REVIEWS arrays (sample data)
           -> TEACHERS can have  p:"images/tutors/x.jpg"  (photo)  and  v:"videos/x.mp4"  (intro video)
           -> translations (L object: en / ar / ur)
style.css  -> theme colours and fonts are the variables at the very top
index.html -> home stats numbers (data-n="...") are SAMPLE values: replace with real ones
about / faq / privacy / terms / refund .html -> plain HTML text, just edit it
images/ and videos/ -> drop files here

IMPORTANT - WHAT IS NOT REAL YET (needs a backend)
- Sign up / log in are stored in the browser (localStorage) for demo only. Do not use real passwords.
- Contact and trial forms validate but send nowhere.
- Classroom video/chat works only between tabs of the same browser (demo). Real calls need WebRTC + server.
- Dashboard tutors/students/classes are sample data in app.js.
