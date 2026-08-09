# Congkak Ajaib by Cikgu Saffuan

Game HTML/CSS/JavaScript untuk Mode Pola Ajaib dengan 6 level berfokus strategi.
Versi ini mempunyai mangkuk tengah untuk guli yang dikeluarkan, sokongan BM/EN, skor, timer, dan progress level.

## Cara Guna

1. Letakkan semua fail ini di root repository GitHub.
2. Pastikan `index.html`, `styles.css`, `game.js`, dan folder `assets` berada pada aras yang sama.
3. Untuk GitHub Pages, pergi ke `Settings` > `Pages`, pilih branch utama dan folder root.

Game ini boleh dibuka terus melalui `index.html` atau melalui GitHub Pages.

## Cara Main Ringkas

- Pilih level, kemudian tekan `Mula Level`.
- Sistem memaparkan pola sasaran sekejap, kemudian satu guli dikeluarkan ke mangkuk tengah.
- Guli dalam mangkuk tengah tidak dikira dan tidak masuk semula ke 12 mangkuk sisi.
- Pemain hanya memindahkan baki guli antara 12 mangkuk A hingga L.
- Tekan `Semak` atau selesaikan terus sehingga status menjadi `Berjaya`.
- Tekan `Selesaikan` jika mahu apps tunjuk gerakan penyelesaian satu demi satu.
- Level 1 bermula dengan 3 guli dalam setiap mangkuk. Apabila `Mula Level` ditekan, hanya satu mangkuk rawak berkurang 1 guli.
- Untuk Level 1, selepas pemain berjaya seimbangkan pusingan pertama, kedudukan guli dikekalkan dan sistem akan mengeluarkan satu lagi guli rawak ke mangkuk tengah sehingga baki di papan tinggal 2 guli.
- Level 2 memperkenalkan strategi `Bucu Berkuasa`: level bermula dengan 3 guli setiap mangkuk, kemudian setiap pusingan hanya mengeluarkan guli daripada bucu A, D, G atau J. Pemain perlu seimbangkan semua sisi untuk 5 pusingan.
- Level 3 ialah `Bucu Terkunci`: bucu A, D, G dan J tidak boleh dipilih. Sistem mengeluarkan guli daripada mangkuk sisi, dan pemain perlu seimbangkan papan menggunakan mangkuk sisi sahaja untuk 5 pusingan terkawal.
- Level 4 ialah `Had Langkah`: tahap sederhana ke sukar. Pemain perlu seimbangkan semua sisi dalam maksimum 3 gerakan bagi setiap pusingan, untuk 5 pusingan terkawal.
- Level 5 ialah `Guli Empat Warna`: warna berada pada guli, bukan pada mangkuk. Pemain perlu pastikan setiap sisi mempunyai biru, merah, hijau dan ungu.
- Level 6 ialah `Mangkuk Rahsia`: satu mangkuk sisi ditutup secara rawak, jumlah sisi disembunyikan, dan sistem hanya memberi petunjuk sisi mana yang sama.

## Skor

- Game terus dibuka tanpa log masuk.
- Skor terbaik dan progress level disimpan dalam `localStorage` browser pemain.
- Level kini lebih ringkas dan relevan: imbangan asas, bucu berkuasa, bucu terkunci, had langkah, ingat pola, dan cabaran master.
