# Frontend Test

Project Next.js sederhana untuk mengerjakan test case frontend dalam satu
aplikasi. Project ini menggunakan Pages Router, JavaScript, CSS Modules, API
Routes, pengelolaan state form dengan React, dan optimasi gambar dengan
`next/image`.

## Cara Install

```bash
npm install
```

## Cara Menjalankan Project

```bash
npm run dev
```

Buka aplikasi di `http://localhost:3000`.

## Daftar Route

- `/` - Menampilkan daftar pengguna dari
  `https://jsonplaceholder.typicode.com/users` dan link ke halaman detail.
- `/users/[id]` - Halaman detail pengguna dengan dynamic route dan
  `getServerSideProps`.
- `/articles` - Halaman artikel yang dibuat secara statis dengan
  `getStaticProps`.
- `/products` - Halaman untuk menampilkan data produk lokal secara rapi.
- `/api/products` - API route yang mengembalikan data produk dari
  `data/products.json`.
- `/register` - Halaman form pendaftaran frontend-only dengan `useState`.
- `/gallery` - Galeri gambar produk yang dirender menggunakan `next/image`.

## Ringkasan Implementasi Soal

- Static Generation: `pages/articles.js` mengambil data artikel dengan
  `getStaticProps`.
- Dynamic Routing dan SSR: `pages/users/[id].js` mengambil detail pengguna
  berdasarkan ID dengan `getServerSideProps`.
- API Routes: `pages/api/products.js` mengembalikan data produk dari file JSON
  lokal.
- Form State: `pages/register.js` mengelola input nama, email, dan password
  dengan `useState`, lalu menampilkan data setelah form dikirim.
- Image Optimization: `pages/gallery.js` menampilkan gambar produk dari
  `data/products.json` menggunakan `next/image`; domain gambar dikonfigurasi di
  `next.config.js`.
- Styling: halaman dan komponen menggunakan CSS Modules, dibantu satu file
  global stylesheet untuk style dasar.
