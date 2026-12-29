# GharHisab

Free construction calculators for Indian homeowners — tiles, paint, cement/concrete,
bricks, steel and house construction cost. Minimal white/blur (glass) design,
mobile-first, no sign-up. Built to earn through Google AdSense once content grows.

## Stack
- **Frontend:** single fast static page (`index.html`) — best for SEO, AdSense and Vercel free hosting
- **GitHub:** source code + history
- **Vercel:** hosting + automatic deploys from GitHub
- **Supabase:** optional — saved estimates / pre-launch feedback (see `supabase/schema.sql`)
- **WhatsApp:** share estimates + pre-launch feedback via `wa.me` links
- **Namecheap:** domain

## Run locally
Open `index.html` in a browser, or:
```bash
python3 -m http.server 8000
# visit http://localhost:8000
```

## Connect the accounts (owner does this — accounts must be in your name)
1. **GitHub** — create a free account, create a repo named `gharhisab`, upload these files
   (or connect GitHub in Muse and ask chaddi to push).
2. **Vercel** — sign up with GitHub → Add New Project → import `gharhisab` → Deploy.
   Every GitHub push then auto-deploys. You get a free `*.vercel.app` URL immediately.
3. **Supabase** — create a free project → SQL Editor → run `supabase/schema.sql`.
   Copy Project URL + anon (public) key into `CONFIG` at the top of the script in
   `index.html`. Never put the service-role key in the website.
4. **WhatsApp** — put your number (country code + number, digits only, e.g.
   `919999999999`) into `CONFIG.whatsappNumber` so feedback lands in your WhatsApp.
5. **Namecheap domain** — suggested names to check (promo TLDs are ~₹90–180 in year 1):
   `gharhisab.online`, `mistrihisab.online`, `buildbhai.online`, `gharcalc.online`.
   ⚠️ `.online`/`.site` renew at roughly $30–36/year. A `.co.in` (~₹500/yr, renews ~₹800)
   or `.in` is cheaper over 3+ years and better for a long-term AdSense brand.
   After buying: Vercel → Project → Settings → Domains → add domain, then add the
   DNS records Vercel shows you in Namecheap → Domain → Advanced DNS.

## AdSense roadmap
1. Launch on the real domain with the 6 calculators + guides/FAQ (already in the page).
2. Grow to ~20–30 genuinely useful pages (one page per calculator + city cost guides,
   worked examples, FAQs). Original content only — no copied text.
3. Keep About / Privacy / Contact visible (already in the page; split into own pages later).
4. Apply in AdSense, add the verification code + `ads.txt`, wait for review (days to ~4 weeks).
5. Then repeat the playbook for websites 2 and 3.

## Estimates disclaimer
Planning estimates only, not structural/engineering advice. Users should confirm
quantities with their contractor/engineer before buying material.
