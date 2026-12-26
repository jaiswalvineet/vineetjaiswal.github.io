# vineetjaiswal.com — GitHub Pages website

A responsive, static personal website for Vineet Jaiswal.

## Files

- `index.html` — homepage content
- `about/index.html` — biography and experience (`/about/`)
- `focus/index.html` — areas of focus (`/focus/`)
- `perspectives/index.html` — thought leadership topics (`/perspectives/`)
- `contact/index.html` — contact details and enquiry form (`/contact/`)
- `assets/css/style.css` — responsive visual design
- `assets/js/main.js` — navigation, subtle reveal effects and contact form submission
- `assets/images/` — favicon and social sharing visual

## Deploy to GitHub Pages

1. Download and extract this folder.
2. Copy the contents of this folder into the root of your existing repository:
   `jaiswalvineet/vineetjaiswal.github.io`
3. Keep the existing `CNAME` file containing `vineetjaiswal.com`.
4. Commit and push to `main`.
5. Confirm GitHub Pages deploys successfully.

Example:

```bash
git add .
git commit -m "Build personal website"
git push origin main
```

## Contact form

The contact form uses Web3Forms to send submissions to `connect@vineetjaiswal.com`. Its access key is configured in `contact/index.html`. Web3Forms identifies this as a public key intended for browser-side form submissions; do not put SMTP passwords, Mailgun API secrets or database credentials in the website.

The site is static, so the form sends submissions to Web3Forms rather than connecting directly to an email server. Submit a test enquiry after publishing to confirm delivery.

Web3Forms free-plan limits and terms may change; check its current pricing before relying on it for high-volume use.

## Before publishing

- Check the wording of “Vice President – GenAI at a leading bank in India” against your employer's public-disclosure and outside-activity policies.
- Add a professional photograph only if you want one; no personal photo has been invented or included.
- The article cards are clearly marked “coming soon”. Replace them with real articles or remove the cards before presenting them as published work.
- Test the contact form after verifying the Web3Forms access key.
- Keep your existing domain DNS and Mailgun records unchanged.

## Local preview

The pages use Jekyll layouts and includes, so open a rendered local preview with:

```bash
jekyll serve
```

Then visit http://localhost:4000. This requires Jekyll to be installed.


## Google Analytics

Every page loads the shared Google Analytics setup from `assets/js/analytics.js`, using the existing Measurement ID `G-L2XVLS641Q`.

## Editing page content

Each page has its own folder and `index.html`: edit the relevant page without changing the others. The URLs use clean paths such as `/about/` and `/contact/`. Shared styling is in `assets/css/style.css`, and shared navigation, menu behavior, form behavior and footer year are in `assets/js/main.js`.


## Disclaimer

This is a personal, non-commercial website. The views expressed are personal and do not represent any organisation or entity.


## Shared page structure

The shared navigation is in `components/header.html`, and the shared footer and disclaimer are in `components/footer.html`. Every page loads these components, so edit either file once to update the site-wide header or footer. Individual page content remains in its own `index.html` file.

For a local preview, run `python3 -m http.server 8000` from the repository folder, then open `http://localhost:8000`.
