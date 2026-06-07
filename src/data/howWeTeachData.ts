import { Monitor, Video, Users, HeadphonesIcon, type LucideIcon } from "lucide-react";

export interface TeachTab {
  id: string;
  label: string;
  icon: LucideIcon;
  title: string;
  description: string;
  image: string;
}

export const tabs: TeachTab[] = [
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
    description: "Більшість навчань ми проводимо у форматі живих вебінарів. Ви не просто прослуховуєте лекції, а й спілкуєтеся з викладачем в режимі реального часу. Для навчань в запису ми передбачили живі воркшопи та QA-сесії.",
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=600&fit=crop",
  },
  {
    id: "team",
    label: "Команда навчання",
    icon: Users,
    title: "Команда, що працює над навчанням",
    description: "Разом з викладачем-практиком, продюсером і методистами ми робимо навчання максимально корисним. Пояснюємо складні теми простими словами, готуємо практичні завдання і даємо кейси зі світової практики.",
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
