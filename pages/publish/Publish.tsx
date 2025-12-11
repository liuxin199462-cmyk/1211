
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Publish = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'activity' | 'note'>('activity');

  return (
    <div className="bg-background-light dark:bg-background-dark min-h-screen text-text-primary-light dark:text-text-primary-dark">
      <div className="fixed inset-0 z-[-1]">
        <div className="absolute top-[-20%] left-[-20%] w-72 h-72 bg-[#C8B6FF] rounded-full filter blur-3xl opacity-40"></div>
        <div className="absolute bottom-[-10%] right-[-15%] w-80 h-80 bg-[#FFAFCC] rounded-full filter blur-3xl opacity-30"></div>
      </div>

      <header className="sticky top-0 z-10 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md px-4 h-16 flex items-center justify-between">
        <button className="text-gray-600 dark:text-gray-300" onClick={() => navigate(-1)}>
          <span className="material-symbols-outlined">close</span>
        </button>
        <div className="flex-grow flex justify-center">
          <div className="bg-gray-200/50 dark:bg-gray-700/50 p-1 rounded-full flex text-sm font-medium">
            <button 
              className={`px-6 py-1.5 rounded-full transition-all ${activeTab === 'activity' ? 'bg-white dark:bg-slate-600 shadow-sm text-gray-900 dark:text-white' : 'text-gray-500 dark:text-gray-400'}`}
              onClick={() => setActiveTab('activity')}
            >
              发布活动
            </button>
            <button 
              className={`px-6 py-1.5 rounded-full transition-all ${activeTab === 'note' ? 'bg-white dark:bg-slate-600 shadow-sm text-gray-900 dark:text-white' : 'text-gray-500 dark:text-gray-400'}`}
              onClick={() => setActiveTab('note')}
            >
              发布笔记
            </button>
          </div>
        </div>
        <button className="text-sm font-medium text-gray-600 dark:text-gray-300">存草稿</button>
      </header>

      <main className="px-4 py-6 pb-24">
        {activeTab === 'activity' ? (
          <div className="space-y-4">
             <div className="grid grid-cols-4 gap-3">
              <div className="aspect-square bg-white/60 dark:bg-slate-800/60 backdrop-blur-md rounded-xl flex flex-col items-center justify-center text-gray-500 border border-gray-200 dark:border-gray-700">
                <span className="material-symbols-outlined text-3xl">add_photo_alternate</span>
                <span className="text-xs mt-1">上传图片</span>
              </div>
              {/* Preview Placeholder */}
              <div className="aspect-square bg-gray-100 dark:bg-slate-800 rounded-xl relative overflow-hidden">
                <img className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuATojZPQdkMUMYbYEmeaubn91-eSkDsQ-xsoAbZz8NH2FcIhZGRl3ZQksT-P8bpo90In3lWmdI19Ni1aIeNvOrMs-OLZ3LDJ_2gNOjoK8HOecPqx3oqrF6d8WohHceMT3USpfwh-oK_ZMH9uE8kM9u-58kGF93iphwTKTIxjDmeexKq8RXok9XnPRHD8xVl_pq0VcFQk9-tISCDcxxxo1l_V0TKHxCjBd7KyFxopV_mcREjDjBEUQpnzC2mIPOkyAL6_DGTnsSASS0" />
                <button className="absolute top-1 right-1 bg-black/50 text-white rounded-full w-5 h-5 flex items-center justify-center">
                  <span className="material-symbols-outlined text-xs">close</span>
                </button>
              </div>
            </div>

            <div className="bg-white/60 dark:bg-slate-800/60 backdrop-blur-md p-4 rounded-xl border border-gray-200 dark:border-gray-700">
              <input className="w-full border-0 border-b border-gray-200 dark:border-gray-700 bg-transparent focus:ring-0 focus:border-primary pb-2 font-bold text-lg placeholder:text-gray-400 text-text-primary-light dark:text-text-primary-dark" placeholder="填写活动标题" />
              <textarea className="w-full border-0 bg-transparent focus:ring-0 mt-3 h-28 resize-none placeholder:text-gray-400 text-sm text-text-primary-light dark:text-text-primary-dark" placeholder="详细描述一下活动内容吧，例如具体安排、注意事项等..."></textarea>
            </div>

            <div className="bg-white/60 dark:bg-slate-800/60 backdrop-blur-md rounded-xl divide-y divide-gray-200 dark:divide-gray-700 border border-gray-200 dark:border-gray-700">
              <div className="p-4 flex items-center justify-between">
                 <div className="flex items-center text-gray-600 dark:text-gray-300"><span className="material-symbols-outlined mr-2">location_on</span>活动地点</div>
                 <span className="material-symbols-outlined text-gray-400">chevron_right</span>
              </div>
              <div className="p-4 flex items-center justify-between">
                 <div className="flex items-center text-gray-600 dark:text-gray-300"><span className="material-symbols-outlined mr-2">schedule</span>活动时间</div>
                 <span className="text-gray-400 text-sm flex items-center">请选择 <span className="material-symbols-outlined text-base">chevron_right</span></span>
              </div>
               <div className="p-4 flex items-center justify-between">
                 <div className="flex items-center text-gray-600 dark:text-gray-300"><span className="material-symbols-outlined mr-2">group</span>人数限制</div>
                 <span className="text-gray-400 text-sm flex items-center">不限 <span className="material-symbols-outlined text-base">chevron_right</span></span>
              </div>
              <div className="p-4 flex items-center justify-between">
                 <div className="flex items-center text-gray-600 dark:text-gray-300"><span className="material-symbols-outlined mr-2">payments</span>费用说明</div>
                 <span className="text-gray-400 text-sm flex items-center">免费 <span className="material-symbols-outlined text-base">chevron_right</span></span>
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="bg-white/60 dark:bg-slate-800/60 backdrop-blur-md p-4 rounded-xl border border-gray-200 dark:border-gray-700">
              <input className="w-full border-0 border-b border-gray-200 dark:border-gray-700 bg-transparent focus:ring-0 focus:border-primary pb-2 font-bold text-lg placeholder:text-gray-400 text-text-primary-light dark:text-text-primary-dark" placeholder="填写笔记标题" />
              <textarea className="w-full border-0 bg-transparent focus:ring-0 mt-3 h-40 resize-none placeholder:text-gray-400 text-sm text-text-primary-light dark:text-text-primary-dark" placeholder="分享你的生活点滴..."></textarea>
              <div className="grid grid-cols-4 gap-3 mt-4">
                 <div className="aspect-square bg-gray-100 dark:bg-slate-700 rounded-lg flex items-center justify-center text-gray-400">
                    <span className="material-symbols-outlined text-3xl">add</span>
                 </div>
              </div>
            </div>
             <div className="bg-white/60 dark:bg-slate-800/60 backdrop-blur-md p-4 rounded-xl flex items-center justify-between border border-gray-200 dark:border-gray-700">
                <div className="flex items-center text-gray-600 dark:text-gray-300">
                  <span className="material-symbols-outlined mr-2">location_on</span>
                  <span>所在位置</span>
                </div>
                <span className="material-symbols-outlined text-gray-400">chevron_right</span>
            </div>
          </div>
        )}
      </main>

      <footer className="fixed bottom-0 left-0 right-0 p-4 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-t border-gray-200 dark:border-slate-800 z-20">
         <button className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white font-bold py-3 rounded-full shadow-lg shadow-purple-500/30 active:scale-[0.98] transition-transform">发布</button>
      </footer>
    </div>
  );
};

export default Publish;
