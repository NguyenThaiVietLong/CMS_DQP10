# Quick Start - Git Setup

## 🚀 Initialize Git Repository

Chạy các lệnh sau để khởi tạo Git cho monorepo:

```bash
# 1. Navigate to project
cd C:\Users\VietLong\Downloads\Github\CMS_DQP10

# 2. Initialize Git (if not already done)
git init

# 3. Add all files
git add .

# 4. Check what will be committed
git status

# 5. First commit
git commit -m "feat: initialize monorepo with prototypes and Next.js app

- Add HTML prototypes for reference
- Setup Next.js 16 with TypeScript and Tailwind CSS
- Configure Prisma ORM with complete database schema
- Organize docs/ folder with DATABASE_SCHEMA.md
- Update README.md for monorepo structure"

# 6. Create GitHub repository
# Go to: https://github.com/new
# Repository name: CMS_DQP10
# Description: CMS for Dân Quân Tự Vệ Phường Bình Phú
# Public or Private: (your choice)
# DO NOT initialize with README (we already have one)

# 7. Add remote origin
git remote add origin https://github.com/YOUR_USERNAME/CMS_DQP10.git

# 8. Push to GitHub
git branch -M main
git push -u origin main
```

---

## ✅ Verify Before Push

```bash
# Check Git status
git status

# Should see files staged:
# ✅ docs/
# ✅ prototypes/
# ✅ app/
# ✅ lib/
# ✅ prisma/
# ✅ package.json
# ✅ README.md
# ✅ etc.

# Should NOT see:
# ❌ .env.local (ignored)
# ❌ node_modules/ (ignored)
# ❌ .next/ (ignored)
```

---

## 📁 What Gets Committed

### ✅ WILL be committed:

```
CMS_DQP10/
├── docs/
│   ├── DATABASE_SCHEMA.md
│   └── note.md
├── prototypes/
│   └── *.html (all HTML files)
├── app/
├── lib/
├── prisma/
├── public/
├── .gitignore
├── package.json
├── README.md
└── (all config files)
```

### ❌ Will NOT be committed (in .gitignore):

```
├── .env.local          # Sensitive data
├── .env                # Sensitive data
├── node_modules/       # Dependencies (large)
├── .next/              # Build output
└── *.log               # Log files
```

---

## 🔐 Important: Environment Variables

**NEVER commit `.env.local` to Git!**

Thay vào đó:

1. ✅ Commit `.env.example` (template without sensitive data)
2. ✅ Document required env vars in README
3. ❌ Never commit actual `.env.local`

---

## 🌿 Branch Strategy (Optional)

```bash
# Create development branch
git checkout -b develop

# For features
git checkout -b feature/admin-dashboard
git checkout -b feature/news-page

# For fixes
git checkout -b fix/login-bug
```

---

## 📝 Commit Message Convention

```bash
# Format: type(scope): subject

# Examples:
git commit -m "feat(admin): add news management page"
git commit -m "fix(auth): resolve login redirect issue"
git commit -m "docs: update README with deployment guide"
git commit -m "style(ui): improve button hover effects"
git commit -m "refactor(api): optimize database queries"
```

**Types:**

- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation
- `style`: Formatting, styling
- `refactor`: Code restructuring
- `test`: Adding tests
- `chore`: Maintenance

---

## 🎯 Next Steps After Push

1. **Setup GitHub Actions** (optional)

   - Auto-run tests on push
   - Auto-deploy to Vercel

2. **Protect main branch**

   - Require pull request reviews
   - Require status checks

3. **Add collaborators**

   - Invite team members
   - Set permissions

4. **Continue Phase 3**
   - Start building UI components
   - Convert prototypes to React

---

**Ready to push!** 🚀
