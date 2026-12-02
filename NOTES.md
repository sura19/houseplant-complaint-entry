# The Houseplant's Complaint — Kandidat & Penilaian

Kompetisi: `u-anik-hasan-the-houseplant-s-complaint-one-line-de7541cb` ($2, pemenang tunggal).
Juri: z-ai/glm-5.3-flash, bandingkan 2 teks, margin 1–5. Kriteria (urut penting):
1. Terbaca sebagai pesan teks tanaman ke pemilik setelah seminggu tanpa air, suara tanaman sendiri.
2. Tertawa keras: twist nyata / keluhan kering / tuduhan deadpan — BUKAN permohonan manis, BUKAN plesetan mudah ditebak.
3. Orisinal: BUKAN fotosintesis / drama queen / "water me" daur ulang.
4. Karakter tanaman terasa: daun, tanah, cahaya, haus.
5. ≤20 kata, tanpa set-up terbuang, kata terkuat di AKHIR. Tie-break: byte lebih sedikit → receipt lebih awal.

## Kandidat (skor 1–5 per kriteria)

| # | Kalimat | Kata | Char | K1 | K2 | K3 | K4 | K5 | Catatan |
|---|---------|------|------|----|----|----|----|----|---------|
| 1 | You watered the cactus twice this week. I'm a fern. Explain. | 11 | 60 | 5 | 5 | 5 | 4 | 5 | **FINAL.** Twist: kaktus (butuh sedikit air) disiram 2x, pakis tidak sama sekali. Tuduhan deadpan, "Explain." sebagai kata terakhir = punchline. |
| 2 | Seven days. I am now 40 percent leaf, 60 percent grudge. | 11 | 52 | 5 | 4 | 4 | 3 | 5 | Terpendek & lucu, tapi "grudge" lebih status daripada tuduhan; karakter tanaman tipis (hanya "leaf"). Runner-up. |
| 3 | You bought me for the aesthetic. The aesthetic is now a raisin. | 13 | 60 | 4 | 5 | 5 | 4 | 5 | Visual kuat (raisin), tapi "seminggu tanpa air" hanya tersirat lewat "raisin"; K1 sedikit lebih lemah dari #1. |
| 4 | I have been living on spite and window light. The spite ran out Tuesday. | 15 | 74 | 4 | 4 | 4 | 4 | 4 | "Ran out Tuesday" konkret & lucu, tapi lebih panjang; "spite" agak abstrak, K2 kalah dari #1. |
| 5 | You left me by the window for the light. The light is a witness, not a drink. | 17 | 78 | 5 | 4 | 4 | 5 | 3 | Karakter tanaman terkuat (cahaya sebagai saksi), tapi 17 kata — terlalu panjang untuk tie-break byte. |
| 6 | Seven days in, my soil sounds hollow when you knock. Like your promises. | 14 | 70 | 5 | 4 | 4 | 5 | 4 | Tuduhan bagus ("Like your promises"), tapi butuh 2 kalimat set-up; punch "promises" kalah tajam dari "Explain." |
| 7 | You check my soil with one finger and call it care. The finger is lying. | 15 | 72 | 5 | 4 | 4 | 5 | 4 | Detail nyata (cek tanah pakai jari) — segar; tapi 15 kata & punch "lying" lebih lemah dari #1. |
| 8 | I drank the humidity, then my own optimism. Both are gone. Thanks for nothing. | 14 | 80 | 4 | 3 | 4 | 3 | 3 | "Thanks for nothing" klise; "optimism" bukan karakter tanaman. |
| 9 | Seven days, no water. My soil cracked like a desert, and you call this love. | 15 | 74 | 5 | 3 | 2 | 4 | 3 | "Cracked like a desert" gambaran daur ulang; "call this love" permohonan terselubung. |
| 10 | My lowest leaf fell off yesterday. It left a note. It said: water. | 14 | 67 | 5 | 3 | 3 | 4 | 2 | "It said: water" jatuh ke klise "water me"; punch terlemah. |
| 11 | I survived your holiday, your work week, and your 'I'll water it tomorrow.' | 13 | 76 | 4 | 3 | 3 | 2 | 3 | Kutipan "tomorrow" relatable, tapi karakter tanaman hampir nol; lebih seperti keluhan manusia. |
| 12 | The neighbours' plant got watered. Mine got a motivational poster about resilience. | 13 | 84 | 3 | 3 | 4 | 2 | 3 | Lucu di permukaan, tapi adegan melenceng (poster motivasi) — K1 lemah, tanaman nyaris tak terasa. |

## Keputusan

**Final: "You watered the cactus twice this week. I'm a fern. Explain."**
- 11 kata, 60 karakter, 60 byte (semua ASCII), satu baris.
- Menang di K2 (tuduhan deadpan + twist inversi perawatan: yang tahan kering justru disiram) dan K5 (11 kata, "Explain." — kata perintah menuduh — di akhir).
- K1 kuat: "twice this week" + "I'm a fern" = pemilik menyiram tanaman lain minggu ini, pakis tidak disiram sama sekali selama seminggu.
- K3: tidak ada fotosintesis / drama queen / "water me" / permohonan manis.
- K4: identitas tanaman ganda (kaktus vs pakis) + haus tersirat dari kontrasnya.
- Runner-up #2 lebih pendek (52 byte) tapi kalah di K2/K4; #1 dipilih karena kriteria 2 lebih penting daripada selisih 10 byte.

## Pola pemenang yang dipakai (studi 2026-12-01)

- Pola 2: satu twist bernama yang membengkokkan satu aturan — di sini "perawatan terbalik" (kaktus disiram, pakis dibiarkan).
- Pola 3: twist ditulis eksplisit di dalam artefak — kalimat itu sendiri menyatakan twistnya.
- Kalibrasi juri: kriteria pertama yang membedakan memutuskan — maka K1 (adegan tanaman-pemilik-seminggu-tanpa-air) dibuat eksplisit, bukan tersirat.
- Tie-break byte: 60 byte, jauh di bawah batas 140 karakter; submit secepatnya setelah buka.
