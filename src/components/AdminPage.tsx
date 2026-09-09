import React, { useState } from 'react';
import {
  ArrowLeft,
  Plus,
  Edit2,
  Trash2,
  ArrowUp,
  ArrowDown,
  Eye,
  EyeOff,
  RotateCcw,
  Check,
  ExternalLink,
  FolderPlus,
  Globe,
  FileText,
  Play,
  HelpCircle,
  X,
  AlertTriangle,
  LogOut,
  User,
} from 'lucide-react';
import { GPXCategory, GPXResource, ResourceType } from '../data/gpxResources';
import { saveStoredCategories, resetToDefaultCategories } from '../data/storage';

interface AdminPageProps {
  categories: GPXCategory[];
  onUpdate: (updated: GPXCategory[]) => void;
  onBack: () => void;
  onLogout?: () => void;
}

export const AdminPage: React.FC<AdminPageProps> = ({
  categories,
  onUpdate,
  onBack,
  onLogout,
}) => {
  // Tab state: 'resources' | 'categories'
  const [activeTab, setActiveTab] = useState<'resources' | 'categories'>('resources');

  // Filter resource by category in admin list
  const [selectedCategoryFilter, setSelectedCategoryFilter] = useState<string>('all');

  // Toast notification
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 2800);
  };

  // ----------------------------------------------------
  // Resource Modal State (Add / Edit)
  // ----------------------------------------------------
  const [resourceModalOpen, setResourceModalOpen] = useState(false);
  const [editingResource, setEditingResource] = useState<GPXResource | null>(null);
  const [resourceForm, setResourceForm] = useState({
    categoryId: '',
    title: '',
    description: '',
    type: '網頁教學' as ResourceType,
    url: '',
    enabled: true,
  });

  // ----------------------------------------------------
  // Category Modal State (Add / Edit)
  // ----------------------------------------------------
  const [categoryModalOpen, setCategoryModalOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState<GPXCategory | null>(null);
  const [categoryForm, setCategoryForm] = useState({
    name: '',
    description: '',
    enabled: true,
  });

  // ----------------------------------------------------
  // Resource Actions
  // ----------------------------------------------------
  const handleOpenAddResource = (defaultCategoryId?: string) => {
    const firstCatId = defaultCategoryId || categories[0]?.id || '';
    setEditingResource(null);
    setResourceForm({
      categoryId: firstCatId,
      title: '',
      description: '',
      type: '網頁教學',
      url: '',
      enabled: true,
    });
    setResourceModalOpen(true);
  };

  const handleOpenEditResource = (resource: GPXResource, categoryId: string) => {
    setEditingResource(resource);
    setResourceForm({
      categoryId,
      title: resource.title,
      description: resource.description || '',
      type: resource.type,
      url: resource.url || '',
      enabled: resource.enabled !== false,
    });
    setResourceModalOpen(true);
  };

  const handleSaveResource = (e: React.FormEvent) => {
    e.preventDefault();
    if (!resourceForm.title.trim()) {
      alert('請輸入教學標題');
      return;
    }
    if (!resourceForm.categoryId) {
      alert('請選擇所屬分類');
      return;
    }

    const targetCategory = categories.find((c) => c.id === resourceForm.categoryId);
    const categoryName = targetCategory ? targetCategory.name : '';

    let updated = [...categories];

    if (editingResource) {
      // 編輯現有資源
      updated = updated.map((cat) => {
        // 先從舊分類移除該資源（若有跨分類移動）
        const filteredRes = cat.resources.filter((r) => r.id !== editingResource.id);
        if (cat.id === resourceForm.categoryId) {
          // 加入或更新至新分類
          const updatedItem: GPXResource = {
            ...editingResource,
            category: categoryName,
            title: resourceForm.title.trim(),
            description: resourceForm.description.trim(),
            type: resourceForm.type,
            url: resourceForm.url.trim(),
            enabled: resourceForm.enabled,
            status: resourceForm.url.trim() ? 'published' : 'pending',
          };
          return {
            ...cat,
            resources: [...filteredRes, updatedItem],
          };
        }
        return {
          ...cat,
          resources: filteredRes,
        };
      });
      showToast(`已儲存教學：${resourceForm.title}`);
    } else {
      // 新增資源
      const newResource: GPXResource = {
        id: `res-${Date.now()}`,
        category: categoryName,
        title: resourceForm.title.trim(),
        description: resourceForm.description.trim(),
        type: resourceForm.type,
        url: resourceForm.url.trim(),
        enabled: resourceForm.enabled,
        status: resourceForm.url.trim() ? 'published' : 'pending',
      };

      updated = updated.map((cat) => {
        if (cat.id === resourceForm.categoryId) {
          return {
            ...cat,
            resources: [...cat.resources, newResource],
          };
        }
        return cat;
      });
      showToast(`已新增教學：${resourceForm.title}`);
    }

    onUpdate(updated);
    saveStoredCategories(updated);
    setResourceModalOpen(false);
  };

  const handleToggleResource = (resourceId: string, categoryId: string) => {
    const updated = categories.map((cat) => {
      if (cat.id === categoryId) {
        return {
          ...cat,
          resources: cat.resources.map((r) =>
            r.id === resourceId ? { ...r, enabled: r.enabled === false ? true : false } : r,
          ),
        };
      }
      return cat;
    });

    onUpdate(updated);
    saveStoredCategories(updated);
    showToast('已更新啟用狀態');
  };

  const handleDeleteResource = (resourceId: string, categoryId: string, title: string) => {
    if (!window.confirm(`確定要刪除「${title}」這筆教學資源嗎？此動作將從清單中移除。`)) {
      return;
    }

    const updated = categories.map((cat) => {
      if (cat.id === categoryId) {
        return {
          ...cat,
          resources: cat.resources.filter((r) => r.id !== resourceId),
        };
      }
      return cat;
    });

    onUpdate(updated);
    saveStoredCategories(updated);
    showToast(`已刪除教學：${title}`);
  };

  const handleMoveResource = (
    categoryId: string,
    index: number,
    direction: 'up' | 'down',
  ) => {
    const updated = categories.map((cat) => {
      if (cat.id === categoryId) {
        const newResources = [...cat.resources];
        const targetIndex = direction === 'up' ? index - 1 : index + 1;
        if (targetIndex < 0 || targetIndex >= newResources.length) return cat;

        const temp = newResources[index];
        newResources[index] = newResources[targetIndex];
        newResources[targetIndex] = temp;

        return {
          ...cat,
          resources: newResources,
        };
      }
      return cat;
    });

    onUpdate(updated);
    saveStoredCategories(updated);
    showToast('已調整教學排序');
  };

  // ----------------------------------------------------
  // Category Actions
  // ----------------------------------------------------
  const handleOpenAddCategory = () => {
    setEditingCategory(null);
    setCategoryForm({
      name: '',
      description: '',
      enabled: true,
    });
    setCategoryModalOpen(true);
  };

  const handleOpenEditCategory = (category: GPXCategory) => {
    setEditingCategory(category);
    setCategoryForm({
      name: category.name,
      description: category.description || '',
      enabled: category.enabled !== false,
    });
    setCategoryModalOpen(true);
  };

  const handleSaveCategory = (e: React.FormEvent) => {
    e.preventDefault();
    if (!categoryForm.name.trim()) {
      alert('請輸入分類名稱');
      return;
    }

    let updated = [...categories];

    if (editingCategory) {
      updated = updated.map((c) =>
        c.id === editingCategory.id
          ? {
              ...c,
              name: categoryForm.name.trim(),
              description: categoryForm.description.trim(),
              enabled: categoryForm.enabled,
              resources: c.resources.map((r) => ({
                ...r,
                category: categoryForm.name.trim(),
              })),
            }
          : c,
      );
      showToast(`已儲存分類：${categoryForm.name}`);
    } else {
      const newCat: GPXCategory = {
        id: `cat-${Date.now()}`,
        name: categoryForm.name.trim(),
        description: categoryForm.description.trim(),
        enabled: categoryForm.enabled,
        resources: [],
      };
      updated = [...updated, newCat];
      showToast(`已新增分類：${categoryForm.name}`);
    }

    onUpdate(updated);
    saveStoredCategories(updated);
    setCategoryModalOpen(false);
  };

  const handleToggleCategory = (categoryId: string) => {
    const updated = categories.map((c) =>
      c.id === categoryId ? { ...c, enabled: c.enabled === false ? true : false } : c,
    );
    onUpdate(updated);
    saveStoredCategories(updated);
    showToast('已更新分類啟用狀態');
  };

  const handleDeleteCategory = (category: GPXCategory) => {
    if (category.resources.length > 0) {
      if (
        !window.confirm(
          `分類「${category.name}」內目前尚有 ${category.resources.length} 筆教學資源。確定要一併刪除此分類及其所有教學嗎？`,
        )
      ) {
        return;
      }
    } else {
      if (!window.confirm(`確定要刪除分類「${category.name}」嗎？`)) {
        return;
      }
    }

    const updated = categories.filter((c) => c.id !== category.id);
    onUpdate(updated);
    saveStoredCategories(updated);
    showToast(`已刪除分類：${category.name}`);
  };

  const handleMoveCategory = (index: number, direction: 'up' | 'down') => {
    const targetIndex = direction === 'up' ? index - 1 : index + 1;
    if (targetIndex < 0 || targetIndex >= categories.length) return;

    const updated = [...categories];
    const temp = updated[index];
    updated[index] = updated[targetIndex];
    updated[targetIndex] = temp;

    onUpdate(updated);
    saveStoredCategories(updated);
    showToast('已調整分類排序');
  };

  // ----------------------------------------------------
  // Reset to Default
  // ----------------------------------------------------
  const handleResetToDefault = () => {
    if (
      window.confirm(
        '確定要將所有分類與教學資源還原為「初始預設資料」嗎？\n（包含 4 大預設分類與 12 筆官方收錄教學，自訂新增的項目將被重置）',
      )
    ) {
      const restored = resetToDefaultCategories();
      onUpdate(restored);
      showToast('已成功還原為初始教學資料');
    }
  };

  // Type helper for badge
  const renderTypeIcon = (type: ResourceType) => {
    switch (type) {
      case 'YouTube 教學':
        return <Play className="w-3.5 h-3.5 text-red-400 fill-current" />;
      case '網頁教學':
        return <FileText className="w-3.5 h-3.5 text-emerald-400" />;
      case '官方網站':
        return <Globe className="w-3.5 h-3.5 text-teal-400" />;
      default:
        return <HelpCircle className="w-3.5 h-3.5 text-slate-400" />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col antialiased">
      {/* Toast Popup */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed top-5 right-5 z-50 flex items-center gap-2 px-4 py-3 rounded-xl bg-emerald-600 text-white text-sm font-medium shadow-2xl border border-emerald-400/40 animate-in fade-in slide-in-from-top-4 duration-200"
        >
          <Check className="w-4 h-4 shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Admin Top Bar */}
      <header className="sticky top-0 z-30 bg-slate-900/95 backdrop-blur border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={onBack}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-sm font-medium transition-colors min-h-[44px]"
                aria-label="返回前台首頁"
              >
                <ArrowLeft className="w-4 h-4" />
                <span className="hidden sm:inline">返回前台</span>
              </button>
              <div>
                <h1 className="text-lg sm:text-xl font-bold text-white tracking-tight">
                  GPX 教學匯整｜管理後台
                </h1>
                <p className="text-xs text-slate-400 hidden sm:block">
                  管理外部教學超連結、分類與排序（儲存於瀏覽器 LocalStorage）
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <div className="hidden md:flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-slate-800/60 border border-slate-700/50 text-xs text-slate-300">
                <User className="w-3.5 h-3.5 text-emerald-400" />
                <span>管理者：<strong className="font-mono text-emerald-300">yy661003</strong></span>
              </div>

              <button
                type="button"
                onClick={handleResetToDefault}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-slate-800/80 hover:bg-rose-950/50 hover:text-rose-300 hover:border-rose-800 border border-slate-700/60 text-slate-300 text-xs sm:text-sm font-medium transition-colors min-h-[44px]"
                title="清除修改並重設為初始教學資料"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>還原預設</span>
              </button>

              {onLogout && (
                <button
                  type="button"
                  onClick={onLogout}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-slate-800 hover:bg-slate-750 text-slate-300 hover:text-rose-300 border border-slate-700/60 text-xs sm:text-sm font-medium transition-colors min-h-[44px]"
                  title="登出管理後台"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span>登出</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Main Admin Content */}
      <main className="flex-grow max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        {/* Navigation Tabs & Quick Action Buttons */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 mb-6 pb-4 border-b border-slate-800">
          <div className="flex items-center gap-2 bg-slate-900 p-1 rounded-xl border border-slate-800">
            <button
              type="button"
              onClick={() => setActiveTab('resources')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors min-h-[40px] flex items-center gap-2 ${
                activeTab === 'resources'
                  ? 'bg-emerald-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <span>教學資源列表</span>
              <span className="text-xs px-2 py-0.5 rounded-full bg-slate-950/60">
                {categories.reduce((acc, c) => acc + c.resources.length, 0)}
              </span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('categories')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors min-h-[40px] flex items-center gap-2 ${
                activeTab === 'categories'
                  ? 'bg-emerald-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <span>分類管理</span>
              <span className="text-xs px-2 py-0.5 rounded-full bg-slate-950/60">
                {categories.length}
              </span>
            </button>
          </div>

          <div className="flex items-center gap-2">
            {activeTab === 'resources' ? (
              <button
                type="button"
                onClick={() => handleOpenAddResource()}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-medium shadow-md transition-colors min-h-[44px] w-full sm:w-auto"
              >
                <Plus className="w-4 h-4" />
                <span>新增教學資源</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={handleOpenAddCategory}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-medium shadow-md transition-colors min-h-[44px] w-full sm:w-auto"
              >
                <FolderPlus className="w-4 h-4" />
                <span>新增分類</span>
              </button>
            )}
          </div>
        </div>

        {/* TAB 1: RESOURCES MANAGEMENT */}
        {activeTab === 'resources' && (
          <div className="space-y-6">
            {/* Filter by category bar */}
            <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
              <span className="text-xs text-slate-400 whitespace-nowrap">篩選分類：</span>
              <button
                type="button"
                onClick={() => setSelectedCategoryFilter('all')}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap min-h-[36px] ${
                  selectedCategoryFilter === 'all'
                    ? 'bg-slate-700 text-white'
                    : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
                }`}
              >
                全部分類 ({categories.reduce((acc, c) => acc + c.resources.length, 0)})
              </button>
              {categories.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setSelectedCategoryFilter(c.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap min-h-[36px] ${
                    selectedCategoryFilter === c.id
                      ? 'bg-emerald-700 text-white'
                      : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
                  }`}
                >
                  {c.name} ({c.resources.length})
                </button>
              ))}
            </div>

            {/* List grouped by Categories */}
            {categories
              .filter(
                (cat) =>
                  selectedCategoryFilter === 'all' || cat.id === selectedCategoryFilter,
              )
              .map((cat) => (
                <div
                  key={cat.id}
                  className="rounded-xl bg-slate-900/80 border border-slate-800 overflow-hidden shadow-sm"
                >
                  {/* Category Header */}
                  <div className="bg-slate-850/80 px-4 sm:px-6 py-3.5 border-b border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="text-base font-bold text-white">{cat.name}</span>
                      {cat.enabled === false && (
                        <span className="text-[11px] px-2 py-0.5 rounded bg-amber-500/10 text-amber-400 border border-amber-500/20">
                          分類已停用（前台隱藏）
                        </span>
                      )}
                      <span className="text-xs text-slate-400">
                        （{cat.resources.length} 筆教學）
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleOpenAddResource(cat.id)}
                      className="inline-flex items-center gap-1 text-xs text-emerald-400 hover:text-emerald-300 font-medium py-1 self-start sm:self-auto"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>在此分類新增教學</span>
                    </button>
                  </div>

                  {/* Resources in this category */}
                  {cat.resources.length === 0 ? (
                    <div className="py-8 text-center text-slate-500 text-sm">
                      此分類目前尚無教學資源，請點擊上方按鈕新增。
                    </div>
                  ) : (
                    <div className="divide-y divide-slate-800/60">
                      {cat.resources.map((resource, idx) => {
                        const isEnabled = resource.enabled !== false;
                        return (
                          <div
                            key={resource.id}
                            className={`p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4 transition-colors ${
                              isEnabled ? 'hover:bg-slate-850/40' : 'bg-slate-950/40 opacity-70'
                            }`}
                          >
                            <div className="flex-1 min-w-0">
                              {/* Meta Info */}
                              <div className="flex flex-wrap items-center gap-2 mb-1.5">
                                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs font-medium bg-slate-800 border border-slate-700 text-slate-300">
                                  {renderTypeIcon(resource.type)}
                                  <span>{resource.type}</span>
                                </span>

                                {isEnabled ? (
                                  <span className="inline-flex items-center gap-1 text-[11px] px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                                    <Eye className="w-3 h-3" />
                                    前台顯示中
                                  </span>
                                ) : (
                                  <span className="inline-flex items-center gap-1 text-[11px] px-2 py-0.5 rounded-full bg-slate-800 text-slate-400 border border-slate-700">
                                    <EyeOff className="w-3 h-3" />
                                    已停用（隱藏）
                                  </span>
                                )}

                                {!resource.url && (
                                  <span className="text-[11px] px-2 py-0.5 rounded bg-amber-500/10 text-amber-400 border border-amber-500/20">
                                    待設定網址
                                  </span>
                                )}
                              </div>

                              {/* Title */}
                              <h3 className="text-base font-semibold text-white truncate">
                                {resource.title}
                              </h3>

                              {/* Description */}
                              {resource.description && (
                                <p className="text-xs text-slate-400 mt-1 line-clamp-1">
                                  {resource.description}
                                </p>
                              )}

                              {/* URL Link */}
                              {resource.url ? (
                                <a
                                  href={resource.url}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1 text-xs text-slate-400 hover:text-emerald-400 mt-1.5 truncate max-w-full"
                                  title={resource.url}
                                >
                                  <ExternalLink className="w-3 h-3 shrink-0" />
                                  <span className="truncate">{resource.url}</span>
                                </a>
                              ) : (
                                <span className="text-xs text-slate-500 italic mt-1.5 block">
                                  （尚無外部連結）
                                </span>
                              )}
                            </div>

                            {/* Action Buttons */}
                            <div className="flex items-center gap-1.5 shrink-0 self-end lg:self-center">
                              {/* Reorder Up */}
                              <button
                                type="button"
                                disabled={idx === 0}
                                onClick={() => handleMoveResource(cat.id, idx, 'up')}
                                className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 disabled:opacity-30 disabled:cursor-not-allowed text-slate-300 transition-colors min-h-[40px] min-w-[40px] flex items-center justify-center"
                                title="向上移動"
                                aria-label="向上移動"
                              >
                                <ArrowUp className="w-4 h-4" />
                              </button>

                              {/* Reorder Down */}
                              <button
                                type="button"
                                disabled={idx === cat.resources.length - 1}
                                onClick={() => handleMoveResource(cat.id, idx, 'down')}
                                className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 disabled:opacity-30 disabled:cursor-not-allowed text-slate-300 transition-colors min-h-[40px] min-w-[40px] flex items-center justify-center"
                                title="向下移動"
                                aria-label="向下移動"
                              >
                                <ArrowDown className="w-4 h-4" />
                              </button>

                              {/* Enable / Disable Toggle */}
                              <button
                                type="button"
                                onClick={() => handleToggleResource(resource.id, cat.id)}
                                className={`px-3 py-2 rounded-lg text-xs font-medium transition-colors min-h-[40px] flex items-center gap-1.5 ${
                                  isEnabled
                                    ? 'bg-slate-800 hover:bg-amber-950/40 hover:text-amber-300 text-slate-300'
                                    : 'bg-emerald-950/60 hover:bg-emerald-900 border border-emerald-500/30 text-emerald-300'
                                }`}
                                title={isEnabled ? '暫時隱藏此教學' : '恢復前台顯示'}
                              >
                                {isEnabled ? (
                                  <>
                                    <EyeOff className="w-3.5 h-3.5" />
                                    <span>停用</span>
                                  </>
                                ) : (
                                  <>
                                    <Eye className="w-3.5 h-3.5" />
                                    <span>啟用</span>
                                  </>
                                )}
                              </button>

                              {/* Edit Button */}
                              <button
                                type="button"
                                onClick={() => handleOpenEditResource(resource, cat.id)}
                                className="px-3 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium transition-colors min-h-[40px] flex items-center gap-1"
                              >
                                <Edit2 className="w-3.5 h-3.5" />
                                <span>編輯</span>
                              </button>

                              {/* Delete Button */}
                              <button
                                type="button"
                                onClick={() =>
                                  handleDeleteResource(resource.id, cat.id, resource.title)
                                }
                                className="p-2 rounded-lg bg-slate-800 hover:bg-rose-950/60 hover:text-rose-300 hover:border-rose-800 text-slate-400 transition-colors min-h-[40px] min-w-[40px] flex items-center justify-center"
                                title="刪除此教學"
                                aria-label="刪除此教學"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              ))}
          </div>
        )}

        {/* TAB 2: CATEGORY MANAGEMENT */}
        {activeTab === 'categories' && (
          <div className="space-y-4">
            <div className="p-4 rounded-xl bg-slate-900/90 border border-slate-800">
              <h2 className="text-base font-bold text-white mb-1">
                分類管理說明
              </h2>
              <p className="text-xs sm:text-sm text-slate-400">
                可調整首頁分類的展示順序、編輯名稱與說明，或暫時隱藏某個分類。若停用分類，其所包含之教學資源亦不會在前台呈現。
              </p>
            </div>

            <div className="divide-y divide-slate-800 rounded-xl bg-slate-900/80 border border-slate-800 overflow-hidden">
              {categories.map((cat, idx) => {
                const isEnabled = cat.enabled !== false;
                return (
                  <div
                    key={cat.id}
                    className={`p-4 sm:p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 transition-colors ${
                      isEnabled ? 'hover:bg-slate-850/40' : 'bg-slate-950/40 opacity-70'
                    }`}
                  >
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="text-base font-bold text-white">{cat.name}</h3>
                        {isEnabled ? (
                          <span className="text-[11px] px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                            啟用中
                          </span>
                        ) : (
                          <span className="text-[11px] px-2 py-0.5 rounded-full bg-slate-800 text-slate-400 border border-slate-700">
                            已停用（前台隱藏）
                          </span>
                        )}
                        <span className="text-xs text-slate-400">
                          （內含 {cat.resources.length} 筆教學）
                        </span>
                      </div>
                      <p className="text-xs sm:text-sm text-slate-400">
                        {cat.description}
                      </p>
                    </div>

                    {/* Actions */}
                    <div className="flex items-center gap-1.5 shrink-0 self-end md:self-center">
                      <button
                        type="button"
                        disabled={idx === 0}
                        onClick={() => handleMoveCategory(idx, 'up')}
                        className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 disabled:opacity-30 disabled:cursor-not-allowed text-slate-300 transition-colors min-h-[40px] min-w-[40px] flex items-center justify-center"
                        title="向上調整分類排序"
                        aria-label="向上調整分類排序"
                      >
                        <ArrowUp className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        disabled={idx === categories.length - 1}
                        onClick={() => handleMoveCategory(idx, 'down')}
                        className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 disabled:opacity-30 disabled:cursor-not-allowed text-slate-300 transition-colors min-h-[40px] min-w-[40px] flex items-center justify-center"
                        title="向下調整分類排序"
                        aria-label="向下調整分類排序"
                      >
                        <ArrowDown className="w-4 h-4" />
                      </button>

                      <button
                        type="button"
                        onClick={() => handleToggleCategory(cat.id)}
                        className={`px-3 py-2 rounded-lg text-xs font-medium transition-colors min-h-[40px] flex items-center gap-1.5 ${
                          isEnabled
                            ? 'bg-slate-800 hover:bg-amber-950/40 hover:text-amber-300 text-slate-300'
                            : 'bg-emerald-950/60 hover:bg-emerald-900 border border-emerald-500/30 text-emerald-300'
                        }`}
                      >
                        {isEnabled ? (
                          <>
                            <EyeOff className="w-3.5 h-3.5" />
                            <span>停用</span>
                          </>
                        ) : (
                          <>
                            <Eye className="w-3.5 h-3.5" />
                            <span>啟用</span>
                          </>
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={() => handleOpenEditCategory(cat)}
                        className="px-3 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium transition-colors min-h-[40px] flex items-center gap-1"
                      >
                        <Edit2 className="w-3.5 h-3.5" />
                        <span>編輯</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => handleDeleteCategory(cat)}
                        className="p-2 rounded-lg bg-slate-800 hover:bg-rose-950/60 hover:text-rose-300 hover:border-rose-800 text-slate-400 transition-colors min-h-[40px] min-w-[40px] flex items-center justify-center"
                        title="刪除此分類"
                        aria-label="刪除此分類"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </main>

      {/* ---------------------------------------------------- */}
      {/* MODAL: ADD / EDIT RESOURCE */}
      {/* ---------------------------------------------------- */}
      {resourceModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
        >
          <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-lg overflow-hidden shadow-2xl animate-in fade-in zoom-in-95 duration-150">
            <div className="px-6 py-4 border-b border-slate-800 flex items-center justify-between">
              <h3 className="text-lg font-bold text-white">
                {editingResource ? '編輯教學資源' : '新增教學資源'}
              </h3>
              <button
                type="button"
                onClick={() => setResourceModalOpen(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 min-h-[36px] min-w-[36px] flex items-center justify-center"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveResource} className="p-6 space-y-4">
              {/* Category Select */}
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1.5">
                  所屬分類 <span className="text-emerald-400">*</span>
                </label>
                <select
                  value={resourceForm.categoryId}
                  onChange={(e) =>
                    setResourceForm({ ...resourceForm, categoryId: e.target.value })
                  }
                  required
                  className="w-full px-3.5 py-2.5 rounded-lg bg-slate-950 border border-slate-700 text-white text-sm focus:outline-none focus:ring-2 focus:ring-emerald-400 min-h-[44px]"
                >
                  {categories.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Title */}
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1.5">
                  教學標題 <span className="text-emerald-400">*</span>
                </label>
                <input
                  type="text"
                  value={resourceForm.title}
                  onChange={(e) =>
                    setResourceForm({ ...resourceForm, title: e.target.value })
                  }
                  placeholder="例如：綠野遊蹤航跡使用教學／第一節／基本設定"
                  required
                  className="w-full px-3.5 py-2.5 rounded-lg bg-slate-950 border border-slate-700 text-white text-sm focus:outline-none focus:ring-2 focus:ring-emerald-400 min-h-[44px]"
                />
              </div>

              {/* Resource Type */}
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1.5">
                  教學類型 <span className="text-emerald-400">*</span>
                </label>
                <select
                  value={resourceForm.type}
                  onChange={(e) =>
                    setResourceForm({
                      ...resourceForm,
                      type: e.target.value as ResourceType,
                    })
                  }
                  required
                  className="w-full px-3.5 py-2.5 rounded-lg bg-slate-950 border border-slate-700 text-white text-sm focus:outline-none focus:ring-2 focus:ring-emerald-400 min-h-[44px]"
                >
                  <option value="網頁教學">網頁教學</option>
                  <option value="YouTube 教學">YouTube 教學</option>
                  <option value="官方網站">官方網站</option>
                  <option value="其他">其他</option>
                </select>
              </div>

              {/* URL */}
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1.5">
                  外部超連結 URL
                  <span className="text-slate-400 ml-1">（若暫無網址可留空，標示為待設定）</span>
                </label>
                <input
                  type="url"
                  value={resourceForm.url}
                  onChange={(e) =>
                    setResourceForm({ ...resourceForm, url: e.target.value })
                  }
                  placeholder="https://..."
                  className="w-full px-3.5 py-2.5 rounded-lg bg-slate-950 border border-slate-700 text-white text-sm focus:outline-none focus:ring-2 focus:ring-emerald-400 min-h-[44px]"
                />
              </div>

              {/* Description */}
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1.5">
                  簡短說明
                </label>
                <textarea
                  rows={2}
                  value={resourceForm.description}
                  onChange={(e) =>
                    setResourceForm({ ...resourceForm, description: e.target.value })
                  }
                  placeholder="介紹該教學的核心內容或重點..."
                  className="w-full px-3.5 py-2.5 rounded-lg bg-slate-950 border border-slate-700 text-white text-sm focus:outline-none focus:ring-2 focus:ring-emerald-400"
                />
              </div>

              {/* Enabled Checkbox */}
              <div className="flex items-center gap-3 pt-2">
                <input
                  type="checkbox"
                  id="resource-enabled"
                  checked={resourceForm.enabled}
                  onChange={(e) =>
                    setResourceForm({ ...resourceForm, enabled: e.target.checked })
                  }
                  className="w-4 h-4 rounded text-emerald-600 bg-slate-950 border-slate-700 focus:ring-emerald-400"
                />
                <label htmlFor="resource-enabled" className="text-sm text-slate-200 cursor-pointer">
                  在前台公開顯示此教學（若取消勾選則暫時停用）
                </label>
              </div>

              {/* Actions */}
              <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setResourceModalOpen(false)}
                  className="px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-750 text-slate-300 text-sm font-medium transition-colors min-h-[44px]"
                >
                  取消
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-medium transition-colors min-h-[44px]"
                >
                  確認儲存
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ---------------------------------------------------- */}
      {/* MODAL: ADD / EDIT CATEGORY */}
      {/* ---------------------------------------------------- */}
      {categoryModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
        >
          <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-md overflow-hidden shadow-2xl animate-in fade-in zoom-in-95 duration-150">
            <div className="px-6 py-4 border-b border-slate-800 flex items-center justify-between">
              <h3 className="text-lg font-bold text-white">
                {editingCategory ? '編輯分類' : '新增分類'}
              </h3>
              <button
                type="button"
                onClick={() => setCategoryModalOpen(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 min-h-[36px] min-w-[36px] flex items-center justify-center"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveCategory} className="p-6 space-y-4">
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1.5">
                  分類名稱 <span className="text-emerald-400">*</span>
                </label>
                <input
                  type="text"
                  value={categoryForm.name}
                  onChange={(e) =>
                    setCategoryForm({ ...categoryForm, name: e.target.value })
                  }
                  placeholder="例如：登山客、OruxMaps..."
                  required
                  className="w-full px-3.5 py-2.5 rounded-lg bg-slate-950 border border-slate-700 text-white text-sm focus:outline-none focus:ring-2 focus:ring-emerald-400 min-h-[44px]"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1.5">
                  分類說明
                </label>
                <textarea
                  rows={2}
                  value={categoryForm.description}
                  onChange={(e) =>
                    setCategoryForm({ ...categoryForm, description: e.target.value })
                  }
                  placeholder="簡要描述此分類的 APP 特色或導航功能..."
                  className="w-full px-3.5 py-2.5 rounded-lg bg-slate-950 border border-slate-700 text-white text-sm focus:outline-none focus:ring-2 focus:ring-emerald-400"
                />
              </div>

              <div className="flex items-center gap-3 pt-2">
                <input
                  type="checkbox"
                  id="category-enabled"
                  checked={categoryForm.enabled}
                  onChange={(e) =>
                    setCategoryForm({ ...categoryForm, enabled: e.target.checked })
                  }
                  className="w-4 h-4 rounded text-emerald-600 bg-slate-950 border-slate-700 focus:ring-emerald-400"
                />
                <label htmlFor="category-enabled" className="text-sm text-slate-200 cursor-pointer">
                  在前台公開顯示此分類（若取消勾選則前台隱藏該區塊）
                </label>
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setCategoryModalOpen(false)}
                  className="px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-750 text-slate-300 text-sm font-medium transition-colors min-h-[44px]"
                >
                  取消
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-medium transition-colors min-h-[44px]"
                >
                  確認儲存
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
