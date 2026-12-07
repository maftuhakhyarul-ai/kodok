# Frog Adventure Quiz 🐸

Game edukasi berbasis React + Vite + TypeScript. Terdiri dari **tepat 50 level**, masing-masing berisi 5 soal unik (250 soal), peta level, skor, nyawa, timer, bintang, dan penyimpanan progres melalui `localStorage`.

## Menjalankan secara lokal
```bash
npm install
npm run dev
```
Buka URL lokal yang ditampilkan Vite.

## Build produksi
```bash
npm run build
npm run preview
```

## Deploy ke GitHub dan Vercel
1. Buat repository GitHub baru dan unggah seluruh isi folder proyek.
2. Di Vercel pilih **Add New → Project**, impor repository tersebut.
3. Framework preset: **Vite**; Build Command: `npm run build`; Output Directory: `dist`.
4. Deploy. `vercel.json` sudah mengatur fallback SPA untuk routing sisi klien.

## Kustomisasi pertanyaan
Edit `src/data/questions.ts`. Setiap level adalah satu objek dengan `level`, `title`, `difficulty`, dan `questions`. Tiap pertanyaan memiliki `question`, empat `options`, `answer` (indeks 0–3), dan `explanation`.

## Aturan permainan
- Level 1 terbuka. Level berikutnya terbuka setelah level sebelumnya selesai dengan nilai minimal 70%.
- Setiap level terdiri dari 5 soal yang diacak.
- Jawaban salah mengurangi satu nyawa; habis nyawa = game over.
- Bintang: 1 (menyelesaikan), 2 (≥80%), 3 (≥95%).
- Level 50 adalah Final Boss.
- Progres, skor terbaik, dan bintang tersimpan di browser yang sama.
