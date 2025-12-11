
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const AIGuide = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-[#f0f2f5] dark:bg-gray-900 min-h-screen flex flex-col font-display">
      <header className="fixed top-0 left-0 right-0 z-20 bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl border-b border-gray-200 dark:border-gray-700">
        <div className="px-4 h-14 flex items-center justify-between">
           <button onClick={() => navigate(-1)} className="p-2 -ml-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700">
             <span className="material-symbols-outlined text-gray-800 dark:text-white">arrow_back_ios_new</span>
           </button>
           <h1 className="text-lg font-bold text-gray-800 dark:text-white">AI行程规划</h1>
           <div className="flex items-center gap-3">
              <span className="material-symbols-outlined text-gray-600 dark:text-gray-300">call</span>
              <span className="material-symbols-outlined text-gray-600 dark:text-gray-300">more_horiz</span>
           </div>
        </div>
      </header>

      <main className="flex-grow pt-16 pb-20 px-4 space-y-4 overflow-y-auto">
         {/* AI Message */}
         <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-full bg-cyan-500 flex items-center justify-center text-white shrink-0 shadow-md">
                <span className="material-symbols-outlined text-2xl">smart_toy</span>
            </div>
            <div className="bg-white dark:bg-gray-800 p-4 rounded-2xl rounded-tl-none shadow-sm max-w-[85%] border border-gray-100 dark:border-gray-700">
                <p className="text-sm text-gray-800 dark:text-gray-200 leading-relaxed">
                    我能为你定制专属旅行计划，说出目的地、时间、预算和兴趣爱好吧。
                </p>
            </div>
         </div>

         {/* User Message */}
         <div className="flex items-start gap-3 justify-end">
            <div className="bg-blue-500 text-white p-4 rounded-2xl rounded-tr-none shadow-md max-w-[85%]">
                <p className="text-sm leading-relaxed">
                    准备去成都玩五天，预算八千，对美食感兴趣，你怎么规划行程呢？
                </p>
            </div>
         </div>

         {/* AI Response */}
         <div className="flex items-start gap-3">
             <div className="w-10 h-10 rounded-full bg-cyan-500 flex items-center justify-center text-white shrink-0 shadow-md">
                <span className="material-symbols-outlined text-2xl">smart_toy</span>
            </div>
            <div className="bg-white dark:bg-gray-800 p-4 rounded-2xl rounded-tl-none shadow-sm max-w-[90%] border border-gray-100 dark:border-gray-700 space-y-3">
                <p className="text-xs text-blue-500 font-medium cursor-pointer hover:underline">找到7篇资料参考 &gt;</p>
                
                {/* Horizontal Scroll Cards */}
                <div className="flex gap-3 overflow-x-auto no-scrollbar pb-1 -mx-1 px-1">
                    <div className="shrink-0 w-40 bg-gray-50 dark:bg-gray-700 rounded-xl overflow-hidden border border-gray-200 dark:border-gray-600 cursor-pointer hover:shadow-md transition-shadow">
                        <img className="h-24 w-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBZ-YAVh8ymUEC1x0mi4YD9BqBTfStSpq1xhVGy9jUI0G3V0szAa6gnEwwnnqANaruoWIR_rkx-sAL3ls8Y0PFPwnOVof72957jfvXnNNpvo_EEFCD_s8rTBXJSqIega_ueM2GzD_CLzsAS22k-faJdHdfElzRkM0lT2_3qFIqyACNd6pDjYa30KxukoEmT4ZUgLIyOA-3AP2KhhTod7U_DpUfd7DFM4Zg9CAEuoZ7UGg2CzbO3tzCaf_AKn-zvyIBCE12eDNQSAPY" alt="Chengdu Food" />
                        <div className="p-2">
                             <p className="text-xs font-bold text-gray-800 dark:text-white line-clamp-2">成都必吃美食攻略！本地人推荐不踩雷</p>
                             <div className="mt-1 flex items-center gap-1">
                                <img className="w-4 h-4 rounded-full" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAoJq8cqXg8C6l5bGi61-ruoDQzHAIjfhPxNLJE2xcyLWMgmwwvjICMf59542GhRoCf2__KL5NXaXZBzy9o5gQDSLRMSroPzynVPMuMATzphGfpCMmbqtEI2nwGjipNnmxZ4uptOU0Cf4xSDQQivKlwhjXxd1radKOV_g3jodAFG3zZhklMTc7JknX3WXT59T-5aimVkNpQVOFbKg2S9XPYct7W3UkuH7lvFXgSpb68Y9PVC9pdGUcYdNjcsN3MrHlNUCooIO4JiJU" />
                                <span className="text-[10px] text-gray-500">吃货小王</span>
                             </div>
                        </div>
                    </div>
                    <div className="shrink-0 w-40 bg-gray-50 dark:bg-gray-700 rounded-xl overflow-hidden border border-gray-200 dark:border-gray-600 cursor-pointer hover:shadow-md transition-shadow">
                        <div className="relative h-24 w-full">
                            <img className="h-full w-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBEHmxcAtjjXfA0dl_mE9ilfzL-LAL8xe-yFmK4MGh_fiysJzAz0TnolJTqWqNDZd-Hy8wVXGpPwMaJM4viVyHR4VGqSwdt8qN0fmrm8qxru85HY-OpcVkculJv52B5fhvCxPCxTVcAowLuatxJRdzvE-Il_y4otWJzSh19REgWbQWYaBYw1KpxHmOt6bVJisOmBWX2zZZy0_t6K09fdSUt8OCPd68Sfz4PeTvoc6fmPwh4lQ4VliVpD40AC3XHiHa23GwlEW21_C0" alt="Video" />
                            <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                                <span className="material-symbols-outlined text-white text-3xl">play_circle</span>
                            </div>
                            <span className="absolute bottom-1 right-1 bg-black/60 text-white text-[9px] px-1 rounded">03:24</span>
                        </div>
                         <div className="p-2">
                             <p className="text-xs font-bold text-gray-800 dark:text-white line-clamp-2">五天四夜成都游，超详细视频vlog分享</p>
                             <div className="mt-1 flex items-center gap-1">
                                <img className="w-4 h-4 rounded-full" src="https://lh3.googleusercontent.com/aida-public/AB6AXuD4l0Qow1E4ehQf4R3d991_PI2BvftfO_GpKXRzJfjlmOz5CU8z9Y3OBPTS8qLLYtYNG5sw12w0vsc0N0fJVGSgIfxCSxXfj0KwFMFg_bZybVgUmTXFZE2Js2N8Xa5rXX-HD9be-f6D64B9WFkJSQUeo9QwMPRCgnRIInF1JvAdq3RR1qX07Oa1l-6BvjCBWtD-oNhE5_VzWzFVmf1r2IphH8UaP9uIWD6JIYKwQ-I9GOHf-ulj5sZc-q3fJEKTZ39OGmmO4HvjUII" />
                                <span className="text-[10px] text-gray-500">旅行达人</span>
                             </div>
                        </div>
                    </div>
                </div>

                <div className="text-sm text-gray-800 dark:text-gray-200 space-y-3 leading-relaxed">
                    <p>以下是一份成都五天美食之旅的行程规划，让你在品尝地道美食的同时，领略成都的魅力，八千预算足够且能有较好的体验：</p>
                    <div>
                        <p className="font-bold text-base mb-1">Day1: 市区美食初体验</p>
                        <ul className="list-disc list-inside space-y-1 text-gray-600 dark:text-gray-300 text-xs">
                            <li><strong className="text-gray-800 dark:text-gray-200">上午:</strong> 抵达成都后，前往春熙路，可在附近酒店办理入住。春熙路是成都繁华商圈，能感受都市氛围，还可打卡IFS爬墙熊猫。</li>
                            <li><strong className="text-gray-800 dark:text-gray-200">下午:</strong> 步行前往太古里，这里有许多特色美食店和饮品店，可一试各种网红小吃。之后前往宽窄巷子，逛非遗小店，欣赏井字巷弄。</li>
                        </ul>
                    </div>
                </div>
                
                <div className="flex gap-2 pt-2">
                    <button className="flex items-center gap-1 px-3 py-1.5 rounded-full bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 text-xs hover:bg-gray-200 dark:hover:bg-gray-600">
                         <span className="material-symbols-outlined text-sm">favorite</span> 点赞
                    </button>
                    <button className="flex items-center gap-1 px-3 py-1.5 rounded-full bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 text-xs hover:bg-gray-200 dark:hover:bg-gray-600">
                         <span className="material-symbols-outlined text-sm">chat_bubble</span> 评论
                    </button>
                     <button className="flex items-center gap-1 px-3 py-1.5 rounded-full bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 text-xs hover:bg-gray-200 dark:hover:bg-gray-600 ml-auto">
                         <span className="material-symbols-outlined text-sm">download</span> 下载导出
                    </button>
                </div>
            </div>
         </div>
      </main>

      <footer className="fixed bottom-0 left-0 right-0 bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border-t border-gray-200 dark:border-gray-700 p-3 pb-safe">
          <div className="max-w-md mx-auto flex items-center gap-2">
              <div className="flex-grow bg-white dark:bg-gray-800 rounded-full border border-gray-200 dark:border-gray-700 flex items-center px-4 py-2">
                  <input className="bg-transparent border-none w-full text-sm focus:ring-0 placeholder:text-gray-400" placeholder="发消息 or 按住说话..." />
                  <span className="material-symbols-outlined text-gray-400">mic</span>
              </div>
              <button className="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center text-white shadow-lg hover:bg-blue-600">
                  <span className="material-symbols-outlined">arrow_upward</span>
              </button>
          </div>
      </footer>
    </div>
  );
};

export default AIGuide;
