N2I WEBSITE PACKAGE
===================

Start with N2I-setup-and-hosting-guide.pdf. It covers everything below step by step.

site/                  The website. Upload this whole folder to Cloudflare Pages.
  index.html           Home page
  get-involved.html    Forms: apply, volunteer, partner, donate, contact
  policies.html        Privacy, safeguarding, photo consent, accessibility, registration
  n2i-backend.js       Paste your backend address here to switch on the forms
  support.js           Runs the pages. Do not edit
  assets/              Logos and photos
  _headers             Security settings read by Cloudflare
  robots.txt, sitemap.xml   For search engines

backend/               The free Google backend
  google-apps-script.gs   Paste into Google Apps Script
  README.md               Short setup notes

Contact: info@beevif.org
