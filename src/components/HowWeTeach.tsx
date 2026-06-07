import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Monitor, Video, Users, HeadphonesIcon } from "lucide-react";

const tabs = [
  {
    id: "lms",
    label: "Платформа LMS",
    icon: Monitor,
    title: "Усе ваше навчання в одному місці",
    description: "Під'єднуйтеся до системи навчання — вашого особистого кабінету. Дивіться заняття, спілкуйтеся з викладачами, виконуйте домашні завдання — ми подбали, щоб ваше навчання було комфортним.",
    image: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=800&h=600&fit=crop",
  },
  {
    id: "live",
    label: "Живий онлайн",
    icon: Video,
    title: "Інтерактивні вебінари",
    description: "Більшість курсів ми проводимо у форматі живих вебінарів. Ви не просто прослуховуєте лекції, а й спілкуєтеся з викладачем в режимі реального часу. Для курсів в запису ми передбачили живі воркшопи та QA-сесії.",
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=600&fit=crop",
  },
  {
    id: "team",
    label: "Команда курсу",
    icon: Users,
    title: "Команда, що працює над курсом",
    description: "Разом з викладачем-практиком, продюсером і методистами ми робимо курс максимально корисним. Пояснюємо складні теми простими словами, готуємо практичні завдання і даємо кейси зі світової практики.",
    image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&h=600&fit=crop",
  },
  {
    id: "support",
    label: "Підтримка",
    icon: HeadphonesIcon,
    title: "Завжди на зв'язку, завжди підтримаємо",
    description: "Клієнти цінують нашу підтримку. Викладач і ваш особистий менеджер дадуть відповіді на будь-які запитання у процесі навчання. Не соромтеся їх ставити.",
    image: "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=800&h=600&fit=crop",
  },
];

const HowWeTeach = () => {
  const [activeTab, setActiveTab] = useState("lms");
  const activeContent = tabs.find((tab) => tab.id === activeTab);

  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-4">
            Як ми навчаємо
          </h2>
        </motion.div>

        {/* Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="flex flex-wrap justify-center gap-2 mb-12"
        >
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                activeTab === tab.id
                  ? "bg-primary text-primary-foreground shadow-lg"
                  : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
              }`}
            >
              <tab.icon className="w-4 h-4" />
              {tab.label}
            </button>
          ))}
        </motion.div>

        {/* Content */}
        <AnimatePresence mode="wait">
          {activeContent && (
            <motion.div
              key={activeContent.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="grid lg:grid-cols-2 gap-12 items-center"
            >
              <div className="order-2 lg:order-1">
                <h3 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-6">
                  {activeContent.title}
                </h3>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  {activeContent.description}
                </p>
              </div>

              <div className="order-1 lg:order-2">
                <div className="relative">
                  <div className="absolute -inset-4 bg-gradient-to-br from-primary/20 to-accent/20 rounded-3xl blur-2xl opacity-50" />
                  <img
                    src={activeContent.image}
                    alt={activeContent.title}
                    className="relative w-full h-[400px] object-cover rounded-2xl shadow-2xl"
                  />
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default HowWeTeach;
