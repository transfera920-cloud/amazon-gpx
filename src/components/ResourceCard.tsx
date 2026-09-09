import React from 'react';
import { Globe, FileText, Play, ExternalLink, Clock } from 'lucide-react';
import { GPXResource } from '../data/gpxResources';

interface ResourceCardProps {
  resource: GPXResource;
}

export const ResourceCard: React.FC<ResourceCardProps> = ({ resource }) => {
  const isPending = resource.status === 'pending' || !resource.url;

  const getTypeIcon = () => {
    switch (resource.type) {
      case '官方網站':
        return <Globe className="w-4 h-4" aria-hidden="true" />;
      case '網頁教學':
        return <FileText className="w-4 h-4" aria-hidden="true" />;
      case 'YouTube 教學':
        return <Play className="w-4 h-4 fill-current" aria-hidden="true" />;
      default:
        return <ExternalLink className="w-4 h-4" aria-hidden="true" />;
    }
  };

  const getTypeBadgeStyle = () => {
    switch (resource.type) {
      case 'YouTube 教學':
        return 'bg-red-500/10 text-red-400 border-red-500/20';
      case '網頁教學':
        return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20';
      case '官方網站':
        return 'bg-teal-500/10 text-teal-300 border-teal-500/20';
      default:
        return 'bg-slate-700/30 text-slate-300 border-slate-700/50';
    }
  };

  return (
    <article
      id={`resource-${resource.id}`}
      className="group relative flex flex-col justify-between rounded-xl bg-slate-900/80 border border-slate-800 p-5 sm:p-6 transition-all duration-200 hover:border-slate-700 hover:bg-slate-850 hover:shadow-lg hover:shadow-emerald-950/20"
    >
      <div>
        {/* Type Badge & Status */}
        <div className="flex items-center justify-between gap-2 mb-3.5">
          <span
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border ${getTypeBadgeStyle()}`}
          >
            {getTypeIcon()}
            <span>{resource.type}</span>
          </span>

          {isPending && (
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[11px] font-medium bg-amber-500/10 text-amber-400 border border-amber-500/20">
              <Clock className="w-3 h-3" />
              待設定
            </span>
          )}
        </div>

        {/* Title */}
        <h3 className="text-lg font-semibold text-slate-100 leading-snug mb-2 group-hover:text-emerald-300 transition-colors">
          {resource.title}
        </h3>

        {/* Description */}
        {resource.description && (
          <p className="text-sm text-slate-400 leading-relaxed mb-6">
            {resource.description}
          </p>
        )}
      </div>

      {/* Action Button */}
      <div className="pt-2 mt-auto">
        {isPending ? (
          <div
            className="flex items-center justify-center w-full min-h-[44px] px-4 py-2.5 rounded-lg bg-slate-800/60 border border-slate-700/50 text-slate-400 text-sm font-medium cursor-not-allowed select-none"
            aria-disabled="true"
          >
            待官方網址設定
          </div>
        ) : (
          <a
            id={`btn-${resource.id}`}
            href={resource.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 w-full min-h-[44px] px-4 py-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 active:bg-emerald-700 text-white text-sm font-medium transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:ring-offset-2 focus:ring-offset-slate-900"
            aria-label={`前往教學：${resource.title}（新視窗開啟）`}
          >
            <span>前往教學</span>
            <ExternalLink className="w-4 h-4 shrink-0 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
          </a>
        )}
      </div>
    </article>
  );
};
