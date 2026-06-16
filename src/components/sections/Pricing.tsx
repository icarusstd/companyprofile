import { motion } from "framer-motion";
import { useLocation } from "wouter";
import { CheckCircle2, Star, ArrowRight, MessageCircle } from "lucide-react";
import { siteConfig } from "@/config/site";

const formatRupiah = (n: number) =>
  "Rp" + n.toLocaleString("id-ID");

const packages = [
  {
    id: "brand-starter",
    name: "Brand Starter",
    badge: "UMKM",
    originalPrice: 3200000,
    price: 1900000,
    description: "Untuk bisnis yang membutuhkan identitas visual profesional.",
    popular: false,
    hasDetail: true,
    cta: "Lihat Paket",
    highlights: ["Logo Design (3 Konsep)", "Color Palette", "Typography System", "Social Media Assets", "Mini Brand Guidelines"],
  },
  {
    id: "website-perusahaan",
    name: "Website Perusahaan",
    badge: null,
    originalPrice: 3900000,
    price: 2900000,
    description: "Untuk bisnis yang membutuhkan website kredibel dan siap online.",
    popular: false,
    hasDetail: true,
    cta: "Lihat Paket",
    highlights: ["Custom Landing Page", "Mobile Responsive", "WhatsApp Integration", "Contact Form", "Basic SEO & Deployment"],
  },
  {
    id: "brand-website",
    name: "Brand & Website",
    badge: "Paling Populer",
    originalPrice: 6500000,
    price: 4900000,
    description: "Untuk bisnis yang ingin memiliki brand dan website profesional dalam satu paket.",
    popular: true,
    hasDetail: false,
    cta: "Mulai Sekarang",
    highlights: ["Semua di Brand Starter", "Semua di Website Perusahaan", "5 Feed + 5 Story Templates", "Estimasi 7–14 Hari Kerja"],
  },
  {
    id: "creative-design",
    name: "Creative Design",
    badge: null,
    originalPrice: null,
    price: 500000,
    priceLabel: "Mulai",
    description: "Layanan desain visual untuk kebutuhan promosi social media, pemasaran, dan komunikasi bisnis.",
    popular: false,
    hasDetail: true,
    cta: "Lihat Layanan",
    highlights: ["Social Media Kit", "Flyer Design", "Poster Design", "Banner Design", "Brochure Design"],
  },
];

export function Pricing() {
  const [, navigate] = useLocation();
  const waLink = `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent("Halo Icarus Studio, saya ingin konsultasi mengenai Custom Project.")}`;
  const waBrandWebsite = `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent("Halo Icarus Studio, saya tertarik dengan paket Brand & Website seharga Rp4.900.000. Boleh saya tahu lebih lanjut?")}`;

  return (
    <section id="pricing" className="py-20 md:py-28 bg-gray-50 dark:bg-[#0a1520]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#6FC3EE] bg-[#6FC3EE]/10 px-4 py-1.5 rounded-full mb-4">
            Harga
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Paket Layanan
          </h2>
          <p className="text-gray-500 dark:text-gray-400 max-w-xl mx-auto">
            Pilih paket yang sesuai kebutuhan bisnis Anda. Semua paket termasuk konsultasi awal gratis.
          </p>
        </motion.div>

        {/* 4 Package Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
          {packages.map((pkg, i) => (
            <motion.div
              key={pkg.id}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={`relative flex flex-col rounded-2xl border p-6 transition-all duration-300 ${
                pkg.popular
                  ? "bg-[#6FC3EE] border-[#6FC3EE] text-white shadow-xl shadow-[#6FC3EE]/30"
                  : "bg-white dark:bg-[#1A2E42] border-gray-200 dark:border-gray-700 hover:border-[#6FC3EE]/60 hover:shadow-lg dark:hover:shadow-[#6FC3EE]/10"
              }`}
            >
              {pkg.badge && (
                <span className={`absolute -top-3 left-1/2 -translate-x-1/2 text-xs font-bold px-3 py-1 rounded-full whitespace-nowrap ${
                  pkg.popular
                    ? "bg-white text-[#6FC3EE]"
                    : "bg-[#6FC3EE]/10 text-[#6FC3EE] border border-[#6FC3EE]/30"
                }`}>
                  {pkg.badge}
                </span>
              )}

              <div className="flex-1">
                <h3 className={`font-bold text-lg mb-1 ${pkg.popular ? "text-white" : "text-gray-900 dark:text-white"}`}>
                  {pkg.name}
                </h3>
                <p className={`text-sm mb-4 ${pkg.popular ? "text-white/80" : "text-gray-500 dark:text-gray-400"}`}>
                  {pkg.description}
                </p>

                {/* Price */}
                <div className="mb-5">
                  {pkg.originalPrice && (
                    <p className={`text-sm line-through mb-0.5 ${pkg.popular ? "text-white/60" : "text-gray-400"}`}>
                      {formatRupiah(pkg.originalPrice)}
                    </p>
                  )}
                  <p className={`text-2xl font-bold ${pkg.popular ? "text-white" : "text-gray-900 dark:text-white"}`}>
                    {pkg.priceLabel && <span className="text-base font-medium mr-1">{pkg.priceLabel}</span>}
                    {formatRupiah(pkg.price)}
                  </p>
                </div>

                {/* Highlights */}
                <ul className="space-y-2 mb-6">
                  {pkg.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2 text-sm">
                      <CheckCircle2 className={`w-4 h-4 mt-0.5 shrink-0 ${pkg.popular ? "text-white" : "text-[#6FC3EE]"}`} />
                      <span className={pkg.popular ? "text-white/90" : "text-gray-600 dark:text-gray-300"}>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {pkg.popular ? (
                <a
                  href={waBrandWebsite}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-2.5 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 transition-all duration-200 bg-white text-[#6FC3EE] hover:bg-white/90"
                >
                  <Star className="w-4 h-4" />
                  {pkg.cta}
                  <ArrowRight className="w-4 h-4" />
                </a>
              ) : (
                <button
                  onClick={() => pkg.hasDetail && navigate(`/harga/${pkg.id}`)}
                  className="w-full py-2.5 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 transition-all duration-200 bg-[#6FC3EE]/10 text-[#6FC3EE] hover:bg-[#6FC3EE] hover:text-white border border-[#6FC3EE]/30 hover:border-[#6FC3EE]"
                >
                  {pkg.cta}
                  <ArrowRight className="w-4 h-4" />
                </button>
              )}
            </motion.div>
          ))}
        </div>

        {/* Custom Project Banner */}
        <motion.a
          href={waLink}
          target="_blank"
          rel="noopener noreferrer"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="group flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-white dark:bg-[#1A2E42] border border-dashed border-[#6FC3EE]/50 hover:border-[#6FC3EE] rounded-2xl px-8 py-6 transition-all duration-300 hover:shadow-lg dark:hover:shadow-[#6FC3EE]/10 cursor-pointer"
        >
          <div>
            <h3 className="font-bold text-lg text-gray-900 dark:text-white mb-1">Custom Project</h3>
            <p className="text-gray-500 dark:text-gray-400 text-sm max-w-xl">
              Punya kebutuhan yang tidak sesuai dengan paket yang tersedia? Kami dapat membantu merancang solusi yang disesuaikan dengan kebutuhan bisnis Anda.
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0 text-[#6FC3EE] font-semibold text-sm group-hover:gap-3 transition-all">
            <MessageCircle className="w-5 h-5" />
            Hubungi Kami
            <ArrowRight className="w-4 h-4" />
          </div>
        </motion.a>
      </div>
    </section>
  );
}
