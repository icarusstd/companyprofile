import { motion } from "framer-motion";
import { Mail, Phone, MapPin } from "lucide-react";
import { FaInstagram, FaFacebook, FaLinkedin } from "react-icons/fa";
import { siteConfig } from "@/config/site";
import { useLanguage } from "@/context/LanguageContext";
import logoPath from "@/assets/ikon_icarus2_1781538015961.svg";

const scrollTo = (id: string) => {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth" });
};

export function Footer() {
  const { t } = useLanguage();
  const year = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 dark:bg-[#060E17] text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/10">
          {/* Brand */}
          <div className="lg:col-span-2">
            <button onClick={() => scrollTo("hero")} className="flex items-center gap-3 mb-4">
              <img src={logoPath} alt="Icarus Studio" className="h-10 w-auto brightness-200" />
              <span className="font-bold text-xl text-white">{siteConfig.name}</span>
            </button>
            <p className="text-gray-400 text-sm leading-relaxed max-w-xs">
              {t(siteConfig.footer.tagline)}
            </p>
            <div className="flex items-center gap-4 mt-6">
              <a href={siteConfig.social.instagram} target="_blank" rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#6FC3EE]/30 flex items-center justify-center transition-colors"
                data-testid="link-instagram">
                <FaInstagram className="w-4 h-4" />
              </a>
              <a href={siteConfig.social.facebook} target="_blank" rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#6FC3EE]/30 flex items-center justify-center transition-colors"
                data-testid="link-facebook">
                <FaFacebook className="w-4 h-4" />
              </a>
              <a href={siteConfig.social.linkedin} target="_blank" rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#6FC3EE]/30 flex items-center justify-center transition-colors"
                data-testid="link-linkedin">
                <FaLinkedin className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Links */}
          <div>
            <p className="font-semibold text-white mb-4 text-sm uppercase tracking-wider">
              Menu
            </p>
            <div className="space-y-2.5">
              {(["home", "services", "portfolio", "about", "contact"] as const).map((key) => (
                <button key={key} onClick={() => scrollTo(key === "home" ? "hero" : key)}
                  className="block text-sm text-gray-400 hover:text-[#6FC3EE] transition-colors">
                  {t(siteConfig.nav[key])}
                </button>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <p className="font-semibold text-white mb-4 text-sm uppercase tracking-wider">
              Kontak
            </p>
            <div className="space-y-3">
              <a href={`mailto:${siteConfig.email}`}
                className="flex items-start gap-2.5 text-sm text-gray-400 hover:text-[#6FC3EE] transition-colors"
                data-testid="link-email">
                <Mail className="w-4 h-4 mt-0.5 shrink-0" />
                <span>{siteConfig.email}</span>
              </a>
              <a href={`https://wa.me/${siteConfig.whatsapp}`} target="_blank" rel="noopener noreferrer"
                className="flex items-start gap-2.5 text-sm text-gray-400 hover:text-[#6FC3EE] transition-colors"
                data-testid="link-phone">
                <Phone className="w-4 h-4 mt-0.5 shrink-0" />
                <span>{siteConfig.phone}</span>
              </a>
              <div className="flex items-start gap-2.5 text-sm text-gray-400">
                <MapPin className="w-4 h-4 mt-0.5 shrink-0" />
                <span>{siteConfig.address.id}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-gray-500">
          <p>&copy; {year} {siteConfig.name}. {t(siteConfig.footer.copyright)}.</p>
          <p className="text-xs">Crafted with passion in Indonesia</p>
        </div>
      </div>
    </footer>
  );
}
