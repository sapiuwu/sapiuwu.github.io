const id = {
  meta: {
    title: "EOS Antivirus — Antivirus lokal & password manager untuk bisnis Indonesia",
    description:
      "EOS Antivirus: proteksi malware offline-first dengan signature, YARA, heuristic PE, dan password manager terenkripsi dalam satu paket. Ringan, patuh UU PDP, support lokal.",
  },
  common: {
    download: "Unduh Gratis",
    downloadWindows: "Unduh untuk Windows",
    learnMore: "Pelajari lebih lanjut",
    viewFeatures: "Lihat fitur",
    getStarted: "Mulai sekarang",
    contactUs: "Hubungi kami",
    backHome: "Kembali ke beranda",
    seeAll: "Lihat semua",
    free: "Gratis",
  },
  nav: {
    home: "Beranda",
    features: "Fitur",
    pricing: "Harga",
    download: "Unduh",
    docs: "Dokumentasi",
    about: "Tentang",
    contact: "Kontak",
  },
  header: {
    version: "v1.0.0 · Windows 10/11",
  },
  hero: {
    badge: "Offline-first · Patuh UU PDP · Support lokal",
    titleLead: "Proteksi malware lokal yang",
    titleHighlight: "ringan & jujur",
    titleTail: "untuk bisnis Indonesia",
    subtitle:
      "EOS Antivirus menyatukan pemindaian malware signature + YARA + heuristic PE dengan password manager terenkripsi — satu aplikasi, tanpa mengirim data Anda ke cloud pihak ketiga.",
    primaryCta: "Unduh untuk Windows",
    secondaryCta: "Lihat fitur",
    note: "Untuk Windows 10/11 · Tanpa akun · Data tetap di perangkat Anda",
    trust: [
      "Tanpa cloud pihak ketiga",
      "Signature + YARA + PE heuristic",
      "Password manager terenkripsi",
    ],
  },
  stats: {
    heading: "Dirancang untuk kebutuhan nyata organisasi kecil",
    items: [
      { value: "3 lapis", label: "Deteksi: signature, YARA, heuristic PE" },
      { value: "100%", label: "Data tetap on-premise" },
      { value: "1 paket", label: "Antivirus + password manager" },
      { value: "0", label: "Akun cloud yang diperlukan" },
    ],
  },
  featuresSection: {
    eyebrow: "Fitur",
    heading: "Semua yang dibutuhkan untuk proteksi harian",
    subtitle:
      "Dari pemindaian cepat hingga monitoring real-time, EOS dirancang agar tetap ringan dan mudah dipakai tim non-teknis.",
    cta: "Jelajahi semua fitur",
  },
  featureGrid: [
    {
      title: "Full Scan",
      description: "Memindai seluruh drive dan partisi yang terdeteksi di sistem secara menyeluruh.",
      icon: "scan",
    },
    {
      title: "Quick Scan",
      description: "Cek cepat folder kritis: Downloads, Desktop, Documents, dan Temp.",
      icon: "bolt",
    },
    {
      title: "Custom Scan (Tree View)",
      description: "Pilih drive atau folder lewat tree view dengan checkbox, sampai sub-directory terdalam.",
      icon: "tree",
    },
    {
      title: "Background Scan",
      description: "Pemindaian tetap berjalan saat berpindah halaman. Progress live dan tombol Stop tersedia.",
      icon: "layers",
    },
    {
      title: "Signature Detection",
      description: "Deteksi malware lewat hash MD5 (+ SHA256) terhadap database signature malsign.",
      icon: "fingerprint",
    },
    {
      title: "YARA Detection",
      description: "Aturan YARA yang dapat diperbarui untuk mendeteksi pola malware spesifik.",
      icon: "code",
    },
    {
      title: "Heuristic PE Analysis",
      description: "Analisis statis file PE: import mencurigakan, section packer, entropi tinggi, entry point anomali.",
      icon: "cpu",
    },
    {
      title: "Archive Scanning",
      description: "Memindai isi arsip ZIP/TAR (jar, apk, docx, xlsx, pptx) dengan proteksi anti zip-bomb.",
      icon: "archive",
    },
    {
      title: "Real-Time Monitoring",
      description: "Pantau folder terpilih dan otomatis memindai file baru atau berubah secara real-time.",
      icon: "radar",
    },
    {
      title: "Quarantine",
      description: "File berbahaya dipindah ke karantina terisolasi — bisa di-restore atau dihapus permanen.",
      icon: "shield",
    },
    {
      title: "Password Manager",
      description: "Simpan kredensial dengan enkripsi Fernet (AES-128-CBC) dan key store yang aman.",
      icon: "key",
    },
    {
      title: "Scan History & Logging",
      description: "Riwayat pemindaian tersimpan di SQLite plus log harian untuk audit lokal.",
      icon: "history",
    },
  ],
  howItWorks: {
    eyebrow: "Cara kerja",
    heading: "Tiga lapis deteksi, satu alur yang jelas",
    subtitle:
      "Setiap file melewati serangkaian pemeriksaan. Jika satu lapis menandai ancaman, file langsung dikarantina.",
    steps: [
      {
        title: "1 · Kumpulkan & hash",
        description:
          "File dikumpulkan dengan menghormati exclusion, ekstensi, dan batas ukuran, lalu di-hash MD5 + SHA256 secara paralel.",
      },
      {
        title: "2 · Deteksi berlapis",
        description:
          "Signature lookup, pemindaian YARA, heuristic PE, dan pembongkaran arsip berjalan berurutan untuk setiap file.",
      },
      {
        title: "3 · Karantina & laporkan",
        description:
          "File mencurigakan dipindah ke karantina, dicatat di riwayat, dan dilaporkan lewat progress live.",
      },
    ],
  },
  positioning: {
    eyebrow: "Positioning",
    heading: "Bukan menantang raksasa global — menang di kedekatan & kepatuhan",
    body: "EOS tidak bersaing head-to-head dengan vendor global yang punya ratusan juta signature dan cloud streaming. EOS menang untuk segmen yang kurang terlayani: bisnis kecil dan instansi yang butuh proteksi lokal, sederhana, dan patuh regulasi.",
    points: [
      {
        title: "Offline-first / on-premise",
        description: "Tidak mengirim data ke cloud pihak ketiga — cocok untuk organisasi yang wajib menjaga data tetap lokal (patuh UU PDP).",
      },
      {
        title: "Ringan & satu paket",
        description: "Proteksi malware + password manager terenkripsi dalam satu aplikasi, menggantikan 2–3 tool terpisah.",
      },
      {
        title: "Harga & support lokal",
        description: "Biaya per-device terjangkau dengan dukungan berbahasa Indonesia.",
      },
      {
        title: "Custom scan yang fleksibel",
        description: "Pemilihan drive/folder lewat tree view hingga sub-directory terdalam.",
      },
    ],
  },
  audience: {
    eyebrow: "Target pasar",
    heading: "Siapa yang paling terbantu dengan EOS",
    items: [
      {
        title: "UMKM & kantor kecil (10–100 PC)",
        description: "Butuh deployment mudah, dashboard lokal, laporan sederhana, dan harga per-device rendah.",
      },
      {
        title: "Instansi wajib on-premise",
        description: "Pemda, klinik, koperasi, sekolah, dan BUMN kecil yang datanya tidak boleh keluar ke cloud.",
      },
      {
        title: "Sektor terregulasi",
        description: "Organisasi dengan kepatuhan UU PDP yang membutuhkan audit lokal tanpa transfer data pihak ketiga.",
      },
      {
        title: "Edukasi & komunitas",
        description: "Versi gratis untuk sekolah dan kampus sebagai jembatan menuju versi bisnis.",
      },
    ],
  },
  cta: {
    heading: "Siap melindungi perangkat tanpa mengorbankan privasi?",
    subtitle:
      "Unduh EOS Antivirus untuk Windows 10/11 dan mulai pemindaian pertama dalam beberapa menit. Tanpa akun, tanpa cloud.",
    button: "Unduh untuk Windows",
    secondary: "Baca dokumentasi",
  },
  footer: {
    tagline:
      "Antivirus lokal untuk bisnis kecil Indonesia — ringan, offline-first, patuh UU PDP, harga dan support lokal.",
    product: "Produk",
    resources: "Sumber daya",
    company: "Perusahaan",
    legal: "Legal",
    rights: "Hak cipta dilindungi.",
    builtNote: "Dibangun dengan arsitektur hexagonal, Python & Tkinter.",
    privacy: "Kebijakan Privasi",
    terms: "Syarat & Ketentuan",
    license: "Lisensi",
  },
  pages: {
    features: {
      title: "Fitur",
      subtitle:
        "Proteksi berlapis yang ringan, transparan, dan dirancang untuk tim non-teknis di organisasi kecil.",
    },
    pricing: {
      title: "Harga",
      subtitle: "Harga sederhana per perangkat. Tanpa biaya tersembunyi, tanpa paksaan cloud.",
    },
    download: {
      title: "Unduh EOS Antivirus",
      subtitle:
        "Versi 1.0.0 untuk Windows 10/11 (64-bit). Tanpa Python, tanpa akun, data tetap di perangkat Anda.",
      requirementsHeading: "Kebutuhan sistem",
      requirements: [
        "Windows 10 / 11 (64-bit)",
        "RAM minimal 4 GB (disarankan 8 GB)",
        "Ruang disk ± 100 MB untuk aplikasi",
        "Tidak memerlukan Python atau akun cloud",
      ],
      stepsHeading: "Langkah instalasi",
      steps: [
        "Unduh installer melalui tombol di atas.",
        "Jalankan file setup yang telah diunduh.",
        "Setujui lisensi dan ikuti wizard instalasi.",
        "Buka EOS Antivirus dan jalankan pemindaian pertama.",
      ],
      checksumNote:
        "Selalu unduh dari sumber resmi. Verifikasi checksum dan jangan menjalankan installer dari sumber yang tidak dikenal.",
    },
    docs: {
      title: "Dokumentasi",
      subtitle: "Panduan instalasi, pemindaian, import signature, dan catatan build.",
    },
    about: {
      title: "Tentang EOS",
      subtitle:
        "EOS dibangun untuk organisasi yang butuh proteksi jujur, ringan, dan tetap di tangan mereka sendiri.",
      body: [
        "EOS Antivirus lahir dari kebutuhan nyata bisnis kecil dan instansi di Indonesia: proteksi malware yang bisa diandalkan tanpa harus bergantung pada cloud pihak ketiga, biaya per-device yang wajar, dan dukungan berbahasa Indonesia.",
        "Aplikasi dibangun dengan Python dan Tkinter menggunakan arsitektur hexagonal (Ports & Adapters), sehingga logika domain tetap murni dan mudah diuji. Deteksi menggabungkan signature hash, YARA rules, heuristic PE, dan pembongkaran arsip yang aman.",
        "Kami percaya proteksi keamanan dan privasi data harus berjalan beriringan. Itulah sebabnya EOS offline-first: data audit dan kredensial tetap berada di perangkat Anda.",
      ],
      valuesHeading: "Prinsip kami",
      values: [
        { title: "Privasi lebih dulu", description: "Offline-first; tidak ada data yang dikirim ke cloud pihak ketiga." },
        { title: "Sederhana & ringan", description: "Dirancang agar tim non-teknis bisa langsung memakainya." },
        { title: "Kepatuhan lokal", description: "Mendukung kebutuhan audit dan kepatuhan UU PDP." },
        { title: "Jujur soal batasan", description: "Kami jelaskan apa yang bisa dan belum bisa dilakukan EOS." },
      ],
    },
    contact: {
      title: "Hubungi kami",
      subtitle: "Punya pertanyaan soal lisensi, deployment, atau dukungan? Tim kami siap membantu.",
      formHeading: "Kirim pesan",
      fields: {
        name: "Nama",
        email: "Email",
        company: "Instansi / Perusahaan",
        message: "Pesan",
        submit: "Kirim pesan",
      },
      placeholders: {
        name: "Nama lengkap Anda",
        email: "nama@instansi.co.id",
        company: "Nama instansi (opsional)",
        message: "Ceritakan kebutuhan Anda…",
      },
      note: "Formulir ini hanya demonstrasi pada situs statis. Untuk respons cepat, email kami langsung.",
      emailLabel: "Email",
      salesLabel: "Penjualan & lisensi",
      supportLabel: "Dukungan teknis",
    },
    notFound: {
      title: "Halaman tidak ditemukan",
      subtitle: "Halaman yang Anda cari mungkin telah dipindahkan atau tidak pernah ada.",
    },
  },
  pricing: {
    footnote: "Harga final dan paket resmi akan diumumkan. Hubungi kami untuk penawaran instansi.",
    plans: [
      {
        name: "Komunitas",
        price: "Gratis",
        period: "selamanya",
        description: "Untuk pelajar, sekolah, dan penggunaan pribadi.",
        features: [
          "Full, Quick & Custom Scan",
          "Deteksi signature + YARA + heuristic PE",
          "Real-time monitoring",
          "Quarantine & scan history",
        ],
        cta: "Unduh gratis",
        highlighted: false,
      },
      {
        name: "Bisnis",
        price: "Hubungi kami",
        period: "per perangkat",
        description: "Untuk UMKM dan kantor kecil yang butuh dukungan.",
        features: [
          "Semua fitur Komunitas",
          "Password manager terenkripsi",
          "Dashboard & laporan audit lokal",
          "Dukungan berbahasa Indonesia",
        ],
        cta: "Minta penawaran",
        highlighted: true,
      },
      {
        name: "Instansi",
        price: "Kustom",
        period: "skala deployment",
        description: "Untuk instansi wajib on-premise dan sektor terregulasi.",
        features: [
          "Semua fitur Bisnis",
          "Deployment on-premise",
          "Pendampingan kepatuhan UU PDP",
          "SLA & dukungan prioritas",
        ],
        cta: "Hubungi kami",
        highlighted: false,
      },
    ],
  },
  docs: {
    sidebar: {
      gettingStarted: "Memulai",
      install: "Instalasi",
      scanning: "Pemindaian",
      signatures: "Signature & YARA",
      build: "Build & Distribusi",
      faq: "FAQ",
    },
    install: {
      title: "Instalasi",
      body: "Unduh installer Windows, jalankan wizard, setujui lisensi, lalu buka EOS Antivirus. Pada run pertama, aplikasi otomatis membuat folder karantina, log, dan key enkripsi lokal. Tidak diperlukan Python atau akun cloud.",
    },
    scanning: {
      title: "Menjalankan pemindaian",
      body: "Pilih Full Scan untuk seluruh drive, Quick Scan untuk folder kritis, atau Custom Scan untuk memilih folder lewat tree view. Pemindaian tetap berjalan di background saat Anda berpindah halaman; progress live dan tombol Stop ada di halaman Active Scan.",
    },
    signatures: {
      title: "Signature, YARA & heuristic",
      body: "EOS menggabungkan tiga lapis deteksi: hash MD5/SHA256 terhadap database signature, YARA rules untuk pola spesifik, dan heuristic PE untuk file yang mencurigakan. Arsip ZIP/TAR ikut dipindai dengan proteksi anti zip-bomb.",
    },
    build: {
      title: "Build & distribusi",
      body: "Aplikasi dibangun dengan PyInstaller menjadi satu executable, lalu dibungkus installer Inno Setup. Varian ini untuk versi desktop; signature masih diimpor manual dan pembaruan otomatis ada di roadmap.",
    },
    faq: [
      {
        q: "Apakah EOS mengirim data saya ke cloud?",
        a: "Tidak. EOS offline-first dan tidak mengirim data ke cloud pihak ketiga. Semua data audit dan kredensial tetap di perangkat Anda.",
      },
      {
        q: "Apakah saya perlu akun untuk memakainya?",
        a: "Tidak. Cukup unduh, instal, dan jalankan. Tidak ada registrasi akun cloud.",
      },
      {
        q: "Sistem operasi apa yang didukung?",
        a: "Windows 10 dan 11 (64-bit). Build installer saat ini ditujukan untuk Windows.",
      },
      {
        q: "Bagaimana dengan pembaruan signature?",
        a: "Saat ini signature diimpor manual. Pembaruan otomatis signature dan YARA rules ada di roadmap.",
      },
    ],
  },
};

export default id;
export type Dict = typeof id;
