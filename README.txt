RAKA AGENCIES LIMITED — WEBSITE
================================

FILES
-----
index.html      Home
services.html   Services
coverage.html   Coverage and trade routes
process.html    How a consignment is handled
about.html      Company information
contact.html    Contact details, quote form, FAQ
style.css       All styling (one shared file)
script.js       All behaviour (one shared file)
assets/         logo.png, favicon.png, apple-touch-icon.png, og-image.jpg
README.txt      This file

No build step and no framework. Upload the whole folder to your hosting
account (public_html or www) and the site works.


1. THE LOGO
-----------
Your globe logo is already in place. The artwork was cleaned so it sits on a
pure white background, the empty margins were trimmed, and it was saved as:

  assets/logo.png          header and footer logo (600 x 600, white background)
  assets/logo-512.png      larger copy for print or social profiles
  assets/favicon.png       browser tab icon (64 x 64)
  assets/apple-touch-icon.png  iPhone home screen icon (180 x 180)
  assets/og-image.jpg      social sharing image (1200 x 630, navy background)

Each page uses the same markup in the header and the footer:

  <img class="brand-logo" src="assets/logo.png" alt="RAKA Agencies Limited logo" width="46" height="46">

To use a different logo file, replace assets/logo.png and keep the same name.
If you add a logo with a transparent background, delete the line
"background: var(--white);" from the .brand-logo rule in style.css so the
footer stays navy behind the mark.


2. UPDATE CONTACT DETAILS
-------------------------
The phone numbers, email and address appear in the header, the footer of every
page, and on contact.html. Use Find and Replace in a text editor.

  Phone links look like:   <a href="tel:+256782244353">0782 244 353</a>
  Email links look like:   <a href="mailto:bamwiner@gmail.com">bamwiner@gmail.com</a>
  WhatsApp links look like: https://wa.me/256789390108

WhatsApp uses 0789 390 108. To change it, edit "256789390108" in:
  - script.js  (the whatsappNumber setting near the top)
  - every wa.me link in the six HTML pages

Working hours are on contact.html in the "Working hours" card.
Update the opening hours in the schema data on index.html as well (search for
"openingHoursSpecification").

Replace https://www.rakaagencies.co.ug with your real domain in the canonical
link, the Open Graph tags on each page, and the schema data on index.html.


3. CONNECT THE FORM
-------------------
Done. The form sends to this Formspree endpoint:

  https://formspree.io/f/mkgvdwvz

Messages are emailed to jubileekwikiriza84@gmail.com, because that address is
set inside the Formspree account. To change the inbox, change it in Formspree
(on the form: Settings > Email notifications). The website code stays the same.

What you create (free, about 2 minutes):
1. Open the Formspree setup link from the chat and sign in with
   jubileekwikiriza84@gmail.com. The form name, the fields and the destination email
   are already filled in.
2. Formspree shows your endpoint, for example https://formspree.io/f/abcdwxyz
3. Paste that address in two places on the <form> tag in contact.html:

   <form id="contactForm" action="https://formspree.io/f/abcdwxyz"
         method="POST" novalidate data-endpoint="https://formspree.io/f/abcdwxyz">

4. Open contact.html in a browser and send one test message. It arrives in the
   Formspree inbox and by email straight away.

Notes:
- The free plan allows 50 messages a month. For more, upgrade in Formspree or
  use another service (StaticForms, Web3Forms) and paste its endpoint instead.
  Any service that accepts a JSON post works.
- Until the endpoint is pasted in, the form tells visitors to call or use
  WhatsApp, so no enquiry is lost.
- The hidden "_gotcha" field is a spam trap. Leave it in place.
- A message that arrives in Gmail's spam folder the first time should be marked
  "Not spam" so later ones land in the inbox.


4. PUBLISH THE SITE
-------------------
Option A — cPanel hosting (most common in Uganda):
1. Log in to cPanel and open File Manager.
2. Open public_html.
3. Upload the site folder as a ZIP and choose Extract.
   Make sure index.html sits directly in public_html (or in the folder you
   point the domain at).
4. Visit your domain. Turn on the free SSL certificate (Let's Encrypt) in
   cPanel so the site loads over https.

Option B — any static host (Netlify, Cloudflare Pages, GitHub Pages):
Drag the folder into the dashboard. No settings are needed.

After publishing:
- Send a test message with the contact form.
- Tap the three phone numbers on a phone to confirm they dial.
- Tap the WhatsApp buttons to confirm the chat opens with the message filled in.
- Send a quote request from contact.html?service=Tax%20advisory and check that
  the service is already selected.


5. OPTIONAL EXTRAS
------------------
- Google Map: on contact.html, replace the placeholder box with the embed code
  from Google Maps (Share > Embed a map).
- Team members: on about.html, replace the three dashed placeholders with
  photos, names and roles.
- Statistics or founding year: add them to about.html only if you can confirm
  the numbers. The site deliberately contains no invented figures.
