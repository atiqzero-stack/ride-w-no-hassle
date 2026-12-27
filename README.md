# Ride With No Hassle: Car Rental Website

A static website built with plain HTML, CSS and JavaScript. There's no build step and nothing to install.

## Preview it

Open `index.html` in your browser, or run a local server:

```bash
python3 -m http.server 8000   # then visit http://localhost:8000
```

## Files

| File | What it is |
|---|---|
| `index.html` | All page content: hero, fleet, how it works, booking, FAQ, contact |
| `css/styles.css` | Styling. Change brand colors in `:root` at the top |
| `js/main.js` | Fleet list, filters, price calculator, form handling |

## Make it yours: checklist

- [ ] **Business email:** `BUSINESS_EMAIL` at the top of `js/main.js`
- [ ] **Your cars and prices:** the `FLEET` list in `js/main.js`
- [ ] **Pickup locations:** the two `<select name="location">` lists in `index.html`
- [ ] **Contact details:** address, phone, email and hours in the Contact section of `index.html`
- [ ] **Extras and prices:** the checkboxes in the booking form (`data-price` = $ per day)
- [ ] **Policies:** the FAQ answers (age, deposit, fuel, cancellation) should match your real terms
- [ ] **Brand colors:** `--brand` and `--ink` in `css/styles.css`

## How bookings work right now

When a customer submits the booking form, their email app opens with the booking details pre-filled, addressed to `BUSINESS_EMAIL`. This works with no server, but it depends on the customer having an email app set up.

**Recommended upgrade:** use a form service such as [Formspree](https://formspree.io), Netlify Forms or Basin so requests come straight to your inbox. In `js/main.js`, replace the `window.location.href = "mailto:..."` line with a `fetch()` POST to the service's endpoint.

For real-time availability or online payment, you'd need a backend or a rental booking platform. That's a bigger step, best taken once the site is live.

## Put it online (free)

- **Netlify:** drag this folder onto https://app.netlify.com/drop
- **GitHub Pages:** push to a repo, then go to Settings → Pages → deploy from the `main` branch
- **Cloudflare Pages:** connect the repo, with no build command and `/` as the output directory

Then connect your own domain in the host's settings.
