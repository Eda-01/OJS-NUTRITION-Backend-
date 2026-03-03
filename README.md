
---

# 📌 BACKEND README

Repo: **OJS-NUTRITION-Backend**

```markdown
# 🛠 OJS Nutrition - Backend

Bu proje OJS Nutrition uygulamasının backend servisidir.  
Authentication, yetkilendirme ve veri yönetimi işlemleri backend tarafında geliştirilmiştir.

---

## 🚀 Kullanılan Teknolojiler

- Node.js
- Express.js
- TypeScript
- Prisma ORM
- PostgreSQL
- JWT (Authentication)
- Bcrypt (Password Hashing)

---

## 🔐 Özellikler

- Kullanıcı kayıt ve giriş sistemi
- JWT tabanlı authentication
- Role & Permission yapısı
- Middleware ile yetkilendirme kontrolü
- Prisma ile veritabanı yönetimi

---

## 📂 Proje Yapısı

src/
│
├── auth/                 # Authentication ve authorization işlemleri
│   ├── constants/        # Permissions ve roller
│   ├── guards/           # Yetki kontrolleri
│   └── services/         # Auth servisleri
│
├── middleware/           # Genel middleware yapıları
├── routes/               # API endpointleri
└── prisma/               # Veritabanı şeması

---

## ⚙️ Kurulum

```bash
pnpm install
npx prisma migrate dev
pnpm run dev
