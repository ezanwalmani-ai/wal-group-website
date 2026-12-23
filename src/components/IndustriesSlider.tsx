import React from 'react';
import {
  Activity,
  Building2,
  UtensilsCrossed,
  Film,
  Cpu,
  Factory,
  ShoppingCart,
  Bot,
} from 'lucide-react';
import { IndustrySlide } from '../types';
import { getOptimizedUnsplashUrl } from '../lib/imageOptimizer';

const INDUSTRIES: IndustrySlide[] = [
  {
    id: 'healthcare',
    name: 'Healthcare & Life Sciences',
    label: 'Healthcare',
    icon: 'activity',
    imageUrl: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=900&q=80',
    description: 'HIPAA-compliant digital marketing, medical practice growth, and patient acquisition pipelines.',
  },
  {
    id: 'bfsi',
    name: 'BFSI',
    label: 'Finance',
    icon: 'building',
    imageUrl: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=900&q=80',
    description: 'Trust-centric financial marketing, lead qualification, and brand authority campaigns.',
  },
  {
    id: 'hospitality',
    name: 'Hospitality',
    label: 'Hospitality',
    icon: 'utensils',
    imageUrl: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=900&q=80',
    description: 'Luxury hotel & restaurant branding, booking conversion funnels, and experiential marketing.',
  },
  {
    id: 'entertainment',
    name: 'Entertainment',
    label: 'Media',
    icon: 'film',
    imageUrl: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=900&q=80',
    description: 'High-impact multimedia promotion, event marketing, and social audience scaling.',
  },
  {
    id: 'tech',
    name: 'Technology & Software',
    label: 'Tech & SaaS',
    icon: 'cpu',
    imageUrl: 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=900&q=80',
    description: 'B2B SaaS demand generation, developer advocacy, and product-led content strategy.',
  },
  {
    id: 'manufacturing',
    name: 'Manufacturing & Distribution',
    label: 'Manufacturing',
    icon: 'factory',
    imageUrl: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=900&q=80',
    description: 'Industrial supplier visibility, B2B procurement funnels, and global distribution marketing.',
  },
  {
    id: 'ecommerce',
    name: 'Ecommerce & Retail',
    label: 'Retail',
    icon: 'cart',
    imageUrl: 'https://images.unsplash.com/photo-1556740758-90de374c12ad?auto=format&fit=crop&w=900&q=80',
    description: 'Omnichannel growth, cart recovery automations, and ROAS-optimized ad management.',
  },
  {
    id: 'ai-startups',
    name: 'AI Startups',
    label: 'AI',
    icon: 'bot',
    imageUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=900&q=80',
    description: 'Cutting-edge AI launch marketing, community building, and technical thought leadership.',
  },
];

// Duplicate once so translating from -50% to 0% loops seamlessly to the right
const MARQUEE_ITEMS = [...INDUSTRIES, ...INDUSTRIES];

const renderIcon = (iconName: string) => {
  switch (iconName) {
    case 'activity':
      return <Activity className="w-4 h-4 text-[#ff7700]" />;
    case 'building':
      return <Building2 className="w-4 h-4 text-[#ff7700]" />;
    case 'utensils':
      return <UtensilsCrossed className="w-4 h-4 text-[#ff7700]" />;
    case 'film':
      return <Film className="w-4 h-4 text-[#ff7700]" />;
    case 'cpu':
      return <Cpu className="w-4 h-4 text-[#ff7700]" />;
    case 'factory':
      return <Factory className="w-4 h-4 text-[#ff7700]" />;
    case 'cart':
      return <ShoppingCart className="w-4 h-4 text-[#ff7700]" />;
    case 'bot':
      return <Bot className="w-4 h-4 text-[#ff7700]" />;
    default:
      return <Building2 className="w-4 h-4 text-[#ff7700]" />;
  }
};

export const IndustriesSlider: React.FC = () => {
  return (
    <div className="relative w-full overflow-hidden industries-marquee-mask">
      {/* Endless rightward floating track */}
      <div className="flex w-max animate-industries-marquee-right">
        {MARQUEE_ITEMS.map((item, i) => (
          <div
            key={`${item.id}-${i}`}
            className="shrink-0 w-[280px] sm:w-[320px] pr-5"
          >
            <article className="h-full rounded-xl overflow-hidden bg-[#0a0a0c] border border-white/10 flex flex-col">
              <div className="aspect-[16/10] w-full overflow-hidden bg-[#111216]">
                <img
                  src={getOptimizedUnsplashUrl(item.imageUrl, 640, 80)}
                  alt={item.name}
                  width={640}
                  height={400}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover object-center"
                />
              </div>
              <div className="p-4 flex flex-col gap-2 flex-1">
                <div className="flex items-center gap-2 text-xs font-medium text-[#ff7700]">
                  {renderIcon(item.icon)}
                  <span>{item.label}</span>
                </div>
                <h3 className="text-base font-bold text-white leading-snug">
                  {item.name}
                </h3>
                <p className="text-xs sm:text-sm text-slate-400 leading-relaxed line-clamp-2">
                  {item.description}
                </p>
              </div>
            </article>
          </div>
        ))}
      </div>
    </div>
  );
};
