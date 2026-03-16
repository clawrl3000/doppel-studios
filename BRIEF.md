# Doppel Studios — Full Website Rebuild

## About
Doppel Studios is an indie game studio (LLC) based in Matthews, NC. Founded by Ryan Bass.
Contact: ryan.bass@doppelstudios.com / doppeldevs@gmail.com
Domain: doppelstudios.com

## Their Game: Tranquil Pond
- Zen/meditative mobile game — "thoughtfully fill your pond"
- iOS: https://apps.apple.com/us/app/tranquil-pond/id6477445076
- Android: https://play.google.com/store/apps/details?id=com.DoppelStudios.TranquilPond
- Art style: Colorful pixel art — pink cherry blossom tree, butterflies, pond creatures, hearts, whimsical
- YouTube trailer: search "Tranquil Pond Trailer" on YouTube (channel: @TranquilPondGame)
- Tagline: "Thoughtful Games for Player Change"
- Sub-tagline: "tranquility is a ripple away"

## Socials
- Discord: https://discord.gg/Utw77kDXCk
- Instagram: https://www.instagram.com/tranquilpond/
- TikTok: https://www.tiktok.com/@tranquilpondgame
- X/Twitter: https://x.com/thetranquilpond
- YouTube: https://www.youtube.com/@TranquilPondGame

## Current Site Problems (why we're rebuilding)
- Squarespace — slow, bloated, no control
- Performance: Lighthouse 59/100, LCP 13.4 seconds
- SEO: Empty meta descriptions, wrong schema (LocalBusiness for a game studio??), no text content
- Branding: Tons of black dead space, no visual hierarchy, logo style doesn't match game art
- UX: No clear CTA, game buried, mailing list is a wall of black nothing
- CRO: No funnel at all — just "hope someone scrolls"

## What to Build
A Next.js (App Router) static site deployed to Vercel. Clean, fast, beautiful.

### Tech Stack
- Next.js 14+ (App Router, static export)
- Tailwind CSS
- TypeScript
- Framer Motion for subtle animations
- Deploy target: Vercel (static)

### Pages
1. **Home (/)** — Hero with game art/trailer, immediate "Play Now" CTAs (App Store + Google Play badges), studio tagline, featured game card, mailing list signup, Discord/social links
2. **Tranquil Pond (/tranquil-pond)** — Dedicated game page: trailer embed, screenshots/features, app store links, reviews/ratings if available, roadmap section, community CTA
3. **About (/about)** — Studio story, team (Ryan Bass), mission/philosophy ("thoughtful games for player change")
4. **Contact (/contact)** — Contact form or email link, social links, Discord invite
5. **Privacy (/privacy)** — Privacy policy (preserve existing content from current site)

### Design Direction
- Match the game's art style: warm, colorful, zen/nature vibes — NOT the current black void
- Color palette derived from Tranquil Pond art: soft greens, pinks, warm earth tones, gentle blues
- Clean whitespace (not dead black space — there's a difference)
- Rounded, friendly typography
- Subtle animations: floating particles, gentle hover effects, parallax elements
- Mobile-first responsive
- Dark/light mode (default to a warm light theme that matches the zen aesthetic)

### SEO Requirements
- Proper meta descriptions on every page
- Schema markup: Organization, VideoGame (schema.org/VideoGame), VideoObject for trailer, BreadcrumbList
- OpenGraph + Twitter cards
- Semantic HTML throughout
- Sitemap.xml + robots.txt
- Fast: target 90+ Lighthouse across all categories

### Must Include
- App Store + Google Play download badges (prominently)
- YouTube trailer embed (lazy loaded)
- Discord community CTA
- Mailing list signup section
- Social media links (Instagram, TikTok, X, YouTube)
- Responsive navigation
- Footer with studio info + links

### Nice to Have
- Animated hero section with floating game elements
- "Development Roadmap" section with timeline UI
- Testimonial/review carousel
- Particle effects matching the zen/pond theme
- Newsletter powered by simple form (action URL TBD)

## Important Notes
- This is for a CLIENT (Shaquille Oatmeal's friend). Make it professional and polished.
- Use placeholder images where needed but make them easily swappable (well-named, organized in /public/images/)
- Include clear comments in code for handoff
- The privacy policy text should be preserved from the current site
