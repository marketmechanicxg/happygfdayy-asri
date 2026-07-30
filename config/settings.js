/**
 * ╔══════════════════════════════════════════════════════════════╗
 * ║        GIRLFRIEND DAY — SEMUA PENGATURAN DI SINI             ║
 * ║  Kamu HANYA perlu edit file ini. Tidak perlu buka file lain. ║
 * ╚══════════════════════════════════════════════════════════════╝
 *
 *  Cara pakai:
 *  1. Baca setiap bagian (1–7)
 *  2. Ganti nilai yang ada tanda  ← GANTI INI
 *  3. Simpan file → refresh browser
 */

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   1. PIN MASUK
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   PIN 4–6 angka yang harus diketik tamu untuk membuka website.  */
const WEBSITE_PIN = "080408";              // ← GANTI PIN

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   2. NAMA PENERIMA
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   Nama yang muncul di halaman utama (hero).                      */
const RECIPIENT_NAME = "ASRI";           // ← GANTI NAMA (dikosongin biar gak ada nama yang muncul)


/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   3. MUSIK
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   FILE MUSIK  → taruh di:  assets/music/song1.mp3
   FOTO COVER  → taruh di:  assets/music/song1.jpeg  (rasio 3:4)
   Lalu ganti judul dan nama artis di bawah ini.                  */
const MUSIC_TRACKS = [
  {
    title:  "BAHTERA CINTA",             // ← GANTI JUDUL LAGU
    artist: " Irwan Krisdiyanto X Fira Cantika ",                   // ← GANTI NAMA ARTIS
    src:    "assets/music/song1.mp3",    //   (nama file mp3 — jangan diubah kecuali nama filenya beda)
    cover:  "assets/music/song1.jpeg",   //   (nama file cover — jangan diubah kecuali nama filenya beda)
    startTime: 0,                           // ← MULAI DARI DETIK KE BERAPA
  },
];

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   4. FOTO GALERI
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   Taruh foto di:  assets/images/
   Nama file harus:  img1.jpeg  img2.jpeg  … img8.jpeg
   Ganti caption (keterangan foto) di setiap baris.               */
const GALLERY_PHOTOS = [
  { file: "img1.jpeg", caption: "satu senyuman darimu aja udah bikin seluruh duniaku terasa lebih lembut." },  // ← GANTI CAPTION
  { file: "img2.jpeg", caption: "kamu itu beneran alasan kenapa detak jantungku jadi lebih kenceng, gak bohong." },
  { file: "img3.jpeg", caption: "setiap detik bareng kamu rasanya kayak adegan yang pengen aku ulang terus." },
  { file: "img4.jpeg", caption: "banyak orang cari cinta seumur hidup, aku cuma perlu ketemu kamu buat nemuinnya." },
  { file: "img5.jpeg", caption: "kamu ubah hidupku yang biasa aja jadi seindah ini, gak tau gimana caranya." },
  { file: "img6.jpeg", caption: "rumah buat aku sekarang bukan lagi tempat, tapi di mana pun ada kamu." },
  { file: "img7.jpeg", caption: "kalau bisa muter ulang satu momen selamanya, aku bakal pilih semua momen sama kamu." },
  { file: "img8.jpeg", caption: "tetap jadi cinta hidupku, selalu dan selamanya, gak ada keraguan sedikit pun." },
];

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   5. ISI SURAT
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   Setiap string adalah satu paragraf.
   Bisa ditambah atau dikurangi paragrafnya.                       */
const LETTER_PARAGRAPHS = [
"Happy Girlfriend Day buat cewek paling cantik di duniaku. 🤍 Kalau ada satu hal yang paling aku syukuri dalam hidup ini, mungkin itu adalah tentang bagaimana semesta mempertemukan aku sama kamu. Kamu bukan cuma seseorang yang aku cintai, tapi kamu juga rumah tempat aku pulang, tempat aku bisa cerita tentang apa pun, dan alasan kenapa hari-hari biasa terasa jauh lebih indah. Punya kamu di hidupku adalah salah satu berkah terbesar yang bisa aku minta.",
"Terima kasih sudah mencintai aku dengan caramu yang indah, sudah bertahan lewat semua versi diriku, dan sudah menerima semua kekurangan yang ada di diriku. Aku tau aku ga selalu jadi pasangan yang sempurna, kadang aku bisa bikin kamu kecewa, marah, atau capek, dan untuk setiap momen aku pernah nyakitin kamu, aku beneran minta maaf. Tapi satu hal yang ga pernah berubah adalah rasa sayang aku ke kamu. Aku akan selalu memilih kamu, bahkan di hari-hari yang berat sekalipun.",
"Aku harap kamu selalu tau betapa berharganya kamu buat aku. Aku ingin terus melihat kamu tumbuh, mengejar semua mimpi kamu, dan menjadi versi terbaik dari diri kamu sendiri. Dan seberapa jauh pun hidup membawa kita, aku pengen jadi orang yang tetap ada di samping kamu, ikut senang atas kebahagiaan kamu, memegang tangan kamu di hari-hari sulit, dan mengingatkan kamu kalau kamu gak pernah harus menghadapi apa pun sendirian. Aku akan selalu ada, selama kamu masih mengizinkan aku untuk tetap di samping kamu.",
"Happy Girlfriend Day, sayangku. 🤍 Terima kasih sudah jadi alasan di balik begitu banyak senyumanku, sudah bikin duniaku terasa lebih hangat cuma dengan keberadaan kamu, dan sudah kasih aku cinta yang gak pernah aku pengen lepasin. Aku gak tau masa depan kita bakal kayak gimana, tapi kalau boleh milih, aku akan tetap pilih kamu di setiap versi hidupku, di setiap kehidupan, berkali-kali. Aku cinta kamu lebih dari apa pun yang bisa diungkapin lewat kata-kata, hari ini, besok, dan selama aku masih beruntung bisa menyebut kamu milikku. 🤍"
];

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   6. KENANGAN (TIMELINE)
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   depth  = kedalaman yang ditampilkan (label saja)
   year   = judul bab
   title  = judul kenangan
   text   = isi cerita                                             */
const MEMORIES = [
  {
    depth: "2m",
    year:  "Bab Satu",
    title: "cara kamu tersenyum",
    text:  "ada sesuatu dari senyuman kamu yang selalu berhasil bikin semuanya terasa lebih lembut, dan entah kenapa, aku gak pernah bosan melihatnya.",
  },
  {
    depth: "8m",
    year:  "Bab Dua",
    title: "hal-hal kecil",
    text:  "dari cara kamu ngomong sampai hal-hal terkecil yang kamu lakukan, semuanya punya cara sendiri buat bikin kamu jadi makin cantik tanpa kamu perlu berusaha.",
  },
  {
    depth: "16m",
    year:  "Bab Tiga",
    title: "keindahan yang gak selalu kamu sadari",
    text:  "kamu mungkin gak selalu lihat apa yang aku lihat dari diri kamu, tapi aku harap kamu tau ada begitu banyak keindahan dalam cara kamu peduli, cara kamu mencintai, dan cara kamu ada.",
  },
  {
    depth: "24m",
    year:  "Bab Empat",
    title: "kamu, apa adanya",
    text:  "gimana pun harinya, mood-nya, atau momennya, kamu tetap jenis cantik yang gak pernah bisa aku ungkapin sepenuhnya lewat kata-kata, dan jujur, aku gak mau kamu jadi versi lain mana pun.",
  },
];

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   7. UCAPAN ULANG TAHUN
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   icon: wave | shell | star | compass | anchor | heart
   text: isi ucapannya                                            */
const WISHES = [
  { icon: "wave",    text: "semoga tahun ini kasih kamu semua ketenangan lautan, dan sedalam itu juga rasa sayang aku ke kamu yang gak akan pernah surut, beneran." },
  { icon: "shell",   text: "semoga hari-harimu terus secerah ini, kayak matahari yang mantul di atas air, dan malammu tetap tenang, karena kamu selalu aman di hatiku." },
  { icon: "star",    text: "semoga setiap harapan kecil kamu pelan-pelan jadi kenyataan, dan semoga kamu selalu tau betapa dalam dan tak berujungnya kamu dicintai, gak bohong." },
  { icon: "compass", text: "ke mana pun tahun ini bawa kita, aku harap kita selalu nemuin jalan pulang ke satu sama lain, lagi dan lagi, selamanya kalau bisa." },
  { icon: "anchor",  text: "tetap lembut, tetap jadi kamu, dan jujur tetap jadi diri kamu yang sekarang — literally orang favoritku untuk dicintai, selalu." },
  { icon: "heart",   text: "happy girlfriend day beneran deh — buat kita, buat cinta ini, dan buat semua cerita indah yang masih akan datang, bareng-bareng." },
];

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   JANGAN EDIT DI BAWAH INI
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */
(function (window) {
  window.WEBSITE_PIN = String(WEBSITE_PIN);
  /* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   8. WHATSAPP REPLY BUTTON
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   Nomor WA untuk membalas pesan setelah lilin ditiup.
   Gunakan format internasional tanpa tanda + (contoh: 62812...) */
const WHATSAPP_NUMBER = "628138100244";   // ← GANTI NOMOR WA YANG ORDER
const WHATSAPP_MESSAGE = "haii aku baru buka botolnya, makasih banyak udah bikin hariku jauh lebih baik! ✨"; // ← GANTI PESAN OTOMATIS

window.OCEAN_SETTINGS = {
    recipientName:    String(RECIPIENT_NAME),
    galleryPhotos:    GALLERY_PHOTOS,
    musicTracks:      MUSIC_TRACKS,
    letterParagraphs: LETTER_PARAGRAPHS,
    memories:         MEMORIES,
    wishes:           WISHES,
    whatsappNumber:   WHATSAPP_NUMBER,
    whatsappMessage:  WHATSAPP_MESSAGE
  };
})(window);