import React from 'react';
import { AlertTriangle, BatteryCharging, MapPin, Compass } from 'lucide-react';

export const UsageTips: React.FC = () => {
  const tips = [
    {
      icon: <MapPin className="w-5 h-5 text-emerald-400" />,
      title: '出發前務必下載完整離線地圖',
      content: '山區經常無行動網路訊號。出發前請在家中使用 Wi-Fi 下載目標山域的等高線離線圖資與 GPX 航跡檔，並在飛行模式下實際測試是否能正常縮放與檢視。',
    },
    {
      icon: <BatteryCharging className="w-5 h-5 text-emerald-400" />,
      title: '做好手機電力管理與低溫防護',
      content: 'GPS 連續定位與螢幕常亮耗電極快，高山低溫更可能導致鋰電池電量驟降。務必攜帶充飽電的行動電源與充電線，必要時開啟飛航模式與省電模式。',
    },
    {
      icon: <Compass className="w-5 h-5 text-emerald-400" />,
      title: '行進遇叉路務必對照確認偏離警示',
      content: '抵達路口、鞍部或路跡不明顯處時，務必停下腳步確認即時座標是否緊貼預定航跡。若發現偏離航道，切勿盲目下切溪谷，應立即原路退回最後正確航點。',
    },
    {
      icon: <AlertTriangle className="w-5 h-5 text-amber-400" />,
      title: '隊伍雙人以上備援與紙本地圖意識',
      content: '團隊入山時，強烈建議至少兩名以上隊員的手機均載有完整離線航跡。電子設備存在當機或摔落風險，請同時具備基本指北針與現地判讀觀念。',
    },
  ];

  return (
    <section
      id="tips"
      aria-labelledby="heading-tips"
      className="scroll-mt-24 pt-12 pb-16"
    >
      <div className="rounded-2xl bg-slate-900/90 border border-emerald-950 p-6 sm:p-8 lg:p-10 shadow-xl shadow-black/40">
        <div className="flex items-center gap-3 mb-2">
          <div className="p-2 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
            <AlertTriangle className="w-6 h-6" aria-hidden="true" />
          </div>
          <h2
            id="heading-tips"
            className="text-2xl sm:text-3xl font-bold text-white tracking-tight"
          >
            使用提醒與登山導航守則
          </h2>
        </div>
        <p className="text-sm sm:text-base text-slate-300 mt-2 max-w-3xl">
          學習使用 GPX 檔案與離線地圖是邁向自主登山與安全管理的第一步。在出發享受山林之前，請務必落實以下導航安全重點：
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 mt-8">
          {tips.map((tip, index) => (
            <div
              key={index}
              className="flex items-start gap-4 p-4 sm:p-5 rounded-xl bg-slate-950/60 border border-slate-800/80"
            >
              <div className="p-2 rounded-lg bg-slate-900 border border-slate-700/60 shrink-0 mt-0.5">
                {tip.icon}
              </div>
              <div>
                <h3 className="text-base font-semibold text-slate-100 mb-1.5">
                  {tip.title}
                </h3>
                <p className="text-sm text-slate-400 leading-relaxed">
                  {tip.content}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
