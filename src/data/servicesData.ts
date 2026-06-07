import {
  Target,
  Workflow,
  BarChart3,
  BookOpen,
  Award,
  Video,
  type LucideIcon,
} from "lucide-react";

export interface Service {
  icon: LucideIcon;
  title: string;
  description: string;
  videos?: string[];
}

export const services: Service[] = [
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
