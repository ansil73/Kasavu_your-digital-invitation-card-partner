# Kasavu Invites – professional multi-page site
Static site with 37 themes, each with its own details page and demo.

## Build and publish

Run `node source/build.js site` from the repository root with Node 18 or later. Keep the existing `site/assets` and `site/demos` directories. Commit both the source and rebuilt pages. GitHub Pages publishes `site/` when main changes.

## Edit themes

- The original nine themes, contact information and add-ons live in `source/data.js`.
- The 28 additional designs, price rules and event programmes live in `source/collection.js`. The first style tag selects the programme.
- `source/invitation.js` generates covers and sample invitations. `source/ornaments.js` builds the shared SVG artwork. The matching CSS and browser script live in `site/assets/invitation.css` and `site/assets/invitation.js`.
- `source/finishes.js` sets the artwork, composition and opening motion for each new theme. Indices 0–7 select a panel in `atelier.webp` and 8–15 in `ceremony.webp`, left to right then top to bottom. Both sheets and the silk backdrop use original AI-generated artwork. Font licences are in `site/assets/fonts/`.
- `site/assets/motion.js` handles pointer tilt, light particles and scroll reveals. The home carousel and saved designs use `site/assets/app.js`.
- Preview locally with `python3 -m http.server 8080 --directory site`. Check the theme filters, demo, photo viewer and order summary before publishing.

## Turn on the growth features (all in `source/data.js`)
- `domain`: your final site address (e.g. https://yourname.in). Enables canonical tags, absolute WhatsApp preview image and sitemap.xml. Rebuild after setting it, then submit sitemap.xml in Google Search Console.
- `formEndpoint`: a Formspree or Netlify Forms URL so every order is also saved as a lead.
- `plausible`: your domain, to track WhatsApp clicks and order steps (cookie-free).
- `instagram`, `gst`: shown in the footer when filled in.

## Connect a domain
Buy a .in or .com, then in Netlify/Cloudflare add the custom domain and follow the DNS steps. HTTPS is automatic.

## Google Business Profile checklist
Create a profile for "Kasavu Invites" (service business, Chirakkadavu, Kottayam), add phone +91 80781 02296, the site link, 5+ sample photos, services and prices; ask real customers for reviews.

## Still needed from you
Delivery time, revision count, payment method/schedule and refund policy (pages currently say they are confirmed on WhatsApp before payment); Instagram handle; PIN code; GST number if registered; sample-couple permission for Archana & Gokul's photos; a business email on your own domain later. Malayalam toggle covers the menu and home headline only; please proofread those strings in `build.js`.
