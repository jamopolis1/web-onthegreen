# On the Green: Endless Golf: Website Plan

_Drafted 2026-12-03. Full Steam launch: **targeting 11 December 2026**, pending Steam build review, so it may slip. Goes live **10:00 am Pacific**. Price: **$12.99**, with a **15% launch discount** (about $11.04). Demo is live now. Trailer: https://youtu.be/iognkNpkMkE_

## Where we are today

The current site (onthegreengame.com) runs on **Adobe Portfolio**. It is one screen: key art, one paragraph, an Adobe-hosted video player, the Steam widget, and three social icons.

What's wrong with it:

- **No clear call to action.** The Steam widget sits below the fold and is the only path to the store. There's no "Play the free demo" button at all, even though the demo is the best thing we have to convert visitors right now.
- **Almost no content.** Nothing covers features, screenshots, modes, the 15 languages, platforms, or the 300+ holes. The Steam page sells the game better than our own site does.
- **No way to capture fans.** No newsletter, no Discord, no press kit.
- **Weak metadata.** No Open Graph or Twitter cards, so links shared on Discord, Reddit or X look bare. No structured data, and almost no searchable text.
- **Can't grow.** Portfolio can't do localization, a changelog, launch-day CTA switching or analytics.

What's worth keeping: the tagline *"The golf roguelike."* and the hook (*"Your bag is the deck. Every swing rolls a die."*). The key art (bright fairway, chunky white logo, cards with club icons) is a strong base for the visual identity.

## 1. Research: what good indie game sites do

Sites reviewed: Balatro, What the Golf?, Mega Crit (Slay the Spire), Dorfromantik (Toukana). Peglin and Cursed to Golf were dead or parked domains, which is a lesson of its own.

Best practices we'll adopt:

1. **Genre + hook in one line, above the fold.** Balatro's "The poker roguelike" maps straight onto our "The golf roguelike."
2. **Store CTA in the hero.** Steam goes first, as a real button, not just a logo.
3. **Trailer up front.** Show the hero as a muted, looping gameplay clip, with click-to-play for the full trailer (YouTube, lite embed).
4. **Features as punchy GIF/video cards with a funny one-liner** (What the Golf?), not bullet walls.
5. **Social proof strip:** press quotes, creator quotes, awards, and Steam review score after launch.
6. **Discord and newsletter as real CTAs** ("Join the clubhouse"), not just footer icons.
7. **Press kit linked from the nav**, with a one-click asset download.
8. **UTM-tagged store links** so we can tell which traffic comes from the site.
9. **A recurring, branded update feed** (Mega Crit's "Neowsletter"). For us: patch notes and dev logs.
10. **An origin story** (Dorfromantik's timeline). A solo dev story is a strong hook.

Mistakes to avoid: builder placeholders left live, CTAs that don't go to a store, and letting domains lapse.

## 2. Content & features

### Pages

| Page | Purpose |
|---|---|
| **Home** (`/`) | Converts visitors. Most of the site lives here. |
| **Press kit** (`/press`) | Fact sheet, description, features, logos, key art, screenshots, trailer links, contact, one zip download |
| **News** (`/news`) | Launch announcement, patch notes, dev logs. Markdown files, easy to add. |
| **Making of** (`/making-of`) | Behind-the-scenes deep dive: solo dev + AI agents (ported from the "Building On the Green" artifact on 2026-12-08 as `site/making-of.html`). See below. |
| **FAQ** (`/faq`) | Platforms, Steam Deck, languages, price, save sync, refunds, AI disclosure |
| **Privacy policy** (`/privacy-policy`) | Keep this URL. Steam links to it. |
| **404** | On-brand ("Out of bounds. Take a stroke and try again.") |

### Home sections, top to bottom

1. **Sticky nav:** logo, Features · Modes · Media · News · Press, plus a Steam button that's always visible.
2. **Hero:** key art or looping gameplay video background, logo, *"The golf roguelike."*, a one-line hook, and the primary CTA.
   - **Pre-launch:** `Play the free demo` (primary) + `Wishlist on Steam` (secondary) + "Launching December 2026" badge / countdown
   - **Post-launch:** `Get it on Steam` (primary) + `Try the free demo`. **No price on the site** (decided 2026-12-04): the site's only job is to get players to Steam, and Steam shows the price and launch discount itself. The countdown targets 10:00 am PT, shown in the visitor's local time.
   - **Pre-launch primary is `Wishlist on Steam`**, with `Play the free demo` second. Wishlists drive Steam's launch visibility, and both buttons land on Steam.
   - **Buttons use the game's own colors:** teal `#00AFC4` (lip `#008797`) for primary, leaf green `#76AE52` (lip `#5A853E`) for secondary, with dark text for contrast. No red.
   - **Launch state is a manual switch, not a date.** The date can slip with Steam review, so the CTA changes to Buy only when we flip `launchState: "live"` and redeploy (one line, about 2 minutes). The page must never say "Buy" while Steam still says "Coming soon".
   - **The date shown is config-driven:** "December 2026" until Steam approves the build, then "11 December" (or the new date) plus an optional countdown. The date is written in exactly one place, so a slip is a one-line change.
3. **Trailer:** click-to-play YouTube, lite embed (no third-party load until clicked).
4. **How it plays:** a 3-step visual: *Pick a club card → Roll the die → Play it where it lies.* An optional mini interactive "roll the die" toy is a nice hook.
5. **Feature cards** (looping clip + headline + funny line):
   - 50+ club cards across 6 tiers, 10+ specials, and a Pro Shop
   - Six terrains with their own distance curves, plus launchers, bunkers and OB
   - 300+ holes, 12 story campaigns, 10 biomes
   - Story Mode and Run Mode (12 run types, unlockable golfers and bags)
   - Rival golfers with full voice commentary in 15 languages
6. **Modes:** Story vs Run, side by side.
7. **Biomes gallery:** screenshots in a swipeable carousel on mobile and a lightbox on desktop.
8. **Social proof:** press and creator quotes, then the Steam review score after launch. Hidden until we have them.
9. **Clubhouse CTA:** Discord join + newsletter signup.
10. **Made by Jamopolis:** a short solo-dev story, photo, and links to social channels.
11. **Footer:** socials (YouTube, TikTok, Instagram, Discord), press kit, FAQ, privacy, contact email, © Jamopolis.

### Making of: "Behind the Green"

Source: the "Building On the Green" artifact, a 10-hole long read with live demos, GIFs and stats.

- **Placement:** its own page at `/making-of`. It's off the marketing path: linked from the nav ("Making of"), the footer, the press kit and the About section, not part of the homepage flow. On the homepage, the most it gets is one line in "Made by Jamopolis": *"Built by one designer and a team of AI agents. See how →"*
- **Who it's for:** mainly other devs, press and the AI/tools community (Hacker News, r/gamedev, r/Unity3D, LinkedIn, the Claude and Codex communities). It's a launch-week traffic and press lever the marketing page can't be. Players who want depth get the club tables, the commentary system and "safe vs fun".
- **Reuse on the homepage:** the interactive "Hit a shot" par 4 runs on the game's real rules. A trimmed version is the best possible "How it plays" section, so build it once as a component and use it on both pages.
- **Tone:** the page already leads with "judgment stayed human", which is the right framing. The Steam page discloses gen-AI use, and part of the player base is hostile to it. Keeping this opt-in and candid (what AI did, what it didn't, the guardrails) is the safest stance. Don't hide it, and don't make it the headline of the marketing page.
- **Format, phase 1 (launch):** one long page at `/making-of`, keeping the scorecard table of contents, the interactive demos and the GIFs. Each hole keeps a stable anchor (`/making-of#voice`, etc.) so people can link to sections.
- **Format, phase 2 (after launch):** the long page stays as the hub. Spin out standalone dev-log posts, one hole each, about one a week (`/news/voice-in-15-languages`, `/news/simulator-safe-vs-fun`, ...). Each post has its own title, OG image and angle, ends with "Read the whole story →" and a Steam CTA, and the hub links to them. Nothing is removed, so launch-week links keep working.
- **Visual fit:** it already uses Fredoka, DM Sans, cream and deep green, close to the brand direction below. Adopt its tokens site-wide so the two feel like one site.
- **Before porting:** update the figures after launch, check the code excerpts are fine to publish, and add OG images per section for sharing.

### Technical features

- Fully responsive, mobile-first, with touch-friendly carousels and thumb-reach CTAs.
- Fast: Lighthouse 90+ on mobile, WebP/AVIF images, lazy-loaded media, no heavy frameworks shipped to the browser.
- SEO and sharing: title/description per page, Open Graph and Twitter card images, `VideoGame` JSON-LD, sitemap, robots.txt.
- Analytics: **Google Analytics 4** (property 539234933; decided 2026-12-07), in `analytics.js`. It uses Consent Mode v2: analytics cookies stay off until the visitor clicks Allow on a small banner (cookieless pings before that), ads storage is always denied, and "Cookie settings" in the footer reopens the choice. Events: `steam_click` (label, position, app) and `trailer_play`; mark `steam_click` as a key event in GA. Nothing loads on localhost or previews. Measurement ID `G-TBDR61TGBZ` (added 2026-12-08). Also loaded on the making-of page. **Still needed:** a privacy policy update mentioning GA.
- UTM tags on every Steam link.
- Accessibility: WCAG AA contrast, keyboard navigation, `prefers-reduced-motion` stops video loops and animations, alt text.
- **Localization-ready:** the game ships in 15 languages, so strings live in a dictionary. Launch in English and add the top languages (e.g. DE, FR, ES, JA, ZH, PT-BR) after launch.

## 3. Look & feel

**Concept: "The Clubhouse Scorecard".** It's sunny, tactile and a little cheeky: a golf course you can hold in your hand. Bright like the key art, with UI built from the game's own objects: cards, dice, scorecards and pin flags.

- **Palette** (from the key art)
  - Fairway green `#3FA34D` / Rough green `#1F6B34` (deep sections, footer)
  - Sky blue `#7EC8F0` (hero sky, highlights)
  - Card cream `#FFF6E3` (content panels, card faces)
  - Pin-flag red `#E5483B` (primary CTA, accents)
  - Sand `#F2D38A` (badges, hover)
  - Ink `#1C2B22` (text, the logo's outline)
- **Type:** a chunky rounded display face echoing the logo. **Fredoka** is the lead option, since it's already used on the making-of page; *Lilita One* is a punchier alternative for the hero only. Headings get a thick dark outline. **DM Sans** for body text, JetBrains Mono for any code on the making-of page. Use tabular numerals on scorecard tables.
- **Motifs**
  - Feature blocks are **playing cards** that tilt and flip on hover (tap on mobile).
  - Stats look like a **golf scorecard** grid: "Holes 300+ · Biomes 10 · Languages 15".
  - Section dividers are a **mowed-stripe** pattern (alternating green bands), echoing the plaid on the current site.
  - Primary buttons are **red pennant flags** with a soft drop shadow and a small "bounce" on press.
  - A **die** that rolls as a loading/hover flourish, and a golf ball that rolls into a cup on CTA hover.
- **Motion:** light and springy, with everything off under reduced-motion.
- **Mobile:** single column, sticky bottom "Play demo / Buy" bar, and swipeable cards.

Deliverable for this phase: a published style-tile/mockup of the hero and two sections, for sign-off before the full build.

## 4. Build

**Stack: [Astro](https://astro.build) → static HTML/CSS** with minimal JS.

- Outputs plain static files, which is perfect for Hostinger shared hosting (no Node server needed).
- Markdown/content collections for news and the press kit, plus built-in image optimization and i18n routing.
- Plain CSS with custom properties (design tokens above). No UI framework.
- `src/config.ts` holds the launch date, Steam app IDs (full `4750590`, demo `5322380`), price, and social URLs, so the launch-day switch is one setting.

Build order:

1. Scaffold, design tokens, layout, nav/footer.
2. Hero with the CTA state machine, trailer, and feature cards.
3. Modes, gallery, Clubhouse CTA, about.
4. Press kit, FAQ, news, privacy, 404.
5. SEO/OG, analytics, perf + a11y pass.
6. Test on real breakpoints: 375 / 768 / 1280 / 1920, iOS Safari, Android Chrome.

## 5. Iterate

- Review a preview build together (a published preview link or a Hostinger staging subdomain).
- Feedback rounds on copy, art and motion. Budget 2–3 rounds.
- After launch, swap the CTAs to Buy, add the review score, quotes and launch trailer, and post the launch news item.

## 6. Deploy to Hostinger

- Build locally/CI → upload `dist/` to the site's `public_html` with the Hostinger CLI (`hostinger up dist --domain onthegreengame.com`), or via Git deploy from a `deploy` branch that holds the built output.
- Before cutover: confirm the domain's DNS and SSL are on Hostinger, keep `/privacy-policy` live, and add redirects for any old Portfolio URLs.
- Deploy to a staging subdomain first (e.g. `new.onthegreengame.com`), then switch the main domain.
- Afterwards: check SSL, OG previews (opengraph.xyz), Lighthouse, and Steam link UTMs.
- **Done 2026-12-08:** the site files were uploaded by hand via hPanel File Manager (the Hostinger MCP needs a terminal Claude session). Squarespace `A @` → `82.197.83.160` (`www` stays a CNAME to the apex), Lifetime SSL active, Force HTTPS on. Preview host: `ample-hotpink-dotterel-08.hostingersite.com` (excluded from GA).
- **How deploys work now:** the live site is the `site/` folder. On every push to `main` that touches `site/`, the GitHub Action `.github/workflows/publish-site.yml` uploads the changed files to `public_html` over FTPS (secrets `FTP_SERVER`, `FTP_USERNAME`, `FTP_PASSWORD`). Hostinger's Git/Deployments page offered no connect option for this headless site, so FTP replaced it. Don't edit `public_html` by hand, or the next upload may overwrite it.
- **www → apex redirect:** lives in `site/.htaccess`. No `.htaccess` existed on Hostinger, because Force HTTPS is handled outside it.

## Timeline (launch is this month, so this is aggressive)

| Days | Work |
|---|---|
| 1 | Plan sign-off, collect assets, design mockup |
| 2–4 | Build home + press kit |
| 5 | FAQ/news/SEO/analytics, mobile QA |
| 6 | Staging deploy, review, fixes |
| 7 | Production cutover, at least a week before launch day |

## Open questions / assets needed

1. ~~Launch details~~: targeting 11 Dec 2026, 10:00 am PT, $12.99 with 15% off at launch, pending Steam review. Still need **how long the discount runs** (Steam's usual is 1 week) so the badge comes down on time.
2. **Assets:** logo (transparent PNG/SVG), key art (high-res, plus a version without the logo), 8–15 screenshots, trailer (YouTube URL), and short gameplay clips (5–10s each) for feature cards.
3. **Discord server?** It isn't on the Steam page. Do we create one?
4. **Newsletter provider:** Mailchimp, Buttondown, Kit, or Steam follow only?
5. **Hostinger:** is onthegreengame.com already pointed at Hostinger, and what plan (Web hosting vs Agency)?
6. **Press quotes** or creator coverage we can use?
7. **Steam Deck** status, for the FAQ and platform badges.
