# PN Enterprises — Five-page website

A responsive React + Vite website with five separate routes:
- `/` — Home
- `/about` — About PN Enterprises and proprietor Pradeep Yadav
- `/products` — Product catalogue (no prices)
- `/why-us` — Why choose PN Enterprises
- `/contact` — Contact and WhatsApp enquiry form

## Run locally
1. Install Node.js LTS: https://nodejs.org/
2. Open this folder in VS Code.
3. Run `npm install`
4. Run `npm run dev`
5. Open the local URL printed in the terminal.

## Production build
Run `npm run build`. Vite creates the deployable site in `dist/`.

## Deploy on Vercel
1. Push this project to a GitHub repository.
2. Import the repository at https://vercel.com/.
3. Framework preset: Vite; Build command: `npm run build`; Output directory: `dist`.
4. The included `vercel.json` rewrites direct page visits (such as `/about`) to the React app.
5. Add the client's domain in Vercel Project Settings → Domains.

## Business configuration
- Business: PN Enterprises
- Proprietor: Pradeep Yadav
- GSTIN: 27BAPPY7113N1ZS
- WhatsApp/mobile: +91 80806 13209
- Address: Plot No. 734, S/N 3/6, Waghiwali Village, Vishwabharati Phata, Bhiwandi–Wada Road, Bhiwandi, Maharashtra – 421302

The inquiry form does not save data or take payment. It opens WhatsApp with the visitor's enquiry prefilled; the visitor reviews and sends the message. No prices or specific cement brand are shown.

Before going live, confirm the business phone, address, product descriptions and replace demo stock photos with client-approved photographs. Owner biography text is intentionally limited to the supplied proprietor name and business context.
