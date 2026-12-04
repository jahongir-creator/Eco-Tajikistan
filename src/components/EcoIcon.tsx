import {
  Award,
  Bus,
  Car,
  Compass,
  Droplets,
  Flame,
  Home,
  Leaf,
  Lightbulb,
  Mountain,
  Package,
  PawPrint,
  Plug,
  Recycle,
  ShieldCheck,
  ShoppingBag,
  ShowerHead,
  Snowflake,
  Sprout,
  Sun,
  Trash2,
  Trees,
  Waves,
  Wind,
  Wrench,
  Zap,
} from 'lucide-react';
import React from 'react';
import { IconKey } from '../data/types';

interface EcoIconProps {
  name: IconKey;
  className?: string;
}

export const EcoIcon: React.FC<EcoIconProps> = ({ name, className = 'w-5 h-5' }) => {
  switch (name) {
    case 'droplets':
      return <Droplets className={className} />;
    case 'sprout':
      return <Sprout className={className} />;
    case 'wrench':
      return <Wrench className={className} />;
    case 'shower':
      return <ShowerHead className={className} />;
    case 'recycle':
      return <Recycle className={className} />;
    case 'zap':
      return <Zap className={className} />;
    case 'lightbulb':
      return <Lightbulb className={className} />;
    case 'plug':
      return <Plug className={className} />;
    case 'sun':
      return <Sun className={className} />;
    case 'flame':
      return <Flame className={className} />;
    case 'shopping-bag':
      return <ShoppingBag className={className} />;
    case 'trash':
      return <Trash2 className={className} />;
    case 'leaf':
      return <Leaf className={className} />;
    case 'package':
      return <Package className={className} />;
    case 'wind':
      return <Wind className={className} />;
    case 'home':
      return <Home className={className} />;
    case 'bus':
      return <Bus className={className} />;
    case 'car':
      return <Car className={className} />;
    case 'trees':
      return <Trees className={className} />;
    case 'shield':
      return <ShieldCheck className={className} />;
    case 'mountain':
      return <Mountain className={className} />;
    case 'snowflake':
      return <Snowflake className={className} />;
    case 'waves':
      return <Waves className={className} />;
    case 'compass':
      return <Compass className={className} />;
    case 'award':
      return <Award className={className} />;
    case 'paw':
      return <PawPrint className={className} />;
  }
};
