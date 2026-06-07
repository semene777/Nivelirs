import { Award, BookOpen, Users, Building2, type LucideIcon } from "lucide-react";

export interface Achievement {
  icon: LucideIcon;
  label: string;
  description: string;
}

export const achievements: Achievement[] = [
  { icon: BookOpen, label: "16 навчань", description: "Soft & Hard Skills" },
  { icon: Users, label: "12 Crowd-тренінгів", description: "Авторські програми" },
  { icon: Building2, label: "50+ компаній", description: "Успішних проєктів" },
  { icon: Award, label: "10+ років", description: "Досвіду" },
];
