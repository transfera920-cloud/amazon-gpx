import React from 'react';
const linkCls='text-emerald-400 hover:text-emerald-300 underline underline-offset-2';
export const SummaryField: React.FC=()=>(
<section aria-label="本章重點速覽" className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
<div className="rounded-2xl border border-slate-700/80 bg-slate-900/60 p-6 sm:p-8">
<h2 className="text-xl font-black text-slate-100 mb-3">本章重點速覽</h2>
<p className="text-sm sm:text-base text-slate-300 leading-relaxed mb-4">登山 GPX 教學匯整 Hikingbook、綠野遊蹤、健行筆記、山林日誌。GPX 是導航參考不是安全保證，下載軌跡不代表路線存在或安全通行。判斷學<a className={linkCls} href="/chapter12/">導航進階</a>，操作學本章。</p>
<ul className="space-y-2 text-sm text-slate-300 leading-relaxed mb-5">
<li>新手先記：匯入 GPX 不等於下載離線地圖，兩件都要做。</li>
<li>行前開飛航模式實測定位與地圖顯示。</li>
<li>手機會故障、冷當、沒電，不能只靠一支手機。</li>
</ul>
<h3 className="font-bold text-slate-100 mb-3">領隊現場：行前實際操作</h3>
<div className="grid md:grid-cols-3 gap-4">
<div className="border border-slate-800 rounded-xl bg-slate-950/50 p-4"><h4 className="font-bold text-slate-100 mb-2">沒有一款適合所有人</h4><p className="text-sm text-slate-300 leading-relaxed">選 APP 看 GPX 匯入、離線地圖、航跡紀錄、座標顯示與熟悉程度。進階研究綠野遊蹤，初學從 Hikingbook 或健行筆記開始。</p></div>
<div className="border border-slate-800 rounded-xl bg-slate-950/50 p-4"><h4 className="font-bold text-slate-100 mb-2">匯入不等於離線地圖</h4><p className="text-sm text-slate-300 leading-relaxed">新手最常卡在不知道如何匯入，或誤以為匯入 GPX 就下載了離線地圖。行前確認軌跡與地圖，飛航模式實測。</p></div>
<div className="border border-slate-800 rounded-xl bg-slate-950/50 p-4"><h4 className="font-bold text-slate-100 mb-2">手機冷當備援</h4><p className="text-sm text-slate-300 leading-relaxed">準備電量、行動電源、保暖手機與電源，具備紙本地圖、指北針、地形判讀，必要時備用手機或獨立 GPS。冷當先移至溫暖處恢復再用。</p></div>
<div className="border border-slate-800 rounded-xl bg-slate-950/50 p-4 mt-4"><h4 className="font-bold text-slate-100 mb-2">五分鐘快速開始</h4><p className="text-sm text-slate-300 leading-relaxed">1 下載 GPX 檔。2 確認格式與座標系統。3 匯入 APP。4 下載對應區域離線地圖。5 出發前飛航模式在家測試一次。比較：Hikingbook 一般登山、綠野遊蹤進階地圖、健行筆記新手、山林日誌 iOS 使用者，平台費用以官方最新資訊為準。</p></div>
</div>
</div>
</section>);
const FAQS:{q:string;a:React.ReactNode}[]=[
{q:'登山導航應該使用哪一款 APP？',a:<>沒有一款適合所有人。看 GPX 匯入、離線地圖、航跡紀錄、座標顯示與熟悉程度，進階研究綠野遊蹤，初學從 Hikingbook 或健行筆記開始，行前實際操作。</>},
{q:'新手第一次使用 GPX 最容易遇到什麼問題？',a:<>不知道如何匯入，或誤以為匯入 GPX 就下載離線地圖。確認軌跡已匯入、離線地圖已下載，飛航模式實測定位。</>},
{q:'手機沒電或低溫當機時，應該如何備援？',a:<>電量、行動電源、保暖，紙本地圖指北針地形判讀，備用手機或獨立 GPS。冷當移至溫暖處恢復再用，不要只靠手機。</>},
{q:'GPX 檔案如何匯入手機？',a:<>下載 GPX 後用 APP 匯入功能開啟，確認軌跡顯示在離線地圖上，行前飛航模式測試。各 APP 教學見本章分類。</>},
{q:'沒有網路可以使用 GPS 嗎？',a:<>可以，GPS 定位不需網路，但地圖要先下載離線版。沒有離線地圖只有座標，看不懂地形。</>},
{q:'GPX 軌跡可以完全相信嗎？',a:<>不可以。GPX 是參考不是保證，舊軌跡不代表現況。判斷方法見<a className={linkCls} href="/chapter12/">登山導航進階</a>、迷路見<a className={linkCls} href="/chapter26/">登山迷路怎麼辦</a>。</>},
];
export const FaqAuthor: React.FC=()=>(
<section aria-label="常見問題與作者" className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
<div className="rounded-2xl border border-slate-700/80 bg-slate-900/60 p-6 sm:p-8">
<h2 className="text-xl font-black text-slate-100 mb-4">登山 GPX 常見問題</h2>
<div className="space-y-5 mb-8">{FAQS.map(f=>(<div key={f.q}><h3 className="font-bold text-slate-100 mb-1.5">{f.q}</h3><p className="text-sm text-slate-300 leading-relaxed">{f.a}</p></div>))}</div>
<div className="border border-slate-800 rounded-xl bg-slate-950/50 p-5">
<h2 className="text-lg font-bold text-slate-100 mb-3">作者與延伸閱讀</h2>
<p className="text-sm text-slate-300 leading-relaxed mb-3">本章由亞馬遜國家山岳協會領隊林裕彥整理，超過 10 年帶隊經驗，百岳不重複完登 3 次。山域嚮導專業人員證書：運動部全民運動署核發，證書編號 114TG040046，有效期限至民國 118 年 10 月 30 日。基本救命術（BLS）：中華民國紅十字會訓練認證。野外進階急救訓練（WAFA）：台灣野外地區緊急救護協會頒發，證書編號 WAFA115026，有效期限至民國 118 年 3 月 24 日。</p>
<p className="text-sm text-slate-300 leading-relaxed mb-3">APP 功能與版本以各官方最新資訊為準。最後更新：2026 年 12 月，適用範圍：台灣中高海拔山區。</p>
<p className="text-sm text-slate-300 leading-relaxed">延伸閱讀：<a className={linkCls} href="/intro">登山入門教學</a>、<a className={linkCls} href="/chapter03/">登山地圖與導航</a>、<a className={linkCls} href="/chapter12/">登山導航進階</a>、<a className={linkCls} href="/chapter26/">登山迷路怎麼辦</a>。</p>
</div>
</div>
</section>);
