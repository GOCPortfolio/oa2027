# Olamiposi & Ayodele: Wedding Invitation Website

Saturday, 9th January 2027, 12:00 PM, Ibadan. `#TheRoyals'2027`

Live address (after you publish): https://gocportfolio.github.io/oa2027/

## 1. What is in this folder

| File | What it is |
|---|---|
| `index.html` | The page structure (rarely needs editing). |
| `styles.css` | Looks and colours. The colours are at the very top. |
| `script.js` | **All the words and settings** are in the `CONFIG` block at the top. |
| `google-apps-script.gs` | The code you paste into Google to collect RSVPs and check guests in. |
| `assets/` | Photos, florals, music, icons, link-preview image. |

## 2. Things still waiting for your words (search for `[` in script.js)

- Story: opening line, moment 2, moment 3, closing line
- Reception venue and address (shows "To be announced" until filled)
- Parking and accommodation answers (FAQ)
- Father of the Day (section is hidden until you add names)
- Length of the event (set to 4 hours for the calendar entry; change `durationHours`)
- Gold colour code (set to `#c9a24a`; change in `CONFIG.colours` and `styles.css`)
- USHER PIN in `google-apps-script.gs` (set to `2027`; change it!)

To edit: open `script.js`, change the text between the quotes in `CONFIG`, save, upload again.

## 3. RSVP Google Sheet and QR entry pass

Every guest who accepts gets a personal QR pass on screen (they can download it). The QR holds a link to your Google script. When an usher scans it with any phone camera, a page opens showing the guest's name and party size. The usher types the PIN and taps **Check in guest**. The sheet row turns green and records the time. A second scan shows **ALREADY CHECKED IN**.

Set up (about 5 minutes):
1. Go to sheets.google.com and create a new blank sheet. Name it "Wedding RSVPs".
2. Click **Extensions, then Apps Script**.
3. Delete everything in the editor and paste all of `google-apps-script.gs`. Change `USHER_PIN`. Click Save.
4. Click **Deploy, New deployment**, choose type **Web app**.
   Execute as: **Me**. Who has access: **Anyone**. Click Deploy and allow permissions when asked.
5. Copy the Web app URL. It must be the same as `rsvp.endpoint` in `script.js` (already filled in with the link you gave me; if you made a new deployment, paste the new one).
6. **If you change the script later, you must redeploy:** Deploy, Manage deployments, pencil icon, Version: **New version**, Deploy.
7. Test: open the website, submit a real RSVP, and check a new row appears under the **RSVPs** tab. Then scan the pass QR with your phone and try the check-in page.

Notes
- Phone numbers keep their leading zero. Text starting with `=`, `+`, `-` or `@` is neutralised so nobody can plant a spreadsheet formula.
- A guest who declines gets no QR code.
- Guests can only see their own pass on the device they used. If they lose it, you can find their code in the sheet (column B) and send them the link `YOUR_URL?code=CODE`.

## 4. Photos

- Hero slider: `assets/hero-1.webp` to `hero-4.webp` (swap files with the same names, about 880px wide).
- Envelope photo: `assets/envelope-card.webp` (6:7 crop, about 780px wide).
- Gallery: `assets/g-NAME.webp` (large) and `g-NAME-sm.webp` (small version, about 520px wide). The list is `CONFIG.gallery` in `script.js`. Add a line per photo and set `w` and `h` to the small image's size.
- Convert new photos to WebP at squoosh.app (or any converter), correct rotation first.

## 5. Link preview (WhatsApp, Facebook, Twitter)

The preview image is `assets/og-image-2.jpg` (1200x630, the sealed envelope). All web addresses in `<head>` of `index.html` are absolute and already use `https://gocportfolio.github.io/oa2027/`.

**If you move to another address, change these 4 places** in `index.html` (and `siteUrl` in `script.js`): `canonical`, `og:url`, `og:image`, `twitter:image`.

WhatsApp caches previews. To refresh: rename the image (e.g. `og-image-3.jpg`, then update `og:image` and `twitter:image`) or share the link as `...oa2027/?v=2`. For Facebook, use the Sharing Debugger (developers.facebook.com/tools/debug), paste the link and press **Scrape Again**.

## 6. Music

`assets/music.mp3` is the track you sent, compressed to about 1.2 MB (mono, 64 kbps). It starts when the guest taps the seal; the speaker button (top right) mutes it and the choice is remembered.
**Copyright note:** it is a commercial song. For a private invitation this is usually tolerated, but a hosting service or WhatsApp preview could still complain. Use a licensed or royalty-free track if you want zero risk. To replace it, compress your file with:
`ffmpeg -i yourfile.mp3 -vn -ac 1 -b:a 64k assets/music.mp3`

## 7. Free hosting

**GitHub Pages (your repo: GOCPortfolio/oa2027)**
1. Upload everything inside this folder (not the folder itself) to the repository's main branch. `index.html` must be at the top level.
2. Repo **Settings, Pages**, Source: **Deploy from a branch**, Branch: **main**, folder **/ (root)**, Save.
3. After a minute the site is live at https://gocportfolio.github.io/oa2027/

**Netlify:** drag this folder onto app.netlify.com/drop. Then update the 4 absolute URLs to the new address.
**Vercel:** import the repository, framework "Other", no build command, output directory `.`. Update the 4 URLs.

**Custom domain:** buy the domain, then at your registrar add an `A` record pointing to the host's IPs (GitHub Pages: 185.199.108.153, .109.153, .110.153, .111.153) and a `CNAME` for `www` pointing to `gocportfolio.github.io`. Enter the domain in GitHub **Settings, Pages, Custom domain**. Then update the 4 absolute URLs and `siteUrl`.

## 8. Personal guest links

Add `?guest=Name` to the link to greet a guest on the envelope and invitation and pre-fill the RSVP name.
Examples: `https://gocportfolio.github.io/oa2027/?guest=Aunty%20Bisi` (space = `%20`) and `?guest=Tunde%20%26%20Ada` (& = `%26`).
For testing only: add `?nointro` to skip the envelope.

## 9. Before sending to guests

1. Replace all `[placeholders]`.
2. Submit a real RSVP and check the sheet and the QR check-in page.
3. Test the link in a fresh WhatsApp chat and on a real iPhone (Safari) and Android (Chrome).
4. Change the usher PIN.
