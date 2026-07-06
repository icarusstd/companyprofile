// ============================================================
// FILE KONFIGURASI UTAMA ICARUS STUDIO
// ============================================================
// Edit file ini untuk mengubah SEMUA konten website.
// Tidak perlu menyentuh file komponen lainnya.
// ============================================================

export type Lang = "id" | "en";
export type Bilingual<T = string> = { id: T; en: T };

export const siteConfig = {
  // ---- INFO STUDIO ----
  name: "Icarus Studio",
  tagline: {
    id: "Terbang Lebih Tinggi Bersama Kami",
    en: "Fly Higher With Us",
  } as Bilingual,
  description: {
    id: "Kami adalah agensi kreatif digital yang membantu brand Anda terbang lebih tinggi melalui desain yang kuat dan strategi visual yang tajam.",
    en: "We are a creative digital agency that helps your brand soar higher through powerful design and sharp visual strategies.",
  } as Bilingual,
  heroSubtitle: {
    id: "Desain branding & visual yang membuat bisnis Anda tampil percaya diri dan profesional di era digital.",
    en: "Branding & visual design that makes your business look confident and professional in the digital era.",
  } as Bilingual,

  // ---- KONTAK ----
  whatsapp: "6282136785672",
  email: "icaruscreativedigital@gmail.com",
  phone: "+62 821 3678 5672",
  address: {
    id: "Jakarta, Indonesia",
    en: "Jakarta, Indonesia",
  } as Bilingual,

  // ---- NAVIGASI ----
  nav: {
    home: { id: "Beranda", en: "Home" } as Bilingual,
    services: { id: "Layanan", en: "Services" } as Bilingual,
    orderFlow: { id: "Alur Pemesanan", en: "Order Flow" } as Bilingual,
    portfolio: { id: "Portofolio", en: "Portfolio" } as Bilingual,
    pricing: { id: "Harga", en: "Pricing" } as Bilingual,
    testimonials: { id: "Testimoni", en: "Testimonials" } as Bilingual,
    about: { id: "Tentang Kami", en: "About Us" } as Bilingual,
    contact: { id: "Kontak", en: "Contact" } as Bilingual,
    ctaButton: { id: "Mulai Proyek", en: "Start a Project" } as Bilingual,
  },

  // ---- TESTIMONI ----
  testimonialsSection: {
    title: { id: "Testimoni Klien", en: "Client Testimonials" } as Bilingual,
    subtitle: {
      id: "Apa yang klien kami katakan tentang pengalaman bekerja bersama Icarus Studio.",
      en: "What our clients say about their experience working with Icarus Studio.",
    } as Bilingual,
  },
  testimonials: [
    {
      id: 1,
      name: "Rina Kusuma",
      role: { id: "Pemilik Kopi Tuku", en: "Owner of Kopi Tuku" } as Bilingual,
      avatar: "RK",
      rating: 5,
      content: {
        id: "Icarus Studio benar-benar memahami visi brand kami. Logo dan identitas visual yang mereka buat langsung mencerminkan jiwa kedai kopi kami — hangat, lokal, dan berkarakter. Hasilnya melebihi ekspektasi!",
        en: "Icarus Studio truly understood our brand vision. The logo and visual identity they created perfectly reflects the soul of our coffee shop — warm, local, and full of character. The results exceeded our expectations!",
      } as Bilingual,
      service: { id: "Branding & Logo Design", en: "Branding & Logo Design" } as Bilingual,
      color: "#6FC3EE",
    },
    {
      id: 2,
      name: "Andika Pratama",
      role: { id: "Marketing Manager, The Phoenix Hotel", en: "Marketing Manager, The Phoenix Hotel" } as Bilingual,
      avatar: "AP",
      rating: 5,
      content: {
        id: "Desain material pemasaran dari Icarus Studio sangat profesional dan konsisten dengan standar hotel bintang lima kami. Tim mereka responsif, kreatif, dan selalu tepat waktu dalam setiap revisi.",
        en: "The marketing material designs from Icarus Studio are very professional and consistent with our five-star hotel standards. Their team is responsive, creative, and always on time with every revision.",
      } as Bilingual,
      service: { id: "Creative Design", en: "Creative Design" } as Bilingual,
      color: "#A78BFA",
    },
    {
      id: 3,
      name: "dr. Sarah Natasha",
      role: { id: "Founder, Natasha Clinic", en: "Founder, Natasha Clinic" } as Bilingual,
      avatar: "SN",
      rating: 5,
      content: {
        id: "Brand identity klinik kami sekarang terlihat jauh lebih premium dan dipercaya. Banyak pasien baru yang bilang mereka tertarik karena tampilannya yang mewah dan profesional. Terima kasih Icarus Studio!",
        en: "Our clinic's brand identity now looks far more premium and trustworthy. Many new patients say they were attracted by the luxurious and professional appearance. Thank you Icarus Studio!",
      } as Bilingual,
      service: { id: "Brand Identity", en: "Brand Identity" } as Bilingual,
      color: "#34D399",
    },
    {
      id: 4,
      name: "Chef Bambang",
      role: { id: "Owner, Kayu Sutera Restaurant", en: "Owner, Kayu Sutera Restaurant" } as Bilingual,
      avatar: "CB",
      rating: 5,
      content: {
        id: "Website restoran kami kini tampil elegan dan mudah digunakan. Reservasi online meningkat drastis sejak website baru diluncurkan. Icarus Studio tahu cara menerjemahkan estetika restoran ke dalam dunia digital.",
        en: "Our restaurant website now looks elegant and easy to use. Online reservations increased dramatically since the new website launched. Icarus Studio knows how to translate restaurant aesthetics into the digital world.",
      } as Bilingual,
      service: { id: "Website Design & Development", en: "Website Design & Development" } as Bilingual,
      color: "#F59E0B",
    },
    {
      id: 5,
      name: "Budi Santoso",
      role: { id: "CEO, Troy Company", en: "CEO, Troy Company" } as Bilingual,
      avatar: "BS",
      rating: 5,
      content: {
        id: "Proses kerja Icarus Studio sangat terstruktur dan transparan. Dari diskusi awal hingga serah terima, semua berjalan lancar. Paket Branding & Website mereka benar-benar worth it untuk bisnis kami.",
        en: "Icarus Studio's work process is very structured and transparent. From initial discussion to handover, everything went smoothly. Their Branding & Website package is truly worth it for our business.",
      } as Bilingual,
      service: { id: "Branding & Website", en: "Branding & Website" } as Bilingual,
      color: "#6FC3EE",
    },
    {
      id: 6,
      name: "Mega Wulandari",
      role: { id: "Brand Manager, Startup Lokal", en: "Brand Manager, Local Startup" } as Bilingual,
      avatar: "MW",
      rating: 5,
      content: {
        id: "Kami startup baru yang butuh branding kuat dengan budget terbatas. Icarus Studio memberikan solusi yang tepat — desain profesional, komunikasi lancar, dan hasil yang kami banggakan ke investor.",
        en: "We're a new startup that needed strong branding on a limited budget. Icarus Studio provided the right solution — professional design, smooth communication, and results we're proud to show investors.",
      } as Bilingual,
      service: { id: "Branding", en: "Branding" } as Bilingual,
      color: "#A78BFA",
    },
  ],

  // ---- ALUR PEMESANAN ----
  orderFlowSection: {
    title: { id: "Alur Pemesanan", en: "Order Flow" } as Bilingual,
    subtitle: {
      id: "Proses kerja kami yang transparan dan terstruktur untuk hasil terbaik.",
      en: "Our transparent and structured work process for the best results.",
    } as Bilingual,
    tabs: [
      { key: "branding", label: { id: "Branding", en: "Branding" } as Bilingual },
      { key: "creative", label: { id: "Creative Design", en: "Creative Design" } as Bilingual },
      { key: "website", label: { id: "Website", en: "Website" } as Bilingual },
      { key: "branding-website", label: { id: "Branding & Website", en: "Branding & Website" } as Bilingual },
    ],
    flows: {
      branding: [
        {
          step: "01", tag: "STEP 01",
          title: { id: "Diskusi & Brief", en: "Discussion & Brief" } as Bilingual,
          desc: { id: "Memahami kebutuhan, visi, target audiens, dan nilai-nilai brand yang ingin dibangun.", en: "Understanding your needs, vision, target audience, and brand values to be built." } as Bilingual,
        },
        {
          step: "02", tag: "STEP 02",
          title: { id: "Pengumpulan Referensi", en: "Reference Gathering" } as Bilingual,
          desc: { id: "Mengumpulkan inspirasi visual, referensi brand, dan menyusun mood board kreatif.", en: "Collecting visual inspirations, brand references, and building a creative mood board." } as Bilingual,
        },
        {
          step: "03", tag: "STEP 03",
          title: { id: "Rincian Biaya", en: "Cost Estimation" } as Bilingual,
          desc: { id: "Estimasi biaya, waktu pengerjaan, serta konfirmasi dan pembayaran DP 50%.", en: "Cost estimation, timeline, and confirmation plus 50% down payment." } as Bilingual,
        },
        {
          step: "04", tag: "STEP 04",
          title: { id: "Proses Desain", en: "Design Process" } as Bilingual,
          desc: { id: "Pengerjaan logo, identitas visual, dan brand guidelines sesuai brief yang disepakati.", en: "Creating logo, visual identity, and brand guidelines based on the agreed brief." } as Bilingual,
        },
        {
          step: "05", tag: "STEP 05",
          title: { id: "Revisi", en: "Revision" } as Bilingual,
          desc: { id: "Klien melakukan review dan kami melakukan penyempurnaan, maksimal 3x revisi.", en: "Client reviews and we refine, with a maximum of 3 revision rounds." } as Bilingual,
        },
        {
          step: "06", tag: "FINAL",
          title: { id: "Pelunasan & Serah Terima", en: "Final Payment & Handover" } as Bilingual,
          desc: { id: "Pelunasan sisa biaya dan penyerahan seluruh file final beserta panduan penggunaan.", en: "Remaining payment and delivery of all final files with usage guidelines." } as Bilingual,
        },
      ],
      creative: [
        {
          step: "01", tag: "STEP 01",
          title: { id: "Diskusi & Brief", en: "Discussion & Brief" } as Bilingual,
          desc: { id: "Memahami kebutuhan desain, tujuan komunikasi, dan target audiens.", en: "Understanding design needs, communication goals, and target audience." } as Bilingual,
        },
        {
          step: "02", tag: "STEP 02",
          title: { id: "Konsep Kreatif", en: "Creative Concept" } as Bilingual,
          desc: { id: "Menyusun konsep visual, moodboard, dan arah desain yang akan dikerjakan.", en: "Building the visual concept, mood board, and design direction to pursue." } as Bilingual,
        },
        {
          step: "03", tag: "STEP 03",
          title: { id: "Rincian Biaya", en: "Cost Estimation" } as Bilingual,
          desc: { id: "Estimasi biaya, timeline pengerjaan, serta konfirmasi dan pembayaran DP 50%.", en: "Cost estimation, timeline, and confirmation plus 50% down payment." } as Bilingual,
        },
        {
          step: "04", tag: "STEP 04",
          title: { id: "Proses Desain", en: "Design Process" } as Bilingual,
          desc: { id: "Pengerjaan desain — social media, marketing material, atau packaging sesuai kebutuhan.", en: "Creating designs — social media, marketing material, or packaging as needed." } as Bilingual,
        },
        {
          step: "05", tag: "STEP 05",
          title: { id: "Revisi", en: "Revision" } as Bilingual,
          desc: { id: "Klien melakukan review dan kami melakukan penyempurnaan, maksimal 3x revisi.", en: "Client reviews and we refine, with a maximum of 3 revision rounds." } as Bilingual,
        },
        {
          step: "06", tag: "FINAL",
          title: { id: "Serah Terima File", en: "File Handover" } as Bilingual,
          desc: { id: "Pelunasan sisa biaya dan penyerahan seluruh file desain siap pakai.", en: "Final payment and delivery of all ready-to-use design files." } as Bilingual,
        },
      ],
      website: [
        {
          step: "01", tag: "STEP 01",
          title: { id: "Diskusi & Brief", en: "Discussion & Brief" } as Bilingual,
          desc: { id: "Memahami kebutuhan, tujuan, target audiens, serta konsep website yang akan dikembangkan.", en: "Understanding needs, goals, target audience, and the website concept to be developed." } as Bilingual,
        },
        {
          step: "02", tag: "STEP 02",
          title: { id: "Pengumpulan Aset", en: "Asset Gathering" } as Bilingual,
          desc: { id: "Klien mengirimkan seluruh materi: logo, foto, video, teks, dan identitas brand untuk kebutuhan isi website.", en: "Client submits all materials: logo, photos, videos, texts, and brand identity for the website." } as Bilingual,
        },
        {
          step: "03", tag: "STEP 03",
          title: { id: "Rincian Biaya / RAB", en: "Cost Breakdown / RAB" } as Bilingual,
          desc: { id: "Rincian pekerjaan, estimasi biaya, waktu pengerjaan serta konfirmasi dan pembayaran DP 50%.", en: "Work breakdown, cost estimation, timeline, and confirmation plus 50% down payment." } as Bilingual,
        },
        {
          step: "04", tag: "STEP 04",
          title: { id: "Pengerjaan", en: "Development" } as Bilingual,
          desc: { id: "Proses desain, pengembangan website, integrasi fitur, serta pengujian awal sesuai kesepakatan.", en: "Design process, website development, feature integration, and initial testing per agreement." } as Bilingual,
        },
        {
          step: "05", tag: "STEP 05",
          title: { id: "Revisi", en: "Revision" } as Bilingual,
          desc: { id: "Klien melakukan review, kemudian kami melakukan penyempurnaan — revisi maksimal 5x berdasarkan masukan.", en: "Client reviews, then we refine — maximum 5 revisions based on feedback." } as Bilingual,
        },
        {
          step: "06", tag: "STEP 06",
          title: { id: "Pelunasan", en: "Final Payment" } as Bilingual,
          desc: { id: "Pembayaran sisa biaya project setelah seluruh pekerjaan selesai dan telah mendapatkan persetujuan.", en: "Remaining project payment after all work is complete and approved." } as Bilingual,
        },
        {
          step: "07", tag: "FINAL",
          title: { id: "Publikasi & Serah Terima", en: "Publication & Handover" } as Bilingual,
          desc: { id: "Website dipublikasikan ke domain, seluruh akses dan file diserahkan kepada klien beserta panduan penggunaan.", en: "Website published to domain, all access and files handed over with a usage guide." } as Bilingual,
        },
        {
          step: "08", tag: "PASCA-PROJECT",
          title: { id: "Garansi & Support", en: "Warranty & Support" } as Bilingual,
          desc: { id: "Masa garansi serta dukungan teknis untuk membantu perbaikan bug, konsultasi, dan pendampingan setelah website aktif.", en: "Warranty period and technical support for bug fixes, consultation, and guidance after launch." } as Bilingual,
        },
      ],
      "branding-website": [
        {
          step: "01", tag: "STEP 01",
          title: { id: "Diskusi & Brief", en: "Discussion & Brief" } as Bilingual,
          desc: { id: "Memahami kebutuhan branding dan website secara menyeluruh — tujuan, audiens, dan identitas brand.", en: "Understanding branding and website needs holistically — goals, audience, and brand identity." } as Bilingual,
        },
        {
          step: "02", tag: "STEP 02",
          title: { id: "Pengumpulan Aset & Referensi", en: "Asset & Reference Gathering" } as Bilingual,
          desc: { id: "Mengumpulkan referensi visual brand, materi konten, foto, dan seluruh aset yang dibutuhkan.", en: "Collecting brand visual references, content materials, photos, and all required assets." } as Bilingual,
        },
        {
          step: "03", tag: "STEP 03",
          title: { id: "Rincian Biaya / RAB", en: "Cost Breakdown / RAB" } as Bilingual,
          desc: { id: "Estimasi biaya untuk branding dan website, timeline pengerjaan, serta pembayaran DP 50%.", en: "Cost estimation for branding and website, timeline, and 50% down payment." } as Bilingual,
        },
        {
          step: "04", tag: "STEP 04",
          title: { id: "Proses Branding", en: "Branding Process" } as Bilingual,
          desc: { id: "Pengerjaan logo, identitas visual, brand guidelines, dan seluruh elemen branding yang disepakati.", en: "Creating logo, visual identity, brand guidelines, and all agreed branding elements." } as Bilingual,
        },
        {
          step: "05", tag: "STEP 05",
          title: { id: "Proses Website", en: "Website Development" } as Bilingual,
          desc: { id: "Pengembangan website menggunakan aset branding yang telah selesai — desain, development, dan integrasi fitur.", en: "Website development using completed branding assets — design, development, and feature integration." } as Bilingual,
        },
        {
          step: "06", tag: "STEP 06",
          title: { id: "Revisi", en: "Revision" } as Bilingual,
          desc: { id: "Review menyeluruh untuk branding dan website, penyempurnaan berdasarkan feedback klien.", en: "Comprehensive review for branding and website, refinements based on client feedback." } as Bilingual,
        },
        {
          step: "07", tag: "STEP 07",
          title: { id: "Pelunasan", en: "Final Payment" } as Bilingual,
          desc: { id: "Pembayaran sisa biaya setelah seluruh pekerjaan branding dan website selesai dan disetujui.", en: "Remaining payment after all branding and website work is complete and approved." } as Bilingual,
        },
        {
          step: "08", tag: "FINAL",
          title: { id: "Publikasi & Serah Terima", en: "Publication & Handover" } as Bilingual,
          desc: { id: "Website dipublikasikan, semua file branding dan akses diserahkan lengkap beserta panduan penggunaan.", en: "Website published, all branding files and access handed over with full usage guidelines." } as Bilingual,
        },
        {
          step: "09", tag: "PASCA-PROJECT",
          title: { id: "Garansi & Support", en: "Warranty & Support" } as Bilingual,
          desc: { id: "Garansi teknis website dan dukungan konsultasi brand untuk memastikan semuanya berjalan optimal.", en: "Website technical warranty and brand consultation support to ensure everything runs optimally." } as Bilingual,
        },
      ],
    },
  },

  // ---- LAYANAN (SERVICES) ----
  servicesSection: {
    title: { id: "Layanan Kami", en: "Our Services" } as Bilingual,
    subtitle: {
      id: "Solusi kreatif lengkap untuk membangun identitas brand yang kuat dan berkesan.",
      en: "Complete creative solutions to build a strong and memorable brand identity.",
    } as Bilingual,
  },
  services: [
    {
      id: "branding",
      icon: "Layers",
      title: { id: "Branding", en: "Branding" } as Bilingual,
      description: {
        id: "Bangun identitas brand yang kuat dan konsisten di setiap touchpoint.",
        en: "Build a strong and consistent brand identity across every touchpoint.",
      } as Bilingual,
      items: [
        { id: "Logo Design", en: "Logo Design" },
        { id: "Brand Identity", en: "Brand Identity" },
        { id: "Brand Guidelines", en: "Brand Guidelines" },
      ] as Bilingual[],
      comingSoon: false,
    },
    {
      id: "design",
      icon: "Palette",
      title: { id: "Design", en: "Design" } as Bilingual,
      description: {
        id: "Desain visual yang menarik untuk semua kebutuhan komunikasi brand Anda.",
        en: "Compelling visual designs for all your brand communication needs.",
      } as Bilingual,
      items: [
        { id: "Social Media Design", en: "Social Media Design" },
        { id: "Marketing Design", en: "Marketing Design" },
        { id: "Packaging Design", en: "Packaging Design" },
      ] as Bilingual[],
      comingSoon: false,
    },
    {
      id: "web",
      icon: "Monitor",
      title: { id: "Web", en: "Web" } as Bilingual,
      description: {
        id: "Solusi web profesional yang tampil sempurna di semua perangkat — mobile, tablet, dan desktop.",
        en: "Professional web solutions that look perfect on all devices — mobile, tablet, and desktop.",
      } as Bilingual,
      items: [
        { id: "Website Design", en: "Website Design" },
        { id: "Website Development", en: "Website Development" },
        { id: "UI/UX Design", en: "UI/UX Design" },
      ] as Bilingual[],
      comingSoon: false,
    },
    {
      id: "digital-marketing",
      icon: "TrendingUp",
      title: { id: "Digital Marketing", en: "Digital Marketing" } as Bilingual,
      description: {
        id: "Strategi pemasaran digital untuk memperluas jangkauan dan meningkatkan konversi.",
        en: "Digital marketing strategies to expand reach and increase conversions.",
      } as Bilingual,
      items: [] as Bilingual[],
      comingSoon: true,
      comingSoonLabel: { id: "Segera Hadir", en: "Coming Soon" } as Bilingual,
    },
  ],

  // ---- PORTOFOLIO ----
  portfolioSection: {
    title: { id: "Portofolio", en: "Portfolio" } as Bilingual,
    subtitle: {
      id: "Karya terbaik kami untuk klien dari berbagai industri.",
      en: "Our best work for clients across various industries.",
    } as Bilingual,
    filterAll: { id: "Semua", en: "All" } as Bilingual,
  },
  portfolio: [
    {
      id: 1,
      title: "Kopi Tuku",
      category: { id: "Desain", en: "Design" } as Bilingual,
      tag: "design",
      description: {
        id: "Desain visual dan branding untuk kedai kopi lokal",
        en: "Visual design and branding for a local coffee shop",
      } as Bilingual,
      color: "#1A1A1A",
      logo: "/portfolio/kopituku-logo.jpg",
      banner: "/portfolio/kopituku-banner.jpg",
    },
    {
      id: 2,
      title: "The Phoenix Hotel",
      category: { id: "Desain", en: "Design" } as Bilingual,
      tag: "design",
      description: {
        id: "Desain material komunikasi hotel bintang lima",
        en: "Communication material design for a five-star hotel",
      } as Bilingual,
      color: "#7B1C2E",
      logo: "/portfolio/thephoenixhotel-logo.png",
      banner: "/portfolio/thephoenixhotel-banner.png",
    },
    {
      id: 3,
      title: "Natasha Clinic",
      category: { id: "Branding", en: "Branding" } as Bilingual,
      tag: "branding",
      description: {
        id: "Identitas brand klinik kecantikan premium",
        en: "Brand identity for a premium beauty clinic",
      } as Bilingual,
      color: "#8B7D2A",
      logo: "/portfolio/natashaclinic-logo.jpg",
      banner: "/portfolio/natashaclinic-banner.jpg",
    },
    {
      id: 4,
      title: "Kayu Sutera Restaurant",
      category: { id: "Desain", en: "Design" } as Bilingual,
      tag: "design",
      description: {
        id: "Desain interior dan identitas visual restoran premium",
        en: "Interior design and visual identity for a premium restaurant",
      } as Bilingual,
      color: "#5C6B3A",
      logo: "/portfolio/kayusutera-logo.jpg",
      banner: "/portfolio/kayusutera-banner.jpg",
    },
    {
      id: 5,
      title: "Troy Company",
      category: { id: "Branding", en: "Branding" } as Bilingual,
      tag: "branding",
      description: {
        id: "Branding dan identitas visual brand fashion streetwear",
        en: "Branding and visual identity for a streetwear fashion brand",
      } as Bilingual,
      color: "#1A1A1A",
      logo: "/portfolio/troy-logo.jpg",
      banner: "/portfolio/troy-banner.jpg",
    },
    {
      id: 6,
      title: "Bakpia Kukus Tugu Jogja",
      category: { id: "Desain", en: "Design" } as Bilingual,
      tag: "design",
      description: {
        id: "Desain packaging dan branding produk oleh-oleh khas Jogja",
        en: "Packaging design and branding for Yogyakarta traditional snack",
      } as Bilingual,
      color: "#6B3A2A",
      logo: "/portfolio/bakpia-logo.png",
      banner: "/portfolio/bakpia-banner.png",
    },
  ],

  // ---- TENTANG KAMI (ABOUT) ----
  aboutSection: {
    title: { id: "Tentang Kami", en: "About Us" } as Bilingual,
    subtitle: {
      id: "Kami adalah tim kreatif yang bersemangat membantu brand Indonesia bersaing di level global.",
      en: "We are a passionate creative team dedicated to helping Indonesian brands compete at a global level.",
    } as Bilingual,
    story: {
      id: "Icarus Studio lahir dari keyakinan bahwa setiap brand Indonesia berhak tampil dengan desain kelas dunia. Didirikan pada awal 2025, kami telah membantu lebih dari 20 bisnis dari berbagai industri membangun identitas visual yang kuat dan berkesan. Nama Icarus bukan tentang jatuh — melainkan tentang keberanian untuk terbang tinggi dan mengejar ambisi terbesar.",
      en: "Icarus Studio was born from the belief that every Indonesian brand deserves world-class design. Founded in early 2025, we have helped over 20 businesses across industries build strong and memorable visual identities. The name Icarus isn't about falling — it's about the courage to fly high and chase your greatest ambitions.",
    } as Bilingual,
    mission: {
      title: { id: "Misi Kami", en: "Our Mission" } as Bilingual,
      text: {
        id: "Membantu setiap brand terbang lebih tinggi melalui desain yang bermakna dan strategi visual yang tepat sasaran.",
        en: "To help every brand soar higher through meaningful design and precisely targeted visual strategies.",
      } as Bilingual,
    },
  },
  stats: [
    {
      value: "50+",
      label: { id: "Proyek Selesai", en: "Projects Completed" } as Bilingual,
    },
    {
      value: "20+",
      label: { id: "Klien Puas", en: "Happy Clients" } as Bilingual,
    },
    {
      value: "2025",
      label: { id: "Berdiri Sejak", en: "Est. Since" } as Bilingual,
    },
    {
      value: "10+",
      label: { id: "Industri Dilayani", en: "Industries Served" } as Bilingual,
    },
  ],
  team: [
    {
      id: 1,
      name: "Arya Pratama",
      role: { id: "Creative Director", en: "Creative Director" } as Bilingual,
      initials: "AP",
      color: "#6FC3EE",
      // Opsional: tambahkan path foto untuk mengganti avatar inisial
      // photo: "/team/arya-pratama.jpg",
    },
    {
      id: 2,
      name: "Sinta Maharani",
      role: {
        id: "Brand Designer",
        en: "Brand Designer",
      } as Bilingual,
      initials: "SM",
      color: "#4A90D9",
      // photo: "/team/sinta-maharani.jpg",
    },
    {
      id: 3,
      name: "Reza Wirawan",
      role: {
        id: "Visual Designer",
        en: "Visual Designer",
      } as Bilingual,
      initials: "RW",
      color: "#2C7BE5",
      // photo: "/team/reza-wirawan.jpg",
    },
    {
      id: 4,
      name: "Nadia Kusuma",
      role: {
        id: "Project Manager",
        en: "Project Manager",
      } as Bilingual,
      initials: "NK",
      color: "#56B4E9",
      // photo: "/team/nadia-kusuma.jpg",
    },
  ],

  // ---- KONTAK (CONTACT SECTION) ----
  contactSection: {
    title: { id: "Hubungi Kami", en: "Contact Us" } as Bilingual,
    subtitle: {
      id: "Siap mulai proyek bersama kami? Ceritakan visi Anda.",
      en: "Ready to start a project with us? Tell us your vision.",
    } as Bilingual,
    formLabels: {
      name: { id: "Nama Lengkap", en: "Full Name" } as Bilingual,
      namePlaceholder: {
        id: "Masukkan nama Anda",
        en: "Enter your name",
      } as Bilingual,
      email: { id: "Email", en: "Email" } as Bilingual,
      emailPlaceholder: {
        id: "Masukkan email Anda",
        en: "Enter your email",
      } as Bilingual,
      whatsapp: { id: "Nomor WhatsApp", en: "WhatsApp Number" } as Bilingual,
      whatsappPlaceholder: {
        id: "Contoh: 081234567890",
        en: "Example: 081234567890",
      } as Bilingual,
      message: { id: "Pesan", en: "Message" } as Bilingual,
      messagePlaceholder: {
        id: "Ceritakan kebutuhan proyek Anda...",
        en: "Tell us about your project needs...",
      } as Bilingual,
      submit: { id: "Kirim Pesan", en: "Send Message" } as Bilingual,
      submitting: { id: "Mengirim...", en: "Sending..." } as Bilingual,
      successTitle: {
        id: "Pesan Terkirim!",
        en: "Message Sent!",
      } as Bilingual,
      successMessage: {
        id: "Terima kasih! Kami akan menghubungi Anda segera.",
        en: "Thank you! We will contact you shortly.",
      } as Bilingual,
    },
  },

  // ---- FOOTER ----
  footer: {
    tagline: {
      id: "Terbang lebih tinggi bersama Icarus Studio.",
      en: "Fly higher with Icarus Studio.",
    } as Bilingual,
    copyright: {
      id: "Hak Cipta Dilindungi",
      en: "All Rights Reserved",
    } as Bilingual,
  },

  // ---- SOSIAL MEDIA ----
  social: {
    instagram: "https://instagram.com/icarusstudio",
    facebook: "https://facebook.com/icarusstudio",
    linkedin: "https://linkedin.com/company/icarusstudio",
  },

  // ---- WHATSAPP BUTTON ----
  whatsappButton: {
    tooltip: {
      id: "Chat via WhatsApp",
      en: "Chat via WhatsApp",
    } as Bilingual,
  },
};

export type SiteConfig = typeof siteConfig;
