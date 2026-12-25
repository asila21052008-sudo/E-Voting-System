SECUREVOTE - PROFESSIONAL E-VOTING SYSTEM DEMO

PAGES (all linked together)
1. index.html             Login
2. signup.html            Voter sign up
3. otp.html               OTP verification
4. home.html              Homepage
5. voting.html            Candidate ballot / vote
6. results.html           Results and current leader
7. admin.html             Admin candidate management
8. admin-dashboard.html   Admin dashboard and logout

HOW TO USE
1. Download and extract this ZIP.
2. Keep all HTML, CSS and JS files in the same folder.
3. Open index.html in a browser, or upload ALL files to the root of your GitHub repository.
4. Open the GitHub Pages website URL ending in / (it loads index.html).

ADMIN LOGIN
Email: admin@evote.com
Password: Admin@123

VOTER DEMO FLOW
Sign up -> OTP page -> enter 123456 -> Homepage -> Voting -> Results.
After sign-up, login with the same email and password, then verify OTP 123456.

FEATURES
- Login with show/hide password
- Forgot password demo interaction
- Google sign-in demo button
- Voter sign-up and OTP demo
- Homepage navigation
- Candidate selection and one vote per registered email in this browser
- Results page
- Admin candidate management
- Admin dashboard with counts and logout
- Responsive purple and white interface

IMPORTANT
This is a front-end academic project demonstration, not a real secure voting platform.
The Google button is a placeholder; real Google OAuth needs configuration.
Forgot password is a demo message; real password reset requires a backend/email service.
OTP 123456 is a fixed demo code; real OTP must be generated and sent securely by a server.
Data is stored in browser localStorage, so it is limited to the same browser/device and can be edited or cleared.
For a real election, implement server-side authentication, database storage, identity verification,
encrypted ballots, audit logs, role-based access control, and independent security testing.
