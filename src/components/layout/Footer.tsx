import { motion } from "framer-motion";
import { Instagram, Youtube } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-navy py-16">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="md:col-span-2"
          >
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-xl bg-primary-foreground flex items-center justify-center">
                <span className="text-navy font-bold text-lg">N</span>
              </div>
              <span className="text-2xl font-serif font-bold text-primary-foreground">
                Nivelir
              </span>
            </div>
            <p className="text-primary-foreground/60 max-w-md leading-relaxed">
              Бізнес-школа корпоративного навчання. Ваш надійний партнер 
              у розвитку персоналу та підвищенні ефективності бізнесу.
            </p>
          </motion.div>

          {/* Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <h4 className="text-primary-foreground font-semibold mb-4">Навігація</h4>
            <div className="space-y-3">
              {["Навчання", "Послуги", "Про нас", "Контакти"].map((link) => (
                <a
                  key={link}
                  href="#"
                  className="block text-primary-foreground/60 hover:text-primary-foreground transition-colors"
                >
                  {link}
                </a>
              ))}
            </div>
          </motion.div>

          {/* Contact */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h4 className="text-primary-foreground font-semibold mb-4">Контакти</h4>
            <div className="space-y-3 text-primary-foreground/60">
              <p>
                <a href="mailto:nivelirlms@gmail.com" className="hover:text-primary-foreground transition-colors">
                  nivelirlms@gmail.com
                </a>
              </p>
              <p>
                <a href="tel:+380933424800" className="hover:text-primary-foreground transition-colors">
                  +380 93 342 48 00
                </a>
              </p>
              <p>
                <a href="https://t.me/Nivelir0" target="_blank" rel="noopener noreferrer" className="hover:text-primary-foreground transition-colors">
                  Telegram: t.me/Nivelir0
                </a>
              </p>
              <p>Viber / WhatsApp: +380 93 342 48 00</p>
              <p>Київ, Україна</p>
            </div>
          </motion.div>
        </div>

        <div className="pt-8 border-t border-primary-foreground/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-primary-foreground/50 text-sm">
            © {currentYear} Nivelir. Всі права захищені.
          </p>
          <div className="flex gap-4">
            <a
              href="https://www.instagram.com/andreysolomaxa?igsh=MTJkcnhodTEzY3NpYw=="
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full bg-primary-foreground/10 flex items-center justify-center text-primary-foreground/60 hover:bg-primary-foreground/20 hover:text-primary-foreground transition-all"
            >
              <Instagram className="w-5 h-5" />
            </a>
            <a
              href="https://www.youtube.com/channel/UCbmENk0Fssp8FxhcYyjI07A"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full bg-primary-foreground/10 flex items-center justify-center text-primary-foreground/60 hover:bg-primary-foreground/20 hover:text-primary-foreground transition-all"
            >
              <Youtube className="w-5 h-5" />
            </a>
            <a
              href="https://www.tiktok.com/@andreysolomaxa?_t=8mkrCLTDP1R&_r=1"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full bg-primary-foreground/10 flex items-center justify-center text-primary-foreground/60 hover:bg-primary-foreground/20 hover:text-primary-foreground transition-all"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
                <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
