# Blogify — 5-dars vazifa

Figma maketi asosida React + React Router bilan qilingan blog sayti.

**Sahifalar**
- `/` — Bosh sahifa (hero, "Why Choose Blogify?", Latest Posts)
- `/posts` — Barcha postlar: qidiruv va kategoriya bo'yicha filtr
- `/posts/:id` — Post sahifasi: to'liq maqola va Related Posts
- `/login`, `/signup` — Kirish va ro'yxatdan o'tish

**Tuzilma**
- `src/data/posts.js` — postlar massivi
- `src/layouts` — PublicLayout (Navbar + Footer) va AuthLayout
- `src/components` — Navbar, Footer, PostCard, Logo, Icons, HeroIllustration
- `src/pages` — public va auth sahifalar

```bash
npm install
npm run dev
```
