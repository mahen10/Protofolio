import { Project, Credential, TechCategory } from '../types';

export const ALDI_PHOTO = '/assets/aistudio/image_a82d0a5c.png';

export const ALDI_INFO = {
  name: 'M. Aldi Mahendra',
  shortName: 'ALDI',
  role: 'Software Engineer & Full-Stack Developer',
  degree: 'Sarjana Terapan Rekayasa Perangkat Lunak (D4 RPL)',
  institution: 'Politeknik Negeri Bengkalis (Polbeng)',
  gpa: '3.71',
  predicate: 'Pujian (Cumlaude)',
  location: 'Bantan Tengah, Kec. Bantan, Kab. Bengkalis, Riau, Indonesia (28711)',
  coordinates: "1°28'N 102°17'E",
  email: 'mahendraaldy98@gmail.com',
  github: 'https://github.com/mahen10',
  githubHandle: '@mahen10',
  linkedin: 'https://www.linkedin.com/in/m-aldi-mahendra-3b15aa333',
  linkedinHandle: 'm-aldi-mahendra-3b15aa333',
  photoUrl: ALDI_PHOTO,
  peptScore: 558,
  peptDetails: 'Listening (315), Grammar (144), Reading (99)',
  summary:
    'Lulusan Sarjana Terapan RPL (IPK 3.71 Cumlaude) asal Bantan Tengah, Pulau Bengkalis (Riau). Berpengalaman membangun solusi teknologi: dari manajemen tambak udang (Jaring ID - Juara 3 KMIPN), marketplace tenun (Tenunify), SaaS antrean resto (UnQueue), WebGIS Diskominfo Riau (Geoportal), hingga NLP sentimen game Steam (ABSA).',
  story:
    'Lulusan Sarjana Terapan Rekayasa Perangkat Lunak (Politeknik Negeri Bengkalis, IPK 3.71 - Predikat Pujian) dengan ketertarikan pada backend development, WebGIS (GeoServer & PostGIS), serta data analysis & machine learning. Terbiasa menggunakan Python, SQL, Laravel, dan tooling pendukung untuk merancang sistem fungsional, mengelola data spasial, dan memecahkan kebutuhan operasional konkret. Memiliki pengalaman nyata pada pengembangan Geoportal WebGIS resmi Diskominfo Provinsi Riau, digitalisasi budidaya tambak udang (Jaring ID - Juara 3 KMIPN Nasional), serta skripsi analisis sentimen ulasan game Steam (ABSA) menggunakan Logistic Regression.',
};

export const PROJECTS: Project[] = [
  {
    id: 'jaring-id',
    tabLabel: 'PROYEK 01',
    badgeCategory: 'Manajemen Budidaya & Finansial',
    badgeAward: 'KMIPN VII Finalist & Juara 3',
    title: 'Jaring ID',
    subtitle: 'Sistem Manajemen Tambak Udang: Pakan, Pengeluaran, Pendapatan & Siklus Kolam',
    date: '2025 – 2026',
    tagline: 'Platform digital terintegrasi untuk petambak udang vaname yang memfasilitasi penjadwalan pakan presisi, pembukuan pengeluaran operasional, pencatatan pendapatan penjualan hasil panen, dan monitoring siklus budidaya kolam secara terpusat.',
    category: 'Manajemen Tambak & Agrotech',
    platform: 'Kotlin', 'Filament', 'Java Script', 'Laravel', 'PHP', 'Tailwind CSS',
    theme: 'dark',
    previewImage: ALDI_PHOTO,
    previewAlt: 'Mockup Jaring ID Tambak Udang',
    previewBadgeText: 'Manajemen Tambak Udang · KMIPN VII Juara 3',
    techStack: ['Kotlin', 'Filament', 'Java Script', 'Laravel', 'PHP', 'Tailwind CSS'],
    stats: [
      { label: 'Prestasi Nasional', value: 'Juara 3 KMIPN' },
      { label: 'Efisiensi FCR Pakan', value: '1.22 FCR' },
      { label: 'Margin Proyeksi', value: '42.3% Net' },
    ],
    overview:
      'Jaring ID dirancang khusus untuk memecahkan friksi pencatatan pakan dan pembukuan finansial tambak udang vaname di kawasan pesisir maritim Selat Melaka (Pulau Bengkalis) tanpa ketergantungan pada perangkat sensor mahal.',
    challenge:
      'Mayoritas petambak masih mengandalkan buku catatan manual yang rentan hilang, over-feeding pakan yang merusak FCR (Feed Conversion Ratio), serta ketidakpastian arus kas operasional vs estimasi bobot biomassa saat panen.',
    solution:
      'Arsitektur mobile & web terpadu dengan algoritma estimasi biomassa, kalkulator FCR pakan harian dinamis per DOC (Day of Culture), pembukuan beban operasional (benur, pakan, listrik, probiotik), dan grafik proyeksi laba bersih sebelum panen.',
    keyFeatures: [
      'Jadwal Pakan Presisi: Kalkulasi kebutuhan kg pakan per jam tebar sesuai kurva pertumbuhan.',
      'Monitoring Siklus Budidaya: Pelacakan DOC harian, survival rate (SR), dan riwayat perlakuan air.',
      'Buku Kas Beban Operasional: Rincian biaya pakan, benur, probiotik, listrik, dan upah teknisi.',
      'Proyeksi Margin Panen: Simulasi otomatis bobot size grade (Size 30-60) terhadap harga pasar pabrik.',
    ],
    designHighlights: [
      'UI kontras tinggi ramah lapangan, mudah dibaca di bawah terik matahari tambak.',
      'Sinkronisasi offline-first untuk area pesisir dengan sinyal seluler terbatas.',
      'Presentasi data berbasis card taktil dengan visualisasi grafik performa kolam.',
    ],
    githubUrl: 'https://github.com/JaringID',
    mockDisplay: {
      header: 'KOLAM B-02 • SIKLUS HARI KE-72 (DOC 72)',
      subHeader: 'PESISIR BANTAN TENGAH, BENGKALIS',
      statusBadge: 'SIKLUS AKTIF • PEMBESARAN',
      metrics: [
        { label: 'Jadwal Pakan Harian', value: '38.5 kg', desc: 'FCR Target 1.22' },
        { label: 'Total Pengeluaran', value: 'Rp 14.8 Jt', desc: 'Pakan, Benur & Daya' },
        { label: 'Est. Hasil Panen', value: 'Rp 48.6 Jt', desc: 'Size 45 (~800kg)' },
      ],
    },
  },
  {
    id: 'tenunify',
    tabLabel: 'PROYEK 02',
    badgeCategory: 'Mobile Commerce & Fintech',
    badgeAward: 'Mobile Marketplace & UMKM',
    title: 'Tenunify',
    subtitle: 'Marketplace Mobile Kain Tenun Lokal dengan Sistem Pembayaran Terpercaya',
    date: '2025',
    tagline: 'Aplikasi mobile e-commerce khusus kain tenun tradisional nusantara (termasuk Tenun Lejo Bengkalis bermotif Pucuk Rebung) yang menghubungkan penenun lokal langsung ke pembeli dengan sistem pembayaran aman.',
    category: 'Mobile App & E-Commerce UMKM',
    platform: 'React Native / Flutter · Node.js · Midtrans Escrow',
    theme: 'emerald',
    previewImage: ALDI_PHOTO,
    previewAlt: 'Mockup Tenunify Mobile App',
    previewBadgeText: 'Tenun Lejo Bengkalis · Escrow Midtrans',
    techStack: ['React Native', 'Flutter', 'Node.js', 'Express', 'Midtrans', 'PostgreSQL'],
    stats: [
      { label: 'Kategori Tenun', value: 'Motif Pucuk Rebung' },
      { label: 'Sistem Bayar', value: 'Escrow Midtrans' },
      { label: 'Autentisitas', value: '100% Penenun Asli' },
    ],
    overview:
      'Kain tenun Melayu Lejo khas Bengkalis memiliki nilai seni luhur namun akses pemasarannya terhambat tengkulak perantara. Tenunify memberdayakan ibu-ibu perajin di Bantan dan Bengkalis untuk menjual karyanya ke kolektor nusantara secara langsung.',
    challenge:
      'Harga jual kain tenun premium rentan diragukan keasliannya dan pembeli ragu bertransaksi tanpa sistem penampung dana aman (escrow), sedangkan perajin membutuhkan kemudahan upload motif dari ponsel mereka.',
    solution:
      'Mobile app berorientasi visual dengan sertifikat digital keaslian per lembar tenun, integrasi payment gateway Midtrans (QRIS, VA, Kartu), serta tracking progres penenunan bertahap.',
    keyFeatures: [
      'Katalog Eksklusif Tenun Lejo: Profil penenun lokal (e.g. Ibu Salmah) dan filosofi motif.',
      'Sistem Escrow Payment: Dana ditahan aman hingga kain tenun fisik sampai di tangan pembeli.',
      'Kustomisasi Ukuran & Warna: Pembeli dapat memesan kombinasi benang emas dan sutra langsung.',
      'Notifikasi Status Pesanan: Pembaruan progres perajin secara real-time.',
    ],
    designHighlights: [
      'Aksen warna hijau zamrud dan emas terinspirasi dari busana adat Melayu Riau.',
      'Tampilan katalog bergaya lookbook seni dengan fotografi detail serat tenun.',
    ],
    githubUrl: 'https://github.com/mahen10/TenunMobile',
    liveUrl: 'https://github.com/mahen10/ProjekTenun',
    mockDisplay: {
      header: 'KATALOG TENUN LEJO BENGKALIS',
      subHeader: 'KERAJINAN TANGAN BANTAN TENGAH',
      statusBadge: '100% PRODUK ASLI • ESCROW MIDTRANS',
      metrics: [
        { label: 'Motif Utama', value: 'Pucuk Rebung', desc: 'Tenun Lejo Tradisional' },
        { label: 'Penenun Mitra', value: 'Ibu Salmah', desc: 'Bantan, Kab. Bengkalis' },
        { label: 'Harga Rerata', value: 'Rp 450.000', desc: 'Garansi Dana Aman' },
      ],
    },
  },
  {
    id: 'unqueue',
    tabLabel: 'PROYEK 03',
    badgeCategory: 'Web SaaS & POS',
    badgeAward: 'Smart Restaurant SaaS',
    title: 'UnQueue',
    subtitle: 'SaaS Pemesanan Menu & Antrean Cerdas untuk Efisiensi Restoran Modern',
    date: '2025',
    tagline: 'Solusi Software-as-a-Service untuk restoran dan kafe yang menggabungkan self-ordering via QR Code di meja, estimasi waktu tunggu cerdas, dan Kitchen Display System (KDS) real-time.',
    category: 'Web SaaS & FoodTech',
    platform: 'Larave','PHP','Tailwind CSS', 'WebSockets', 'Java Script',
    theme: 'yellow',
    previewImage: ALDI_PHOTO,
    previewAlt: 'Mockup UnQueue Restaurant SaaS',
    previewBadgeText: 'SaaS Antrean Resto · QR Order',
    techStack: ['Larave','PHP','Tailwind CSS', 'WebSockets', 'Java Script'],
    stats: [
      { label: 'Waktu Tunggu', value: '-40% Efisiensi' },
      { label: 'Sinkronisasi KDS', value: '< 100ms Latensi' },
      { label: 'Metode Pesan', value: '100% QR Table' },
    ],
    overview:
      'Antrean panjang dan pelayan yang sibuk mencatat manual menyebabkan pesanan salah dan pengunjung frustrasi. UnQueue mendigitalisasi seluruh siklus meja restoran menjadi alur mandiri yang mulus.',
    challenge:
      'Dapur restoran membutuhkan sinkronisasi instan tanpa delay dan antarmuka pemesanan di browser ponsel pengunjung tidak boleh mewajibkan unduh aplikasi apapun.',
    solution:
      'Web app tanpa install yang langsung terbuka dari scan kamera QR meja, terhubung melalui WebSockets ke monitor dapur (Kitchen Display), menampilkan estimasi waktu matang yang dinamis.',
    keyFeatures: [
      'Table QR Self-Order: Pemilihan menu interaktif dengan kustomisasi catatan masak.',
      'Kitchen Display System (KDS): Kategori tiket pesanan berwarna (Antre, Dimasak, Siap Saji).',
      'Estimasi Waktu Cerdas: Prediksi menit tunggu berdasarkan beban antrean aktif di dapur.',
      'Analitik Omzet & Meja: Laporan rekap penjualan harian dan hidangan paling laris.',
    ],
    designHighlights: [
      'Aksen kuning neo-brutalist dengan kontras tinggi yang jelas terlihat di monitor dapur.',
      'Feedback audio saat pesanan baru masuk dan getaran konfirmasi di ponsel pengunjung.',
    ],
    githubUrl: 'https://github.com/mahen10/UnQueue',
    mockDisplay: {
      header: 'SISTEM ANTREAN KAFE & RESTO',
      subHeader: 'MEJA #08 • QR SELF-ORDERING',
      statusBadge: 'KITCHEN STATUS: SEDANG DIMASAK',
      metrics: [
        { label: 'Nomor Antrean Anda', value: '#14', desc: 'Estimasi tunggu: ~6 menit' },
        { label: 'Status Dapur', value: 'Sedang Dimasak', desc: '2 item pesanan aktif' },
        { label: 'Sinkronisasi', value: 'Live WebSockets', desc: 'Update otomatis tanpa refresh' },
      ],
    },
  },
  {
    id: 'geoportal',
    tabLabel: 'PROYEK 04',
    badgeCategory: 'WebGIS & Data Spasial Pemerintah',
    badgeAward: 'Diskominfo Riau WebGIS',
    title: 'Geoportal',
    subtitle: 'Platform WebGIS Pemetaan Wilayah & Data Spasial Provinsi Riau (Diskominfo)',
    date: '2026',
    tagline: 'Platform WebGIS resmi Dinas Komunikasi, Informatika dan Statistik (Diskominfo) Provinsi Riau untuk memetakan seluruh wilayah, menyajikan visualisasi multi-layer batas administratif 12 kabupaten/kota, sebaran infrastruktur publik, zonasi tata ruang, serta portal satu data spasial daerah.',
    category: 'Geospatial & Smart City Governance',
    platform: 'Leaflet.js · GeoJSON · PostGIS · React · TypeScript',
    theme: 'blue',
    previewImage: ALDI_PHOTO,
    previewAlt: 'Mockup Geoportal Diskominfo Riau',
    previewBadgeText: 'WebGIS 12 Kab/Kota · Diskominfo Riau',
    techStack: ['Leaflet.js', 'GeoJSON', 'PostGIS', 'GeoServer', 'React', 'TypeScript'],
    stats: [
      { label: 'Cakupan Wilayah', value: '12 Kab/Kota Riau' },
      { label: 'Nilai Kerja Praktik', value: 'Nilai A (4.00)' },
      { label: 'Integrasi Spasial', value: 'Satu Data Riau' },
    ],
    overview:
      'Dikembangkan selama kerja praktik di Diskominfo Provinsi Riau untuk mengintegrasikan data spasial lintas dinas ke dalam satu portal peta interaktif yang akurat dan terbuka untuk publik.',
    challenge:
      'Data geografis tersebar di berbagai format terisolasi (Shapefile, CAD, tabel excel) dengan sistem proyeksi koordinat yang berbeda, mempersulit analisa zonasi tata ruang provinsi.',
    solution:
      'Pipeline normalisasi data spasial ke PostgreSQL/PostGIS, disajikan via GeoServer WMS/WFS dan dirender interaktif menggunakan Leaflet.js dengan filter layer multi-atribut.',
    keyFeatures: [
      'Visualisasi Multi-Layer: Batas administratif 12 kab/kota, jaringan jalan, dan fasilitas publik.',
      'Spatial Query & Polygon Filtering: Cari data sarana pendidikan dan kesehatan per kecamatan.',
      'Ekspor Format Terbuka: Unduh data spasial terstandarisasi GeoJSON dan CSV.',
      'Dashboard Statistik Wilayah: Rekap luas wilayah dan densitas infrastruktur per kabupaten.',
    ],
    designHighlights: [
      'Peta interaktif dengan kontrol layer geser yang mulus dan palet warna standar kartografi resmi.',
      'Tooltip informatif saat kursor diarahkan ke polygon batas wilayah kabupaten.',
    ],
    githubUrl: 'https://github.com/mahen10/Geoportal',
    mockDisplay: {
      header: 'DISKOMINFO PROVINSI RIAU • WEBGIS SPASIAL',
      subHeader: '12 KABUPATEN & KOTA PROVINSI RIAU',
      statusBadge: 'SATU DATA SPASIAL RIAU • TERVERIFIKASI',
      metrics: [
        { label: 'Wilayah Terpilih', value: 'Provinsi Riau', desc: '12 Kab/Kota Terintegrasi' },
        { label: 'Layer Diskominfo', value: 'Batas & Fasilitas', desc: 'Infrastruktur Publik & Jaringan' },
        { label: 'Database Spasial', value: 'PostGIS GeoServer', desc: 'Standar OGC WMS/WFS' },
      ],
    },
  },
  {
    id: 'absa',
    tabLabel: 'PROYEK 05',
    badgeCategory: 'AI & Analisis Review Game Steam',
    badgeAward: 'Steam Game Review NLP',
    title: 'ABSA',
    subtitle: 'Sistem Analisis Sentimen Berbasis Aspek untuk Review Game Steam (Python & Streamlit)',
    date: '2025 – 2026',
    tagline: 'Aplikasi Machine Learning & NLP berbasis Python & Streamlit khusus untuk menganalisis ulasan pemain game di platform Steam, mengekstraksi 5 aspek inti (Graphics, Gameplay, Story, Performance, Music) dan mengklasifikasikan polaritas sentimen gamer secara granular.',
    category: 'Data Science, NLP & Skripsi',
    platform: 'Python · Streamlit Cloud · Scikit-Learn · Pandas · ABSA',
    theme: 'purple',
    previewImage: ALDI_PHOTO,
    previewAlt: 'Mockup ABSA Steam Review NLP',
    previewBadgeText: '5 Aspek Game · Skripsi Nilai A',
    techStack: ['Python', 'Streamlit Cloud', 'NLP', 'Scikit-Learn', 'Pandas', 'TF-IDF'],
    stats: [
      { label: 'Nilai Skripsi', value: 'Nilai A (Sempurna)' },
      { label: 'Aspek Dianalisis', value: '5 Aspek Kunci' },
      { label: 'Model Classifier', value: 'Logistic Regression' },
    ],
    overview:
      'Proyek skripsi Sarjana Terapan RPL yang menginvestigasi ulasan game Steam buatan developer Indonesia. Alih-alih hanya mengklasifikasikan review sebagai positif/negatif umum, ABSA membedah feedback spesifik untuk grafis, gameplay, cerita, performa teknis, dan musik.',
    challenge:
      'Sebuah review sering berisi sentimen campur aduk ("Visual memukau tapi FPS drop parah"), sehingga analisis sentimen tradisional gagal memberikan insight berguna bagi studio pengembang game.',
    solution:
      'Pipeline NLP otomatis: text pre-processing (cleansing, stemming, tokenizing), ekstraksi aspek kata kunci, pembobotan TF-IDF, dan klasifikasi polaritas per aspek menggunakan Logistic Regression yang dideploy live di Streamlit Cloud.',
    keyFeatures: [
      '5 Aspek Inti: Graphics, Gameplay, Story, Performance, Music.',
      'Analisis Granular: Identifikasi sentimen positif/negatif/netral secara terpisah per aspek.',
      'Live Streamlit Demo: Uji coba kalimat ulasan langsung di browser dengan visualisasi probabilitas.',
      'Ekspor Insight Developer: Ringkasan area perbaikan prioritas untuk tim patch game.',
    ],
    designHighlights: [
      'Dashboard visual Streamlit yang bersih dengan indikator bar persentase sentimen.',
      'Dataset autentik dari ulasan komunitas pemain game Steam.',
    ],
    githubUrl: 'https://github.com/mahen10/ABSA',
    liveUrl: 'https://absasentimen.streamlit.app',
    mockDisplay: {
      header: 'STEAM REVIEW ABSA • 5 GAME ASPECTS',
      subHeader: 'absasentimen.streamlit.app',
      statusBadge: 'MODEL: LOGISTIC REGRESSION (NILAI A)',
      metrics: [
        { label: 'Graphics', value: 'Positif (98%)', desc: 'Visuals are breathtaking' },
        { label: 'Gameplay', value: 'Positif (95%)', desc: 'Fluid combat action' },
        { label: 'Performance', value: 'Negatif (88%)', desc: 'Severe fps drops' },
      ],
    },
  },
];

export const CREDENTIALS: Credential[] = [
  {
    id: 'kmipn-2025',
    category: 'championship',
    title: '3rd Place Winner Product Innovation — KMIPN VII 2025',
    subtitle: 'Juara 3 Tingkat Nasional (Inovasi Produk)',
    rankBadge: 'Juara 3 Nasional',
    issuer: 'National Polytechnic Informatics Student Competition (PNP & Polbeng)',
    date: 'December 08, 2025',
    description:
      'Awarded 3rd Place Nationally in the Product Innovation category at the prestigious KMIPN event held at Politeknik Negeri Padang for the Jaring ID farm management system.',
    tags: ['Product Innovation', 'Data Analytics', 'Pitching & Presentation', 'Jaring ID System', 'Agri-tech Software'],
    credentialNumber: 'Sertifikat Penghargaan KMIPN 2025',
    verifiedLabel: 'Official Student Affairs Award Certificate 2025',
    recipient: 'M. Aldi Mahendra (NIM: 6304221465)',
    signatory: 'Ir. Johny Custer, ST., MT (Direktur Politeknik Negeri Bengkalis)',
    overview:
      'Awarded 3rd Place Nationally in the Product Innovation category at the prestigious KMIPN event held at Politeknik Negeri Padang for the Jaring ID farm management system.',
    statusDokumen: 'Official Student Affairs Award Certificate 2025',
  },
  {
    id: 'inspect-2025',
    category: 'championship',
    title: 'Bronze Category — Scientific Paper Team, InSpECt 2025 (International)',
    subtitle: 'Bronze Category (Peringkat Perunggu Internasional)',
    rankBadge: 'Bronze International',
    issuer: 'Electrical Engineering Department, Politeknik Negeri Medan',
    date: 'February 10-14, 2025',
    description:
      'Awarded Bronze Category in the international scientific paper competition at Electro Cup 2025 - International Sport and Education Competition (InSpECt) 2025.',
    tags: ['Scientific Research Paper', 'Applied Technology', 'Data Analysis', 'Engineering Methodology'],
    credentialNumber: 'No. B/043/PL5.13/DL.07/2025',
    verifiedLabel: 'Certificate of Achievement No. B/043/PL5.13/DL.07/2025',
    recipient: 'M ALDI MAHENDRA',
    signatory: 'Dr. Ir. Afritha Amelia, S.T., M.T., IPM. & Yuvina, S.T., M.T.',
    overview:
      'Awarded Bronze Category in the international scientific paper competition at Electro Cup 2025 - International Sport and Education Competition (InSpECt) 2025.',
    statusDokumen: 'Certificate of Achievement No. B/043/PL5.13/DL.07/2025',
  },
  {
    id: 'icif-2025',
    category: 'championship',
    title: '3rd Place Winner ICIF 2025 — Jaring.id (Score: 87.40)',
    subtitle: 'Juara III (Nilai: 87,40)',
    rankBadge: 'Juara 3 Kampus',
    issuer: 'Informatics Engineering Department, Politeknik Negeri Bengkalis',
    date: 'January 23, 2025',
    description:
      'Won 3rd Place with a score of 87.40 at the Informatics Creativity and Innovation Festival (ICIF) 2025 hosted by the Informatics Engineering Department.',
    tags: ['Jaring.id Innovation', 'Aquaculture Management', 'System Architecture', 'Software Prototype'],
    credentialNumber: 'Nomor : 066/1/PL31.05/II/2025',
    verifiedLabel: 'Official ICIF Certificate No: 066/1/PL31.05/II/2025',
    recipient: 'Jaring.id (M. Aldi Mahendra & Tim)',
    signatory: 'Ir. Johny Custer, S.T., M.T (Direktur) & Kasmawi, S.Kom., M.Kom (Kajur TI)',
    overview:
      'Won 3rd Place with a score of 87.40 at the Informatics Creativity and Innovation Festival (ICIF) 2025 hosted by the Informatics Engineering Department.',
    statusDokumen: 'Official ICIF Certificate No: 066/1/PL31.05/II/2025',
  },
  {
    id: 'bnsp-mobile-pratama',
    category: 'certification',
    title: 'Sertifikat Kompetensi BNSP — Pemrogram Mobile Pratama',
    subtitle: 'Bidang Software Development (Pengembangan Perangkat Lunak) • Berlaku 3 Tahun',
    rankBadge: 'Sertifikasi BNSP',
    issuer: 'Badan Nasional Sertifikasi Profesi (BNSP) — LSP Teknologi Digital',
    date: 'October 20, 2025 (Yogyakarta)',
    description:
      'Dinyatakan kompeten oleh Badan Nasional Sertifikasi Profesi (BNSP) melalui LSP Teknologi Digital pada bidang Software Development dengan kualifikasi Pemrogram Mobile Pratama (berlaku 3 tahun), mencakup 7 unit kompetensi resmi.',
    tags: [
      'J.612000.001.01: Platform OS & Bahasa Pemrograman',
      'J.612000.003.01: Database & Data Persistence Mobile',
      'J.612000.006.01: Mobile LBS, GPS & Navigation',
      'J.612000.007.01: Merancang Mobile Interface',
      'J.612000.008.01: Dasar-dasar Mobile Security',
      'J.612000.022.01: Mobile Sensor & Computing',
      'J.612000.025.01: Mobile Seluler Network',
    ],
    credentialNumber: 'No. 62019 2514 3 0156481 2025 | Reg. TIK 1565 41170 2025',
    verifiedLabel: 'BNSP Certificate No. 62019 2514 3 0156481 2025 (Reg. TIK 1565 41170 2025)',
    recipient: 'M Aldi Mahendra',
    signatory: 'Ir. Gunawan Ramli, M.Kom (Direktur) & Roy Buana (Manajer Sertifikasi)',
    overview:
      'Dinyatakan kompeten oleh Badan Nasional Sertifikasi Profesi (BNSP) melalui Lembaga Sertifikasi Profesi Teknologi Digital di Yogyakarta pada bidang Software Development dengan kualifikasi Pemrogram Mobile Pratama (berlaku 3 tahun sejak 20 Oktober 2025), mencakup 7 unit kompetensi mulai dari perancangan antarmuka, navigasi GPS/LBS, keamanan mobile, hingga persistensi data.',
    statusDokumen: 'Sertifikat Kompetensi BNSP Resmi • Berlaku hingga Oktober 2028',
    pdfUrl: '/assets/aistudio/Sertifikat_a7ed6aed.pdf',
  },
  {
    id: 'komdigi-vsga',
    category: 'certification',
    title: 'Vocational School Graduate Academy (VSGA) — Junior Network Administrator',
    subtitle: 'Kompeten / Certified Junior Administrator',
    rankBadge: 'Sertifikasi Nasional',
    issuer: 'Ministry of Communication and Digital Affairs (KOMDIGI) RI',
    date: 'September 24-26, 2025 (Issued October 2, 2025)',
    description:
      'Completed intensive 24.1 hours competence training and certified as Junior Network Administrator under the Digital Talent Scholarship program.',
    tags: ['Network Addressing & Subnetting', 'Routing Configuration', 'Network Security Basics', 'Hardware Troubleshooting', 'OS Network Services'],
    credentialNumber: '193106371040-50/VSGA/BLSDM.Komdigi/2025',
    verifiedLabel: 'Digitally Certified via BSrE BSSN (National Cyber and Crypto Agency)',
    recipient: 'M ALDI MAHENDRA',
    signatory: 'Bonifasius W. Pudjianto (Kepala Badan Pengembangan SDM Komdigi)',
    overview:
      'Completed intensive 24.1 hours competence training and certified as Junior Network Administrator under the Digital Talent Scholarship program organized by KOMDIGI RI.',
    statusDokumen: 'Digitally Certified via BSrE BSSN (National Cyber and Crypto Agency)',
  },
  {
    id: 'kp-diskominfo',
    category: 'internship',
    title: 'Internship / Kerja Praktik (KP) — Diskominfo Provinsi Riau',
    subtitle: 'Selesai dengan Nilai A (4.00)',
    rankBadge: 'Nilai A (4.00)',
    issuer: 'Riau Provincial Government — Communication, Informatics & Statistics Agency',
    date: 'March 02 - June 30, 2026',
    description:
      'Completed 4 months of field practice at Diskominfo Provinsi Riau, developing the official provincial Geoportal WebGIS for 12 regencies and cities.',
    tags: ['GeoServer & PostGIS', 'Spatial WebGIS', 'Government Open Data', 'Leaflet.js', 'Shapefile Integration'],
    credentialNumber: 'No : MG/SEKR/019201957',
    verifiedLabel: 'Official Provincial Agency Certificate No: MG/SEKR/019201957',
    recipient: 'M. ALDI MAHENDRA (NIM: 6304221465)',
    signatory: 'Drs. SUPRIYADI, M.Si (Kepala Dinas Komunikasi, Informatika dan Statistik Provinsi Riau)',
    overview:
      'Completed 4 months of field practice at Diskominfo Provinsi Riau, developing the official provincial Geoportal WebGIS for 12 regencies and cities.',
    statusDokumen: 'Official Provincial Agency Certificate No: MG/SEKR/019201957',
  },
  {
    id: 'yudisium-d4-rpl',
    category: 'academic',
    title: 'Yudisium Kelulusan D4 Rekayasa Perangkat Lunak — Polbeng',
    subtitle: 'Sarjana Terapan RPL — IPK 3.71 (Predikat Pujian / Cumlaude)',
    rankBadge: 'Sarjana Terapan (Cumlaude)',
    issuer: 'Ministry of Higher Education, Science, and Technology — Politeknik Negeri Bengkalis',
    date: 'August 28, 2026',
    description:
      'Formally graduated with Bachelor of Applied Computer Science in Software Engineering (D4 RPL) achieving a Cumulative GPA of 3.71 with Cumlaude distinction (Pujian).',
    tags: ['Software Engineering (D4)', '145 Academic Credits', 'Capstone Thesis ABSA (Grade A)', 'Cumlaude Distinction'],
    credentialNumber: 'Nomor : 073/PL31.12.01/AK/2026',
    verifiedLabel: 'Official Polbeng Graduation Decree No: 073/PL31.12.01/AK/2026',
    recipient: 'M. Aldi Mahendra (NIM: 6304221465)',
    signatory: 'Ir. Romadhoni, S.T., M.T (Wakil Direktur I Politeknik Negeri Bengkalis)',
    overview:
      'Formally graduated with Bachelor of Applied Computer Science in Software Engineering (D4 RPL) achieving a Cumulative GPA of 3.71 with Cumlaude distinction (Pujian).',
    statusDokumen: 'Official Polbeng Graduation Decree No: 073/PL31.12.01/AK/2026',
  },
  {
    id: 'pept-english',
    category: 'language',
    title: 'Polbeng English Proficiency Test (PEPT) — Score 558',
    subtitle: 'Total Score: 558 (High Proficiency)',
    rankBadge: 'Skor 558 English',
    issuer: 'Language Center Unit (UPA Bahasa), Politeknik Negeri Bengkalis',
    date: 'Test: October 4, 2025 (Issued August 3, 2026)',
    description:
      'Certified English proficiency standardized exam: Listening Comprehension (315), Vocabulary and Structure/Grammar (144), Reading and Comprehension (99) totaling 558 points.',
    tags: ['English Academic Proficiency', 'Listening (315)', 'Grammar & Structure (144)', 'Technical Documentation Reading'],
    credentialNumber: 'Number: 168/ PL.31.14/KM/2026',
    verifiedLabel: 'Official Language Center Notification No: 168/ PL.31.14/KM/2026',
    recipient: 'M. Aldi Mahendra (NIM: 6304221465)',
    signatory: 'Aswandi, M.Pd (Head of UPA Bahasa Politeknik Negeri Bengkalis)',
    overview:
      'Certified English proficiency standardized exam: Listening Comprehension (315), Vocabulary and Structure/Grammar (144), Reading and Comprehension (99) totaling 558 points.',
    statusDokumen: 'Official Language Center Notification No: 168/ PL.31.14/KM/2026',
  },
];

export const TECH_CATEGORIES: TechCategory[] = [
  {
    title: 'Frontend & UI/UX Design',
    icon: 'code',
    items: [
      { name: 'React.js', description: 'Pengembangan antarmuka web interaktif berbasis komponen modular.' },
      { name: 'Tailwind CSS', description: 'Styling utility-first yang responsif, rapi, dan konsisten.' },
      { name: 'Bootstrap', description: 'Framework CSS komponen cepat untuk layout web dan dashboard admin.' },
      { name: 'Figma', description: 'Wireframing, perancangan user flow, dan prototipe antarmuka UI/UX.' },
    ],
  },
  {
    title: 'Backend, Bahasa & Database',
    icon: 'database',
    items: [
      { name: 'Laravel', description: 'Pengembangan aplikasi web MVC, routing, autentikasi, dan manajemen data.' },
      { name: 'PHP', description: 'Pemrograman server-side untuk sistem informasi web dan API.' },
      { name: 'Java', description: 'Pemrograman berorientasi objek untuk logika aplikasi dan fundamental RPL.' },
      { name: 'SQL', description: 'Perancangan kueri relasional, agregasi data, dan manipulasi basis data.' },
      { name: 'PostgreSQL', description: 'Basis data relasional dan penyimpanan data terstruktur serta spasial.' },
    ],
  },
  {
    title: 'Mobile & Integrasi Sistem',
    icon: 'smartphone',
    items: [
      { name: 'Flutter', description: 'Pengembangan aplikasi mobile lintas platform untuk produk dan kompetisi.' },
      { name: 'Payment Gateway', description: 'Integrasi alur pembayaran digital (QRIS, Virtual Account, & Escrow).' },
      { name: 'Git', description: 'Version control, branching, kolaborasi repositori kode, dan rilis.' },
    ],
  },
  {
    title: 'Geospatial Information System (GIS)',
    icon: 'map',
    items: [
      { name: 'Geographic Information System (GIS)', description: 'Pengelolaan, pemetaan, dan integrasi informasi geografis wilayah.' },
      { name: 'QGIS', description: 'Pengolahan layer spasial, pembersihan data peta, dan konversi format.' },
      { name: 'Leaflet', description: 'Visualisasi peta interaktif berbasis web dengan marker dan polygon wilayah.' },
    ],
  },
  {
    title: 'Data Analytics, NLP & Produktivitas',
    icon: 'cpu',
    items: [
      { name: 'Python', description: 'Pemrosesan data, skrip otomatisasi, analisis, dan pipeline NLP.' },
      { name: 'Natural Language Processing (NLP)', description: 'Ekstraksi aspek dan analisis sentimen teks (studi kasus ABSA Steam).' },
      { name: 'Data Analyst', description: 'Pengolahan, pembersihan, analisis tren, dan penyajian insight data.' },
      { name: 'Power BI', description: 'Pembuatan dashboard visualisasi metrik dan pelaporan data interaktif.' },
      { name: 'Microsoft Excel', description: 'Pengolahan data tabular, formula analitik, dan rekapitulasi dataset.' },
      { name: 'Microsoft Word', description: 'Penyusunan dokumentasi teknis perangkat lunak, laporan, dan karya tulis.' },
    ],
  },
];

export const GEOPORTAL_REGIONS = [
  { id: 'bengkalis', name: 'Kabupaten Bengkalis', capital: 'Bengkalis', lat: '1.4820', lng: '102.1328', status: 'Wilayah Pesisir Maritim & Tambak' },
  { id: 'pekanbaru', name: 'Kota Pekanbaru', capital: 'Pekanbaru', lat: '0.5071', lng: '101.4478', status: 'Pusat Pemerintahan Provinsi Riau' },
  { id: 'dumai', name: 'Kota Dumai', capital: 'Dumai', lat: '1.6708', lng: '101.4468', status: 'Kota Pelabuhan & Industri Selat Melaka' },
  { id: 'siak', name: 'Kabupaten Siak', capital: 'Siak Sri Indrapura', lat: '0.7972', lng: '101.9997', status: 'Pusat Kebudayaan Melayu & Heritage' },
  { id: 'kampar', name: 'Kabupaten Kampar', capital: 'Bangkinang', lat: '0.3344', lng: '101.0253', status: 'Wilayah Agrikultur & PLTA Koto Panjang' },
  { id: 'inhil', name: 'Kabupaten Indragiri Hilir', capital: 'Tembilahan', lat: '-0.3204', lng: '103.1539', status: 'Lumbung Kelapa Terbesar di Dunia' },
  { id: 'inhu', name: 'Kabupaten Indragiri Hulu', capital: 'Rengat', lat: '-0.4042', lng: '102.3929', status: 'Sentra Perkebunan & Daerah Aliran Sungai' },
  { id: 'pelalawan', name: 'Kabupaten Pelalawan', capital: 'Pangkalan Kerinci', lat: '0.3475', lng: '101.8547', status: 'Industri Pulp & Kertas Skala Global' },
  { id: 'rohil', name: 'Kabupaten Rokan Hilir', capital: 'Bagansiapiapi', lat: '2.1614', lng: '100.8122', status: 'Kota Ikan & Perikanan Tradisional' },
  { id: 'rohul', name: 'Kabupaten Rokan Hulu', capital: 'Pasir Pengaraian', lat: '0.8587', lng: '100.2929', status: 'Negeri Seribu Suluk & Hulu Sungai' },
  { id: 'kuansing', name: 'Kabupaten Kuantan Singingi', capital: 'Teluk Kuantan', lat: '-0.5342', lng: '101.5644', status: 'Tradisi Pacu Jalur Warisan Nasional' },
  { id: 'meranti', name: 'Kabupaten Kepulauan Meranti', capital: 'Selatpanjang', lat: '1.0118', lng: '102.7118', status: 'Sentra Produksi Sagu Terbesar Indonesia' },
];

export const STEAM_REVIEW_SAMPLES = [
  {
    text: "Visuals and soundtrack are breathtaking, combat gameplay is fluid, but severe fps drops during boss fights.",
    results: [
      { aspect: 'Graphics', sentiment: 'Positif (98%)', type: 'positive' },
      { aspect: 'Gameplay', sentiment: 'Positif (95%)', type: 'positive' },
      { aspect: 'Music', sentiment: 'Positif (97%)', type: 'positive' },
      { aspect: 'Performance', sentiment: 'Negatif (88%)', type: 'negative' },
    ],
  },
  {
    text: "Cerita dan penokohan sangat menyentuh hati, musik gamelan tradisional menambah atmosfer, tapi loading screen terasa lambat di HDD.",
    results: [
      { aspect: 'Story', sentiment: 'Positif (96%)', type: 'positive' },
      { aspect: 'Music', sentiment: 'Positif (99%)', type: 'positive' },
      { aspect: 'Performance', sentiment: 'Negatif (74%)', type: 'negative' },
    ],
  },
  {
    text: "Mechanics gameplay sangat solid dan adiktif, namun animasi grafis karakter kadang kaku dan ada bug minor di quest.",
    results: [
      { aspect: 'Gameplay', sentiment: 'Positif (94%)', type: 'positive' },
      { aspect: 'Graphics', sentiment: 'Negatif (68%)', type: 'negative' },
    ],
  },
];

export const STICKER_LIBRARY = [
  { id: 'pucuk-rebung', label: 'Pucuk Rebung Melayu', color: '#047857' },
  { id: 'bunga-kundur', label: 'Bunga Kundur Tenun', color: '#b45309' },
  { id: 'crest-polbeng', label: 'Polbeng Academic', color: '#1d4ed8' },
  { id: 'wave-selat', label: 'Ombak Selat Melaka', color: '#0284c7' },
];

