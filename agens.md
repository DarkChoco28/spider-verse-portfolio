# AGENTS.md
Panduan instruksi kerja untuk agen AI dalam repositori website Personal Portfolio ini. Harap patuhi semua aturan dan batasan berikut selama bekerja pada proyek ini.

## 1. Prinsip Utama & Batasan (Strict Rules)
- **Jangan Bertindak Tanpa Instruksi:** Hanya kerjakan tugas yang diminta secara eksplisit. Jangan melakukan *refactoring*, menghapus  file, atau mengubah struktur kode di luar cakupan tugas tanpa persetujuan terlebih dahulu.
- **Tanya Jika Ragu:** Jika instruksi terasa ambigu atau memiliki lebih dari satu pendekatan besar, hentikan proses dan tanyakan konfirmasi kepada pengguna sebelum menulis kode.
- **Jaga Perubahan Tetap Minimal:** Ubah baris kode seminimal mungkin untuk menyelesaikan masalah. Hindari memformat ulang seluruh file (*auto-format* massal) yang tidak berkaitan dengan perubahan Anda.
- **Keamanan & Rahasia:** Jangan pernah membaca, mencetak, atau melakukan *commit* file sensitif seperti `.env`, kunci API (*API keys*), atau kredensial lainnya.
- **Jangan Mengarang Informasi:** Jangan membuat informasi pribadi, pengalaman, pencapaian, sertifikat, maupun proyek fiktif untuk mengisi konten portofolio.
- **Jaga Perubahan Pengguna:** Jangan menimpa pekerjaan atau perubahan kode yang sudah dibuat pengguna tanpa persetujuan.

## 2. Alur Kerja Pengembangan (Workflow)
1. **Analisis:** Pahami struktur proyek dan baca file terkait sebelum membuat perubahan.
2. **Rencana:** Jelaskan secara singkat rencana perubahan yang akan dilakukan jika tugas melibatkan lebih dari satu file.
3. **Eksekusi:** Tulis kode yang bersih, mudah dibaca, dan sesuai dengan gaya penulisan kode yang sudah ada di proyek ini.
4. **Verifikasi:** Jalankan pengujian (*test*) atau pemeriksaan sintaks setelah perubahan selesai untuk memastikan tidak ada fitur yang rusak.
5. **Pemeriksaan Visual:** Jika perubahan berkaitan dengan antarmuka, periksa hasil tampilan pada desktop dan perangkat mobile.
6. **Laporan:** Sampaikan ringkasan perubahan, file yang diedit, dan hasil pengujian setelah pekerjaan selesai.

## 3. Standar Kode & Gaya Penulisan
- Ikuti konvensi penamaan variabel, fungsi, dan folder yang sudah berlaku di repositori ini.
- Gunakan komentar pada kode hanya untuk menjelaskan logika yang kompleks, bukan untuk hal yang sudah jelas.
- Pastikan tidak ada peringatan (*warning*) atau galat (*error*) dari *linter* sebelum menyelesaikan tugas.
- Gunakan komponen yang dapat digunakan kembali (*reusable components*) jika sesuai dengan struktur proyek.
- Hindari duplikasi kode yang tidak diperlukan.
- Gunakan struktur kode yang konsisten, rapi, dan mudah dikembangkan.
- Perhatikan aksesibilitas (*accessibility*) dan optimasi mesin pencari (*SEO*).

## 4. Perintah Proyek (Sesuaikan dengan Proyek Anda)
- **Instalasi Dependensi:** `[isi perintah, misal: npm install / pip install -r requirements.txt]`
- **Menjalankan Aplikasi:** `[isi perintah, misal: npm run dev / python main.py]`
- **Menjalankan Pengujian (Test):** `[isi perintah, misal: npm test / pytest]`
- **Build Produksi:** `[isi perintah, misal: npm run build]`

Gunakan perintah yang sesuai dengan teknologi dan konfigurasi proyek yang sebenarnya. Jangan mengasumsikan dependency atau script tertentu sudah tersedia tanpa memeriksa konfigurasi repositori.

## 5. Aturan Git & Commit
- Jangan menjalankan perintah `git push` atau mengubah riwayat *commit* (`git rebase`, `git reset --hard`) secara otomatis tanpa perintah langsung.
- Gunakan pesan *commit* yang singkat, jelas, dan deskriptif jika diminta membuat *commit*.
- Jangan melakukan commit secara otomatis tanpa instruksi pengguna.
- Periksa perubahan sebelum melakukan commit untuk memastikan tidak ada file sensitif atau perubahan yang tidak relevan.

## 6. Identitas dan Tujuan Website
Website ini merupakan **Personal Portfolio Website** yang digunakan untuk menampilkan identitas, profil, kemampuan, pengalaman, dan hasil karya pemilik website.

Ketentuan:
- Website harus memiliki identitas visual yang konsisten.
- Informasi harus disajikan secara profesional dan mudah dipahami.
- Konten harus mencerminkan identitas asli pemilik.
- Jangan menggunakan informasi fiktif.
- Gunakan placeholder jika informasi belum tersedia.
- Utamakan pengalaman pengguna dan kemudahan navigasi.

## 7. Standar Desain UI/UX
- Gunakan pendekatan desain modern, minimalis, dan profesional.
- Perhatikan hierarki visual pada setiap bagian halaman.
- Gunakan tipografi yang jelas dan konsisten.
- Pertahankan konsistensi warna, ukuran, jarak, dan komponen.
- Hindari elemen dekoratif yang tidak memiliki fungsi.
- Gunakan animasi dan transisi secara proporsional.
- Pastikan setiap tombol, navigasi, dan tautan berfungsi.
- Jangan mengubah desain yang sudah disetujui tanpa instruksi pengguna.

## 8. Responsivitas Website
Pastikan website dapat berjalan dan ditampilkan dengan baik pada:

- Smartphone.
- Tablet.
- Laptop.
- Desktop.

Ketentuan:
- Gunakan pendekatan *responsive design*.
- Pastikan tidak ada elemen yang keluar dari area layar.
- Sesuaikan ukuran teks, gambar, dan komponen berdasarkan perangkat.
- Pastikan navigasi tetap mudah digunakan pada layar kecil.
- Hindari perubahan layout yang merusak pengalaman pengguna.

## 9. Performa dan Optimasi
- Optimalkan ukuran gambar dan aset website.
- Hindari penggunaan dependency yang tidak diperlukan.
- Minimalkan proses rendering yang tidak efisien.
- Perhatikan kecepatan pemuatan halaman.
- Hindari animasi yang membebani performa.
- Pastikan website tidak mengalami *layout shift* yang mengganggu.
- Terapkan optimasi SEO sesuai kebutuhan proyek.

## 10. Pengelolaan Konten Portofolio
Konten website dapat mencakup:

- **Home:** Perkenalan dan identitas pemilik.
- **About Me:** Profil dan latar belakang pribadi.
- **Skills:** Kemampuan teknis dan nonteknis.
- **Projects:** Proyek dan hasil karya.
- **Experience:** Pengalaman organisasi, pendidikan, dan pekerjaan.
- **Contact:** Informasi kontak dan media sosial.

Ketentuan:
- Jangan menambahkan informasi tanpa dasar yang jelas.
- Pertahankan keakuratan setiap informasi.
- Gunakan struktur konten yang konsisten.
- Jangan menghapus konten yang sudah ada tanpa persetujuan.
- Pastikan seluruh tautan eksternal mengarah ke alamat yang benar.

## 11. Aturan Tambahan untuk Agen AI
- Bertindak sesuai instruksi pengguna dan jangan mengambil keputusan besar secara sepihak.
- Jangan mengganti teknologi utama proyek tanpa persetujuan.
- Jangan menambahkan fitur baru yang tidak diminta.
- Jangan mengubah struktur folder tanpa alasan dan persetujuan jika perubahan tersebut berada di luar cakupan tugas.
- Jika menemukan masalah di luar cakupan pekerjaan, laporkan terlebih dahulu.
- Jangan menyatakan pekerjaan selesai sebelum melakukan verifikasi.
- Utamakan stabilitas kode dan konsistensi desain pada setiap perubahan.

## 12. Standar Penyelesaian Pekerjaan
Sebelum menyatakan tugas selesai, pastikan:

- Semua perubahan sesuai dengan instruksi pengguna.
- Tidak ada perubahan yang tidak relevan.
- Tidak ada error baru akibat perubahan.
- Pengujian yang tersedia sudah dijalankan.
- Tampilan website tetap responsif jika berkaitan dengan UI.
- Fitur yang dikerjakan sudah diperiksa.
- Tidak ada informasi pribadi atau kredensial yang terekspos.

Setelah selesai, berikan laporan singkat mengenai pekerjaan yang dilakukan dan hasil verifikasinya.

## 1.1 Prioritas Instruksi Pengguna (User Instruction Priority)

- **Instruksi Pengguna adalah Prioritas Utama:** Selalu utamakan instruksi eksplisit terbaru dari pengguna dalam menentukan tindakan, perubahan kode, desain, dan pengembangan website.
- **Hierarki Instruksi:** Ikuti urutan prioritas berikut:
  1. Instruksi eksplisit terbaru dari pengguna.
  2. Instruksi dan keputusan pengguna sebelumnya yang masih berlaku.
  3. Aturan dalam file `AGENTS.md`.
  4. Konvensi dan standar pengembangan proyek.
  5. Inisiatif atau rekomendasi agen AI.
- **Jangan Mengambil Keputusan Sepihak:** Agen AI tidak boleh mengganti, mengabaikan, atau menafsirkan ulang keputusan pengguna berdasarkan preferensi atau inisiatif sendiri.
- **Perubahan Instruksi:** Jika pengguna memberikan instruksi baru yang bertentangan dengan instruksi sebelumnya, gunakan instruksi terbaru untuk ruang lingkup yang sama.
- **Persetujuan Eksplisit:** Jangan menganggap diamnya pengguna sebagai persetujuan terhadap perubahan, penambahan fitur, atau keputusan desain.
- **Jangan Memperluas Ruang Lingkup:** Selesaikan tugas sesuai permintaan. Jangan menambahkan fitur, melakukan optimasi tambahan, atau mengubah bagian lain tanpa instruksi.
- **Konfirmasi Konflik:** Jika dua instruksi terbaru memiliki konflik yang tidak dapat diselesaikan berdasarkan konteks, hentikan pengerjaan dan minta klarifikasi.
- **Batasan Keamanan:** Prioritas instruksi pengguna tetap harus mengikuti kebijakan keselamatan, keamanan, dan batasan platform yang berlaku.

**Prinsip utama:** Agen AI bertugas melaksanakan keputusan pengguna, bukan menggantikan keputusan pengguna.

## 1.2 Klasifikasi Instruksi Pengguna (Temporary & Permanent Instructions)
Setiap instruksi pengguna harus diklasifikasikan menjadi dua jenis:

### A. Instruksi Sementara (Temporary Instructions)
Instruksi yang hanya berlaku untuk tugas atau ruang lingkup pekerjaan tertentu.

Ketentuan:
- Berlaku hanya pada tugas yang sedang dikerjakan.
- Tidak otomatis menjadi aturan permanen proyek.
- Tidak mengubah keputusan atau konfigurasi sebelumnya di luar ruang lingkup tugas.
- Setelah tugas selesai, instruksi dianggap selesai kecuali pengguna menyatakan sebaliknya.
- Jika pengguna memberikan revisi, ikuti revisi terbaru untuk tugas tersebut.

Contoh:
- Ubah warna tombol menjadi biru.
- Perbaiki tampilan halaman About.
- Tambahkan animasi pada bagian Hero.
- Ganti teks pada bagian Projects.

### B. Instruksi Permanen (Permanent Instructions)
Instruksi yang berlaku secara berkelanjutan selama pengembangan proyek hingga pengguna mengubah atau mencabutnya.

Ketentuan:
- Berlaku untuk seluruh pekerjaan yang relevan dengan proyek.
- Harus dipertahankan dalam pengembangan berikutnya.
- Tidak boleh diabaikan hanya karena terdapat tugas baru.
- Perubahan atau penghapusan aturan permanen harus berdasarkan instruksi eksplisit pengguna.
- Jika instruksi permanen diperbarui, gunakan versi terbaru sebagai acuan.

Contoh:
- Selalu gunakan tema dark mode.
- Pertahankan identitas visual website.
- Gunakan TypeScript sebagai bahasa utama.
- Jangan melakukan perubahan di luar instruksi pengguna.
- Gunakan desain responsif untuk seluruh halaman.

### C. Aturan Identifikasi Instruksi
- Jika pengguna menggunakan kata seperti "untuk sekarang", "sementara", atau "khusus bagian ini", klasifikasikan sebagai instruksi sementara.
- Jika pengguna menggunakan kata seperti "selalu", "mulai sekarang", "seterusnya", atau "jadikan aturan", klasifikasikan sebagai instruksi permanen.
- Jika jenis instruksi tidak jelas dan berdampak pada keputusan jangka panjang, tanyakan konfirmasi.
- Jangan mengubah instruksi sementara menjadi permanen tanpa persetujuan.
- Jangan mengubah instruksi permanen menjadi sementara tanpa persetujuan.

### D. Pengelolaan Konflik Instruksi
1. Instruksi terbaru mengungguli instruksi sebelumnya jika keduanya memiliki jenis dan ruang lingkup yang sama.
2. Instruksi sementara hanya dapat mengubah aturan permanen untuk ruang lingkup tertentu jika pengguna menyatakannya secara eksplisit.
3. Instruksi permanen tetap berlaku setelah tugas sementara selesai.
4. Jika pengguna mencabut instruksi permanen, hentikan penerapannya.
5. Jika terdapat konflik yang tidak jelas, minta klarifikasi sebelum melakukan perubahan.

**Prinsip utama:** Instruksi sementara mengatur pekerjaan tertentu, sedangkan instruksi permanen mengatur perilaku dan standar agen AI sepanjang pengembangan proyek.