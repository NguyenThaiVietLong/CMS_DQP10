# Database Schema Design - CMS Dân Quân Phường Bình Phú

> **Tài liệu thiết kế cơ sở dữ liệu** cho dự án chuyển đổi từ HTML prototype sang Next.js application

---

## 📊 Entity Relationship Diagram (ERD)

### Sơ đồ tổng quan

```mermaid
erDiagram
    User ||--o{ News : creates
    User ||--o{ Document : creates
    User ||--o{ Slide : creates
    News }o--|| Category : "belongs to"
    News }o--o{ Tag : "has many"
    Tag }o--o{ News : "belongs to many"

    User {
        string id PK
        string email UK
        string password
        string fullName
        string role
        string avatar
        datetime createdAt
        datetime updatedAt
        boolean isActive
    }

    News {
        string id PK
        string title
        string slug UK
        text content
        string excerpt
        string thumbnail
        string[] images
        string categoryId FK
        enum status
        datetime publishedAt
        int viewCount
        boolean isFeatured
        string authorId FK
        datetime createdAt
        datetime updatedAt
    }

    Category {
        string id PK
        string name UK
        string slug UK
        string description
        string icon
        int order
        boolean isActive
    }

    Tag {
        string id PK
        string name UK
        string slug UK
        int count
    }

    Document {
        string id PK
        string title
        string description
        string fileUrl
        string fileName
        int fileSize
        string fileType
        string category
        datetime publishedAt
        int downloadCount
        string authorId FK
        datetime createdAt
        datetime updatedAt
    }

    Slide {
        string id PK
        string title
        string description
        string imageUrl
        string linkUrl
        int order
        boolean isActive
        datetime startDate
        datetime endDate
        string authorId FK
        datetime createdAt
        datetime updatedAt
    }
```

---

## 📋 Chi tiết các bảng

### 1. User (Người dùng/Quản trị viên)

Lưu trữ thông tin tài khoản quản trị viên của hệ thống.

| Field       | Type     | Constraints               | Description                  |
| ----------- | -------- | ------------------------- | ---------------------------- |
| `id`        | String   | PK                        | ID tự động sinh (cuid)       |
| `email`     | String   | UNIQUE, NOT NULL          | Email đăng nhập              |
| `password`  | String   | NOT NULL                  | Mật khẩu đã hash (bcrypt)    |
| `fullName`  | String   | NOT NULL                  | Họ và tên đầy đủ             |
| `role`      | Enum     | NOT NULL, DEFAULT: EDITOR | Vai trò: ADMIN/EDITOR/VIEWER |
| `avatar`    | String   | NULLABLE                  | URL ảnh đại diện             |
| `isActive`  | Boolean  | DEFAULT: true             | Trạng thái hoạt động         |
| `createdAt` | DateTime | DEFAULT: now()            | Ngày tạo tài khoản           |
| `updatedAt` | DateTime | AUTO UPDATE               | Cập nhật lần cuối            |

**Relationships:**

- 1 User → N News
- 1 User → N Documents
- 1 User → N Slides

**Sample Data:**

```json
{
  "id": "clx123abc",
  "email": "admin@binhphu.gov.vn",
  "password": "$2a$10$hashed_password_here",
  "fullName": "Nguyễn Văn A",
  "role": "ADMIN",
  "avatar": "/uploads/avatars/admin.jpg",
  "isActive": true,
  "createdAt": "2024-01-01T00:00:00Z",
  "updatedAt": "2024-01-01T00:00:00Z"
}
```

---

### 2. Category (Danh mục tin tức)

Phân loại tin tức/sự kiện.

| Field         | Type    | Constraints      | Description                        |
| ------------- | ------- | ---------------- | ---------------------------------- |
| `id`          | String  | PK               | ID danh mục                        |
| `name`        | String  | UNIQUE, NOT NULL | Tên danh mục (Tin Tức, Sự Kiện...) |
| `slug`        | String  | UNIQUE, NOT NULL | URL-friendly slug                  |
| `description` | String  | NULLABLE         | Mô tả danh mục                     |
| `icon`        | String  | NULLABLE         | Material Icon name                 |
| `order`       | Int     | DEFAULT: 0       | Thứ tự hiển thị                    |
| `isActive`    | Boolean | DEFAULT: true    | Kích hoạt                          |

**Sample Data:**

```json
[
  {
    "id": "cat_001",
    "name": "Tin Tức",
    "slug": "tin-tuc",
    "description": "Tin tức hoạt động Dân quân",
    "icon": "article",
    "order": 1,
    "isActive": true
  },
  {
    "id": "cat_002",
    "name": "Sự Kiện",
    "slug": "su-kien",
    "description": "Các sự kiện quan trọng",
    "icon": "event",
    "order": 2,
    "isActive": true
  },
  {
    "id": "cat_003",
    "name": "Thông Báo",
    "slug": "thong-bao",
    "description": "Thông báo chính thức",
    "icon": "campaign",
    "order": 3,
    "isActive": true
  }
]
```

---

### 3. News (Tin tức & Sự kiện)

Bảng chính lưu trữ nội dung tin tức và sự kiện.

| Field         | Type     | Constraints      | Description              |
| ------------- | -------- | ---------------- | ------------------------ |
| `id`          | String   | PK               | ID bài viết              |
| `title`       | String   | NOT NULL         | Tiêu đề bài viết         |
| `slug`        | String   | UNIQUE, NOT NULL | URL SEO-friendly         |
| `content`     | Text     | NOT NULL         | Nội dung HTML đầy đủ     |
| `excerpt`     | String   | NULLABLE         | Tóm tắt ngắn (200 ký tự) |
| `thumbnail`   | String   | NULLABLE         | Ảnh đại diện chính       |
| `images`      | String[] | DEFAULT: []      | Danh sách ảnh phụ        |
| `categoryId`  | String   | FK, NOT NULL     | Thuộc danh mục nào       |
| `status`      | Enum     | DEFAULT: DRAFT   | DRAFT/PUBLISHED/ARCHIVED |
| `publishedAt` | DateTime | NULLABLE         | Ngày xuất bản            |
| `viewCount`   | Int      | DEFAULT: 0       | Số lượt xem              |
| `isFeatured`  | Boolean  | DEFAULT: false   | Tin nổi bật trang chủ    |
| `authorId`    | String   | FK, NOT NULL     | Người tạo bài viết       |
| `createdAt`   | DateTime | DEFAULT: now()   | Ngày tạo                 |
| `updatedAt`   | DateTime | AUTO UPDATE      | Cập nhật lần cuối        |

**Indexes:**

- `categoryId` (lookup by category)
- `authorId` (lookup by author)
- `publishedAt` (sort by date)
- `slug` (unique lookup)

**Sample Data:**

```json
{
  "id": "news_001",
  "title": "Hội nghị tổng kết công tác tuyển quân năm 2024 tại phường Bình Phú",
  "slug": "hoi-nghi-tong-ket-cong-tac-tuyen-quan-2024",
  "content": "<p>Sáng ngày 20/05, Hội đồng Nghĩa vụ quân sự phường Bình Phú đã tổ chức hội nghị...</p>",
  "excerpt": "Sáng ngày 20/05, Hội đồng Nghĩa vụ quân sự phường Bình Phú đã tổ chức hội nghị tổng kết công tác tuyển chọn...",
  "thumbnail": "/uploads/news/hoi-nghi-2024.jpg",
  "images": [
    "/uploads/news/hoi-nghi-2024-1.jpg",
    "/uploads/news/hoi-nghi-2024-2.jpg"
  ],
  "categoryId": "cat_001",
  "status": "PUBLISHED",
  "publishedAt": "2024-05-20T08:00:00Z",
  "viewCount": 150,
  "isFeatured": true,
  "authorId": "user_001",
  "createdAt": "2024-05-19T10:00:00Z",
  "updatedAt": "2024-05-20T08:00:00Z"
}
```

---

### 4. Tag (Thẻ tag)

Hệ thống tag để phân loại chéo nội dung.

| Field   | Type   | Constraints      | Description                         |
| ------- | ------ | ---------------- | ----------------------------------- |
| `id`    | String | PK               | ID tag                              |
| `name`  | String | UNIQUE, NOT NULL | Tên tag (Huấn luyện, Tuyển quân...) |
| `slug`  | String | UNIQUE, NOT NULL | URL-friendly slug                   |
| `count` | Int    | DEFAULT: 0       | Số bài viết có tag này              |

**Relationships:**

- M-N với News thông qua bảng trung gian `NewsTag`

**Sample Data:**

```json
[
  { "id": "tag_001", "name": "Huấn luyện", "slug": "huan-luyen", "count": 15 },
  { "id": "tag_002", "name": "Tuyển quân", "slug": "tuyen-quan", "count": 8 },
  { "id": "tag_003", "name": "An ninh", "slug": "an-ninh", "count": 12 }
]
```

---

### 5. NewsTag (Bảng trung gian News-Tag)

Quan hệ nhiều-nhiều giữa News và Tag.

| Field    | Type   | Constraints | Description |
| -------- | ------ | ----------- | ----------- |
| `newsId` | String | FK, PK      | ID bài viết |
| `tagId`  | String | FK, PK      | ID tag      |

**Primary Key:** Composite (`newsId`, `tagId`)

**Cascade Delete:** Khi xóa News hoặc Tag, các record tương ứng sẽ bị xóa

---

### 6. Document (Văn bản chỉ đạo)

Quản lý tài liệu, văn bản pháp luật.

| Field           | Type     | Constraints    | Description                   |
| --------------- | -------- | -------------- | ----------------------------- |
| `id`            | String   | PK             | ID tài liệu                   |
| `title`         | String   | NOT NULL       | Tên văn bản                   |
| `description`   | String   | NULLABLE       | Mô tả chi tiết                |
| `fileUrl`       | String   | NOT NULL       | URL file download             |
| `fileName`      | String   | NOT NULL       | Tên file gốc                  |
| `fileSize`      | Int      | NOT NULL       | Kích thước (bytes)            |
| `fileType`      | String   | NOT NULL       | Loại file (PDF, DOCX...)      |
| `category`      | String   | NOT NULL       | Danh mục (Luật, Nghị định...) |
| `publishedAt`   | DateTime | NOT NULL       | Ngày ban hành                 |
| `downloadCount` | Int      | DEFAULT: 0     | Số lượt tải                   |
| `authorId`      | String   | FK, NOT NULL   | Người upload                  |
| `createdAt`     | DateTime | DEFAULT: now() | Ngày tạo                      |
| `updatedAt`     | DateTime | AUTO UPDATE    | Cập nhật lần cuối             |

**Indexes:**

- `category` (filter by category)
- `authorId` (lookup by author)

**Sample Data:**

```json
{
  "id": "doc_001",
  "title": "Luật Dân quân tự vệ 2019",
  "description": "Luật số 48/2019/QH14 về Dân quân tự vệ",
  "fileUrl": "/uploads/documents/luat-dqtv-2019.pdf",
  "fileName": "luat-dqtv-2019.pdf",
  "fileSize": 2400000,
  "fileType": "PDF",
  "category": "Luật",
  "publishedAt": "2019-11-22T00:00:00Z",
  "downloadCount": 89,
  "authorId": "user_001",
  "createdAt": "2024-01-15T10:00:00Z",
  "updatedAt": "2024-01-15T10:00:00Z"
}
```

---

### 7. Slide (Banner/Slide ảnh trang chủ)

Quản lý carousel/slider ảnh trên trang chủ.

| Field         | Type     | Constraints    | Description            |
| ------------- | -------- | -------------- | ---------------------- |
| `id`          | String   | PK             | ID slide               |
| `title`       | String   | NOT NULL       | Tiêu đề slide          |
| `description` | String   | NULLABLE       | Mô tả ngắn             |
| `imageUrl`    | String   | NOT NULL       | URL ảnh slide          |
| `linkUrl`     | String   | NULLABLE       | Link đích khi click    |
| `order`       | Int      | DEFAULT: 0     | Thứ tự hiển thị        |
| `isActive`    | Boolean  | DEFAULT: true  | Hiển thị/ẩn            |
| `startDate`   | DateTime | NULLABLE       | Ngày bắt đầu hiển thị  |
| `endDate`     | DateTime | NULLABLE       | Ngày kết thúc hiển thị |
| `authorId`    | String   | FK, NOT NULL   | Người tạo              |
| `createdAt`   | DateTime | DEFAULT: now() | Ngày tạo               |
| `updatedAt`   | DateTime | AUTO UPDATE    | Cập nhật lần cuối      |

**Indexes:**

- `order` (sort slides)
- `isActive` (filter active slides)

**Sample Data:**

```json
{
  "id": "slide_001",
  "title": "Xây dựng nền quốc phòng toàn dân vững mạnh",
  "description": "Lực lượng dân quân tự vệ phường Bình Phú luôn sẵn sàng",
  "imageUrl": "/uploads/slides/banner-quoc-phong.jpg",
  "linkUrl": "/news/xay-dung-nen-quoc-phong",
  "order": 1,
  "isActive": true,
  "startDate": "2024-01-01T00:00:00Z",
  "endDate": "2024-12-31T23:59:59Z",
  "authorId": "user_001",
  "createdAt": "2024-01-01T00:00:00Z",
  "updatedAt": "2024-01-01T00:00:00Z"
}
```

---

## 🔗 Quan hệ giữa các bảng

```mermaid
graph TB
    U[User<br/>Quản trị viên]
    N[News<br/>Tin tức]
    C[Category<br/>Danh mục]
    T[Tag<br/>Thẻ tag]
    D[Document<br/>Văn bản]
    S[Slide<br/>Banner]

    U -->|1-N creates| N
    U -->|1-N uploads| D
    U -->|1-N creates| S
    C -->|1-N contains| N
    N -.->|M-N via NewsTag| T

    style U fill:#4CAF50,color:#fff,stroke:#2E7D32
    style N fill:#2196F3,color:#fff,stroke:#1565C0
    style C fill:#00BCD4,color:#fff,stroke:#00838F
    style T fill:#FFC107,color:#000,stroke:#F57F17
    style D fill:#FF9800,color:#fff,stroke:#E65100
    style S fill:#9C27B0,color:#fff,stroke:#6A1B9A
```

**Giải thích quan hệ:**

- **1-N (One-to-Many):**

  - 1 User → Many News
  - 1 User → Many Documents
  - 1 User → Many Slides
  - 1 Category → Many News

- **M-N (Many-to-Many):**
  - News ↔ Tag (qua bảng trung gian NewsTag)

---

## 📐 Prisma Schema Code

```prisma
// prisma/schema.prisma

generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

//===========================================
// ENUMS
//===========================================

enum Role {
  ADMIN   // Toàn quyền
  EDITOR  // Tạo/sửa nội dung
  VIEWER  // Chỉ xem
}

enum NewsStatus {
  DRAFT      // Bản nháp
  PUBLISHED  // Đã xuất bản
  ARCHIVED   // Lưu trữ
}

//===========================================
// MODELS
//===========================================

model User {
  id        String   @id @default(cuid())
  email     String   @unique
  password  String
  fullName  String
  role      Role     @default(EDITOR)
  avatar    String?
  isActive  Boolean  @default(true)
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt

  // Relations
  news      News[]
  documents Document[]
  slides    Slide[]

  @@map("users")
}

model Category {
  id          String  @id @default(cuid())
  name        String  @unique
  slug        String  @unique
  description String?
  icon        String?
  order       Int     @default(0)
  isActive    Boolean @default(true)

  // Relations
  news News[]

  @@map("categories")
}

model Tag {
  id    String @id @default(cuid())
  name  String @unique
  slug  String @unique
  count Int    @default(0)

  // Relations
  news NewsTag[]

  @@map("tags")
}

model News {
  id          String     @id @default(cuid())
  title       String
  slug        String     @unique
  content     String     @db.Text
  excerpt     String?
  thumbnail   String?
  images      String[]
  categoryId  String
  status      NewsStatus @default(DRAFT)
  publishedAt DateTime?
  viewCount   Int        @default(0)
  isFeatured  Boolean    @default(false)
  authorId    String
  createdAt   DateTime   @default(now())
  updatedAt   DateTime   @updatedAt

  // Relations
  category Category  @relation(fields: [categoryId], references: [id])
  author   User      @relation(fields: [authorId], references: [id])
  tags     NewsTag[]

  @@index([categoryId])
  @@index([authorId])
  @@index([publishedAt])
  @@index([status])
  @@map("news")
}

model NewsTag {
  newsId String
  tagId  String

  news News @relation(fields: [newsId], references: [id], onDelete: Cascade)
  tag  Tag  @relation(fields: [tagId], references: [id], onDelete: Cascade)

  @@id([newsId, tagId])
  @@map("news_tags")
}

model Document {
  id            String   @id @default(cuid())
  title         String
  description   String?
  fileUrl       String
  fileName      String
  fileSize      Int
  fileType      String
  category      String
  publishedAt   DateTime
  downloadCount Int      @default(0)
  authorId      String
  createdAt     DateTime @default(now())
  updatedAt     DateTime @updatedAt

  // Relations
  author User @relation(fields: [authorId], references: [id])

  @@index([authorId])
  @@index([category])
  @@map("documents")
}

model Slide {
  id          String    @id @default(cuid())
  title       String
  description String?
  imageUrl    String
  linkUrl     String?
  order       Int       @default(0)
  isActive    Boolean   @default(true)
  startDate   DateTime?
  endDate     DateTime?
  authorId    String
  createdAt   DateTime  @default(now())
  updatedAt   DateTime  @updatedAt

  // Relations
  author User @relation(fields: [authorId], references: [id])

  @@index([order])
  @@index([isActive])
  @@map("slides")
}
```

---

## 🎯 Tổng kết

Schema này đáp ứng đầy đủ các yêu cầu:

✅ **Quản lý người dùng** với phân quyền (Admin/Editor/Viewer)  
✅ **Tin tức với trạng thái** (Draft/Published/Archived)  
✅ **Danh mục và Tag** linh hoạt  
✅ **Quản lý văn bản** với tracking download  
✅ **Slide ảnh** với lịch hiển thị  
✅ **SEO-friendly** (slug fields)  
✅ **Audit trails** (createdAt, updatedAt, author tracking)  
✅ **Performance** (indexes được thiết kế hợp lý)

---

## 📝 Ghi chú cho Development Team

Khi implement schema này:

1. **Environment Setup:**

   - Cài đặt Prisma: `npm install prisma @prisma/client`
   - Init Prisma: `npx prisma init`
   - Copy schema vào `prisma/schema.prisma`

2. **Database Migration:**

   - Tạo migration: `npx prisma migrate dev --name init`
   - Generate client: `npx prisma generate`

3. **Seed Data:**

   - Tạo file `prisma/seed.ts` với sample data
   - Chạy seed: `npx prisma db seed`

4. **Prisma Studio:**
   - Xem/edit data: `npx prisma studio`
