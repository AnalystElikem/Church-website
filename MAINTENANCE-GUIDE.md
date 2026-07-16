# TLPCI Website — Content & Maintenance Guide

A plain-English guide to updating the site: what to change, where it lives, and
how to make the change go live. No deep coding knowledge required for most of it.

---

## 0. The golden rule: how ANY change goes live

The website runs on Vercel and rebuilds itself whenever new code is pushed to
GitHub. So every change follows the same three-step loop:

1. **Change the file** on your computer (drop in an image, or edit text).
2. **Push it to GitHub.** In PowerShell, from the project folder:
   ```
   cd C:\Users\ElikemAflakpui\Downloads\Church-website-main
   git add .
   git commit -m "Describe what you changed"
   git push
   ```
3. **Wait ~1–2 minutes.** Vercel detects the push and redeploys automatically.
   Watch it at vercel.com → your project → **Deployments**.

That's it. If you can do those three steps, you can update almost anything below.

> Tip: after editing, always run `npm run build` once locally first. If it
> succeeds, the push will succeed on Vercel too.

---

## 1. Quick reference — where everything lives

| What you want to change | File / location |
|---|---|
| Church name, motto, address, phone, email, **website domain** | `src/lib/constants.ts` |
| Homepage hero slides (3 rotating messages + images) | `src/components/home/HeroSection.tsx` |
| The Lord's Hour banner (homepage) | image: `public/images/home/lords-hour.jpg` |
| General Overseer's welcome message | `src/components/home/PastorsWelcome.tsx` |
| Verse-of-the-day list | `src/data/verses.ts` |
| Daily devotionals | `src/data/devotions.ts` |
| "Prayers for Souls" slider (missions) | `src/components/ministries/PrayersForSouls.tsx` |
| Basis of Faith + mission statement | `src/data/content.ts` (`basisOfFaith`) & `src/app/about/what-we-believe/page.tsx` |
| Ministers / pastors list | **`TLPCI Ministers Database.xlsx`** (see §4) |
| Church branches list | `src/data/branchNetwork.ts` (see §5) |
| TELPSAM campuses | `src/app/ministries/students/page.tsx` |
| The Lord's Academy locations | `src/app/about/education/page.tsx` |
| Service / meeting times | `src/app/media/livestream/page.tsx` & `src/app/get-involved/plan-your-visit/page.tsx` |
| Events, News, Sermons | `src/data/content.ts` (candidates for ERPNext — see §7) |
| Social-share preview image | `public/og-image.jpg` |
| Site icon (favicon) & logo | `public/tlpci-logo.png` |
| All photos | `public/images/…` (see §2 and `public/images/README.md`) |

---

## 2. Images — what to add and exactly where

All images live under `public/images/`, organised into folders. There's a map
in `public/images/README.md`, and a `_PUT-IMAGES-HERE.txt` note inside each
pending folder. To replace or add a photo, just drop the file into the right
folder with the right name, then do the golden loop (§0).

**Portraits** look best upright (roughly 3:4, head-and-shoulders).
**Gallery photos** can be any size — just number them `1.jpg`, `2.jpg`, `3.jpg`…

### Pending photos and where they go

| Photo | Put it here | File name |
|---|---|---|
| Ghanaian child (Children hero) | `public/images/ministries/children/` | `hero.jpg` |
| Children – National Pastor (Rev. Kennedy Atsu) | `…/children/leaders/` | `national-pastor.jpg` |
| Children – Coordinator (Ps. John N. Timpo) | `…/children/leaders/` | `coordinator.jpg` |
| Youth – National Pastor (Apostle Courage Adzimah) | `…/youth/leaders/` | `national-pastor.jpg` |
| Youth – Coordinator (Mr. Caleb Awuku) | `…/youth/leaders/` | `coordinator.jpg` |
| Men – National Pastor (Apostle Benson Menka) | `…/men/leaders/` | `national-pastor.jpg` |
| Men – Coordinator (Deacon Patrick Acquah) | `…/men/leaders/` | `coordinator.jpg` |
| Women – First Lady (Mrs. Juliet Essandoh Otoo) | `…/women/leaders/` | `first-lady.jpg` |
| Women – National Pastor (Apostle Samuel Kelly) | `…/women/leaders/` | `national-pastor.jpg` |
| Women – Coordinator (Mrs. Odelia Delasi Sowu) | `…/women/leaders/` | `coordinator.jpg` |
| Music – Director (Rev. Joseph Akunor) | `…/music/leaders/` | `director.jpg` |
| TELPSAM – National Pastor (Rev. Dr. Mrs. Edem Sokpor) | `…/students/leaders/` | `national-pastor.jpg` |
| TELPSAM – Coordinator (Pastor Elikem M. Aflakpui) | `…/students/leaders/` | `coordinator.jpg` |
| Deacons – Senior Deacon / Senior Deaconess / Pastor | `…/deacons/leaders/` | `senior-deacon.jpg`, `senior-deaconess.jpg`, `pastor.jpg` |
| Ministry galleries (any ministry) | `…/<ministry>/gallery/` | `1.jpg`, `2.jpg`, … |

**Important:** dropping a leader photo or gallery image into a folder is step
one. The photo only *appears* once its filename is linked in the page code. So
after you add photos, **tell me which folders you filled and I'll link them**
(a two-minute change). Until then the site shows a tidy placeholder rather than
a broken image.

### Photos already in use (replace only if you want to change them)

| Photo | Location |
|---|---|
| General Overseer portrait | `public/images/leadership/general-overseer.jpg` |
| Past overseers | `public/images/leadership/past-overseers/amedzro.jpg`, `wuaku.jpg`, `timpo.jpg`, `buafor.jpg` |
| TELPSAM logo | `public/images/brand/telpsam-logo.png` |
| Jesus The Light Crusade poster | `public/images/ministries/missions/jitl-web.jpg` |
| The Lord's Hour banner | `public/images/home/lords-hour.jpg` |

> To swap one of these, save the new file **with the same name** in the same
> folder, then do the golden loop. (If the picture doesn't change after
> deploying, it's browser cache — hard-refresh with Ctrl+Shift+R.)

### Decorative stock photos

Several ministry/hero backgrounds still use temporary stock photos from
Unsplash (they load from the internet). Replace them with real church photos by
sending them to me, or I can point the code to files you add under
`public/images/`.

---

## 3. Text you can safely edit yourself

These are plain text values sitting between quote marks. To change one: open the
file, find the text, change **only what's inside the quotes**, save, then do the
golden loop. Don't touch the punctuation or code around it.

- **Church name, motto, address, phone, email, and website domain** →
  `src/lib/constants.ts`. (After you have your real domain, set `SITE_URL` here.)
- **Homepage hero slide text** → `src/components/home/HeroSection.tsx` (the
  `slides` list — each has a `title` and `text`).
- **General Overseer's welcome message** →
  `src/components/home/PastorsWelcome.tsx` (the `message` paragraphs).
- **Service/meeting times** → `src/app/media/livestream/page.tsx` and
  `src/app/get-involved/plan-your-visit/page.tsx`.
- **The Lord's Academy locations** → `src/app/about/education/page.tsx`
  (`academyLocations` — add towns to the list, e.g. `["Kwashieman", "Ashaiman", "New Town"]`).
- **Basis of Faith / mission statement** → `src/data/content.ts` (`basisOfFaith`)
  and `src/app/about/what-we-believe/page.tsx`.

> When in doubt, don't guess with code — send me the change and I'll make it.
> Text-in-quotes edits are safe; anything else, ask.

---

## 4. Updating the Ministers / Pastors list  ✅ self-serve

This one is designed for you — no code needed.

1. Open **`TLPCI Ministers Database.xlsx`** in the project folder.
2. Go to the **"Data"** tab (not the pretty "Ministers" tab).
3. Add, edit, or reorder rows. Columns: **Category, Name, Branch, Ordained,
   Office**. Categories: `Apostle, Prophet, Senior Pastor, Reverend, Pastor, Elder`.
4. Save the file.
5. In PowerShell, run:
   ```
   npm run sync:ministers
   ```
   This reads the Excel and rebuilds the site's minister data automatically.
6. Do the golden loop (§0) to publish.

The "Our Ministers" page (under **Churches**) updates to match. Rows also drive
the ordering, so put people in the order you want them shown.

---

## 5. Updating the Churches / Branches list

The branch list lives in `src/data/branchNetwork.ts`, grouped by **Region →
Area → branches**. It's readable text — to add a branch, find the right area and
add its name to that area's list. Example:

```ts
{ "area": "Kwashieman", "branches": ["Kwashieman", "Techiman", "New Branch Here"] }
```

Save, then do the golden loop. The "Find a Church" search updates automatically,
and the branch count on the About page reflects the new total.

> If you'd rather manage branches from a spreadsheet like the ministers list, I
> can set up the same Excel-sync workflow for branches — just ask.

---

## 6. Updating TELPSAM campuses

Open `src/app/ministries/students/page.tsx` and find the `campuses` list. Each
entry has a `name` (e.g. "TELPSAM KTU") and a `detail` (the institutions it
covers). Add, edit, or remove entries, save, and do the golden loop.

---

## 7. Events, News, Sermons — and ERPNext

**Right now** these live in `src/data/content.ts` (`events`, `newsItems`,
`sermons`) and are edited like any other text list.

**My recommendation: yes, manage these from ERPNext.** They change often and are
exactly the kind of content a team should update without touching code. When
ERPNext is ready, the plan is:

- Wire the Events, News, and Sermons sections to **pull live from ERPNext**.
- Build them to **fail gracefully** — if ERPNext is empty or briefly
  unreachable, the section shows a tidy "nothing here yet" message instead of
  breaking the site.

That keeps the *human-managed* content (events/news/sermons/articles) in
ERPNext, where forgetting to post something is harmless, while the
*always-on* content (below) stays in code.

When you're ready to connect ERPNext, tell me and I'll build the integration.

---

## 8. Devotionals & verses — automatic, nothing to manage  ✅

The **verse of the day** and **daily devotional** are chosen automatically by
the date, cycling through the lists in `src/data/verses.ts` and
`src/data/devotions.ts`. **Nobody ever has to post them.** If the site is up,
today's verse and devotion are always there — they can't be forgotten or go
blank. You only ever *add* to these lists to increase variety; it's never
required. (Currently: 365 verses, 186 devotionals.)

To add more, send them to me (or add entries in the same format) and do the
golden loop.

---

## 9. Forms & giving — need a connection before launch

The Contact, Prayer Request, Plan-a-Visit, Volunteer, and Newsletter forms
currently **validate and show a thank-you, but don't send anywhere yet.** The
Give page is a demo. Before launch, connect:

- **Forms** → a form service (e.g. Formspree) or an email/API endpoint.
- **Giving** → a Ghana payment provider (Mobile Money via Paystack/Hubtel, etc.).

Tell me when you have accounts for these and I'll wire them in.

---

## 10. Things best left to a developer (me)

- Adding brand-new pages or sections.
- Linking newly-added photos into the code (§2).
- The ERPNext, forms, and payment integrations.
- Anything involving changing code structure rather than text-in-quotes.

For these, just describe what you want and I'll handle it.

---

## Launch checklist (one-time)

- [ ] `npm install` (picks up the patched xlsx security update)
- [ ] Set `SITE_URL` in `src/lib/constants.ts` to your real domain
- [ ] Add your domain in Vercel → Settings → Domains
- [ ] Connect the forms to a backend
- [ ] Connect the Give page to a payment provider
- [ ] Add real photos (§2) and tell me to link them
- [ ] Footer social icons → your real Facebook/YouTube/etc. links
- [ ] Provide remaining Lord's Academy locations & Deacons leader names
