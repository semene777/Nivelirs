import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, Mail, Phone, MapPin } from "lucide-react";
import ConsultationDialog from "@/components/dialogs/ConsultationDialog";

const CTA = () => {
  const [isConsultationOpen, setIsConsultationOpen] = useState(false);
  const [isCorporateOpen, setIsCorporateOpen] = useState(false);
  return (
    <section className="py-24 relative overflow-hidden scroll-mt-20" id="contact">
      {/* Background gradient */}
      <div className="absolute inset-0 hero-gradient" />
      
      {/* Animated elements */}
      <motion.div
        className="absolute top-10 left-10 w-64 h-64 bg-blue-glow/10 rounded-full blur-3xl"
        animate={{
          scale: [1, 1.3, 1],
          opacity: [0.2, 0.3, 0.2],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      <motion.div
        className="absolute bottom-10 right-20 w-80 h-80 bg-primary-foreground/5 rounded-full blur-3xl"
        animate={{
          scale: [1.2, 1, 1.2],
          opacity: [0.1, 0.2, 0.1],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      
      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="max-w-4xl mx-auto text-center"
        >
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary-foreground mb-6 leading-tight">
            Готові трансформувати навчання у вашій компанії?
          </h2>
          <p className="text-xl text-primary-foreground/70 mb-10 max-w-2xl mx-auto">
            Зв'яжіться з нами для безкоштовної консультації та дізнайтеся, 
            як ми можемо допомогти вашому бізнесу
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Button 
              variant="hero" 
              size="lg" 
              className="group"
              onClick={() => setIsConsultationOpen(true)}
            >
              Замовити консультацію
              <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
            </Button>
            <Button 
              variant="heroOutline" 
              size="lg"
              onClick={() => setIsCorporateOpen(true)}
            >
              Корпоративна пропозиція
            </Button>
          </div>
          
          {/* Contact info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-wrap justify-center gap-8 text-primary-foreground/80"
          >
            <a 
              href="mailto:nivelirlms@gmail.com" 
              className="flex items-center gap-2 hover:text-primary-foreground transition-colors"
            >
              <Mail className="w-5 h-5" />
              nivelirlms@gmail.com
            </a>
            <a 
              href="tel:+380933424800" 
              className="flex items-center gap-2 hover:text-primary-foreground transition-colors"
            >
              <Phone className="w-5 h-5" />
              +380 93 342 48 00
            </a>
            <span className="flex items-center gap-2">
              <MapPin className="w-5 h-5" />
              Київ, Україна
            </span>
          </motion.div>
        </motion.div>
      </div>

      {/* Dialogs */}
      <ConsultationDialog
        isOpen={isConsultationOpen}
        onClose={() => setIsConsultationOpen(false)}
        type="consultation"
      />
      <ConsultationDialog
        isOpen={isCorporateOpen}
        onClose={() => setIsCorporateOpen(false)}
        type="corporate"
      />
    </section>
  );
};

export default CTA;
