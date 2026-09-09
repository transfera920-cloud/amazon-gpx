export type ResourceType = '官方網站' | '網頁教學' | 'YouTube 教學' | '其他';

export interface GPXResource {
  id: string;
  category: string;
  title: string;
  type: ResourceType;
  url: string;
  description?: string;
  status?: 'published' | 'pending'; // 待設定標記
  enabled?: boolean; // 啟用 / 停用（預設 true）
}

export interface GPXCategory {
  id: string;
  name: string;
  description: string;
  resources: GPXResource[];
  enabled?: boolean; // 啟用 / 停用（預設 true）
}

export const GPX_CATEGORIES: GPXCategory[] = [
  {
    id: 'hikingbook',
    name: 'Hikingbook',
    description: '快速匯入 GPX 軌跡，離線查看地圖與航跡紀錄。',
    resources: [
      {
        id: 'hikingbook-guide',
        category: 'Hikingbook',
        title: 'Hikingbook 使用指南／操作教學',
        type: 'YouTube 教學',
        url: 'https://www.youtube.com/playlist?list=PLp9xLSpat8YBIn2gsRUv4ga8192MSIb_R',
        description: '快速了解 Hikingbook 的基本操作與 GPX 使用方式。',
        status: 'published',
      },
      {
        id: 'hikingbook-one-minute',
        category: 'Hikingbook',
        title: '一分鐘系列｜Hikingbook 實用功能快速看',
        type: 'YouTube 教學',
        url: 'https://www.youtube.com/playlist?list=PLp9xLSpat8YBIAwJ_qIrhVk5rMd5EISv0&si=GBp5xChYUnX2AhB4',
        description: '短時間掌握 Hikingbook 各項實用重點功能。',
        status: 'published',
      },
      {
        id: 'hikingbook-official',
        category: 'Hikingbook',
        title: 'Hikingbook 官方網站',
        type: '官方網站',
        url: '', // 目前無提供正式 URL，嚴禁捏造，保留為待設定資料項目
        description: '官方網站連結目前待設定，敬請期待後續更新。',
        status: 'pending',
      },
    ],
  },
  {
    id: 'luye',
    name: '綠野遊蹤',
    description: '系統化教學，從基礎到進階的 GPX 使用指南。',
    resources: [
      {
        id: 'luye-s1',
        category: '綠野遊蹤',
        title: '綠野遊蹤航跡使用教學／第一節／基本設定',
        type: '網頁教學',
        url: 'https://hiking.biji.co/index.php?q=review&act=info&review_id=13899',
        description: '學習安裝後的基礎參數配置與圖資系統設定。',
        status: 'published',
      },
      {
        id: 'luye-s2',
        category: '綠野遊蹤',
        title: '綠野遊蹤航跡使用教學／第二節／下載 GPX 檔',
        type: '網頁教學',
        url: 'https://hiking.biji.co/index.php?q=review&act=info&review_id=13905',
        description: '尋找並下載適合登山路線的 GPX 航跡檔案。',
        status: 'published',
      },
      {
        id: 'luye-s3',
        category: '綠野遊蹤',
        title: '綠野遊蹤航跡使用教學／第三節／下載離線地圖',
        type: '網頁教學',
        url: 'https://hiking.biji.co/index.php?q=review&act=info&review_id=13912',
        description: '無網路山區必備，下載並離線載入魯地圖與等高線。',
        status: 'published',
      },
      {
        id: 'luye-s4',
        category: '綠野遊蹤',
        title: '綠野遊蹤航跡使用教學／第四節／實地操作',
        type: '網頁教學',
        url: 'https://hiking.biji.co/index.php?q=review&act=info&review_id=13914',
        description: '山徑導航、航點比對與偏離航道警示技巧。',
        status: 'published',
      },
      {
        id: 'luye-s5',
        category: '綠野遊蹤',
        title: '綠野遊蹤航跡使用教學／第五節／紀錄航跡及匯出',
        type: '網頁教學',
        url: 'https://hiking.biji.co/index.php?q=review&act=info&review_id=13916',
        description: '實地紀錄個人行走航跡，並將 GPX 檔匯出備份分享。',
        status: 'published',
      },
      {
        id: 'luye-video',
        category: '綠野遊蹤',
        title: '綠野遊蹤教學',
        type: 'YouTube 教學',
        url: 'https://www.youtube.com/playlist?list=PLBNwF9dhv0pQ',
        description: '完整播放清單影音手把手操作示範。',
        status: 'published',
      },
    ],
  },
  {
    id: 'biji',
    name: '健行筆記',
    description: '實用的 GPX 導入與離線地圖使用技巧。',
    resources: [
      {
        id: 'biji-offline-map-intro',
        category: '健行筆記',
        title: '【APP】離線地圖好複雜？懶人包帶你一步一步製作',
        type: '網頁教學',
        url: 'https://hiking.biji.co/index.php?q=news&act=info&id=21159',
        description: '圖文懶人包帶你一步一步學會離線地圖下載與套用。',
        status: 'published',
      },
      {
        id: 'biji-video',
        category: '健行筆記',
        title: '離線地圖 App 介紹（健行筆記）－安卓 iOS 通用（免費）',
        type: 'YouTube 教學',
        url: 'https://www.youtube.com/watch?v=iZfUeI9uWxw',
        description: '跨平台 Android 與 iOS 免費離線地圖與航跡功能介紹。',
        status: 'published',
      },
    ],
  },
  {
    id: 'shanlin',
    name: '山林日誌',
    description: '深入淺出的 GPX 檔案處理與地圖應用教學。',
    resources: [
      {
        id: 'shanlin-doc',
        category: '山林日誌',
        title: '教學資料-M6a，山林日誌，手機端 GPS 軟體，iOS 系統專用',
        type: '網頁教學',
        url: 'https://www.markchoo.com.tw/learning/47',
        description: '馬克褚工作室詳盡教學，iOS 專用強大離線地圖導航軟體指南。',
        status: 'published',
      },
      {
        id: 'shanlin-video',
        category: '山林日誌',
        title: '0701－山林日誌教學明細',
        type: 'YouTube 教學',
        url: 'https://www.youtube.com/watch?si=60PDyzURuA1kX20T&v=oB-8cJi2HoQ&feature=youtu.be',
        description: '詳細影片剖析各項進階功能與實務操作流程。',
        status: 'published',
      },
    ],
  },
];
