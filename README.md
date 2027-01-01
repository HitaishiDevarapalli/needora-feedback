# Needora feedback site

A small separate site: four feedback forms and a private dashboard. Plain HTML, CSS and JavaScript, no build step.

- `/customer`, `/business`, `/website`, `/admin`: the forms. Add `#problem` to open only the problem page.
- `/dashboard`: the answers, for Needora admins only (same sign-in as Needora Admin).

On Vercel: import this repository and press Deploy. No settings or environment variables are needed.
The address and key in `shared.js` are public by design. The database decides what they can do: anyone can send an answer, and only active Needora admins can read one.
