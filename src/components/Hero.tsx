import React from 'react';
import { Compass, ShieldCheck, Map, ArrowDown } from 'lucide-react';
import { GPXCategory, GPX_CATEGORIES } from '../data/gpxResources';

interface HeroProps {
  categories?: GPXCategory[];
}

export const Hero: React.FC<HeroProps> = ({ categories = GPX_CATEGORIES }) => {
  const activeCategories = categories.filter((c) => c.enabled !== false);

  return (
    <section className="relative overflow-hidden pt-12 pb-16 md:pt-20 md:pb-24 border-b border-slate-800">
      {/* Local SVG Mountain & Topo Contours Graphic Background */}
      <div className="absolute inset-0 pointer-events-none opacity-20" aria-hidden="true">
        <svg
          className="w-full h-full object-cover"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1200 600"
          preserveAspectRatio="xMidYMid slice"
        >
          <defs>
            <linearGradient id="topo-fade" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#10b981" stopOpacity="0.4" />
              <stop offset="50%" stopColor="#047857" stopOpacity="0.15" />
              <stop offset="100%" stopColor="#0f172a" stopOpacity="0" />
            </linearGradient>
          </defs>
          {/* Topographic Elevation Curves */}
          <path
            d="M-50 450 C 200 420, 350 480, 600 430 C 850 380, 1000 460, 1250 410"
            fill="none"
            stroke="#10b981"
            strokeWidth="1.5"
            strokeDasharray="4 6"
          />
          <path
            d="M-50 380 C 180 340, 420 400, 650 350 C 880 300, 1050 390, 1250 330"
            fill="none"
            stroke="#10b981"
            strokeWidth="1.5"
            strokeOpacity="0.5"
          />
          <path
            d="M-50 300 C 220 260, 450 310, 700 250 C 950 190, 1100 290, 1250 220"
            fill="none"
            stroke="#10b981"
            strokeWidth="1.2"
            strokeOpacity="0.35"
          />
          <path
            d="M-50 220 C 250 180, 500 220, 750 160 C 1000 100, 1150 200, 1250 130"
            fill="none"
            stroke="#10b981"
            strokeWidth="1"
            strokeOpacity="0.2"
          />
          {/* Stylized Mountain Peaks Silhouette */}
          <polygon
            points="0,600 280,340 450,440 680,260 880,410 1050,310 1200,430 1200,600"
            fill="url(#topo-fade)"
          />
        </svg>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Organization Tag */}
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-900/90 border border-emerald-500/30 text-emerald-400 text-xs sm:text-sm font-medium mb-6">
          <Compass className="w-4 h-4" />
          <span>亞馬遜國家山岳協會｜戶外安全與登山導航</span>
        </div>

        {/* Single H1 Title for the site */}
        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-tight sm:leading-tight">
          GPX 教學匯整
        </h1>

        {/* Subtitle */}
        <p className="mt-4 sm:mt-6 text-lg sm:text-xl text-emerald-300/90 font-medium max-w-3xl mx-auto leading-relaxed">
          快速學會離線地圖、GPX 匯入與航跡紀錄，提升登山導航能力與安全性。
        </p>

        {/* Brief Intro */}
        <div className="mt-4 sm:mt-6 text-base sm:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed">
          整理不同平台的 GPX、離線地圖與航跡紀錄教學，方便山友依照使用的 APP 與需求快速找到學習資源。
        </div>

        {/* Feature Highlights Badges */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3 sm:gap-4 text-xs sm:text-sm text-slate-300">
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-900/80 border border-slate-800">
            <Map className="w-4 h-4 text-emerald-400" />
            <span>4 大主流登山 APP 完整收錄</span>
          </div>
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-900/80 border border-slate-800">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>離線地圖事前下載指引</span>
          </div>
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-900/80 border border-slate-800">
            <Compass className="w-4 h-4 text-emerald-400" />
            <span>航跡匯入與即時偏離預防</span>
          </div>
        </div>

        {/* Fast Category Navigation Buttons */}
        <div className="mt-10 pt-8 border-t border-slate-800/80">
          <p className="text-xs font-semibold tracking-wider text-slate-400 uppercase mb-4">
            快速瀏覽教學分類
          </p>
          <div className="flex flex-wrap justify-center gap-2 sm:gap-3">
            {activeCategories.map((category) => (
              <a
                key={category.id}
                href={`#${category.id}`}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-800 hover:border-emerald-500/40 text-slate-200 hover:text-white text-sm font-medium transition-colors min-h-[44px]"
              >
                <span>{category.name}</span>
                <ArrowDown className="w-3.5 h-3.5 text-emerald-400" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
