import { motion } from "framer-motion";
import { Award, BookOpen, Users, Building2 } from "lucide-react";
import andriiSolomakhaPhoto from "@/assets/instructors/andrii-solomakha.jpg";

const achievements = [
  { icon: BookOpen, label: "16 курсів", description: "Soft & Hard Skills" },
  { icon: Users, label: "12 Crowd-тренінгів", description: "Авторські програми" },
  { icon: Building2, label: "50+ компаній", description: "Успішних проєктів" },
  { icon: Award, label: "10+ років", description: "Досвіду" },
];

const Instructor = () => {
  return (
    <section className="py-24 bg-ice scroll-mt-20" id="about">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="absolute -inset-4 bg-gradient-to-br from-primary/30 to-accent/20 rounded-3xl blur-2xl" />
            <div className="relative bg-gradient-to-br from-primary/20 to-accent/10 rounded-3xl p-8">
              <div className="relative aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src={andriiSolomakhaPhoto}
                  alt="Андрій Соломаха Григорович"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 p-6 bg-gradient-to-t from-navy via-navy/85 to-transparent">
                  <h3 className="text-2xl font-serif font-bold text-primary-foreground mb-2">
                    Андрій Соломаха Григорович
                  </h3>
                  <p className="text-primary-foreground/80">Засновник та тренер Nivelir</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
              Про засновника
            </span>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-6 leading-tight">
              Андрій Соломаха Григорович
            </h2>
            <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
              Тренер у напрямах менеджменту, продажів, перемовин і стандартизації бізнес-процесів.
            </p>
            <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
              Співзасновник платформи дистанційного корпоративного навчання Nivelir та засновник бізнес-школи Nivelir.
            </p>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              Автор 12 Crowd-тренінгів і розробник 16 курсів у напрямах Soft Skills та Hard Skills.
            </p>

            <div className="grid grid-cols-2 gap-4">
              {achievements.map((item, index) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.3 + index * 0.1 }}
                  className="p-4 rounded-xl bg-card border border-border/50 hover:border-primary/30 transition-colors"
                >
                  <item.icon className="w-6 h-6 text-primary mb-2" />
                  <div className="font-semibold text-foreground">{item.label}</div>
                  <div className="text-sm text-muted-foreground">{item.description}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Instructor;