import { motion } from "framer-motion";
import { useLocation } from "wouter";
import { ArrowLeft, CheckCircle2, MessageCircle } from "lucide-react";
import { siteConfig } from "@/config/site";

const sections = [
  {
    title: "Custom Landing Page",
    items: ["Hero Section", "Tentang Perusahaan", "Layanan", "Keunggulan", "FAQ", "Kontak"],
  },
  {
    title: "Mobile Responsive",
    items: ["Smartphone", "Tablet", "Desktop"],
  },
  {
    title: "WhatsApp Integration",
    items: ["Tombol WhatsApp", "CTA Langsung Chat"],
  },
  {
    title: "Contact Form",
    items: ["Nama", "Email", "Nomor Telepon", "Pesan"],
  },
  {
    title: "Basic SEO Setup",
    items: ["Meta Title", "Meta Description", "Sitemap"],
  },
  {
    title: "Deployment",
    items: ["Website siap online"],
  },
];

export default function WebsitePerusahaanPage() {
  const [, navigate] = useLocation();
  const waLink = `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent("Halo Icarus Studio, saya tertarik dengan paket Website Perusahaan seharga Rp2.900.000. Boleh saya tahu lebih lanjut?")}`;

  return (
    <div className="min-h-screen bg-white dark:bg-[#0D1B2A]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 pt-8">
        <button
          onClick={() => navigate("/")}
          className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400 hover:text-[#6FC3EE] transition-colors mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          Kembali ke Beranda
        </button>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 pb-20">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-10"
        >
          <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#6FC3EE] bg-[#6FC3EE]/10 px-4 py-1.5 rounded-full mb-4">
            Web
          </span>
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-3">
            Website Perusahaan
          </h1>
          <p className="text-gray-500 dark:text-gray-400 text-lg mb-6">
            Untuk bisnis yang membutuhkan website kredibel dan siap online.
          </p>
          <div className="flex items-end gap-4">
            <p className="text-xl text-gray-400 line-through">Rp3.900.000</p>
            <p className="text-4xl font-bold text-[#6FC3EE]">Rp2.900.000</p>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-10">
          {sections.map((sec, i) => (
            <motion.div
              key={sec.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="bg-gray-50 dark:bg-[#1A2E42] rounded-2xl p-5 border border-gray-100 dark:border-gray-700"
            >
              <h3 className="font-bold text-gray-900 dark:text-white mb-3">{sec.title}</h3>
              <ul className="space-y-2">
                {sec.items.map((item) => (
                  <li key={item} className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300">
                    <CheckCircle2 className="w-4 h-4 text-[#6FC3EE] shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: sections.length * 0.08 }}
            className="bg-[#6FC3EE]/10 border border-[#6FC3EE]/30 rounded-2xl p-5"
          >
            <h3 className="font-bold text-gray-900 dark:text-white mb-2">Estimasi Pengerjaan</h3>
            <p className="text-2xl font-bold text-[#6FC3EE]">3–7 Hari Kerja</p>
          </motion.div>
        </div>

        <motion.a
          href={waLink}
          target="_blank"
          rel="noopener noreferrer"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.5 }}
          className="flex items-center justify-center gap-3 w-full sm:w-auto sm:inline-flex bg-[#6FC3EE] hover:bg-[#5AB0DC] text-white font-bold text-lg px-10 py-4 rounded-2xl transition-colors shadow-lg shadow-[#6FC3EE]/30 hover:shadow-[#6FC3EE]/50"
        >
          <MessageCircle className="w-5 h-5" />
          Pesan Sekarang via WhatsApp
        </motion.a>
      </div>
    </div>
  );
}
