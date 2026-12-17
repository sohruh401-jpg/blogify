# Blogify

Figma maketi asosida React + React Router bilan qilingan blog sayti. Ma'lumotlar **DummyJSON API**dan olinadi.

**Sayt:** https://blogify-nine-xi.vercel.app

## Ochiq sahifalar
- `/` — Bosh sahifa: hero, "Why Choose Blogify?", API'dan kelgan so'nggi postlar
- `/posts` — Barcha postlar: qidiruv, kategoriya bo'yicha filtr, "Load more"
- `/posts/:id` — Post sahifasi: muallif (API), sana, o'qish vaqti, ko'rishlar, matn, teglar, like/dislike, Share, izohlar (API), Related Posts
- `/login`, `/signup` — Kirish va ro'yxatdan o'tish

## Admin panel (kirish talab qilinadi)
- `/admin` — Dashboard: statistika kartalari va Recent Posts jadvali
- `/admin/posts` — Barcha postlar jadvali: qidiruv, kategoriya va status filtri, Edit / Delete
- `/admin/create` — Yangi post: sarlavha, matn, kategoriya, rasm yuklash (drag & drop), Publish / Draft
- `/admin/edit/:id` — Postni tahrirlash

Demo kirish: istalgan email va kamida 6 belgili parol.

## API (src/api/blogApi.js)
| So'rov | Endpoint |
|---|---|
| Postlar ro'yxati | `GET /posts?limit=30` |
| Bitta post | `GET /posts/:id` |
| Post izohlari | `GET /posts/:id/comments` |
| Muallif | `GET /users/:id` |
| Post qo'shish | `POST /posts/add` |
| Postni yangilash | `PUT /posts/:id` |
| Postni o'chirish | `DELETE /posts/:id` |

DummyJSON o'zgarishlarni haqiqatda saqlamaydi, shuning uchun admin panelda qilingan o'zgarishlar brauzerning `localStorage`ida saqlanadi va API ma'lumotlari ustiga qo'shiladi.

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
