becca consultancy · wearebecca.com redesign
============================================

PAGES
  index.html      Home
  about.html      About (incl. Meet the founder, #founder)
  services.html   Services (anchors kept from the old site, e.g. #brand-strategy)
  work.html       Our Work (HYDA feature + Agon, PMKConsult, Devar, Aati)
  contact.html    Contact + FAQs
  404.html        Page not found

BRAND
  Colours   cream #efebe3, ink #504d4b, taupe accent #a3968a
  Fonts     Giaza (headings, built into assets/css/style.css), Montserrat (body, Google Fonts)
  Logos     assets/img/becca-logo-ink.png and becca-logo-cream.png

BEFORE GOING LIVE
  1. Client photos and logos are all included in assets/img/clients.
  2. Contact form: it currently opens the visitor's email app with the enquiry filled in.
     To send straight from the site, add data-endpoint="YOUR-FORM-URL" to the <form> in
     contact.html (works with Formspree, Netlify Forms, Basin etc.).
  3. Phone is shown as +971 55 160 3874 (the old site had an extra 0 after +971).
  4. vercel.json turns on clean URLs, so old links like /about and /services keep
     working on Vercel.

EDITING
  The pages are plain HTML. Text can be edited directly in each .html file.
  All styling lives in assets/css/style.css; interactions in assets/js/main.js.

HERO VIDEO
  assets/video/becca-hero-eyes.mp4 is the eyes film from the current homepage,
  re-compressed to 1.8 MB, with assets/img/becca-hero-eyes-poster.jpg shown while
  it loads. It runs full width behind the headline with an ink gradient; on phones
  it shows as a band above the copy. Visitors with "reduce motion" switched on see
  the still frame. An alternative cut made from the Instagram reels is saved in
  Downloads/becca/footage/becca-reels/becca-hero-reels-cut.mp4.
