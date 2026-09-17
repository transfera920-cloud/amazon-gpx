import React, { useState } from 'react';
import { Menu, X, Settings } from 'lucide-react';
import { GPXCategory, GPX_CATEGORIES } from '../data/gpxResources';

interface NavbarProps {
  categories?: GPXCategory[];
  onNavigateAdmin?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  categories = GPX_CATEGORIES,
  onNavigateAdmin,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const activeCategories = categories.filter((c) => c.enabled !== false);

  return (
    <header className="sticky top-0 z-40 w-full backdrop-blur-md bg-slate-950/90 border-b border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo & Association Name */}
          <a
            href="https://amazon-hike.com/"
            className="flex items-center gap-3 group focus:outline-none focus:ring-2 focus:ring-emerald-400 rounded-lg p-1"
            aria-label="前往亞馬遜國家山岳協會官方網站"
          >
            {/* Local Mountain Peak SVG */}
            <div className="w-9 h-9 rounded-lg bg-emerald-950/80 border border-emerald-500/30 flex items-center justify-center text-emerald-400 group-hover:border-emerald-400 transition-colors">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="w-5 h-5"
                aria-hidden="true"
              >
                <path d="m8 3 4 8 5-5 5 15H2L8 3z" />
                <path d="M4.14 15.08 8 9l3.5 6" strokeOpacity="0.6" />
              </svg>
            </div>
            <div>
              <div className="text-xs font-medium text-emerald-400 tracking-wider">
                亞馬遜國家山岳協會
              </div>
              <div className="text-sm sm:text-base font-semibold text-white group-hover:text-emerald-300 transition-colors">
                第13章：GPX 教學匯整
              </div>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-1 lg:gap-2" aria-label="主要選單">
            {activeCategories.map((category) => (
              <a
                key={category.id}
                href={`#${category.id}`}
                className="px-3 py-1.5 text-sm font-medium text-slate-300 hover:text-white hover:bg-slate-900 rounded-md transition-colors"
              >
                {category.name}
              </a>
            ))}
            <a
              href="#tips"
              className="px-3 py-1.5 text-sm font-medium text-emerald-400 hover:text-emerald-300 hover:bg-emerald-950/30 rounded-md transition-colors"
            >
              使用提醒
            </a>
            {onNavigateAdmin && (
              <button
                type="button"
                onClick={onNavigateAdmin}
                className="ml-2 inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-400 hover:text-white hover:bg-slate-900 rounded-md transition-colors border border-slate-800"
                title="進入教學管理後台"
              >
                <Settings className="w-3.5 h-3.5" />
                <span>後台</span>
              </button>
            )}
          </nav>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden items-center gap-2">
            {onNavigateAdmin && (
              <button
                type="button"
                onClick={onNavigateAdmin}
                className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-400 min-h-[44px] min-w-[44px] flex items-center justify-center border border-slate-800"
                aria-label="管理後台"
                title="管理後台"
              >
                <Settings className="w-4 h-4" />
              </button>
            )}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="inline-flex items-center justify-center p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-400 min-h-[44px] min-w-[44px]"
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? '關閉選單' : '開啟選單'}
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6" aria-hidden="true" />
              ) : (
                <Menu className="w-6 h-6" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-slate-950 border-b border-slate-800 px-4 pt-2 pb-4 space-y-1">
          {activeCategories.map((category) => (
            <a
              key={category.id}
              href={`#${category.id}`}
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2.5 rounded-lg text-base font-medium text-slate-200 hover:bg-slate-900 hover:text-white min-h-[44px] flex items-center"
            >
              {category.name}
            </a>
          ))}
          <a
            href="#tips"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2.5 rounded-lg text-base font-medium text-emerald-400 hover:bg-emerald-950/30 min-h-[44px] flex items-center"
          >
            使用提醒
          </a>
          {onNavigateAdmin && (
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onNavigateAdmin();
              }}
              className="w-full text-left px-3 py-2.5 rounded-lg text-base font-medium text-slate-400 hover:bg-slate-900 hover:text-white min-h-[44px] flex items-center gap-2 border-t border-slate-900 mt-2"
            >
              <Settings className="w-4 h-4" />
              <span>管理後台 (/admin)</span>
            </button>
          )}
        </div>
      )}
    </header>
  );
};
