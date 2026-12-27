# ADAK Education — Full Website Starter

A responsive education website starter with:
- Landing page plus dedicated All Courses page (`courses.html`) with search, filters and course details
- Dedicated Quiz & Exams page (`exams.html`) with exam selection, instructions, timer, question palette, submit and result review
- Free learning section with YouTube links
- Paid-course detail and Google Form enrollment handoff
- local browser storage email/password authentication
- Student dashboard scaffold
- Sample interactive quiz with instant scoring
- local browser storage schema for courses, enrollments, materials, quizzes and attempts
- Admin role checks and a basic course creation panel

## Important scope
This is a runnable starter, not a fully configured production LMS. You must connect your own local browser storage project, Google Form, YouTube URLs, course prices/content, and deploy it. The sample quiz works locally. The database schema is supplied, but a production quiz engine with protected answer keys, full lecture management, payment gateway and automated enrollment workflow requires additional backend work.

## Run locally
1. Extract the ZIP.
2. Open the folder in VS Code.
3. Start a local static server (recommended): `python -m http.server 5500`
4. Visit `http://localhost:5500`.

You can also open `index.html` directly for the public front-end demo, but authentication requires a hosted origin and local browser storage configuration.

## Configure local browser storage
1. Create a local browser storage project.
2. Open SQL Editor and run `supabase/schema.sql`.
3. In Authentication settings, configure your site URL and email confirmation preferences.
4. Copy the Project URL and public anon/publishable key.
5. Paste them into `config.js` as `SUPABASE_URL` and `SUPABASE_ANON_KEY`.
6. Never paste the `service_role` key into `config.js` or browser code.
7. Register your account, find its UUID in local browser storage Authentication → Users, then run:
   `update public.profiles set role='admin' where id='YOUR_USER_UUID';`
8. Sign out and sign in again to refresh your profile role.

## Configure Google Form enrollment
1. Create a Google Form called `ADAK Education — Paid Course Enrollment`.
2. Add required fields: Full name, account email, mobile/WhatsApp, course, language, board/class (if relevant), amount paid, UPI UTR/transaction ID, payment date, payment screenshot upload, and confirmation checkbox.
3. Set file upload access intentionally; Google may require respondents to sign in.
4. Link responses to a Google Sheet.
5. Verify payment against your actual bank/UPI transaction history, not screenshot alone.
6. Paste the form's responder URL into `GOOGLE_FORM_URL` in `config.js`.
7. Update each paid course's enrollment button to use a course-specific prefilled form URL if you want the selected course to be carried into the form.

## Configure YouTube
- Put your real public channel URL in `YOUTUBE_CHANNEL_URL`.
- Replace the example free lesson URLs in `app.js`.
- Paid lectures can be unlisted YouTube videos. Add links only after approving a student's enrollment in the real dashboard workflow.
- Unlisted videos can be copied/shared by anyone who gets the link. This is not DRM or piracy protection.

## Before launch checklist
- Replace sample course details, prices, schedule, syllabus and contact email.
- Configure Google Form and local browser storage.
- Test signup, login, email confirmation, role promotion, RLS and access from a second student account.
- Add a secure server-side quiz grading endpoint before using paid/high-stakes exams. Never expose correct answers in public client-side code.
- Add privacy policy, terms, refund/cancellation policy and contact information.
- Test on mobile and desktop.

## Multi-page navigation
- `index.html`: home page
- `courses.html`: full course directory; linked from Explore All Courses
- `exams.html`: choose a quiz or exam; linked from the home page's Start Quiz / Exam action
- `courses-data.js`, `courses-page.js`: course directory data and behavior
- `exams.js`: sample exam engine with timer, navigation, submission and score review

The included exams are sample/demo questions. Add your actual assessments and connect secure backend grading before using for formal or paid exams.


## Private admin dashboard (no student login)
- Open `admin.html` directly. It is not linked in the public navigation.
- Public students do not get an account/login flow in this version.
- Admin access uses local browser storage email + password authentication and the `profiles.role='admin'` permission. Do not store an admin password in JavaScript or a public config file.
- In local browser storage Dashboard → Authentication → Users, create your own admin user with your email and a strong password.
- Copy that user's UUID, then run in SQL Editor:
  `update public.profiles set role='admin' where id='YOUR_USER_UUID';`
- Add your local browser storage URL and public anon key to `config.js`.
- Run the original `supabase/schema.sql`, then run the new `supabase/admin_cms.sql`.
- Sign in at `/admin.html`. Only a profile with role `admin` can access the dashboard.

## Admin dashboard capabilities
- Add/edit/publish/unpublish/delete courses.
- Add YouTube/PDF/external learning resources to a course.
- Create quizzes/exams, add MCQ questions, options, correct answer and explanation.
- Publish/unpublish assessments.
- Review public exam attempts and scores.
- The public exam page loads published free quizzes from local browser storage and grades answers using database functions. Correct answers are not sent to the browser before submission.

## Important limitation with no student accounts
Because students do not log in, the website cannot securely identify which student purchased a paid course or enforce per-student paid-video access. Keep paid YouTube links private and share them manually only after you verify payment, or later add student accounts / a secure access-code system. Unlisted YouTube links can be reshared by anyone who receives them.


## Simple admin login (no Supabase)
1. Open `admin.html` in your browser (preferably through a local web server).
2. Username: `admin`
3. Password: `ADAK@2026`
4. Admin data is stored in this browser's localStorage. It does not automatically sync to another device/browser.
5. To change the demo credentials, edit `LOGIN_USER` and `LOGIN_PASS` near the top of `admin.js`.

**Security note:** This is a simple starter for personal/local use. The password is visible in JavaScript source and browser storage can be edited. Do not publish it as a secure public admin system or use it for sensitive student/payment data. For real multi-device administration, a server-side authentication and database service is required.

## Official logo and simple setup
- The supplied ADAK Education logo is included in `assets/adak-logo-full.png`.
- The compact emblem is used in website headers, admin panel, and favicon.
- No Supabase account or database is required for this local demo version.
- Admin data is stored in this browser's Local Storage. It does not sync between devices.
- Admin credentials are configured in `admin.js`. JavaScript credentials are visible to anyone who can inspect the source, so this setup is suitable for local/private testing only, not secure public production administration.
- Open `index.html` to view the public website and `admin.html` to open the admin panel.


## About and Contact pages
- `about.html` is the standalone About page.
- `contact.html` is the standalone Contact page. Its form opens the visitor's email application using the current placeholder address `hello@adakeducation.com`; replace this with your official support email before publishing.
- The Admin Dashboard no longer includes an Exam Results tab. Public quiz/exam taking and score display remain available to learners.


## PDF Resources
- Admin Panel → PDF Resources lets the administrator upload PDF files up to 20 MB, categorize them, optionally associate a course, and publish/unpublish or delete them.
- Public visitors can open `resources.html` and download published PDFs.
- Files are stored in the current browser's IndexedDB. This is suitable for a local prototype/testing in the same browser. It does NOT upload files to a public server or make them available to visitors on other devices. A shared hosted storage/backend is required before launching this as a public website.


## Shared Cloud Backend
See `FIREBASE-SETUP-BN.md` to configure Firebase Authentication + Firestore. Until Firebase config and rules are set, the site remains local-preview only.
