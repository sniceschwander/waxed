# Wax & Tan by Sandra

A responsive, static, single-page website in the Neon Sunset theme.

## Open locally

Extract the ZIP and open `index.html` in a browser. No installation or build process is required. For a local development server, open the project folder in VS Code and use Live Server, or run `python3 -m http.server 8000` in the folder.

## Edit the site

- `index.html`: text, page sections, FAQ, policies, contact and business hours.
- `css/styles.css`: color palette, typography, layout and responsive styles.
- `js/main.js`: navigation behavior and booking link configuration.
- `assets/images/`: logo, headshot and treatment photo.

## Before launch

1. Confirm service names, prices, address, contact information, Instagram handle, hours, policies and the Brazilian offer against Sandra's latest materials.
2. In `js/main.js`, update `SITE_SETTINGS.bookingUrl`, `SITE_SETTINGS.specialUrl` and `SITE_SETTINGS.specialLabel` when the new booking system is ready. Also update corresponding fallback href values in `index.html`.
3. Replace the screenshot-derived images with Sandra's original, approved high-resolution photos. Ensure treatment-photo permission.
4. Test the site on desktop and mobile, check external links, and verify all booking flows.
5. Deploy the contents of this folder to your static hosting provider. Point the chosen domain to the hosting provider.

Google Fonts is optional; the site includes local font fallbacks. Booking and social links need internet access. The website is not published, and no reservations are handled by the website itself.
