Suburban Earthworks Ltd — website
==================================

A static lead-generation website for Suburban Earthworks Ltd,
Christchurch (landscaping, driveways, asphalt, concrete, earthworks).

FILES
-----
index.html        Homepage (hero, services index, quote dial, gallery, CTA, contact)
services.html     All five services with detail and enquiry CTAs
about.html        Company story, service area
gallery.html      Work gallery
contact.html      Contact details + enquiry form
sitemap.xml       XML sitemap (update the domain if it changes)
robots.txt        Robots rules
assets/
  css/styles.css  All styling (one file, no framework)
  js/main.js      Menu, scroll reveals, quote dial, form (no dependencies)
  brand/          ORIGINAL company logo (logo.png), alternate logo, favicon
  img/            Site imagery (generated trade-scene photography; original company photos marked "original-")
  fonts/          Self-hosted variable fonts: Imbue (display), Albert Sans (text). SIL OFL.

DEPLOYMENT (cPanel / GitHub Pages / Netlify / Cloudflare Pages)
---------------------------------------------------------------
1. Upload the contents of this folder to your web root (public_html, or the
   site folder your host gives you). No build step, no dependencies.
2. Point your domain at it.
3. If you deploy to a domain other than www.suburbanearthworks.co.nz, search
   and replace the domain in sitemap.xml, robots.txt and the canonical/OG tags
   in each HTML file.

NOTES
-----
- Phone and email links are live (tel: and mailto:).
- The enquiry form has no backend. It opens the visitor's email app with the
  details filled in, addressed to suburbanearth@gmail.com. To make it a true
  server-backed form, wire the submit in assets/js/main.js (marked
  "enquiry form") to your form endpoint (Netlify Forms, Formspree, or your
  own script) — one small change.
- Business facts used (phone 021 455 740, email suburbanearth@gmail.com,
  P.O. Box 21337 Edgeware Christchurch 8143, Mon–Fri hours, Christchurch and
  greater Canterbury coverage) come from the original website ZIP.
- Imagery: trade-scene photographs were generated for this build (the
  original site's two project photos are included as "original-*" files and
  used on the page). Replace with your own job photos whenever you like —
  same file names is easiest.

© Suburban Earthworks Ltd. Website files delivered as a static site.
