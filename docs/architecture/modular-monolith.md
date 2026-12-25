# Modular Monolith Architecture

**Project:** Modular ERP Platform  
**Architecture:** Modular Monolith  
**Backend:** Laravel (PHP)  
**Database:** PostgreSQL  
**API Style:** RESTful API (JSON)

---

## 1. Overview

Modular ERP Platform menggunakan pendekatan **Modular Monolith**, yaitu satu aplikasi backend yang terdiri dari beberapa modul bisnis dengan tanggung jawab dan batasan yang jelas.

Seluruh modul berjalan dalam satu aplikasi Laravel dan menggunakan satu database PostgreSQL. Namun, setiap modul memiliki kepemilikan domain dan tanggung jawab masing-masing.

Tujuan pendekatan ini adalah:

- Memisahkan tanggung jawab berdasarkan domain bisnis.
- Menjaga agar kode antar-modul tidak saling bergantung secara berlebihan.
- Memudahkan pengembangan, pengujian, dan pemeliharaan.
- Memungkinkan pengembangan sistem secara bertahap.
- Mempertahankan kemungkinan pemisahan layanan di masa depan apabila memang diperlukan.

Pada tahap awal, sistem tidak menggunakan pendekatan microservices.

## 2. Backend Directory Structure

Struktur direktori backend yang ditargetkan:

```text
backend/app/
├── Modules/
│   ├── Identity/
│   ├── Tenant/
│   ├── Organization/
│   ├── Employee/
│   ├── AccessControl/
│   ├── Subscription/
│   ├── ModuleManagement/
│   ├── Workflow/
│   ├── TimeManagement/
│   └── Notification/
│
├── Shared/
│   ├── Contracts/
│   ├── Exceptions/
│   ├── Auditing/
│   └── Support/
│
└── Providers/
```

Struktur tersebut merupakan target organisasi kode, bukan kewajiban untuk langsung mengimplementasikan seluruh modul.

Folder dan komponen hanya dibuat ketika dibutuhkan.

## 3. Module Responsibilities

### 3.1 Identity

Mengelola identitas pengguna dan autentikasi pada platform.

Tanggung jawab:

- Registrasi dan login.
- Logout dan pengelolaan sesi.
- Pengelolaan kredensial.
- Verifikasi email.
- Reset password.
- Token autentikasi.

Identity mengelola identitas global pengguna, bukan struktur karyawan di perusahaan tertentu.

### 3.2 Tenant

Mengelola perusahaan pelanggan yang menggunakan platform ERP.

Tanggung jawab:

- Registrasi perusahaan.
- Pengelolaan profil perusahaan.
- Verifikasi perusahaan.
- Provisioning tenant.
- Identifikasi tenant aktif.
- Pengelolaan domain atau subdomain tenant.
- Status dan lifecycle tenant.

Tenant merepresentasikan organisasi pelanggan sebagai entitas penyewa platform.

### 3.3 Organization

Mengelola struktur organisasi internal perusahaan.

Tanggung jawab:

- Departemen.
- Divisi.
- Jabatan.
- Struktur hierarki organisasi.
- Hubungan pelaporan antarposisi.
- Struktur unit organisasi.

Organization tidak bertanggung jawab atas identitas global pengguna maupun keseluruhan profil karyawan.

### 3.4 Employee

Mengelola informasi karyawan dan hubungan kerja dalam suatu tenant.

Tanggung jawab:

- Profil karyawan.
- Nomor induk karyawan.
- Informasi pekerjaan.
- Status kepegawaian.
- Penempatan karyawan pada departemen dan jabatan.
- Riwayat perubahan pekerjaan.

Employee dapat menghubungkan identitas global dari Identity dengan data kepegawaian pada tenant tertentu.

### 3.5 AccessControl

Mengelola otorisasi dan hak akses pengguna.

Tanggung jawab:

- Role.
- Permission.
- Role assignment.
- Permission assignment.
- Kebijakan akses berdasarkan tenant.
- Pemeriksaan hak akses terhadap resource.

Role dan permission harus memperhatikan konteks tenant. Pengguna yang memiliki hak akses administrator pada satu tenant tidak otomatis menjadi administrator pada tenant lain.

### 3.6 Subscription

Mengelola paket dan langganan pelanggan.

Tanggung jawab:

- Definisi paket berlangganan.
- Status subscription.
- Siklus berlangganan.
- Perubahan paket.
- Masa aktif dan kedaluwarsa.
- Riwayat subscription.

Subscription menjadi sumber informasi mengenai hak penggunaan layanan berdasarkan paket pelanggan.

### 3.7 ModuleManagement

Mengelola aktivasi dan ketersediaan modul ERP pada setiap tenant.

Tanggung jawab:

- Daftar modul yang tersedia.
- Aktivasi dan deaktivasi modul.
- Ketersediaan modul berdasarkan subscription.
- Konfigurasi modul per tenant.
- Pemeriksaan entitlement modul.

Pemeriksaan entitlement harus dilakukan di backend. Menyembunyikan menu pada frontend saja tidak cukup untuk membatasi akses.

### 3.8 Workflow

Mengelola alur kerja dan persetujuan dalam ERP.

Tanggung jawab:

- Definisi workflow.
- Tahapan persetujuan.
- Penentuan approver.
- Pengajuan dan pemrosesan approval.
- Status workflow.
- Riwayat proses persetujuan.
- Versi konfigurasi workflow.

Workflow harus mendukung alur standar terlebih dahulu. Kustomisasi workflow dapat dikembangkan secara bertahap sesuai kebutuhan paket pelanggan.

### 3.9 TimeManagement

Mengelola aktivitas dan administrasi waktu karyawan.

Tanggung jawab:

- Attendance: check-in, check-out, keterlambatan, dan ketidakhadiran.
- WorkSchedule: jadwal kerja, shift, dan kalender kerja.
- TimeOff: cuti, izin, dan ketidakhadiran yang disetujui.
- Overtime: pengajuan dan pencatatan lembur.

Modul ini dapat memiliki beberapa subdomain internal tanpa harus menjadikannya modul backend yang terpisah.

### 3.10 Notification

Mengelola notifikasi dan pengiriman pesan kepada pengguna.

Tanggung jawab:

- Pembuatan notifikasi.
- Penentuan penerima.
- Pengelolaan status notifikasi.
- Pengiriman notifikasi melalui berbagai kanal.
- Riwayat pengiriman.
- Pengaturan preferensi notifikasi.

Kanal pengiriman dapat mencakup:

- In-app notification.
- Email.
- WhatsApp.
- Push notification.

Notification bertanggung jawab atas pengelolaan proses notifikasi, sedangkan masing-masing provider bertanggung jawab atas mekanisme pengiriman melalui kanalnya.

Pengiriman yang membutuhkan waktu pemrosesan sebaiknya menggunakan queue.

## 4. Shared Components

Folder Shared digunakan untuk komponen teknis yang benar-benar digunakan bersama oleh beberapa modul.

### Contracts

Menyimpan interface atau kontrak teknis yang dibutuhkan untuk komunikasi lintas-modul.

Contoh:

- Interface untuk layanan tertentu.
- Kontrak event.
- Kontrak integrasi.

Kontrak yang hanya digunakan satu modul tetap berada di dalam modul tersebut.

### Exceptions

Menyimpan exception umum yang digunakan lintas-modul.

Exception yang spesifik terhadap domain bisnis tetap dimiliki oleh modul terkait.

### Auditing

Menyimpan kemampuan teknis untuk mencatat aktivitas penting dalam sistem.

Informasi audit dapat mencakup:

- Actor atau pengguna yang melakukan tindakan.
- Tenant terkait.
- Jenis tindakan.
- Resource yang terdampak.
- Waktu kejadian.
- Informasi perubahan yang relevan.

Audit harus memperhatikan perlindungan data sensitif dan pembatasan akses.

Auditing merupakan cross-cutting concern, bukan modul bisnis tersendiri.

### Support

Menyimpan utility teknis yang benar-benar digunakan bersama oleh beberapa modul.

Folder ini tidak boleh menjadi tempat penampungan kode yang belum jelas tanggung jawabnya.

## 5. Module Boundaries and Dependency Rules

Setiap modul harus memiliki tanggung jawab domain yang jelas.

Aturan ketergantungan:

1. Modul memiliki dan mengelola aturan bisnis domainnya sendiri.
2. Modul tidak boleh mengakses internal modul lain secara sembarangan.
3. Modul berkomunikasi melalui interface, service contract, atau event ketika diperlukan.
4. Modul tidak boleh mengubah tabel milik modul lain secara langsung.
5. Komponen bersama ditempatkan di Shared hanya jika memang dibutuhkan lintas-modul.
6. Hindari circular dependency antar-modul.
7. Hindari menduplikasi aturan bisnis yang sudah menjadi tanggung jawab modul lain.

Contoh:

Employee membutuhkan informasi departemen dari Organization. Employee tidak boleh mengambil alih tanggung jawab pengelolaan departemen.

Demikian pula, TimeManagement dapat menggunakan Workflow untuk proses persetujuan cuti, tetapi tidak boleh membuat implementasi workflow sendiri yang menduplikasi tanggung jawab Workflow.

## 6. Database Ownership

Pada tahap awal, seluruh modul menggunakan satu database PostgreSQL.

Setiap modul bertanggung jawab atas tabel dan data yang menjadi bagian domainnya.

Contoh pembagian kepemilikan:

| Module | Contoh data |
|---|---|
| Identity | users, personal access tokens |
| Tenant | tenants, tenant domains |
| Organization | departments, positions |
| Employee | employees, employment records |
| AccessControl | roles, permissions, assignments |
| Subscription | plans, subscriptions |
| ModuleManagement | modules, tenant modules |
| Workflow | workflows, workflow steps, approvals |
| TimeManagement | attendances, work schedules, time-off requests |
| Notification | notifications, notification deliveries |

Nama tabel tersebut merupakan contoh konseptual dan belum menjadi keputusan final skema database.

### Tenant Isolation

Data bisnis yang terkait dengan pelanggan harus memiliki konteks tenant yang jelas.

Prinsip yang wajib diterapkan:

- Backend menentukan tenant berdasarkan konteks autentikasi dan resolusi tenant yang tervalidasi.
- Jangan mempercayai `tenant_id` yang dikirim langsung oleh client sebagai bukti otorisasi.
- Setiap query dan operasi harus menerapkan pemeriksaan tenant.
- Relasi data harus mencegah referensi lintas-tenant yang tidak sah.
- Akses administrator platform dan administrator tenant harus dibedakan.

Pada tahap awal, pendekatan yang digunakan adalah shared database dengan `tenant_id` pada data yang relevan.

## 7. Inter-Module Communication

Komunikasi antar-modul dapat menggunakan beberapa pendekatan.

### Direct Service / Contract

Digunakan ketika sebuah modul membutuhkan operasi dari modul lain secara langsung.

Contoh:

Employee membutuhkan validasi departemen dari Organization.

### Domain Events

Digunakan ketika sebuah modul perlu memberitahukan terjadinya suatu kejadian kepada modul lain.

Contoh:

- EmployeeCreated.
- TenantRegistered.
- SubscriptionActivated.
- TimeOffApproved.

Modul penerima dapat merespons event tanpa harus membuat ketergantungan langsung terhadap implementasi internal modul pengirim.

### Queue / Asynchronous Processing

Digunakan untuk proses yang tidak harus selesai dalam satu HTTP request.

Contoh:

- Pengiriman email.
- Pengiriman WhatsApp.
- Pemrosesan import karyawan.
- Pemrosesan notifikasi massal.

Untuk proses yang melibatkan perubahan data lintas-modul atau integrasi eksternal, pertimbangkan penggunaan transaction boundaries, idempotency, dan transactional outbox sesuai kebutuhan.

## 8. API and Application Layer

Laravel menjadi pemilik seluruh business logic dan API backend.

Tanggung jawab Laravel:

- Authentication.
- Authorization.
- Tenant resolution.
- Business rules.
- Database operations.
- Workflow processing.
- Subscription and entitlement validation.
- Notification processing.
- Audit recording.

Next.js menjadi presentation layer dan konsumen REST API.

Tanggung jawab Next.js:

- User interface.
- Rendering halaman.
- Form dan interaksi pengguna.
- Pengelolaan state antarmuka.
- Konsumsi API Laravel.
- Menampilkan respons dan validasi dari backend.

Business rules tidak boleh diduplikasi antara Next.js dan Laravel.

## 9. Security Principles

Keamanan harus menjadi bagian dari desain sejak awal.

Prinsip utama:

1. Setiap endpoint backend harus memiliki pemeriksaan autentikasi dan otorisasi yang sesuai.
2. Setiap akses data tenant harus menerapkan tenant isolation.
3. Role dan permission harus diperiksa di backend.
4. Subscription dan entitlement harus divalidasi di backend.
5. Data sensitif tidak boleh dicatat sembarangan dalam log.
6. Input dari client harus divalidasi.
7. Perubahan penting harus dapat ditelusuri melalui auditing.
8. Proses asynchronous harus mempertimbangkan idempotency dan penanganan kegagalan.
9. Kredensial dan secret tidak boleh disimpan dalam repository.

## 10. Development Principles

Pengembangan dilakukan secara bertahap dengan pendekatan vertical slice.

Urutan pengembangan awal:

1. Identity: autentikasi dan identitas pengguna.
2. Tenant: registrasi dan identifikasi tenant.
3. AccessControl: role dan permission dasar.
4. Organization: struktur organisasi.
5. Employee: pengelolaan karyawan.
6. Workflow: alur persetujuan dasar.
7. TimeManagement: kehadiran dan cuti.
8. Notification: notifikasi proses bisnis.

Subscription dan ModuleManagement dikembangkan sesuai kebutuhan ketika fondasi tenant dan modul bisnis sudah tersedia.

Urutan tersebut merupakan prioritas pengembangan, bukan ketergantungan mutlak seluruh modul.

Setiap tahap harus memiliki pengujian yang memadai, terutama untuk authorization, tenant isolation, dan business rules.

## 11. Architectural Constraints

Untuk menjaga konsistensi arsitektur, keputusan berikut menjadi batasan awal:

- Backend menggunakan Laravel dalam satu aplikasi Modular Monolith.
- Database utama menggunakan PostgreSQL.
- Redis digunakan untuk cache dan queue.
- API menggunakan REST dengan format JSON.
- Frontend menggunakan Next.js dan TypeScript.
- Tidak menerapkan microservices pada tahap awal.
- Tidak membuat database terpisah untuk setiap modul.
- Tidak membuat seluruh modul sekaligus tanpa kebutuhan implementasi.
- Tidak menempatkan business logic ERP di frontend.
- Tidak menjadikan Shared sebagai tempat penampungan seluruh kode umum.

Keputusan arsitektur dapat direvisi jika terdapat kebutuhan teknis atau bisnis yang kuat. Perubahan penting harus didokumentasikan agar keputusan tetap dapat ditelusuri.

---

**Document status:** Initial Architecture Baseline  
**Scope:** Backend Modular Monolith  
**Revision:** 1.0