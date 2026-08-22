import type { Dictionary } from "../types";

export const id: Dictionary = {
  lang: "id",
  meta: {
    title: "Lucia Jesy Music School — Kursus Musik Online & Home Visit",
    description:
      "Les privat piano, vokal, flute, gitar, biola, dan produksi musik bersama guru bersertifikat internasional. Persiapan ujian ABRSM, Rockschool & AMEB — online 24 jam ke seluruh dunia dan home visit di Jakarta, Bandung & Surabaya.",
    siteName: "Lucia Jesy Music School",
  },
  pages: {
    home: {
      title: "Beranda",
      description:
        "Kursus musik privat online 24 jam ke seluruh dunia, dan home visit di Jakarta, Bandung & Surabaya.",
    },
    programs: {
      title: "Program",
      description:
        "Jelajahi program privat 1-on-1 kami — vokal, piano, flute, gitar, biola, dan produksi musik.",
    },
    teachers: {
      title: "Guru",
      description:
        "Kenali guru musik kami yang bergelar dan bersertifikat internasional.",
    },
    pricing: {
      title: "Harga",
      description:
        "Paket bulanan yang transparan dalam USD dan IDR — les online dan home visit.",
    },
    about: {
      title: "Tentang",
      description: "Cerita dan misi di balik Lucia Jesy Music School.",
    },
    faq: {
      title: "FAQ",
      description: "Jawaban seputar biaya les, pembayaran, lokasi, dan guru kami.",
    },
    contact: {
      title: "Kontak",
      description: "Hubungi kami via WhatsApp, email, atau Instagram.",
    },
  },
  nav: {
    links: [
      { label: "Program", href: "/programs" },
      { label: "Guru", href: "/teachers" },
      { label: "Harga", href: "/pricing" },
      { label: "Tentang", href: "/about" },
      { label: "FAQ", href: "/faq" },
      { label: "Kontak", href: "/contact" },
    ],
    cta: "Mulai Trial Gratis",
    trialHref: "https://forms.gle/CtewjfMDRtoFypnQ6",
    whatsappHref: "https://wa.me/6281387222268",
  },
  common: {
    homeVisitCities: "Jakarta · Bandung · Surabaya",
    whatsapp: "+62 813-8722-2268",
    email: "LJ.musicschool@gmail.com",
    instagram: "@luciajesymusicschool",
    viewAll: "Lihat semua",
  },
  hero: {
    eyebrow: "Sekolah Musik Online & Home Visit",
    title: "Kursus musik,",
    accent: "diajarkan dengan indah",
    tail: "— di mana pun Anda berada.",
    subtitle:
      "Les privat 1-on-1 bersama guru bersertifikat internasional. Live online 24 jam ke seluruh dunia — atau datang langsung ke rumah Anda di Jakarta, Bandung & Surabaya.",
    ctaPrimary: "Mulai Trial Gratis",
    ctaSecondary: "Chat di WhatsApp",
    captionName: "Ms Jesy",
    captionRole: "Pendiri · Vokal & Piano",
    badge1: "Les tersedia sepanjang hari",
    badge2: "ABRSM · Rockschool · AMEB",
    stats: [
      { value: "06", label: "Instrumen & program" },
      { value: "11", label: "Guru bersertifikat" },
      { value: "24j", label: "Les online" },
      { value: "03", label: "Kota home visit" },
    ],
  },
  marquee: [
    "Vokal",
    "Piano",
    "Flute",
    "Gitar",
    "Biola",
    "Produksi Musik",
    "ABRSM",
    "Rockschool",
    "AMEB",
  ],
  trust: {
    title: "Murid dari berbagai negara",
    line: "Indonesia · Amerika Serikat · Inggris · Prancis · Jepang · Australia · Jerman · Taiwan — dan terus bertambah.",
  },
  programs: {
    eyebrow: "Program kami",
    title: "Satu guru.",
    accent: "Satu instrumen. Satu Anda.",
    lede:
      "Privat, live, dan personal — tidak pernah direkam. Pilih instrumen Anda dan mulai dengan trial gratis.",
    cta: "Jelajahi semua program",
    items: [
      {
        slug: "vocal",
        name: "Vokal",
        tagline: "Suara yang sepenuhnya milik Anda",
        desc: "Bangun napas, nada, dan kepercayaan diri lintas gaya — dari pemanasan pertama hingga repertoar yang utuh dan matang.",
        image: "prog-vocal.jpg",
        points: [
          "Kontrol napas & teknik yang sehat",
          "Repertoar klasik, pop & jazz",
          "Percaya diri di panggung & rekaman",
        ],
      },
      {
        slug: "piano",
        name: "Piano",
        tagline: "Dari tangga nada pertama hingga konserto",
        desc: "Jalur belajar terstruktur per grade yang mengubah kedisiplinan menjadi kebebasan bermusik.",
        image: "prog-piano.jpg",
        points: [
          "Gaya klasik dan modern",
          "Jalur berjenjang ABRSM & Rockschool",
          "Teori terjalin dalam setiap sesi",
        ],
      },
      {
        slug: "flute",
        name: "Flute",
        tagline: "Hidupkan setiap frasa dengan napas",
        desc: "Kembangkan nada yang hangat dan presisi serta musikalitas untuk membentuk melodi apa pun.",
        image: "prog-flute.jpg",
        points: [
          "Embouchure & teknik napas",
          "Nada, intonasi & artikulasi",
          "Repertoar solo dan ansambel",
        ],
      },
      {
        slug: "guitar",
        name: "Gitar",
        tagline: "Ritme, melodi — dan segalanya",
        desc: "Dari kunci pertama hingga fingerstyle yang lancar, lead line, dan improvisasi yang percaya diri.",
        image: "prog-guitar.jpg",
        points: [
          "Kunci, ritme & fingerstyle",
          "Lead line dan improvisasi",
          "Akustik dan elektrik",
        ],
      },
      {
        slug: "violin",
        name: "Biola",
        tagline: "Presisi, gairah, dan keanggunan",
        desc: "Bowing, intonasi, dan ekspresi yang halus — dibangun perlahan, lalu dimainkan dengan indah.",
        image: "prog-violin.jpg",
        points: [
          "Postur & dasar bowing",
          "Intonasi & pelatihan telinga",
          "Karya solo dan ansambel",
        ],
      },
      {
        slug: "music-production",
        name: "Produksi Musik",
        tagline: "Ubah ide menjadi lagu yang selesai",
        desc: "Belajar mengomposisi, mengaransemen, dan memproduksi musik Anda sendiri dari perangkat Anda.",
        image: "prog-musicprod.jpg",
        points: [
          "Komposisi & aransemen",
          "Dasar rekaman & mixing",
          "Produksi lagu yang siap rilis",
        ],
      },
    ],
    includedTitle: "Setiap program mencakup",
    included: [
      "Persiapan ujian ABRSM, Rockschool & AMEB",
      "Ujian internal & pemantauan progres",
      "Konser online",
      "Apresiasi Student of the Month",
      "Video progres mingguan",
      "Festival & kompetisi",
      "Pertemuan orang tua–guru secara online",
    ],
  },
  teachers: {
    eyebrow: "Kenali tim kami",
    title: "Guru yang",
    accent: "menginspirasi",
    lede:
      "Bergelar dan bersertifikat internasional — sabar, fleksibel, dan serius terhadap perkembangan Anda.",
    items: [
      {
        name: "Ms Jesy",
        role: "Pendiri · Vokal & Piano",
        note: "ABRSM Grade 8",
        image: "hero-jesy.png",
        featured: true,
      },
      {
        name: "Mr Matius",
        role: "Flute",
        note: "Pendidikan musik",
        image: "teacher-matius.png",
        featured: true,
      },
      {
        name: "Ms Paty",
        role: "Vokal Jazz",
        note: "Jazz & ekspresi",
        image: "teacher-paty.png",
        featured: true,
      },
      {
        name: "Ms Ningrum",
        role: "Piano Klasik & Viola",
        note: "Piano & biola",
        image: "teacher-ningrum.png",
        featured: true,
      },
      { name: "Ms Grace", role: "Vokal", image: "teacher-grace.png" },
      { name: "Mr Bagas", role: "Vokal", image: "teacher-bagas.png" },
      { name: "Ms Ifa", role: "Piano & Vokal", image: "teacher-ifa.png" },
      { name: "Mr Giri", role: "Gitar", image: "teacher-giri.png" },
      { name: "Ms Mitzy", role: "Vokal & Piano", image: "teacher-mitzy.png" },
      { name: "Ms Tika", role: "Biola", image: "teacher-tika.png" },
      { name: "Ms Vina", role: "Vokal", image: "teacher-vina.png" },
    ],
  },
  pricing: {
    eyebrow: "Biaya les",
    title: "Harga yang",
    accent: "transparan",
    lede:
      "Setiap paket dibayar di muka untuk satu bulan — empat sesi live, dijadwalkan mengikuti ritme Anda.",
    tabs: [
      { id: "intl", label: "Internasional · USD" },
      { id: "idr", label: "Indonesia · IDR" },
    ],
    intl: {
      plans: [
        {
          tier: "Basic — Grade 4",
          teacher: "Guru Senior Associate",
          cur: "$",
          amount: "35",
          per: "30 menit × 4",
          items: ["Piano", "Vokal", "Gitar", "Biola", "Flute"],
        },
        {
          tier: "Grade 5 — Grade 8",
          teacher: "Guru Senior Associate",
          cur: "$",
          amount: "45",
          per: "40 menit × 4",
          items: ["Piano", "Vokal", "Gitar", "Biola", "Flute"],
          featured: true,
        },
        {
          tier: "Semua Grade",
          teacher: "Dengan Ms Jesy — pemilik",
          cur: "$",
          amount: "45",
          per: "30 menit × 4",
          items: ["Piano", "Vokal"],
        },
      ],
      homeVisit: {
        tier: "Home Visit",
        teacher: "Diajarkan dalam bahasa Inggris",
        cur: "$",
        amount: "62",
        per: "30 menit × 4",
        items: ["Piano", "Vokal"],
      },
    },
    idr: {
      plans: [
        {
          tier: "Basic",
          teacher: "Guru Associate Terpilih",
          cur: "Rp",
          amount: "350",
          suffix: "K",
          per: "30 menit × 4",
          items: ["Piano / Keyboard", "Vokal", "Gratis kelas teori"],
        },
        {
          tier: "Basic · Senior",
          teacher: "Guru Senior Associate",
          cur: "Rp",
          amount: "500",
          suffix: "K",
          per: "30 menit × 4",
          items: [
            "Produksi Musik",
            "Piano / Keyboard",
            "Vokal",
            "Gitar",
            "Biola",
            "Flute",
            "Gratis kelas teori",
          ],
          featured: true,
        },
        {
          tier: "Semua Grade & Usia",
          teacher: "Dengan Ms Jesy — pemilik",
          cur: "Rp",
          amount: "750",
          suffix: "K",
          per: "30 menit × 4",
          items: ["Piano", "Vokal", "Gratis kelas teori"],
        },
      ],
      homeVisit: {
        tier: "Home Visit",
        teacher: "Jakarta · Bandung · Surabaya",
        cur: "Rp",
        amount: "1.000",
        suffix: "K",
        per: "per bulan",
        items: ["Piano", "Vokal", "Dengan Guru Senior"],
      },
    },
    otherFeesLabel: "Biaya lainnya",
    otherFees: [
      { label: "Pendaftaran", value: "Rp200.000 · $15" },
      { label: "E-book + MP3", value: "Tergantung kurikulum & grade" },
    ],
    note: "Semua pembayaran dilakukan di muka untuk periode 1 bulan — 4 sesi per bulan.",
    paymentNote: "Internasional via PayPal · Indonesia via transfer BCA.",
  },
  how: {
    eyebrow: "Mulai sekarang",
    title: "Mulai dalam",
    accent: "tiga langkah",
    steps: [
      {
        title: "Mulai trial gratis",
        text: "Klik “Mulai Trial Gratis” — atau chat kami via WhatsApp / email.",
      },
      {
        title: "Jadwalkan sesi Anda",
        text: "Atur waktu dengan admin kami, lalu selesaikan trial sesuai jadwal.",
      },
      {
        title: "Lanjutkan bermusik",
        text: "Setelah trial, jadwalkan les rutin Anda bersama admin kami.",
      },
    ],
  },
  testimonials: {
    eyebrow: "Testimoni",
    title: "Disayangi siswa",
    accent: "& orang tua",
    lede: "Kata-kata tulus dari keluarga yang belajar bersama kami.",
    items: [
      {
        quote:
          "Kami sangat berterima kasih kepada tim tutor LJ yang profesional dan fleksibel, dengan sabar menyesuaikan jadwal Neta yang sulit ditebak. Terus berkarya, LJ — sekolah musik online terbaik yang pernah saya ikuti sejauh ini.",
        name: "Mama Neta",
        place: "Depok",
      },
      {
        quote:
          "Runa (kelas 6 SD) mengikuti les vokal online bersama LJ dan Ms. Joi untuk persiapan kompetisi. Terima kasih, LJ! Lesnya sangat membantu.",
        name: "Mama Runa",
        place: "Kendari, Sulawesi Tenggara",
      },
      {
        quote:
          "Terima kasih, Ms. Jesy, sudah mengajar saya sepenuh hati. Terima kasih sudah membantu lagu favorit saya — akhirnya saya berhasil, dan tidak lagi merasa kehabisan napas saat bernyanyi.",
        name: "Cindy Chai",
        place: "Medan",
      },
    ],
  },
  faq: {
    eyebrow: "Pertanyaan",
    title: "Pertanyaan,",
    accent: "dijawab jujur",
    lede:
      "Tidak menemukan jawaban? Tim kami siap membantu — WhatsApp, email, atau Instagram.",
    items: [
      {
        q: "Berapa biaya lesnya?",
        a: [
          "Daftar biaya lengkap tersedia di halaman Harga — paket internasional dalam USD dan paket Indonesia dalam IDR, termasuk tarif home visit.",
        ],
      },
      {
        q: "Bagaimana cara membayar?",
        a: [
          "Pembayaran dilakukan sebelum trial, antara tanggal 26 hingga tepat sebelum sesi pertama setiap bulan.",
          "BCA — Lucia Jesy Dewinda · 4371286491",
          "PayPal (luar Indonesia) — Lucia Jesy Dewinda @jesydewinda / jesydewinda@gmail.com",
          "Ingin metode lain? Hubungi kami dan kami akan bantu.",
        ],
      },
      {
        q: "Di mana lokasi Anda?",
        a: [
          "Kami menawarkan les online (ke seluruh dunia) dan home visit di Bandung, Jakarta, dan Surabaya, Indonesia.",
        ],
      },
      {
        q: "Siapa guru-guru Anda?",
        a: [
          "Guru LJ bergelar sarjana musik atau bersertifikat internasional dari ABRSM dan Rockschool.",
          "Tertarik menjadi guru LJ? Kirim pertanyaan ke LJ.musicschool@gmail.com.",
        ],
      },
      {
        q: "Apakah menerima pemula dan semua usia?",
        a: [
          "Ya — paket kami tersedia dari Basic hingga Grade 8, dengan opsi “Semua Grade & Usia” yang diajar langsung oleh pemilik kami, Ms Jesy.",
        ],
      },
    ],
  },
  about: {
    eyebrow: "Tentang kami",
    title: "Sekolah musik",
    accent: "dengan hati",
    lede:
      "Tim musisi yang percaya bahwa mengajar yang hebat itu personal — tidak pernah seragam untuk semua orang.",
    founderEyebrow: "Pendiri",
    founderName: "Ms Jesy",
    founderRole: "Spesialis vokal & piano · mengajar sejak 2014",
    founderBio: [
      "Jesy mulai bermain piano di usia empat tahun dan telah lebih dari satu dekade membentuk suara serta pianis dari berbagai usia.",
      "Ia memegang Grade 8 ABRSM Classical Piano, Grade 5 ABRSM Classical Singing (distinction) dan Theory (distinction), dan saat ini menempuh ABRSM Diploma in Music Performance.",
      "Ia mendorong setiap murid mengikuti ujian internasional, festival, dan kompetisi — dan lebih dari itu, jatuh cinta pada bermusik.",
    ],
    credentials: [
      { value: "Usia 4", label: "Bermain piano sejak" },
      { value: "2014", label: "Mengajar sejak" },
      { value: "Grade 8", label: "ABRSM" },
    ],
    missionTitle: "Misi kami",
    missionBody:
      "Menghadirkan pendidikan musik kelas dunia yang personal, fleksibel, dan menyenangkan — di mana pun Anda berada.",
    valuesTitle: "Yang menggerakkan kami",
    values: [
      {
        title: "Bersertifikat & tulus",
        text: "Setiap guru bergelar musik atau bersertifikat internasional — dan mengajar dengan sabar serta sepenuh hati.",
      },
      {
        title: "Musisi seutuhnya",
        text: "Teknik, teori, kepercayaan diri panggung, dan karakter — tumbuh bersama, bukan sekadar instrumen.",
      },
      {
        title: "Progres yang terlihat",
        text: "Video progres mingguan, ujian, dan konser online menjaga keluarga selalu terlibat di setiap langkah.",
      },
    ],
  },
  contact: {
    eyebrow: "Kontak",
    title: "Sapa kami",
    accent: "— kami cepat merespons",
    lede:
      "Ada pertanyaan, ingin jadwal trial, atau bantuan memilih paket? Hubungi kami lewat cara apa pun.",
    form: {
      name: "Nama Anda",
      email: "Alamat email",
      subject: "Anda ingin belajar apa?",
      message: "Pesan Anda",
      submit: "Kirim via WhatsApp",
      hint: "Mengirim akan membuka WhatsApp dengan pesan yang sudah terisi — tanpa perlu akun.",
    },
    infoTitle: "Kontak langsung",
    links: [
      { label: "WhatsApp", value: "+62 813-8722-2268" },
      { label: "Email", value: "LJ.musicschool@gmail.com" },
      { label: "Instagram", value: "@luciajesymusicschool" },
      { label: "Home visit", value: "Jakarta · Bandung · Surabaya" },
    ],
  },
  cta: {
    title: "Siap memulai perjalanan",
    accent: "musik Anda?",
    sub: "Pesan trial gratis hari ini — online dari mana pun di dunia, atau di rumah Anda di Jakarta, Bandung & Surabaya.",
    primary: "Mulai Trial Gratis",
    secondary: "WhatsApp kami",
  },
  footer: {
    tagline:
      "Kursus musik privat — online ke seluruh dunia, dan home visit di Jakarta, Bandung & Surabaya.",
    explore: "Jelajahi",
    contactLabel: "Kontak",
    hours: "Jam les",
    hoursText: "Les online — 24 jam, seluruh dunia. Sesi sesuai janji.",
    language: "Bahasa",
    rights: "Seluruh hak dilindungi.",
  },
};