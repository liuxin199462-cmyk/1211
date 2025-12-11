
import React from 'react';
import { useNavigate } from 'react-router-dom';

const ActivityDetail = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background-light dark:bg-background-dark flex flex-col">
      <div className="relative">
        <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuB2BRp8MMGEFZEp7L6FKBc7D9SpKt9z7EFOkVf4eQa1Zi--iE4ACkOD7U_43gn-5_oVQMjiet0nGTOfB22snio9HkYNhNnP9Yhu3ebUNEW1qJV3XHIoniR0OgtC08NGXamQjdaf8cxsJsqmhZSWCBZbg_gIpTPze8nkqpB28U6XJr8GxEK539wA4lpHYLFvaAMerKmBRwUcP6TpirPNo0CqviFV9RDG8WGQ6NVOMS4XbbXtLtD0rAQl-RH5xt0G1mSm_HqcWqRTgEI" className="w-full h-72 object-cover" />
        <button onClick={() => navigate(-1)} className="absolute top-6 left-4 w-10 h-10 flex items-center justify-center bg-black/30 backdrop-blur-md rounded-full text-white hover:bg-black/50 transition z-10">
          <span className="material-symbols-outlined">arrow_back</span>
        </button>
        <div className="absolute -bottom-6 left-0 right-0 h-12 bg-background-light dark:bg-background-dark rounded-t-3xl"></div>
      </div>

      <div className="px-4 relative z-10 flex-grow pb-24">
        {/* User Info Header */}
        <div className="flex items-center justify-between -mt-2 mb-4">
          <div className="flex items-center gap-3">
             <div className="relative">
              <img className="w-12 h-12 rounded-full object-cover border-2 border-white dark:border-gray-800 shadow-sm" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDj4010-TzWRMZzOv_-efYHd6hk8moOhVgHP02jD1pTcE5MFezCHku4qSnkc2V_dRBmIZakBANDQCIlerNxgnjXxDebf2NoL4V0RzrKdmFKBzbkRhWuAk5Et36G-Z0j2HddLoNMitVa9NgdIf8YCPGnzHeGPrbEB7loYCoPAUJaEAxVjM-eNbRk8irJ3hVmOQsgyhRmM8HgZm8MZNlbEnIrgeZNT1TLp9nLDQ0VMYf7b1caIDVPGNg_hHYWRu6LJIsG5SozDM2TrT4" />
              <span className="absolute -bottom-1 -right-1 bg-blue-500 rounded-full w-4 h-4 flex items-center justify-center border border-white">
                <span className="material-symbols-outlined text-white text-[10px] font-bold">check</span>
              </span>
             </div>
             <div>
               <div className="flex items-center gap-2">
                 <h3 className="font-bold text-gray-900 dark:text-white">小默</h3>
                 <span className="px-1.5 py-0.5 rounded bg-yellow-100 text-yellow-800 text-[10px] font-bold">Lv.4</span>
               </div>
               <p className="text-xs text-gray-500">摄影达人 · 已实名</p>
             </div>
          </div>
          <button className="bg-primary/10 text-primary px-4 py-1.5 rounded-full text-sm font-semibold hover:bg-primary/20">+ 关注</button>
        </div>

        <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-4 leading-tight">周末城市漫步，寻找隐藏的咖啡馆和书店</h1>
        
        <div className="flex flex-wrap gap-2 mb-6">
          <span className="px-3 py-1 rounded-full bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-300 text-xs font-semibold">#城市漫步</span>
          <span className="px-3 py-1 rounded-full bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-300 text-xs font-semibold">#咖啡探店</span>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-2xl p-5 shadow-sm border border-gray-100 dark:border-gray-700 space-y-4 mb-6">
           <InfoRow icon="calendar_month" text="2024-07-28 周六 14:00 - 17:00" />
           <InfoRow icon="location_on" text="上海 · 静安区" subtext="惠园路102号门口集合" />
           <div className="grid grid-cols-2 gap-4 pt-2">
              <InfoRow icon="group" text="3/5人" />
              <InfoRow icon="payments" text="AA制 ¥50" />
              <InfoRow icon="explore" text="距离你 2.5km" />
              <InfoRow icon="wb_sunny" text="晴 28°C" color="text-orange-500" />
           </div>
        </div>

        <div className="space-y-4 text-gray-600 dark:text-gray-300 text-sm leading-relaxed mb-8">
           <p>这是一个关于发现城市美好的下午。我们将穿梭在梧桐树下的老街道，探访几家非常有特色的独立咖啡馆。</p>
           <p>不赶时间，随意交谈，如果你也喜欢摄影，那更好了，这里的建筑光影非常适合出片。</p>
           <div className="grid grid-cols-2 gap-3 mt-4">
              <img className="rounded-xl w-full h-32 object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuB2BRp8MMGEFZEp7L6FKBc7D9SpKt9z7EFOkVf4eQa1Zi--iE4ACkOD7U_43gn-5_oVQMjiet0nGTOfB22snio9HkYNhNnP9Yhu3ebUNEW1qJV3XHIoniR0OgtC08NGXamQjdaf8cxsJsqmhZSWCBZbg_gIpTPze8nkqpB28U6XJr8GxEK539wA4lpHYLFvaAMerKmBRwUcP6TpirPNo0CqviFV9RDG8WGQ6NVOMS4XbbXtLtD0rAQl-RH5xt0G1mSm_HqcWqRTgEI" />
              <img className="rounded-xl w-full h-32 object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCiWrCUwilWsO3ZK5OWUWVoejLCeniGVZQhiUw-TSLrFrSjca4KPC7UdotA2B8fE1Qtac9pzV2uX_aWaitRaeibxcUXRTo1AEMBHjFHTe74WRoZIBwj40ecqZzbOKhC8z9bbThbtX1lLcEyfGXI0ss1sd1hiRajIWlhoHprZkWqhTMCInm8cD6OMd7nX62wyzAUt-l5SnQuxpxOCRVn2EvpMDUN7TSzytLGSJMgg3zDG3GbFzgVXM0sR1OdMmBkPIj-yj4bYrBckhU" />
           </div>
           
           <div className="bg-gray-50 dark:bg-gray-700/30 rounded-xl p-4 mt-4">
              <h4 className="font-bold text-gray-900 dark:text-white mb-2">行程安排</h4>
              <ul className="space-y-2 text-xs">
                 <li className="flex gap-3"><span className="font-medium text-gray-500">14:00</span> 集合破冰</li>
                 <li className="flex gap-3"><span className="font-medium text-gray-500">14:30</span> 第一家手冲咖啡体验</li>
                 <li className="flex gap-3"><span className="font-medium text-gray-500">15:30</span> 城市漫步拍照</li>
              </ul>
           </div>
        </div>

      </div>

       <div className="fixed bottom-8 left-4 right-4 z-40">
        <div className="bg-white/80 dark:bg-gray-800/90 backdrop-blur-xl rounded-[2rem] p-2 pr-2 pl-6 flex items-center justify-between shadow-2xl border border-white/20">
          <div className="flex items-center gap-6 text-gray-500">
            <button className="hover:text-gray-900 dark:hover:text-white transition"><span className="material-symbols-outlined">ios_share</span></button>
            <button className="hover:text-yellow-500 transition"><span className="material-symbols-outlined">star</span></button>
            <button className="hover:text-red-500 transition"><span className="material-symbols-outlined">favorite</span></button>
            <button className="hover:text-gray-900 dark:hover:text-white transition"><span className="material-symbols-outlined">chat_bubble</span></button>
          </div>
          <button className="bg-gradient-to-r from-[#B483FD] to-[#FB86B8] text-white font-bold py-3 px-8 rounded-full shadow-lg shadow-purple-500/20 active:scale-95 transition-transform">
            报名
          </button>
        </div>
      </div>
    </div>
  );
};

const InfoRow = ({ icon, text, subtext, color = "text-gray-500" }: any) => (
  <div className="flex items-start gap-3">
    <div className={`w-8 h-8 rounded-full bg-gray-100 dark:bg-gray-700 flex items-center justify-center flex-shrink-0 ${color}`}>
      <span className="material-symbols-outlined text-[18px]">{icon}</span>
    </div>
    <div className="flex flex-col justify-center h-8">
       <span className="text-sm text-gray-700 dark:text-gray-200 font-medium">{text}</span>
       {subtext && <span className="text-xs text-gray-400">{subtext}</span>}
    </div>
  </div>
);

export default ActivityDetail;
