import React from 'react';
import { Compass, MapPin, Navigation, BookOpen } from 'lucide-react';
import { GPXCategory } from '../data/gpxResources';
import { ResourceCard } from './ResourceCard';

interface CategorySectionProps {
  category: GPXCategory;
}

export const CategorySection: React.FC<CategorySectionProps> = ({ category }) => {
  const headingText = /[A-Za-z]$/.test(category.name)
    ? `${category.name} 教學`
    : `${category.name}教學`;

  const getCategoryIcon = (id: string) => {
    switch (id) {
      case 'hikingbook':
        return <BookOpen className="w-5 h-5 text-emerald-400" aria-hidden="true" />;
      case 'luye':
        return <Compass className="w-5 h-5 text-emerald-400" aria-hidden="true" />;
      case 'biji':
        return <MapPin className="w-5 h-5 text-emerald-400" aria-hidden="true" />;
      case 'shanlin':
        return <Navigation className="w-5 h-5 text-emerald-400" aria-hidden="true" />;
      default:
        return <Compass className="w-5 h-5 text-emerald-400" aria-hidden="true" />;
    }
  };

  return (
    <section
      id={category.id}
      aria-labelledby={`heading-${category.id}`}
      className="scroll-mt-24 pt-12 pb-8 border-b border-slate-800/80 last:border-b-0"
    >
      <div className="flex items-start gap-3 mb-3">
        <div className="p-2 rounded-lg bg-emerald-500/10 border border-emerald-500/20 mt-0.5 shrink-0">
          {getCategoryIcon(category.id)}
        </div>
        <div>
          <h2
            id={`heading-${category.id}`}
            className="text-2xl sm:text-3xl font-bold text-white tracking-tight"
          >
            {headingText}
          </h2>
          <p className="mt-1.5 text-base text-slate-300">
            {category.description}
          </p>
        </div>
      </div>

      {/* Grid of Resource Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mt-6">
        {category.resources
          .filter((resource) => resource.enabled !== false)
          .map((resource) => (
            <ResourceCard key={resource.id} resource={resource} />
          ))}
      </div>
    </section>
  );
};
