import React, { useState, useMemo, useEffect } from 'react';
import { Search, RotateCcw, Filter } from 'lucide-react';
import { GPXCategory, ResourceType } from './data/gpxResources';
import { getStoredCategories } from './data/storage';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { CategorySection } from './components/CategorySection';
import { ResourceCard } from './components/ResourceCard';
import { UsageTips } from './components/UsageTips';
import { Footer } from './components/Footer';
import { SummaryField, FaqAuthor } from './components/UpgradeSections';
import { AdminPage } from './components/AdminPage';
import { AdminLogin, ADMIN_AUTH_KEY } from './components/AdminLogin';

export default function App() {
  const [categories, setCategories] = useState<GPXCategory[]>(() => getStoredCategories());
  const [currentPath, setCurrentPath] = useState<string>(() => {
    if (typeof window === 'undefined') return '/';
    if (window.location.pathname.startsWith('/admin')) return '/admin';
    if (window.location.hash.startsWith('#/admin')) return '/admin';
    if (window.location.search.includes('admin')) return '/admin';
    return '/';
  });

  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    try {
      return (
        sessionStorage.getItem(ADMIN_AUTH_KEY) === 'true' ||
        localStorage.getItem(ADMIN_AUTH_KEY) === 'true'
      );
    } catch {
      return false;
    }
  });

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedType, setSelectedType] = useState<string>('全部');

  // Sync route on popstate and hashchange
  useEffect(() => {
    const handlePopState = () => {
      const path =
        window.location.pathname.startsWith('/admin') ||
        window.location.hash.startsWith('#/admin') ||
        window.location.search.includes('admin')
          ? '/admin'
          : '/';
      setCurrentPath(path);
    };

    window.addEventListener('popstate', handlePopState);
    window.addEventListener('hashchange', handlePopState);

    const handleStorageUpdate = () => {
      setCategories(getStoredCategories());
    };
    window.addEventListener('gpx_storage_updated', handleStorageUpdate);

    return () => {
      window.removeEventListener('popstate', handlePopState);
      window.removeEventListener('hashchange', handlePopState);
      window.removeEventListener('gpx_storage_updated', handleStorageUpdate);
    };
  }, []);

  const navigate = (path: string) => {
    try {
      window.history.pushState({}, '', path);
    } catch {
      window.location.hash = path === '/admin' ? '#/admin' : '#/';
    }
    setCurrentPath(path);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Filter types available
  const filterTypes: Array<'全部' | ResourceType> = [
    '全部',
    '網頁教學',
    'YouTube 教學',
    '官方網站',
  ];

  // Active categories for the front-end (exclude disabled)
  const activeCategories = useMemo(
    () => categories.filter((c) => c.enabled !== false),
    [categories],
  );

  // In-memory instant client-side filtering (pure static data)
  const isFiltering = searchQuery.trim().length > 0 || selectedType !== '全部';

  const filteredResources = useMemo(() => {
    if (!isFiltering) return [];

    const query = searchQuery.toLowerCase().trim();
    // Only search from active categories and enabled resources
    const all = activeCategories.flatMap((c) =>
      c.resources.filter((item) => item.enabled !== false),
    );

    return all.filter((item) => {
      const matchesType = selectedType === '全部' || item.type === selectedType;
      const matchesQuery =
        !query ||
        item.title.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query) ||
        (item.description && item.description.toLowerCase().includes(query));
      return matchesType && matchesQuery;
    });
  }, [searchQuery, selectedType, isFiltering, activeCategories]);

  const handleReset = () => {
    setSearchQuery('');
    setSelectedType('全部');
  };

  // Render Admin View if on /admin
  if (currentPath === '/admin') {
    if (!isAdminAuthenticated) {
      return (
        <AdminLogin
          onLoginSuccess={() => setIsAdminAuthenticated(true)}
          onBack={() => navigate('/')}
        />
      );
    }

    return (
      <AdminPage
        categories={categories}
        onUpdate={setCategories}
        onBack={() => navigate('/')}
        onLogout={() => {
          setIsAdminAuthenticated(false);
          try {
            sessionStorage.removeItem(ADMIN_AUTH_KEY);
            localStorage.removeItem(ADMIN_AUTH_KEY);
          } catch (err) {
            console.warn(err);
          }
        }}
      />
    );
  }

  // Otherwise, render Public Aggregator Front-end
  return (
    <div className="min-h-screen flex flex-col bg-slate-950 text-slate-100 antialiased selection:bg-emerald-500/30 selection:text-emerald-200">
      {/* Top Navigation */}
      <Navbar
        categories={activeCategories}
        onNavigateAdmin={() => navigate('/admin')}
      />

      {/* Main Content Area */}
      <main className="flex-grow">
        {/* Hero Section */}
        <Hero categories={activeCategories} />
        <SummaryField />

        {/* Resource Container */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-6">
          {/* Quick Search & Type Filter Bar */}
          <div className="mb-10 rounded-xl bg-slate-900/90 border border-slate-800 p-4 sm:p-5 shadow-lg shadow-black/20">
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
              {/* Search input */}
              <div className="relative flex-1">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                  <Search className="w-4 h-4" aria-hidden="true" />
                </div>
                <input
                  id="search-input"
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="搜尋教學資源、APP 名稱或關鍵字..."
                  className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-slate-950/80 border border-slate-700/80 text-white placeholder-slate-400 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:border-transparent min-h-[44px]"
                  aria-label="搜尋教學資源"
                />
              </div>

              {/* Type Filter Pills */}
              <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0 scrollbar-none" role="group" aria-label="教學類型篩選">
                <div className="hidden lg:flex items-center gap-1 text-xs text-slate-400 mr-1 shrink-0">
                  <Filter className="w-3.5 h-3.5 text-emerald-400" />
                  <span>類型：</span>
                </div>
                {filterTypes.map((type) => (
                  <button
                    key={type}
                    type="button"
                    onClick={() => setSelectedType(type)}
                    className={`whitespace-nowrap px-3 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors min-h-[44px] shrink-0 ${
                      selectedType === type
                        ? 'bg-emerald-600 text-white shadow-sm'
                        : 'bg-slate-850 text-slate-300 hover:text-white hover:bg-slate-800 border border-slate-800'
                    }`}
                    aria-pressed={selectedType === type}
                  >
                    {type}
                  </button>
                ))}

                {isFiltering && (
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex items-center gap-1 px-3 py-2 rounded-lg text-xs sm:text-sm font-medium text-slate-400 hover:text-white hover:bg-slate-800 transition-colors min-h-[44px] shrink-0 ml-1"
                    title="重設所有搜尋條件"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>清除</span>
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Conditional View: Filter Results or Categorized Sections */}
          {isFiltering ? (
            <div className="py-6">
              <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-800">
                <div>
                  <h2 className="text-xl sm:text-2xl font-bold text-white">
                    搜尋結果
                  </h2>
                  <p className="text-sm text-slate-400 mt-1">
                    共找到 {filteredResources.length} 筆相關教學資源
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleReset}
                  className="text-xs sm:text-sm text-emerald-400 hover:underline min-h-[44px] flex items-center"
                >
                  返回完整分類清單
                </button>
              </div>

              {filteredResources.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                  {filteredResources.map((resource) => (
                    <ResourceCard key={resource.id} resource={resource} />
                  ))}
                </div>
              ) : (
                <div className="text-center py-8 px-4 rounded-xl bg-slate-900/40 border border-slate-800/60">
                  <p className="text-slate-300 text-base font-medium">
                    沒有找到符合「{searchQuery}」的教學項目
                  </p>
                  <p className="text-slate-400 text-sm mt-2">
                    建議嘗試簡化關鍵字，或切換至「全部」分類檢視。
                  </p>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="mt-6 inline-flex items-center justify-center px-4 py-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-medium min-h-[44px]"
                  >
                    檢視所有教學
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div>
              {/* Categorized View */}
              {activeCategories.map((category) => (
                <CategorySection key={category.id} category={category} />
              ))}
            </div>
          )}

          {/* Usage Tips Section */}
          <UsageTips />
        </div>
      </main>

      {/* Footer */}
      <FaqAuthor />
      <Footer onNavigateAdmin={() => navigate('/admin')} />
    </div>
  );
}
