import type { LucideIcon } from 'lucide-react';
import {
  Backpack,
  BookOpen,
  CalendarDays,
  Car,
  Castle,
  Clover,
  Columns3,
  Compass,
  Droplets,
  Landmark,
  Languages,
  Leaf,
  Mountain,
  Music2,
  PenLine,
  Route,
  Trophy,
  Waves,
} from 'lucide-react';

export const icons: Record<string, LucideIcon> = {
  leaf: Leaf,
  waves: Waves,
  droplets: Droplets,
  landmark: Landmark,
  book: BookOpen,
  castle: Castle,
  music: Music2,
  pen: PenLine,
  trophy: Trophy,
  calendar: CalendarDays,
  car: Car,
  backpack: Backpack,
  mountain: Mountain,
  columns: Columns3,
  route: Route,
  clover: Clover,
  languages: Languages,
  compass: Compass,
};

export type IconName = keyof typeof icons;
