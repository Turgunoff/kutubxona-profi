import {
  BookHeart,
  Brain,
  ChartNoAxesCombined,
  Code2,
  GraduationCap,
  Languages,
  type LucideProps,
  Scale,
  Stethoscope,
} from "lucide-react";
import type { ComponentType } from "react";
import type { CategoryIconName } from "@/types/book";

const ICONS: Record<CategoryIconName, ComponentType<LucideProps>> = {
  code: Code2,
  economy: ChartNoAxesCombined,
  medicine: Stethoscope,
  pedagogy: GraduationCap,
  languages: Languages,
  literature: BookHeart,
  law: Scale,
  psychology: Brain,
};

export function CategoryIcon({ name, ...props }: { name: CategoryIconName } & LucideProps) {
  const Icon = ICONS[name] ?? BookHeart;
  return <Icon aria-hidden {...props} />;
}
