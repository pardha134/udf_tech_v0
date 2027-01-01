# UDF Tech Services — Frontend Website
A responsive multi-page static corporate website built with HTML, CSS and vanilla JavaScript.

## Pages
- index.html — Home
- about.html — About
- services.html — Services
- industries.html — Industries
- portfolio.html — Portfolio
- contact.html — Contact (mailto-based form; no server/backend)

## Run locally
Open `index.html` in a browser, or use VS Code Live Server.

## Customize before publishing
1. Replace the placeholder UDF logo mark with the official company logo.
2. Verify company description, service offerings, contact email, address and project details.
3. Replace sample portfolio cards with real, approved case studies and images.
4. Add a real form endpoint or backend if enquiries must be stored and delivered reliably.
5. Test all pages on mobile and desktop.

## Deploy on Vercel
1. Import `pardha134/udf_tech_v0` at [vercel.com/new](https://vercel.com/new) and connect GitHub.
2. Choose **Other** as the framework preset, leave the build command empty, and set the output directory to `.`.
3. Deploy. Vercel will publish the site and automatically redeploy when changes are pushed to `main`.
4. Keep the `css`, `js`, and `assets` folders in their current relative locations.


## GIS visuals added
- `assets/udf-logo.png` — shared UDF logo used in the site header and footer.
- `assets/gis-earth-rotation.gif` and `assets/gis-earth-orbit.gif` — animated GIS Earth visuals.
- Homepage includes a GIS-focused hero and an auto-advancing visual slider (7-second interval).
- CSS motion is deliberately slow and respects reduced-motion accessibility settings.
