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
    portfolio: { id: "Portofolio", en: "Portfolio" } as Bilingual,
    pricing: { id: "Harga", en: "Pricing" } as Bilingual,
    about: { id: "Tentang Kami", en: "About Us" } as Bilingual,
    contact: { id: "Kontak", en: "Contact" } as Bilingual,
    ctaButton: { id: "Mulai Proyek", en: "Start a Project" } as Bilingual,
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
      id: "Icarus Studio lahir dari keyakinan bahwa setiap brand Indonesia berhak tampil dengan desain kelas dunia. Didirikan pada 2023, kami telah membantu puluhan bisnis dari berbagai industri membangun identitas visual yang kuat dan berkesan. Nama Icarus bukan tentang jatuh — melainkan tentang keberanian untuk terbang tinggi dan mengejar ambisi terbesar.",
      en: "Icarus Studio was born from the belief that every Indonesian brand deserves world-class design. Founded in 2023, we have helped dozens of businesses across industries build strong and memorable visual identities. The name Icarus isn't about falling — it's about the courage to fly high and chase your greatest ambitions.",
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
      value: "80+",
      label: { id: "Proyek Selesai", en: "Projects Completed" } as Bilingual,
    },
    {
      value: "50+",
      label: { id: "Klien Puas", en: "Happy Clients" } as Bilingual,
    },
    {
      value: "3+",
      label: { id: "Tahun Pengalaman", en: "Years Experience" } as Bilingual,
    },
    {
      value: "15+",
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
