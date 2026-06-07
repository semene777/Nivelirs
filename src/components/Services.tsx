import { motion } from "framer-motion";
import { 
  Target, 
  Workflow, 
  BarChart3, 
  BookOpen, 
  Award, 
  Video,
  ArrowUpRight,
  PlayCircle
} from "lucide-react";

const services = [
  {
    icon: Target,
    title: "Стандартизація функцій",
    description: "Стандартизація операційних функцій співробітників, формування та перетворення їх у Hard skills навчання",
    videos: [
      "https://youtube.com/shorts/-AWCTAlDaVU?si=o5Kxn2ahWTPLVWyO",
      "https://youtube.com/shorts/i9sFmdIqq2A?si=emytGpSPBOTtb5Ru"
    ]
  },
  {
    icon: Workflow,
    title: "Бізнес-процеси",
    description: "Опис та розробка бізнес-процесів діяльності з узгодженням їх із суміжними підрозділами",
  },
  {
    icon: BarChart3,
    title: "KPI системи",
    description: "Формування взаємопов'язаних KPI для ефективного моніторингу та оцінки результатів",
  },
  {
    icon: BookOpen,
    title: "Навчальний контент",
    description: "Створення контенту для LMS з використанням інтерактивних тренажерів, симуляторів та workshops",
  },
  {
    icon: Award,
    title: 'Оцінка "360"',
    description: "Комплексна оцінка знань та навичок співробітників з різних перспектив",
  },
  {
    icon: Video,
    title: "Soft Skills матеріали",
    description: "Готові навчальні матеріали: менеджмент, продажі, перемовини у форматі відео-уроків та тренажерів",
  },
];

const Services = () => {
  return (
    <section className="py-24 bg-background relative overflow-hidden scroll-mt-20" id="services">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-primary/5 to-transparent" />
      
      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            Наші послуги
          </span>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-6">
            Спектр послуг для{" "}
            <span className="gradient-text">ефективного навчання</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl">
            Комплексний підхід до організації корпоративного навчання у вашій організації
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className="group h-full p-8 rounded-2xl bg-card border border-border/50 hover:border-primary/30 hover:shadow-xl transition-all duration-500 hover:-translate-y-1 relative overflow-hidden">
                {/* Hover gradient */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                <div className="relative z-10">
                  <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors duration-300">
                    <service.icon className="w-7 h-7 text-primary" />
                  </div>
                  
                  <h3 className="text-xl font-semibold text-foreground mb-3 flex items-center gap-2">
                    {service.title}
                    <ArrowUpRight className="w-4 h-4 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 text-primary" />
                  </h3>
                  
                  <p className="text-muted-foreground leading-relaxed">
                    {service.description}
                  </p>

                  {service.videos && (
                    <div className="mt-6 flex flex-wrap gap-2 relative z-20">
                      {service.videos.map((url, i) => (
                        <button
                          key={i}
                          className="flex items-center gap-2 px-3 py-1.5 text-sm font-medium text-primary bg-primary/10 hover:bg-primary/20 rounded-xl transition-colors shrink-0"
                          onClick={(e) => {
                            e.stopPropagation();
                            window.open(url, "_blank");
                          }}
                        >
                          <PlayCircle className="w-4 h-4" />
                          Відео {i + 1}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
