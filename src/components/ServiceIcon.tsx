import {
  Cable,
  Droplets,
  Flame,
  Gauge,
  Pipette,
  ToggleRight,
  Waves,
  Wrench,
  Zap,
} from 'lucide-react';
import type { ServiceItem } from '../types/site.ts';

interface ServiceIconProps {
  name: ServiceItem['iconName'];
  className?: string;
}

export function ServiceIcon({ name, className = 'w-5 h-5' }: ServiceIconProps) {
  switch (name) {
    case 'Droplets':
      return <Droplets className={className} aria-hidden="true" />;
    case 'Waves':
      return <Waves className={className} aria-hidden="true" />;
    case 'Flame':
      return <Flame className={className} aria-hidden="true" />;
    case 'Gauge':
      return <Gauge className={className} aria-hidden="true" />;
    case 'Pipette':
      return <Pipette className={className} aria-hidden="true" />;
    case 'Zap':
      return <Zap className={className} aria-hidden="true" />;
    case 'ToggleRight':
      return <ToggleRight className={className} aria-hidden="true" />;
    case 'Cable':
      return <Cable className={className} aria-hidden="true" />;
    case 'Wrench':
    default:
      return <Wrench className={className} aria-hidden="true" />;
  }
}
