# ADAK Education — Shared Cloud Setup (Firebase)

এই সংস্করণে Admin-এর Course, Lecture, Quiz/Exam এবং Google Drive PDF Resources Firestore-এ sync হবে। Public visitors login ছাড়াই published content দেখতে পারবে। Admin login হবে Firebase Authentication দিয়ে।

## 1) Firebase project তৈরি
1. https://console.firebase.google.com/ খুলে Add project করো।
2. Project তৈরি হলে Build → Firestore Database → Create database → Production mode নির্বাচন করো।
3. Build → Authentication → Get started → Sign-in method → Email/Password enable করো।
4. Authentication → Users → Add user দিয়ে নিজের Admin email/password তৈরি করো।
5. Project settings → General → Your apps → Web app (</>) add করো। Firebase config থেকে `apiKey`, `authDomain`, `projectId`, `appId` কপি করো।
6. এই ZIP-এ তোমার দেওয়া Web App Configuration আগে থেকেই `config.js`-এ বসানো আছে।

## 2) Admin UID এবং Firestore Rules
1. Firebase Console → Authentication → Users থেকে Admin user-এর UID কপি করো।
2. তোমার দেওয়া Admin UID এই ZIP-এর `firestore.rules` ফাইলে আগে থেকেই বসানো আছে।
3. Firestore → Rules-এ সম্পূর্ণ rules paste করে Publish করো।

Rules public read অনুমতি দেয়, কিন্তু write কেবল নির্দিষ্ট Admin UID-কে দেয়। Firebase config browser-এ visible হওয়া স্বাভাবিক; নিরাপত্তা Firestore Rules ও Authentication দিয়ে enforce হয়।

## 3) প্রথমবার চালু করা
1. সব website files একসাথে hosting-এ upload/deploy করো (index.html, admin.html, config.js, adak-cloud.js, অন্যান্য JS/CSS এবং assets)।
2. `https://তোমার-ডোমেইন/admin.html` খুলে Firebase Admin email/password দিয়ে login করো।
3. প্রথমবার login করলে browser-এর existing local data Firestore-এ seed হবে, যদি cloud document আগে থেকে না থাকে।
4. এরপর Admin Panel-এ Course/Lecture/Quiz/Resource save করলে cloud-এ sync হবে; visitor pages-এ live update আসবে।

## গুরুত্বপূর্ণ
- আগের browser-এর localStorage data প্রথমবার login করা browser থেকে seed হবে। অন্য browser-এর local data নিজে থেকে merge হবে না। পুরোনো content থাকলে প্রথম login-এর আগে সঠিক browser/device থেকে চালাও।
- Firebase project config ও Rules setup না করা পর্যন্ত shared cloud mode চালু হবে না।
- Public exam questions-এ answer key frontend-এ পাঠানো হচ্ছে; high-stakes/proctored exam-এর জন্য server-side grading দরকার।
- Student login নেই। Public read-এ শুধু এই static site-এর content doc expose হচ্ছে। Admin UID ছাড়া কেউ cloud data write করতে পারবে না।
- Firestore free quota/limits আছে; usage বাড়লে billing লাগতে পারে।
- Contact form এখনও mail app flow-এ নির্ভরশীল; shared database integration-এর অংশ নয়।
