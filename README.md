# nextleveltowing.ca

Website for Next Level Towing, Midland, Ontario. It's hosted on Railway (project `nextleveltowing`, service `website`), and every push to `main` redeploys it.

- `public/` holds the static site: 21 core pages, 4 town landing pages, images, sitemap.xml, robots.txt and llms.txt.
- `server.js` is a zero-dependency Node server. It redirects www and http to https://nextleveltowing.ca, serves pages without the `.html` ending (/towing-midland), returns a real 404 page, and answers health checks at `/health`.
- Photos in `public/img/` are from Pexels and free for commercial use. Replace them with photos of your own truck and keep the file names.
