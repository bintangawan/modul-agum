# Pemrograman Web — Modul 5–7

Gunakan Node.js 22+ dan PostgreSQL. Jalankan `npm ci` di folder modul yang akan digunakan. Salin `.env.example` ke `.env`, lalu isi kredensial lokal. Pakai `npm run dev` untuk pengembangan atau `npm start` untuk menjalankan server.

## Modul 5 — Express dan PostgreSQL

Sebagai administrator PostgreSQL, buat peran `express_user` dengan hak masuk dan tetapkan kata sandinya secara interaktif. Jadikan peran itu pemilik basis data `express_auth`.

```sql
CREATE ROLE express_user LOGIN;
\password express_user
CREATE DATABASE express_auth OWNER express_user;
```

Dari `modul5`, jalankan `psql -h 127.0.0.1 -U express_user -d express_auth -f sql/init.sql`. Buat nilai `JWT_SECRET` lokal dengan `node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"`. Isi juga `DB_PASSWORD` di `.env`.

Server memakai port 3000. Uji `POST /register` dengan `name`, `email`, dan `password`, lalu `POST /login` dengan email dan kata sandi yang sama. Gunakan token dalam header `Authorization: Bearer <token>` untuk `GET /users`.

## Modul 6 — Migrasi Sequelize

Sebagai administrator PostgreSQL, buat peran `fullstack_user`, tetapkan kata sandinya, dan buat basis data yang dimiliki peran tersebut.

```sql
CREATE ROLE fullstack_user LOGIN;
\password fullstack_user
CREATE DATABASE fullstack_db OWNER fullstack_user;
```

Dari `modul6`, jalankan `npm run db:migrate`. Cek `GET http://127.0.0.1:4000/api/health`. Untuk demonstrasi pada database uji, `npm run db:undo` menghapus tabel hasil migrasi terakhir beserta datanya. Jalankan migrasi kembali untuk menyiapkan Modul 7.

## Modul 7 — REST API User dan Task

Dari `modul7`, gunakan konfigurasi PostgreSQL Modul 6. `npm run db:migrate` akan menerapkan migrasi yang masih tertunda. Jika Modul 6 masih berjalan, hentikan server tersebut atau gunakan port lain untuk Modul 7.

| Metode | Rute | Isi |
| --- | --- | --- |
| GET | `/api/health` | Status server |
| POST | `/api/users` | `name`, `email`, dan `password` |
| GET | `/api/users` | Daftar pengguna |
| GET | `/api/users/:id` | Detail pengguna |
| GET | `/api/users/:id/tasks` | Daftar tugas pengguna |
| POST | `/api/tasks` | `title` dan `userId` |
| GET | `/api/tasks` | Daftar tugas, filter opsional `?userId=<uuid>` |
| GET | `/api/tasks/:id` | Detail tugas |
| PATCH | `/api/tasks/:id` | `title` dan/atau `done` |
| DELETE | `/api/tasks/:id` | Hapus tugas |
