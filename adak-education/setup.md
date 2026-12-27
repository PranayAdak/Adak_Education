# ADAK Education — Simple Local Website

1. Extract the ZIP file.
2. Open `index.html` in a modern browser to view the public website.
3. Open `admin.html` to access the Admin Panel.
4. Default admin username: `admin`.
5. The password is set in `admin.js` (`LOGIN_PASS`). Change it before using the package privately.
6. Admin data is stored in this browser's Local Storage. It does not synchronize across devices or browsers.

No Supabase setup is required.

## Important limitations
This is a static/local starter. Local Storage does not synchronize across devices or browsers. JavaScript-based login is not secure against source inspection. Do not use it for sensitive student data, payments, or production administration on a public website.

## Course link setup
When creating or editing a course in Admin Panel, fill in **Course / Enrollment Link** with the destination URL (for example, a YouTube playlist, course page, or enrollment form). The public course details button opens that URL in a new tab. If a paid course has no course URL, the configured Google Form URL is used as a fallback.
