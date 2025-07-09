# CRUD User Management System

Proyek ini adalah aplikasi web untuk manajemen data pengguna (CRUD User) yang dibangun menggunakan Next.js 14 dengan TypeScript dan shadcn/ui.

## 📋 Deskripsi Proyek

Aplikasi ini memungkinkan pengguna untuk melakukan operasi CRUD (Create, Read, Update, Delete) pada data pengguna dengan antarmuka yang modern dan responsif.

## 🚀 Teknologi yang Digunakan

- **Framework**: Next.js 14 dengan App Router
- **Bahasa**: TypeScript
- **UI Library**: shadcn/ui
- **Styling**: Tailwind CSS
- **State Management**: React Hooks (useState, useEffect)
- **HTTP Client**: Fetch API

## 📁 Struktur Proyek

```
src/
├── app/
│   ├── api/v2/users/
│   │   └── route.ts          # API endpoints untuk CRUD users
│   ├── layout.tsx            # Layout utama aplikasi
│   └── page.tsx              # Halaman utama
├── components/
│   ├── ui/                   # Komponen UI dari shadcn/ui
│   ├── user-form.tsx         # Form untuk membuat user baru
│   └── user-list.tsx         # Tabel daftar users
├── types/
│   └── user.ts               # Definisi tipe data User
└── lib/
    └── utils.ts              # Utility functions
```

## ✨ Fitur Utama

### 1. Form Pembuatan User Baru
- Input nama pengguna
- Input email dengan validasi
- Dropdown pemilihan gender (Male/Female)
- Dropdown status (Active/Inactive)
- Validasi form dan penanganan error
- Feedback visual (success/error messages)

### 2. Daftar Pengguna
- Tabel responsif dengan data pengguna
- Kolom: ID, Nama, Email, Gender, Status
- Badge visual untuk status pengguna
- Counter jumlah total pengguna
- Loading state dan error handling
- Auto-refresh setelah penambahan user baru

### 3. API Backend
- RESTful API dengan endpoint `/api/v2/users`
- **GET** `/api/v2/users` - Mengambil daftar semua pengguna
- **POST** `/api/v2/users` - Menambah pengguna baru
- Autentikasi menggunakan Bearer token
- Validasi data input
- Penanganan error yang komprehensif
- In-memory storage untuk demo

## 🔐 Keamanan

- **Autentikasi**: Bearer token untuk semua API calls
- **Validasi**: Input validation di client dan server side
- **Error Handling**: Penanganan error yang proper
- **Type Safety**: TypeScript untuk mencegah runtime errors

## 📊 Model Data

```typescript
interface User {
  id: string;
  name: string;
  email: string;
  gender: Gender;
  status: Status;
}

enum Gender {
  MALE = 'male',
  FEMALE = 'female'
}

enum Status {
  ACTIVE = 'active',
  INACTIVE = 'inactive'
}
```

## 🛠️ Instalasi dan Menjalankan

1. **Clone repository**
   ```bash
   git clone <repository-url>
   cd crud-user
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Jalankan development server**
   ```bash
   npm run dev
   ```

4. **Buka aplikasi**
   Akses [http://localhost:3000](http://localhost:3000) di browser

## 📝 API Documentation

### Authentication
Semua API endpoint memerlukan Bearer token di header:
```
Authorization: Bearer e3015e9bbb65a10329c370b8c4367342a37891a8060c0cfd63449ff81fca8a25
```

### Endpoints

#### GET /api/v2/users
Mengambil daftar semua pengguna.

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "1752027230606",
      "name": "Rusman",
      "email": "rusmanplatd@gmail.com",
      "gender": "male",
      "status": "active"
    }
  ]
}
```

#### POST /api/v2/users
Menambah pengguna baru.

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "gender": "male",
  "status": "active"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "1752027230607",
    "name": "John Doe",
    "email": "john@example.com",
    "gender": "male",
    "status": "active"
  }
}
```

## 🎨 Komponen UI

Aplikasi menggunakan komponen dari shadcn/ui:
- **Card**: Container untuk form dan tabel
- **Button**: Tombol aksi
- **Input**: Input field untuk teks dan email
- **Select**: Dropdown untuk gender dan status
- **Table**: Tabel untuk menampilkan data users
- **Badge**: Visual indicator untuk status
- **Alert**: Pesan notifikasi

## 📸 Screenshots

Lihat folder `notes/` untuk screenshot fitur-fitur aplikasi:
- `0-hasil-tampilan.png` - Tampilan utama aplikasi
- `1-form-jsx.png` - Komponen form JSX
- `2-form-method.png` - Method handling form
- `3-list-jsx.png` - Komponen list JSX
- `4-list-method.png` - Method handling list
- `5-api-db.png` - API database setup
- `6-api-auth.png` - API authentication
- `7-api-get-list.png` - API GET endpoint
- `8-api-post-store.png` - API POST endpoint

## 🔄 State Management

Aplikasi menggunakan React hooks untuk state management:
- `useState` untuk local component state
- `useEffect` untuk side effects dan data fetching
- State lifting untuk komunikasi antar komponen

## 🚧 Pengembangan Selanjutnya

Fitur yang dapat dikembangkan:
- [ ] Update/Edit user functionality
- [ ] Delete user functionality
- [ ] Pagination untuk daftar user
- [ ] Search dan filter users
- [ ] Persistent database (PostgreSQL/MongoDB)
- [ ] User authentication dan authorization
- [ ] Unit testing
- [ ] Deployment configuration

## 📄 Lisensi

Proyek ini dibuat untuk tujuan pembelajaran dan demonstrasi.

## 👨‍💻 Developer

Dikembangkan oleh Rusman untuk keperluan pembelajaran Next.js dan TypeScript.
