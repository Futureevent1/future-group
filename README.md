# Future Events Homes & Property — website starter

A responsive, premium-style static website starter for **Future Events Homes & Property**. It uses plain HTML, CSS and JavaScript: no build step, framework, package installation or paid service is required.

## Included
- Responsive landing page and mobile navigation
- Property category filters and text search
- Property enquiry form that prepares a WhatsApp message
- Services, company positioning and contact sections
- Draft privacy and terms pages
- GitHub Pages-ready static files

## Before publishing — important
1. Open `config.js`.
2. Replace `whatsappNumber` with the official WhatsApp number in international format, digits only. Example format: `2348012345678`.
3. Replace `email` and `displayPhone` with verified company contact details.
4. Replace the illustrative property cards and images with real, authorised, verified listings. The current cards are examples, **not live offers**.
5. Review `privacy.html` and `terms.html` with a Nigerian lawyer and update them to reflect the real business and its data practices.
6. Confirm that the business name, logo, domain and all claims are authorised for use.

## Run locally
- Open `index.html` in a modern browser; or
- In VS Code, use the Live Server extension and choose **Open with Live Server**.

No `npm install` or compilation is required.

## Publish with GitHub Pages
1. Create a GitHub repository, for example `future-events-homes`.
2. Upload the contents of this folder to the repository root (make sure `index.html` is at the root).
3. In the repository, open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select branch `main` and folder `/ (root)`, then save.
6. GitHub will provide the published Pages address after deployment completes.

You can connect a custom domain later in **Settings → Pages → Custom domain**. Configure the matching DNS records with your domain provider and enable HTTPS when GitHub makes it available.

## Functional scope and honest limitations
This is a frontend starter. The enquiry form opens WhatsApp with a pre-filled message; the visitor must press Send in WhatsApp. It does not store leads in a database, authenticate users, process payments, verify property title, or provide a live listing management dashboard. Those features require a secure backend and operational processes. Do not collect deposits or sensitive documents through this static website.

## Suggested next production phase
- Backend/API and secure admin login
- Database-backed listings and availability
- Staff/vendor roles and audit logs
- Lead management and consent records
- Secure payment integration through a licensed provider, only when needed
- Listing verification workflow and document controls
- Analytics, monitoring, backups and security review

## Brand direction
Forest green, warm ivory and muted gold; editorial serif headlines; calm, high-trust property advisory positioning.
