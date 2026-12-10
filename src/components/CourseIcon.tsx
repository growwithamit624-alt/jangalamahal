import { Bot, Cpu, Layers, Megaphone, Monitor, Sparkles } from 'lucide-react';
import type { CourseIconName } from '../data/courses';

interface CourseIconProps {
  name: CourseIconName;
  className?: string;
}

export function CourseIcon({ name, className = 'w-5 h-5' }: CourseIconProps) {
  switch (name) {
    case 'monitor':
      return <Monitor className={className} aria-hidden="true" />;
    case 'cpu':
      return <Cpu className={className} aria-hidden="true" />;
    case 'megaphone':
      return <Megaphone className={className} aria-hidden="true" />;
    case 'layers':
      return <Layers className={className} aria-hidden="true" />;
    case 'sparkles':
      return <Sparkles className={className} aria-hidden="true" />;
    case 'bot':
      return <Bot className={className} aria-hidden="true" />;
  }
}
