# Blogify

Figma maketi asosida **React + React Router** bilan qilingan blog sayti. Ma'lumotlar **Blogify API**dan olinadi va serverda saqlanadi.

- 🌐 **Sayt:** https://blogify-nine-xi.vercel.app
- 🛠 **Admin panel:** https://blogify-nine-xi.vercel.app/admin
- 📄 **API hujjati:** https://blogify-oquvchi.vercel.app/api/docs

## Ochiq sahifalar
| Sahifa | Nima bor |
|---|---|
| `/` | Hero, "Why Choose Blogify?", API'dan kelgan so'nggi postlar |
| `/posts` | Server tomonda qidiruv, kategoriya tablari (postlar soni bilan), "Load more" sahifalash. Holat manzilda saqlanadi (`?q=&category=`) |
| `/posts/:id` | To'liq matn, muallif, sana, o'qish vaqti, ko'rishlar, like/dislike, Share, o'xshash postlar |
| `/login` | API orqali kirish (token olinadi), parolni ko'rsatish tugmasi |
| `/signup` | API'da ro'yxatdan o'tish yo'q, shuning uchun sahifa akkaunt admin tomonidan berilishini tushuntiradi |
| `*` | 404 sahifasi |

## Admin panel 🔒 (faqat login qilingan admin uchun)
| Sahifa | Nima bor |
|---|---|
| `/admin` | Dashboard: `/stats` dan olingan raqamlar (jami, published, draft, ko'rishlar) va so'nggi postlar |
| `/admin/posts` | Barcha postlar (draftlar bilan): qidiruv, kategoriya va status filtri, Edit / Delete |
| `/admin/create` | Yangi post: sarlavha, matn, kategoriya, rasm (drag & drop), Publish / Save Draft |
| `/admin/edit/:id` | Postni tahrirlash: to'liq matn serverdan yuklanadi |

## API integratsiyasi (`src/api/blogApi.js`)
Manzil: `https://blogify-oquvchi.vercel.app/api`

| Amal | So'rov |
|---|---|
| Kirish | `POST /auth/login` |
| Postlar (qidiruv, kategoriya, sahifa) | `GET /posts?search=&category=&page=&limit=` |
| Draftlar (admin) | `GET /posts?status=Draft` 🔒 |
| Bitta post + o'xshash postlar | `GET /posts/:id` |
| Kategoriyalar va postlar soni | `GET /categories` |
| Dashboard statistikasi | `GET /stats` 🔒 |
| Post qo'shish | `POST /posts` 🔒 |
| Postni yangilash | `PUT /posts/:id` 🔒 |
| Postni o'chirish | `DELETE /posts/:id` 🔒 |

🔒 so'rovlarga `Authorization: Bearer <token>` qo'shiladi. Token `localStorage` da `token` nomi bilan saqlanadi.

## Himoya va xatolarga chidamlilik
- **Himoyalangan sahifalar:** admin sahifalariga loginsiz kirib bo'lmaydi, foydalanuvchi `/login` ga yuboriladi. Kirgandan keyin o'zi so'ragan sahifaga qaytariladi.
- **Token tekshiruvi:** admin panel ochilganda token server orqali tekshiriladi. Muddati tugagan bo'lsa, avtomatik chiqariladi va "session expired" xabari ko'rsatiladi.
- **Login qilingan admin** `/login` ga kirsa, darhol Dashboard'ga o'tadi.
- **Timeout va qayta urinish:** har bir so'rovga 15 soniya vaqt beriladi. Internet yoki server bir zumga uzilsa, GET so'rovlar avtomatik bir marta qayta yuboriladi.
- **Aniq xato xabarlari:** internet yo'q, server ishlamayapti, post topilmadi (404), rasm juda katta (413), sessiya tugadi (401). Har birida "Try again" tugmasi bor.
- **Forma tekshiruvi:** sarlavha va matn uzunligi, kategoriya va rasm turi tekshiriladi, rasm yuborishdan oldin avtomatik kichraytiriladi. Saqlash vaqtida tugma bloklanadi (ikki marta yuborilmaydi).
- **O'chirishdan oldin tasdiq oynasi** chiqadi.
- **Buzilgan rasm** o'rniga zaxira rasm ko'rsatiladi.
- **Eskirgan javoblar e'tiborsiz qoldiriladi:** tez yozilganda eski qidiruv natijalari yangisining ustiga yozilib qolmaydi.
- **Barcha matn React orqali chiqariladi** (`dangerouslySetInnerHTML` ishlatilmagan), XSS'dan himoyalangan.

## Responsive
Kompyuter, planshet va telefon (375px gacha) uchun moslashtirilgan:
- telefonda navbar va admin sidebar menyu tugmasi orqali ochiladi;
- admin jadvali telefonda kartochkalarga aylanadi;
- gorizontal scroll yo'q.

## Tuzilma
```
src/
├── api/blogApi.js          # barcha so'rovlar, timeout, qayta urinish, xato xabarlari
├── context/BlogContext.jsx # postlar, login/logout, admin amallari, sessiya tekshiruvi
├── layouts/                # PublicLayout, AuthLayout, AdminLayout (himoyalangan)
├── pages/public/           # Home, Posts, PostDetail, NotFound
├── pages/auth/             # Login, SignUp
├── pages/admin/            # Dashboard, AdminPosts, CreatePost/EditPost
└── components/             # Navbar, Footer, PostCard, Status, PasswordInput, admin/...
```

## Ishga tushirish
```bash
npm install
npm run dev
```
