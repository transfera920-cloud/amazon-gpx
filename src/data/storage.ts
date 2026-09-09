import { GPXCategory, GPX_CATEGORIES, GPXResource } from './gpxResources';

export const STORAGE_KEY = 'amazon_gpx_categories_v1';

/**
 * 讀取已儲存的分類與資源資料。
 * 若為首次載入或無 localStorage 資料，自動讀取目前網站既有資料並進行初始化儲存。
 */
export function getStoredCategories(): GPXCategory[] {
  if (typeof window === 'undefined') {
    return GPX_CATEGORIES;
  }
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      // 首次載入：完整複製現有資料，預設均為啟用狀態
      const initial: GPXCategory[] = GPX_CATEGORIES.map((cat) => ({
        ...cat,
        enabled: cat.enabled !== false,
        resources: cat.resources.map((res) => ({
          ...res,
          enabled: res.enabled !== false,
        })),
      }));
      localStorage.setItem(STORAGE_KEY, JSON.stringify(initial));
      return initial;
    }

    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length > 0) {
      let needsResave = false;
      const result = parsed.map((cat: GPXCategory) => {
        let catName = cat.name;
        if (cat.id === 'hikingbook' && cat.name === '健行手冊') {
          catName = 'Hikingbook';
          needsResave = true;
        }
        return {
          ...cat,
          name: catName,
          enabled: cat.enabled !== false,
          resources: Array.isArray(cat.resources)
            ? cat.resources.map((res: GPXResource) => {
                let resCat = res.category;
                if (resCat === '健行手冊') {
                  resCat = 'Hikingbook';
                  needsResave = true;
                }
                return {
                  ...res,
                  category: resCat,
                  enabled: res.enabled !== false,
                };
              })
            : [],
        };
      });

      if (needsResave) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(result));
      }

      return result;
    }
  } catch (err) {
    console.error('讀取 localStorage 失敗，退回預設資料：', err);
  }

  return GPX_CATEGORIES;
}

/**
 * 儲存分類與資源資料至 localStorage，並發布更新事件。
 */
export function saveStoredCategories(categories: GPXCategory[]): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(categories));
    window.dispatchEvent(new Event('gpx_storage_updated'));
  } catch (err) {
    console.error('寫入 localStorage 失敗：', err);
  }
}

/**
 * 還原為初始預設資料（包含 4 個分類、12 筆有效外部教學與 1 筆待設定官網）。
 */
export function resetToDefaultCategories(): GPXCategory[] {
  const initial: GPXCategory[] = GPX_CATEGORIES.map((cat) => ({
    ...cat,
    enabled: true,
    resources: cat.resources.map((res) => ({
      ...res,
      enabled: true,
    })),
  }));
  saveStoredCategories(initial);
  return initial;
}
