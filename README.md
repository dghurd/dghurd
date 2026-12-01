# Dillon Hurd, Ph.D.

Engineering and technology leader. Chief Engineering & Technology Director at Shivvers Technology & Innovation Group (STIG). Head of Product at Nemus Insights.

Ph.D. in Chemical & Biological Engineering, Iowa State University. Inventor of the Wiener Physically-Informed Neural Network (W-PINN) for modeling complex nonlinear dynamic systems.

## Current work

- **Shivvers / STIG**: Lead engineering (design, research, and production) for Shivvers' grain-drying division; lead a 12-person software, electrical, mechanical, and field team; architected APEX, an edge-to-cloud IoT platform for counterflow dryers and multi-bin sites (remote monitoring, sensor fusion, OTA updates).
- **Nemus Insights**: Head of Product for an agentic health insurance and benefits platform; MVP reached 1,000+ paying users in six months.

## Previously

Co-Founder and President, Haber Technologies (2019–2024). Invented the DRI-Stack® grain-drying system (~20% shorter time-to-dry) with IoT-based Smart A.I. controls; raised $7M+; grew revenue from $0 to $2M in four years. Acquired by Shivvers Manufacturing in spring 2024.

## Research and patents

- W-PINN and theoretically based dynamic regression (TDR) for nonlinear dynamic systems, with applications in Type 1 diabetes glucose forecasting, distillation-column control, and in-bin grain moisture sensing (peer-reviewed papers, 2025–2026).
- Named inventor on U.S. patents for a solid-state heart assist device and for autonomous crop drying, conditioning, and storage management.
- CMT Level I (Chartered Market Technician).

## Links

- LinkedIn: [linkedin.com/in/dillon-g-hurd](https://www.linkedin.com/in/dillon-g-hurd)

## Website

The consulting site is a static React app in this repo. Routes are prerendered into `dist` for Cloudflare Pages. The Pages project is the existing Direct Upload project `dillonghurd`. Merging a pull request does not deploy.

```bash
npm install
npm run build
npm run preview
```

`/book` links to the Cal.com event instead of embedding it. The event page currently shows a fee in its header, and an iframe would put that fee on this site. Set `EMBED_SCHEDULER` to `true` in `src/content/site.ts` only after that fee is no longer shown.

Preview deployment (does not replace production):

```bash
npx wrangler pages deploy dist --project-name dillonghurd --branch <branch-name>
```

Production deployment, only after an explicit approval:

```bash
npx wrangler pages deploy dist --project-name dillonghurd
```

After that production deploy, tell IndexNow (Bing and the other participating engines) about the public URLs:

```bash
node scripts/indexnow.mjs --production
```

The key file is `public/b03071b0d7a20f323d1393107cf2557b.txt`. It must be reachable at `https://dillonghurd.com/b03071b0d7a20f323d1393107cf2557b.txt`. A 200 or 202 from IndexNow means the notice was accepted, not that the pages are indexed. Running the script without `--production` only prints the URL list.

Search Console and Webmaster Tools are Dillon's to verify. This repo does not include a verification token.

- Google Search Console: add the URL-prefix property `https://dillonghurd.com/`, verify it with a DNS TXT record or an HTML file Google gives you, then submit `https://dillonghurd.com/sitemap.xml`.
- Bing Webmaster Tools: add the same site, or import it from Search Console, then submit the same sitemap.

The Pages `_headers` file does not block crawlers. `robots.txt` allows Googlebot, Bingbot, Applebot, GPTBot, OAI-SearchBot, ChatGPT-User, PerplexityBot, ClaudeBot, Claude-SearchBot, Google-Extended, and the related user-triggered agents.

Cloudflare's "Block AI bots" / AI Crawl Control setting is separate from `_headers`. On 1 December 2026 the dillonghurd.com zone had that protection disabled (`ai_bots_protection`, `ai_training`, `ai_search`, and `ai_user` were all `disabled`), and Cloudflare was not managing `robots.txt`. Leave it that way if ChatGPT, Claude, Perplexity, and Gemini should keep fetching the site. If someone later sets Block AI bots to On, those crawlers will be refused even though `robots.txt` allows them.













