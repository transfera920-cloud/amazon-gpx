import React from 'react';
import { ArrowUp, Settings } from 'lucide-react';

interface FooterProps {
  onNavigateAdmin?: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigateAdmin }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-slate-800/80 bg-slate-950 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400"></span>
              <a
                href="https://amazon-hike.com/"
                className="text-base font-semibold text-white hover:text-emerald-300 transition-colors"
                aria-label="前往亞馬遜國家山岳協會官方網站"
              >
                亞馬遜國家山岳協會
              </a>
            </div>
            <p className="mt-1 text-sm text-slate-400 max-w-md">
              GPX 教學資源超連結整理頁。推廣離線地圖、登山導航與航跡紀錄技能，協助山友安全徜徉山林。
            </p>
          </div>

          <div className="flex items-center gap-3">
            {onNavigateAdmin && (
              <button
                type="button"
                onClick={onNavigateAdmin}
                className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-lg bg-slate-900/60 hover:bg-slate-850 border border-slate-800/80 text-slate-400 hover:text-slate-200 text-xs sm:text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-emerald-400 min-h-[44px]"
                aria-label="前往管理後台"
              >
                <Settings className="w-3.5 h-3.5" />
                <span>管理後台</span>
              </button>
            )}
            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-slate-900 hover:bg-slate-850 border border-slate-800 text-slate-300 hover:text-white text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-emerald-400 min-h-[44px]"
              aria-label="返回頁面頂端"
            >
              <span>返回頂端</span>
              <ArrowUp className="w-4 h-4 text-emerald-400" />
            </button>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-slate-900 text-center text-xs text-slate-500 flex flex-col sm:flex-row justify-between items-center gap-2">
          <span>© {new Date().getFullYear()} 亞馬遜國家山岳協會. 本站為純靜態公益導航教學資源整理頁。</span>
          <span>所有商標與教學連結版權均屬原作者及各平台所有。</span>
        </div>
      </div>
    </footer>
  );
};
