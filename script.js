/* =============================================
   BAHAN AJAR STS PANCASILA — KELAS 6 SD
   script.js
   Berdasarkan soal STS 2 Pendidikan Pancasila
   ============================================= */

// ═══════════════════════════════════════════
// 1. NAVIGASI
// ═══════════════════════════════════════════
function goTab(name, btn) {
  document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
  document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
  document.getElementById('tab-' + name).classList.add('active');
  btn.classList.add('active');
}

function toggleCard(bodyId, arrowEl) {
  const body = document.getElementById(bodyId);
  const isOpen = body.classList.contains('open');
  body.classList.toggle('open', !isOpen);
  arrowEl.classList.toggle('open', !isOpen);
}

// ═══════════════════════════════════════════
// 2. DATA — SOAL PILIHAN GANDA (PERSIS SOAL STS)
// ═══════════════════════════════════════════
const pgData = [
  {
    cat: 'Toleransi', cc: 'b-blue',
    q: 'Arti dari toleransi adalah ...',
    opts: [
      'Menyamaratakan semua budaya agar seragam',
      'Memisahkan kelompok berdasarkan agama',
      'Membatasi hubungan dengan orang yang berbeda agama',
      'Menghormati dan menerima perbedaan tanpa diskriminasi'
    ],
    ans: 3,
    why: 'Toleransi adalah sikap menghormati dan menerima perbedaan orang lain tanpa diskriminasi, bukan menyeragamkan atau membatasi hubungan.'
  },
  {
    cat: 'Toleransi', cc: 'b-blue',
    q: 'Toleransi sangat penting untuk kehidupan bermasyarakat yang beragam karena dapat ...',
    opts: [
      'Mengajak teman yang sukunya sama',
      'Menciptakan kerukunan dan kedamaian',
      'Menonjolkan kebudayaan daerah tertentu',
      'Menghindari perubahan sosial'
    ],
    ans: 1,
    why: 'Toleransi penting karena dapat menciptakan kerukunan dan kedamaian dalam kehidupan bermasyarakat yang beragam.'
  },
  {
    cat: 'Keberagaman', cc: 'b-amber',
    q: 'Semboyan bangsa Indonesia adalah "Bhinneka Tunggal Ika" yang memiliki makna ...',
    opts: [
      'Berbeda-beda tetapi tetap satu jua',
      'Berbeda-beda tetapi tetap sama jua',
      'Bersama-sama dan tetap bersatu pula',
      'Bersama-sama tetapi tetap berbeda pula'
    ],
    ans: 0,
    why: '"Bhinneka Tunggal Ika" berasal dari bahasa Sansekerta yang artinya "Berbeda-beda tetapi tetap satu jua". Semboyan ini menggambarkan keberagaman Indonesia yang tetap bersatu.'
  },
  {
    cat: 'Persatuan', cc: 'b-red',
    q: 'Perhatikan sikap-sikap berikut ini!\n1. Menjaga toleransi dan kerukunan umat beragama\n2. Menerima keragaman suku dan budaya sebagai kekayaan bangsa\n3. Menghapus semua keberagaman yang ada\n4. Menganggap suku dan budaya sendiri yang paling baik\n\nSikap yang harus dikembangkan untuk mewujudkan persatuan dalam keberagaman ditunjukkan oleh nomor ...',
    opts: ['1 dan 2', '1 dan 3', '2 dan 3', '2 dan 4'],
    ans: 0,
    why: 'Sikap yang benar untuk mewujudkan persatuan: (1) menjaga toleransi dan kerukunan, dan (2) menerima keragaman sebagai kekayaan bangsa. Sikap 3 dan 4 justru merusak persatuan.'
  },
  {
    cat: 'Pancasila', cc: 'b-purple',
    q: 'Konsep beragama di Indonesia dicerminkan pada Pancasila sila ke ...',
    opts: ['Sila ke-4', 'Sila ke-3', 'Sila ke-2', 'Sila ke-1'],
    ans: 3,
    why: 'Kebebasan beragama dan berkeyakinan mencerminkan sila ke-1 Pancasila: "Ketuhanan Yang Maha Esa", yang menjamin setiap warga negara bebas memeluk agamanya.'
  },
  {
    cat: 'Keberagaman', cc: 'b-amber',
    q: 'Pentingnya menjaga keberagaman budaya dan agama adalah ...',
    opts: [
      'Karena keberagaman adalah kelemahan bangsa',
      'Agar semua orang memiliki budaya yang sama',
      'Guna memperkaya identitas dan kekayaan bangsa',
      'Agar guna menyamaratakan semua kebudayaan'
    ],
    ans: 2,
    why: 'Keberagaman budaya dan agama dijaga karena dapat memperkaya identitas dan kekayaan bangsa Indonesia, bukan untuk diseragamkan.'
  },
  {
    cat: 'Keberagaman', cc: 'b-amber',
    q: 'Salah satu bentuk keberagaman budaya Indonesia adalah rumah adat. Rumah Gadang berasal dari daerah ...',
    opts: ['Jawa', 'Sumatra Barat', 'Bali', 'Papua'],
    ans: 1,
    why: 'Rumah Gadang adalah rumah adat dari Sumatra Barat (Minangkabau). Ciri khasnya: atap melengkung seperti tanduk kerbau.'
  },
  {
    cat: 'Toleransi', cc: 'b-blue',
    q: 'Berikut ini yang TIDAK termasuk upaya menghormati keberagaman dalam masyarakat adalah ...',
    opts: [
      'Berbagi makanan kepada semua tetangga termasuk yang berbeda agama',
      'Tidak mengganggu tetangga yang sedang beribadah di Gereja',
      'Memusuhi tetangga yang berbeda agama',
      'Menghargai teman yang berbeda pendapat'
    ],
    ans: 2,
    why: 'Memusuhi tetangga yang berbeda agama adalah sikap yang TIDAK menghormati keberagaman. Sikap ini bertentangan dengan nilai toleransi dan Pancasila.'
  },
  {
    cat: 'Toleransi', cc: 'b-blue',
    q: 'Contoh sikap yang mencerminkan toleransi keberagaman di sekolah adalah ...',
    opts: [
      'Hanya berteman dengan teman yang suku dan agamanya sama',
      'Melakukan pembullyan pada teman yang bahasa daerahnya tidak sama',
      'Bersedia belajar bersama dengan semua teman tanpa membedakan agama dan suku',
      'Mengganggu teman yang sedang berpuasa'
    ],
    ans: 2,
    why: 'Toleransi di sekolah diwujudkan dengan bersedia belajar dan bergaul bersama semua teman tanpa membeda-bedakan agama, suku, atau latar belakang.'
  },
  {
    cat: 'Keberagaman', cc: 'b-amber',
    q: 'Jumlah agama yang diakui di Indonesia ada ...',
    opts: ['5', '6', '7', '8'],
    ans: 1,
    why: '6 agama yang diakui di Indonesia: Islam, Kristen Protestan, Katolik, Hindu, Buddha, dan Konghucu.'
  },
  {
    cat: 'Keberagaman', cc: 'b-amber',
    q: 'Apabila semua masyarakat Indonesia saling menghargai, maka perbedaan budaya, suku, bahasa, adat, agama dan ras akan menjadi ...',
    opts: [
      'Masalah bangsa',
      'Kekayaan bangsa',
      'Hambatan bangsa',
      'Pemecah persatuan dan kesatuan'
    ],
    ans: 1,
    why: 'Jika semua saling menghargai, maka keberagaman (perbedaan budaya, suku, bahasa, agama, dan ras) akan menjadi kekayaan dan kekuatan bangsa Indonesia.'
  },
  {
    cat: 'Toleransi', cc: 'b-blue',
    q: 'Kebiasaan menghormati keberagaman dapat dimulai dari lingkungan keluarga dengan cara ...',
    opts: [
      'Memaksa adik mematuhi kakak',
      'Mengabaikan nasihat orang tua',
      'Tidak mengganggu anggota keluarga yang sedang beribadah',
      'Tidak memandang perbedaan usia'
    ],
    ans: 2,
    why: 'Menghormati keberagaman dimulai dari keluarga, salah satunya dengan tidak mengganggu anggota keluarga yang sedang beribadah meskipun berbeda keyakinan.'
  },
  {
    cat: 'Wilayah & Provinsi', cc: 'b-teal',
    q: 'Wilayah Indonesia sangatlah luas terdiri dari ribuan pulau, untuk memudahkan jalannya pemerintahan, negara Indonesia dibagi menjadi ... provinsi.',
    opts: ['38', '37', '36', '35'],
    ans: 0,
    why: 'Saat ini Indonesia terbagi menjadi 38 provinsi (setelah pemekaran 4 provinsi baru di Papua pada tahun 2022).'
  },
  {
    cat: 'Wilayah & Provinsi', cc: 'b-teal',
    q: 'Pemerintahan Kotamadya dipimpin oleh ...',
    opts: ['Bupati', 'Camat', 'Wali Kota', 'Gubernur'],
    ans: 2,
    why: 'Kotamadya (kota) dipimpin oleh Wali Kota. Bupati memimpin kabupaten, Camat memimpin kecamatan, dan Gubernur memimpin provinsi.'
  },
  {
    cat: 'Wilayah & Provinsi', cc: 'b-teal',
    q: 'Wilayah yang terdiri atas beberapa kabupaten disebut ...',
    opts: ['Kelurahan', 'Kecamatan', 'Kota', 'Provinsi'],
    ans: 3,
    why: 'Provinsi adalah wilayah administratif yang terdiri atas beberapa kabupaten dan/atau kota, dipimpin oleh Gubernur.'
  },
  {
    cat: 'Wilayah & Provinsi', cc: 'b-teal',
    q: 'Made berasal dari provinsi Bali. Ibu kota provinsi tempat Made berasal adalah ...',
    opts: ['Surabaya', 'Semarang', 'Denpasar', 'Gilimanuk'],
    ans: 2,
    why: 'Ibu kota Provinsi Bali adalah Denpasar. Surabaya adalah ibu kota Jawa Timur, Semarang adalah ibu kota Jawa Tengah.'
  },
  {
    cat: 'Wilayah & Provinsi', cc: 'b-teal',
    q: 'Negara yang pernah menjadi Provinsi di Indonesia adalah ...',
    opts: ['Papua Nugini', 'Brunei Darussalam', 'Timor Leste', 'Filipina'],
    ans: 2,
    why: 'Timor Leste (dulu Timor Timur) pernah menjadi provinsi ke-27 Indonesia. Pada tahun 2002, Timor Timur resmi merdeka menjadi negara Timor Leste.'
  },
  {
    cat: 'Wilayah & Provinsi', cc: 'b-teal',
    q: 'Kepolisian yang ada di daerah kabupaten disebut ...',
    opts: ['Polres', 'Polsek', 'Polda', 'Polri'],
    ans: 0,
    why: 'Polres (Kepolisian Resor) berada di tingkat kabupaten/kota. Polsek di kecamatan, Polda di provinsi, dan Polri adalah kepolisian tingkat nasional.'
  },
  {
    cat: 'Wilayah & Provinsi', cc: 'b-teal',
    q: 'Beberapa daerah provinsi memiliki status sebagai daerah otonomi khusus. Salah satu kekhususannya adalah Gubernur tidak dipilih langsung oleh rakyat tetapi berasal dari keturunan keluarga yang berkuasa. Provinsi yang memiliki keistimewaan tersebut adalah ...',
    opts: ['DIY (Daerah Istimewa Yogyakarta)', 'Papua', 'Aceh', 'Maluku'],
    ans: 0,
    why: 'DIY (Daerah Istimewa Yogyakarta) memiliki keistimewaan di mana Gubernurnya adalah Sultan Hamengkubuwono yang bertahta, bukan dipilih melalui pemilu langsung.'
  },
  {
    cat: 'Wilayah & Provinsi', cc: 'b-teal',
    q: 'Perhatikan tabel berikut!\n1. Kalimantan Barat — Pontianak\n2. Kalimantan Tengah — Palangkaraya\n3. Kalimantan Timur — Mamuju\n4. Kalimantan Selatan — Kupang\n\nPasangan Provinsi dan Ibu Kota yang BENAR ditunjukkan oleh nomor ...',
    opts: ['1 dan 2', '1 dan 3', '2 dan 3', '2 dan 4'],
    ans: 0,
    why: 'Yang benar: (1) Kalimantan Barat — Pontianak ✓ dan (2) Kalimantan Tengah — Palangkaraya ✓. Yang salah: Kalimantan Timur ibu kotanya Samarinda (bukan Mamuju), Kalimantan Selatan ibu kotanya Banjarmasin (bukan Kupang).'
  },
];

// ═══════════════════════════════════════════
// 3. DATA — SOAL ISIAN (PERSIS SOAL STS)
// ═══════════════════════════════════════════
const isianData = [
  {
    q: 'Istilah Bhinneka Tunggal Ika berasal dari kitab ...',
    ans: 'Sutasoma',
    hint: 'Karya Mpu Tantular dari era Majapahit'
  },
  {
    q: 'Tidak memaksakan ajaran dan kepercayaan agama yang dianut merupakan sikap ...',
    ans: 'Toleransi / toleran',
    hint: 'Sikap menghormati perbedaan keyakinan orang lain'
  },
  {
    q: 'Indonesia adalah bangsa yang majemuk atau disebut juga ...',
    ans: 'Pluralis / bangsa yang beragam / multikultural',
    hint: 'Kata lain dari majemuk/beragam'
  },
  {
    q: 'Ketika berkunjung ke daerah lain, Ahmad menyaksikan upacara penyambutan tamu dengan berbagai doa. Di daerah Ahmad tidak ada seperti ini. Hal tersebut menunjukkan keberagaman dalam bentuk ...',
    ans: 'Adat istiadat / tradisi / budaya',
    hint: 'Kebiasaan/upacara yang berbeda antardaerah'
  },
  {
    q: 'Kebebasan beragama di Indonesia dijamin dalam ...',
    ans: 'UUD 1945 pasal 29 ayat 2',
    hint: 'Undang-Undang Dasar negara kita'
  },
  {
    q: 'Gubernur dan Wakil Gubernur adalah pimpinan daerah Provinsi yang memangku jabatan selama ... tahun.',
    ans: '5 (lima)',
    hint: 'Masa jabatan sama dengan Presiden'
  },
  {
    q: 'Yogyakarta dan Aceh termasuk daerah ...',
    ans: 'Daerah Istimewa / otonomi khusus',
    hint: 'Status khusus yang berbeda dari provinsi biasa'
  },
  {
    q: 'Baju adat pada gambar (pakaian adat yang ditampilkan di soal) berasal dari daerah ...',
    ans: '(Jawab sesuai gambar di lembar soal)',
    hint: 'Perhatikan gambar baju adat di lembar soal asli'
  },
  {
    q: 'Hak pemerintah daerah mengatur pemerintahannya sendiri disebut hak ... daerah.',
    ans: 'Otonomi',
    hint: 'Berasal dari kata Yunani: autos (sendiri) + nomos (hukum)'
  },
  {
    q: 'Provinsi yang memiliki banyak gedung bertingkat dan suku aslinya Betawi adalah ...',
    ans: 'DKI Jakarta',
    hint: 'Ibu kota negara Indonesia'
  },
];

// ═══════════════════════════════════════════
// 4. DATA — SOAL ESSAY (PERSIS SOAL STS)
// ═══════════════════════════════════════════
const essayData = [
  {
    q: 'Sebutkan 6 agama yang ada (diakui) di Indonesia!',
    kunci: '1. Islam\n2. Kristen Protestan\n3. Katolik\n4. Hindu\n5. Buddha\n6. Konghucu'
  },
  {
    q: 'Sebutkan akibat dari tidak menghargai keberagaman!',
    kunci: '1. Terjadi konflik dan perpecahan antarkelompok\n2. Munculnya sikap diskriminasi dan rasisme\n3. Kehidupan bermasyarakat menjadi tidak harmonis\n4. Persatuan dan kesatuan bangsa melemah\n5. Timbul rasa curiga dan permusuhan antarsuku/agama'
  },
  {
    q: 'Indonesia merupakan negara kepulauan yang terdiri dari 38 Provinsi. Sebutkan 3 Provinsi yang ada di pulau Sumatra beserta Ibu Kotanya!',
    kunci: 'Contoh jawaban (boleh memilih 3 dari berikut):\n• Aceh — Banda Aceh\n• Sumatra Utara — Medan\n• Sumatra Barat — Padang\n• Riau — Pekanbaru\n• Kepulauan Riau — Tanjungpinang\n• Jambi — Jambi\n• Bengkulu — Bengkulu\n• Sumatra Selatan — Palembang\n• Bangka Belitung — Pangkalpinang\n• Lampung — Bandar Lampung'
  },
  {
    q: 'Keberagaman Agama membuat kita saling menghormati. Tuliskan 3 contoh sikap saling menghormati keberagaman agama di lingkungan sekolah!',
    kunci: '1. Tidak mengganggu teman yang sedang berdoa atau beribadah\n2. Mengucapkan selamat kepada teman yang merayakan hari besar agamanya\n3. Tidak mengejek atau merendahkan cara ibadah agama lain\n4. Berteman dengan semua teman tanpa memandang agamanya\n5. Menghargai perbedaan waktu ibadah teman yang berbeda agama'
  },
  {
    q: 'Sebutkan 4 daerah Istimewa yang ada di Indonesia!',
    kunci: '1. DKI Jakarta (Daerah Khusus Ibu Kota)\n2. DIY — Daerah Istimewa Yogyakarta\n3. Aceh (Daerah Istimewa/Otonomi Khusus)\n4. Papua (Otonomi Khusus)\n   — Papua Barat juga otonomi khusus'
  },
];

// ═══════════════════════════════════════════
// 5. DATA — FLASHCARD
// ═══════════════════════════════════════════
const flashData = [
  // Toleransi
  { cat: 'Toleransi', cc: 'b-blue',
    q: 'Apa arti toleransi?',
    a: 'Sikap menghormati dan menerima perbedaan orang lain tanpa diskriminasi.' },
  { cat: 'Toleransi', cc: 'b-blue',
    q: 'Sebutkan 3 contoh toleransi di sekolah!',
    a: '1. Belajar bersama tanpa membeda-bedakan suku/agama\n2. Tidak mengganggu teman yang sedang berdoa\n3. Menghargai pendapat teman yang berbeda' },
  { cat: 'Toleransi', cc: 'b-blue',
    q: 'Mengapa toleransi penting dalam kehidupan beragam?',
    a: 'Karena toleransi menciptakan kerukunan dan kedamaian dalam masyarakat yang memiliki berbagai perbedaan.' },

  // Keberagaman
  { cat: 'Keberagaman', cc: 'b-amber',
    q: 'Apa makna semboyan "Bhinneka Tunggal Ika"?',
    a: 'Berbeda-beda tetapi tetap satu jua.\nBerasal dari kitab Sutasoma karya Mpu Tantular era Majapahit.' },
  { cat: 'Keberagaman', cc: 'b-amber',
    q: 'Sebutkan 6 agama yang diakui di Indonesia!',
    a: '1. Islam\n2. Kristen Protestan\n3. Katolik\n4. Hindu\n5. Buddha\n6. Konghucu' },
  { cat: 'Keberagaman', cc: 'b-amber',
    q: 'Apa manfaat keberagaman jika dijaga dengan baik?',
    a: 'Menjadi kekayaan bangsa, memperkaya budaya dan seni, menjadi daya tarik wisata, dan memperkuat identitas nasional.' },
  { cat: 'Keberagaman', cc: 'b-amber',
    q: 'Rumah Gadang adalah rumah adat dari daerah mana?',
    a: 'Sumatra Barat (suku Minangkabau).\nCiri khas: atap melengkung menyerupai tanduk kerbau.' },
  { cat: 'Keberagaman', cc: 'b-amber',
    q: 'Di mana kebebasan beragama dijamin di Indonesia?',
    a: 'UUD 1945 Pasal 29 Ayat 2:\n"Negara menjamin kemerdekaan tiap-tiap penduduk untuk memeluk agamanya masing-masing dan untuk beribadat menurut agamanya."' },

  // Persatuan
  { cat: 'Persatuan', cc: 'b-red',
    q: 'Sebutkan sikap yang HARUS dikembangkan untuk persatuan dalam keberagaman!',
    a: '1. Menjaga toleransi dan kerukunan umat beragama\n2. Menerima keragaman suku dan budaya sebagai kekayaan bangsa\n3. Tidak membeda-bedakan teman berdasarkan SARA' },
  { cat: 'Persatuan', cc: 'b-red',
    q: 'Sebutkan contoh sikap yang MERUSAK persatuan!',
    a: '1. Menghapus/menolak keberagaman yang ada\n2. Menganggap suku dan budaya sendiri paling baik\n3. Mengadu domba dan menyebarkan fitnah\n4. Memusuhi orang yang berbeda agama' },

  // Pancasila
  { cat: 'Pancasila', cc: 'b-purple',
    q: 'Sila keberapa yang mencerminkan konsep beragama di Indonesia?',
    a: 'Sila ke-1: Ketuhanan Yang Maha Esa.\nMenjamin kebebasan setiap warga negara untuk memeluk agama dan beribadah sesuai keyakinannya.' },
  { cat: 'Pancasila', cc: 'b-purple',
    q: 'Sebutkan 5 sila Pancasila!',
    a: '1. Ketuhanan Yang Maha Esa\n2. Kemanusiaan yang Adil dan Beradab\n3. Persatuan Indonesia\n4. Kerakyatan yang Dipimpin oleh Hikmat Kebijaksanaan dalam Permusyawaratan/Perwakilan\n5. Keadilan Sosial bagi Seluruh Rakyat Indonesia' },

  // Wilayah & Provinsi
  { cat: 'Provinsi', cc: 'b-teal',
    q: 'Indonesia saat ini terbagi menjadi berapa provinsi?',
    a: '38 Provinsi (setelah pemekaran 4 provinsi baru di Papua tahun 2022).' },
  { cat: 'Provinsi', cc: 'b-teal',
    q: 'Siapa pemimpin provinsi, kabupaten, kota, dan kecamatan?',
    a: 'Provinsi → Gubernur\nKabupaten → Bupati\nKota/Kotamadya → Wali Kota\nKecamatan → Camat\nDesa → Kepala Desa / Lurah' },
  { cat: 'Provinsi', cc: 'b-teal',
    q: 'Apa keistimewaan Daerah Istimewa Yogyakarta (DIY)?',
    a: 'Gubernurnya adalah Sultan Hamengkubuwono yang bertahta (tidak dipilih melalui pemilu), melainkan berasal dari keturunan keluarga Keraton Yogyakarta.' },
  { cat: 'Provinsi', cc: 'b-teal',
    q: 'Negara mana yang pernah menjadi provinsi Indonesia?',
    a: 'Timor Leste (dulu bernama Timor Timur / Provinsi ke-27 Indonesia).\nResmi merdeka pada tahun 2002.' },
  { cat: 'Provinsi', cc: 'b-teal',
    q: 'Sebutkan tingkatan kepolisian dari desa hingga nasional!',
    a: 'Kecamatan → Polsek\nKabupaten/Kota → Polres\nProvinsi → Polda\nNasional → Polri' },
  { cat: 'Provinsi', cc: 'b-teal',
    q: 'Sebutkan ibu kota dari 4 provinsi di Kalimantan yang benar!',
    a: '• Kalimantan Barat → Pontianak\n• Kalimantan Tengah → Palangkaraya\n• Kalimantan Timur → Samarinda\n• Kalimantan Selatan → Banjarmasin' },
  { cat: 'Provinsi', cc: 'b-teal',
    q: 'Sebutkan 3 provinsi di Pulau Sumatra beserta ibu kotanya!',
    a: '• Aceh → Banda Aceh\n• Sumatra Utara → Medan\n• Sumatra Barat → Padang\n• Riau → Pekanbaru\n• Lampung → Bandar Lampung\n(Pilih 3 dari daftar di atas)' },
  { cat: 'Provinsi', cc: 'b-teal',
    q: 'Sebutkan 4 daerah istimewa/otonomi khusus di Indonesia!',
    a: '1. DKI Jakarta (Daerah Khusus Ibu Kota)\n2. DIY — Daerah Istimewa Yogyakarta\n3. Aceh (Otonomi Khusus)\n4. Papua (Otonomi Khusus)' },
];

// ═══════════════════════════════════════════
// 6. BUILD SOAL PG
// ═══════════════════════════════════════════
let pgAns  = new Array(pgData.length).fill(null);
let pgScore = 0;

function buildPG() {
  const list = document.getElementById('pg-list');
  list.innerHTML = '';
  pgData.forEach((item, i) => {
    const hasContext = item.q.includes('\n');
    const parts      = item.q.split('\n');
    const mainQ      = hasContext ? parts[0] : item.q;
    const context    = hasContext ? parts.slice(1, -1).join('\n') : '';
    const lastLine   = hasContext ? parts[parts.length - 1] : '';

    const d = document.createElement('div');
    d.className = 'soal-item';
    d.innerHTML = `
      <div class="soal-meta">
        Soal ${i + 1} &nbsp;·&nbsp;
        <span class="badge ${item.cc}">${item.cat}</span>
      </div>
      <div class="soal-q">${mainQ}</div>
      ${context ? `<div class="soal-context">${context.replace(/\n/g, '<br>')}</div>` : ''}
      ${lastLine ? `<div class="soal-q" style="margin-top:.4rem;font-size:13.5px">${lastLine}</div>` : ''}
      <div class="opts" id="opts-${i}">
        ${item.opts.map((o, j) => `
          <button class="opt" onclick="pilih(${i}, ${j})">
            ${String.fromCharCode(65 + j)}. ${o}
          </button>`).join('')}
      </div>
      <div class="pembahasan" id="pem-${i}">
        <strong>Pembahasan:</strong> ${item.why}
      </div>`;
    list.appendChild(d);
  });
  updateSkor();
}

function pilih(si, oi) {
  if (pgAns[si] !== null) return;
  pgAns[si] = oi;
  document.querySelectorAll(`#opts-${si} .opt`).forEach((b, j) => {
    b.disabled = true;
    if (j === pgData[si].ans) b.classList.add('correct');
    else if (j === oi)        b.classList.add('wrong');
  });
  document.getElementById(`pem-${si}`).classList.add('show');
  if (oi === pgData[si].ans) pgScore++;
  updateSkor();
}

function updateSkor() {
  const done = pgAns.filter(a => a !== null).length;
  document.getElementById('skor-pg').textContent =
    `${pgScore} / ${done} (dari ${pgData.length} soal)`;
}

function resetPG() {
  pgAns   = new Array(pgData.length).fill(null);
  pgScore = 0;
  buildPG();
}

// ═══════════════════════════════════════════
// 7. BUILD SOAL ISIAN
// ═══════════════════════════════════════════
function buildIsian() {
  const list = document.getElementById('isian-list');
  list.innerHTML = '';
  isianData.forEach((item, i) => {
    const d = document.createElement('div');
    d.className = 'isian-item';
    d.innerHTML = `
      <div class="soal-meta">Soal Isian ${i + 1}</div>
      <div class="soal-q">${item.q}</div>
      <input class="isian-inp" id="ii-${i}" placeholder="Tulis jawabanmu di sini..." />
      <div class="isian-row">
        <button class="cek-btn" onclick="cekIsian(${i})">Cek Jawaban</button>
        <span class="hint-txt">Petunjuk: ${item.hint}</span>
      </div>
      <div class="isian-result" id="ir-${i}"></div>`;
    list.appendChild(d);
  });
}

function cekIsian(i) {
  const val  = document.getElementById(`ii-${i}`).value.toLowerCase().trim();
  const res  = document.getElementById(`ir-${i}`);
  const keys = isianData[i].ans.toLowerCase().split(/[\/,]/);
  const ok   = keys.some(k => k.trim().length > 2 && val.includes(k.trim()));
  res.className = 'isian-result show ' + (ok ? 'ok' : 'nope');
  res.innerHTML = ok
    ? `Benar! Kunci jawaban: <strong>${isianData[i].ans}</strong>`
    : `Belum tepat. Kunci: <strong>${isianData[i].ans}</strong>`;
}

// ═══════════════════════════════════════════
// 8. BUILD SOAL ESSAY
// ═══════════════════════════════════════════
function buildEssay() {
  const list = document.getElementById('essay-list');
  list.innerHTML = '';
  essayData.forEach((item, i) => {
    const d = document.createElement('div');
    d.className = 'essay-item';
    d.innerHTML = `
      <div class="soal-meta">Soal Uraian ${i + 1}</div>
      <div class="soal-q">${item.q}</div>
      <textarea class="essay-textarea" id="ea-${i}"
        placeholder="Tulis jawabanmu di sini..."></textarea>
      <div class="isian-row">
        <button class="show-kunci-btn" onclick="toggleKunci(${i})">Lihat Kunci Jawaban</button>
      </div>
      <div class="essay-kunci" id="ek-${i}">
        <strong>Kunci Jawaban:</strong><br>
        ${item.kunci.replace(/\n/g, '<br>')}
      </div>`;
    list.appendChild(d);
  });
}

function toggleKunci(i) {
  const el  = document.getElementById(`ek-${i}`);
  const btn = el.previousElementSibling.querySelector('.show-kunci-btn');
  const show = !el.classList.contains('show');
  el.classList.toggle('show', show);
  btn.textContent = show ? 'Sembunyikan Kunci' : 'Lihat Kunci Jawaban';
}

// ═══════════════════════════════════════════
// 9. BUILD FLASHCARD
// ═══════════════════════════════════════════
let flIdx    = 0;
let flipped  = false;
let activeF  = 'Semua';
let filtered = [...flashData];

function buildFL() {
  const cats = ['Semua', ...new Set(flashData.map(f => f.cat))];
  document.getElementById('fl-filter').innerHTML = cats
    .map(c => `<button class="flt ${c === activeF ? 'on' : ''}" onclick="setFilter('${c}')">${c}</button>`)
    .join('');
  filtered = activeF === 'Semua' ? [...flashData] : flashData.filter(f => f.cat === activeF);
  if (flIdx >= filtered.length) flIdx = 0;
  renderCard();
}

function setFilter(cat) {
  activeF = cat; flIdx = 0; flipped = false; buildFL();
}

function renderCard() {
  const c = filtered[flIdx];
  document.getElementById('fl-progress').textContent = `Kartu ${flIdx + 1} dari ${filtered.length}`;
  document.getElementById('fl-front').textContent = c.q;
  document.getElementById('fl-back').textContent  = c.a;
  document.getElementById('fl-back').classList.remove('show');
  document.getElementById('fl-flip-hint').textContent = 'Klik untuk lihat jawaban';
  const pill = document.getElementById('fl-cat-pill');
  pill.textContent = c.cat;
  pill.className   = `fl-cat-pill badge ${c.cc}`;
  flipped = false;
}

function flipCard() {
  flipped = !flipped;
  document.getElementById('fl-back').classList.toggle('show', flipped);
  document.getElementById('fl-flip-hint').textContent = flipped ? '' : 'Klik untuk lihat jawaban';
}

function nextCard() { flipped = false; flIdx = (flIdx + 1) % filtered.length; renderCard(); }
function prevCard() { flipped = false; flIdx = (flIdx - 1 + filtered.length) % filtered.length; renderCard(); }

// ═══════════════════════════════════════════
// 10. INIT
// ═══════════════════════════════════════════
document.addEventListener('DOMContentLoaded', () => {
  buildPG();
  buildIsian();
  buildEssay();
  buildFL();
});