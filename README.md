# CMS Dân Quân Phường Bình Phú

> Website quản lý nội dung cho Ban Chỉ Huy Quân Sự Phường Bình Phú

## 📁 Cấu trúc Monorepo

```
CMS_DQP10/
├── docs/                   # 📚 Documentation
│   ├── DATABASE_SCHEMA.md  # Database design & ERD
│   └── note.md            # Development notes
│
├── prototypes/             # 🎨 HTML Prototypes (Reference)
│   ├── index.html
│   ├── introduction.html
│   ├── news.html
│   ├── docs.html
│   ├── contact.html
│   ├── admin_news.html
│   ├── admin_docs.html
│   └── admin_slide.html
│
├── app/                    # ⚛️ Next.js App Router
│   ├── layout.tsx
│   ├── page.tsx
│   └── ...
│
├── components/             # 🧩 React Components (sẽ tạo)
├── lib/                    # 🛠️ Utilities
│   ├── prisma.ts
│   └── utils.ts
├── prisma/                 # 🗄️ Database
│   └── schema.prisma
├── public/                 # 📦 Static files
│
├── .env.local             # 🔐 Environment variables
├── .gitignore
├── package.json
├── README.md
└── ...
```

---

## 🚀 Tech Stack

- **Framework:** Next.js 16 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Database:** PostgreSQL
- **ORM:** Prisma
- **Authentication:** NextAuth.js
- **Form Handling:** React Hook Form + Zod

---

## 📋 Prerequisites

- Node.js 18+
- PostgreSQL 14+
- npm hoặc yarn

---

## 🛠️ Installation

### 1. Clone repository

```bash
git clone <repository-url>
cd CMS_DQP10
```

### 2. Install dependencies

```bash
npm install
```

### 3. Setup Environment Variables

Tạo file `.env.local` (đã có template):

```env
# Database
DATABASE_URL="postgresql://user:password@localhost:5432/cms_dqp10?schema=public"

# NextAuth
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-secret-key-here"

# App
NODE_ENV="development"
```

### 4. Setup Database

```bash
# Tạo database migration
npx prisma migrate dev --name init

# Generate Prisma Client
npx prisma generate

# (Optional) Seed initial data
npx prisma db seed
```

### 5. Run Development Server

```bash
npm run dev
```

Mở [http://localhost:3000](http://localhost:3000)

---

## 📖 Documentation

- **Database Schema:** [docs/DATABASE_SCHEMA.md](docs/DATABASE_SCHEMA.md)
- **Development Notes:** [docs/note.md](docs/note.md)
- **HTML Prototypes:** [prototypes/](prototypes/)

---

## 🗄️ Database Schema

Xem chi tiết trong [docs/DATABASE_SCHEMA.md](docs/DATABASE_SCHEMA.md)

**Các bảng chính:**

- `users` - Quản trị viên (ADMIN/EDITOR/VIEWER)
- `news` - Tin tức & Sự kiện
- `categories` - Danh mục
- `tags` - Thẻ tag
- `documents` - Văn bản chỉ đạo
- `slides` - Banner trang chủ

---

## 🔧 Available Scripts

```bash
# Development
npm run dev          # Start dev server (http://localhost:3000)

# Build
npm run build        # Build for production
npm start            # Start production server

# Database
npx prisma studio    # Open Prisma Studio (GUI)
npx prisma migrate dev  # Create migration
npx prisma generate  # Generate Prisma Client

# Linting
npm run lint         # Run ESLint
```

---

## 📝 Development Workflow

### Tham khảo HTML Prototypes

Các file HTML trong `prototypes/` là reference design:

- Layout structure
- UI components
- Color scheme
- Navigation flow

### Tạo tính năng mới

1. **Tham khảo prototype** trong `prototypes/`
2. **Tạo API Route** trong `app/api/`
3. **Tạo Components** trong `components/`
4. **Tạo Page** trong `app/`
5. **Test** trên development server

---

## 🎨 Design System

Tailwind CSS với custom theme từ prototypes:

```js
colors: {
  primary: "#546a2f",    // Olive green
  secondary: "#ffb300",  // Accent gold
}
```

---

## 🔐 Authentication

- Admin login: `/admin/login`
- Protected routes: Middleware
- Roles: ADMIN, EDITOR, VIEWER

---

## 📦 Dependencies

### Core

- `next` - React framework
- `react` - UI library
- `typescript` - Type safety

### Database

- `@prisma/client` - Prisma ORM
- `prisma` - Prisma CLI

### Forms & Validation

- `react-hook-form` - Form handling
- `zod` - Schema validation

### Authentication

- `next-auth` - Authentication
- `bcryptjs` - Password hashing

### Utilities

- `clsx` - Conditional classnames
- `tailwind-merge` - Merge Tailwind classes

---

## 🚧 Development Roadmap

- [x] Phase 1: Planning & Database Design
- [x] Phase 2: Project Setup (Monorepo)
- [ ] Phase 3: UI/Layout Components
- [ ] Phase 4: Backend API Development
- [ ] Phase 5: Frontend-Backend Integration
- [ ] Phase 6: Admin Dashboard
- [ ] Phase 7: Optimization & SEO
- [ ] Phase 8: Testing
- [ ] Phase 9: Deployment

---

## 📂 Monorepo Structure

### Why Monorepo?

✅ **Lịch sử liên tục** - Từ prototype → production  
✅ **Dễ tham khảo** - Prototypes luôn có sẵn  
✅ **Single source of truth** - Tất cả trong 1 repo  
✅ **Simplified deployment** - Deploy từ 1 repo

### Folders

- **`prototypes/`** - HTML prototypes (archived, for reference only)
- **`docs/`** - Documentation & design specs
- **`app/`, `components/`, `lib/`** - Next.js application code

---

## 🤝 Contributing

1. Tạo branch mới từ `main`
2. Commit changes
3. Push và tạo Pull Request
4. Review và merge

---

## 📞 Support

Liên hệ team development để được hỗ trợ.

---

**Version:** 1.0.0  
**Last Updated:** 2026-01-04  
**Structure:** Monorepo
