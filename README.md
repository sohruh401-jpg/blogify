# Blogify

Figma maketi asosida React + React Router bilan qilingan blog sayti. Ma'lumotlar **Blogify API**dan olinadi va serverda saqlanadi: https://blogify-oquvchi.vercel.app/api/docs

**Sayt:** https://blogify-nine-xi.vercel.app

## Ochiq sahifalar
- `/` — Bosh sahifa: hero, "Why Choose Blogify?", API'dan kelgan so'nggi postlar
- `/posts` — Barcha postlar: qidiruv, kategoriya bo'yicha filtr, "Load more"
- `/posts/:id` — Post sahifasi: muallif, sana, o'qish vaqti, ko'rishlar, to'liq matn, like/dislike, Share, Related Posts (API)
- `/login` — Kirish (API orqali token olinadi), parolni ko'rsatish tugmasi bilan
- `/signup` — Ro'yxatdan o'tish sahifasi (API'da ro'yxatdan o'tish yo'q, akkauntlarni admin beradi)

## Admin panel (kirish talab qilinadi)
- `/admin` — Dashboard: statistika kartalari va Recent Posts jadvali
- `/admin/posts` — Barcha postlar jadvali: qidiruv, kategoriya va status filtri, Edit / Delete
- `/admin/create` — Yangi post: sarlavha, matn, kategoriya, rasm yuklash (drag & drop), Publish / Draft
- `/admin/edit/:id` — Postni tahrirlash

Kirish: Blogify API admin logini va paroli bilan. Token `localStorage`ga `token` nomi bilan saqlanadi va admin so'rovlariga `Authorization: Bearer` sifatida qo'shiladi.

## API (src/api/blogApi.js)
Manzil: `https://blogify-oquvchi.vercel.app/api`

| So'rov | Endpoint |
|---|---|
| Kirish | `POST /auth/login` |
| Postlar ro'yxati | `GET /posts?limit=100` |
| Bitta post + o'xshash postlar | `GET /posts/:id` |
| Post qo'shish 🔒 | `POST /posts` |
| Postni yangilash 🔒 | `PUT /posts/:id` |
| Postni o'chirish 🔒 | `DELETE /posts/:id` |

Barcha postlar serverda saqlanadi, shuning uchun admin qo'shgan, o'zgartirgan yoki o'chirgan postlarni saytga kirgan har bir odam ko'radi.

## Tuzilma
- `src/api` — API so'rovlari
- `src/context/BlogContext.jsx` — postlar, yuklanish/xato holati, admin amallari, login
- `src/layouts` — PublicLayout, AuthLayout, AdminLayout
- `src/pages/public`, `src/pages/auth`, `src/pages/admin` — sahifalar
- `src/components` — umumiy komponentlar, `src/components/admin` — admin komponentlari

```bash
npm install
npm run dev
```
