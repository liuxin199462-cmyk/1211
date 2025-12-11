
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Rankings = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('food');

  const tabs = [
    { id: 'food', label: '美食排行' },
    { id: 'entertainment', label: '娱乐排行' },
    { id: 'travel', label: '出行排行' },
    { id: 'quality', label: '优质排行' },
    { id: 'topic', label: '话题排行' },
  ];

  return (
    <div className="bg-background-light dark:bg-background-dark min-h-screen text-text-primary-light dark:text-text-primary-dark">
      <header className="sticky top-0 z-10 bg-background-light/70 dark:bg-background-dark/70 backdrop-blur-xl px-4 pt-6 pb-2 space-y-4">
        <div className="flex items-center justify-between">
             <button onClick={() => navigate(-1)} className="flex items-center justify-center w-8 h-8">
                <span className="material-symbols-outlined text-2xl">arrow_back_ios_new</span>
            </button>
            <h1 className="text-xl font-bold">榜单排行</h1>
            <div className="w-8 h-8"></div>
        </div>
        <div className="flex items-center space-x-2">
             <button className="flex-shrink-0 bg-card-light dark:bg-card-dark border border-border-light dark:border-border-dark shadow-soft rounded-full px-3 py-2 flex items-center text-sm">
                <span>全国</span>
                <span className="material-symbols-outlined text-base ml-1">expand_more</span>
            </button>
            <div className="relative flex-grow">
                <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-text-secondary-light dark:text-text-secondary-dark">search</span>
                <input className="w-full bg-card-light dark:bg-card-dark border-none rounded-full py-2.5 pl-12 pr-4 text-sm placeholder:text-text-secondary-light dark:placeholder:text-text-secondary-dark focus:ring-2 focus:ring-primary shadow-soft" placeholder="搜索 地域+品类+关键词" type="text" />
            </div>
        </div>
        <div className="flex items-center space-x-2 text-xs text-text-secondary-light dark:text-text-secondary-dark">
            <span>热搜:</span>
            <button className="bg-card-light dark:bg-card-dark border border-border-light dark:border-border-dark rounded-full px-3 py-1">围炉煮茶</button>
            <button className="bg-card-light dark:bg-card-dark border border-border-light dark:border-border-dark rounded-full px-3 py-1">冬日徒步</button>
            <button className="bg-card-light dark:bg-card-dark border border-border-light dark:border-border-dark rounded-full px-3 py-1">滑雪</button>
        </div>
      </header>

      <main className="flex-grow overflow-y-auto">
        <div className="sticky top-[152px] z-10 bg-background-light/70 dark:bg-background-dark/70 backdrop-blur-xl px-4 pt-2 pb-2">
            <div className="flex space-x-5 overflow-x-auto no-scrollbar border-b border-border-light dark:border-border-dark">
                {tabs.map((tab) => (
                    <button 
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        className={`flex-shrink-0 py-2 transition-colors ${activeTab === tab.id ? 'text-primary font-semibold border-b-2 border-primary' : 'text-text-secondary-light dark:text-text-secondary-dark'}`}
                    >
                        {tab.label}
                    </button>
                ))}
            </div>
        </div>

        <div className="px-4 pb-4 mt-2">
            <div className="bg-card-light/80 dark:bg-card-dark/80 backdrop-blur-lg rounded-xl shadow-soft border border-border-light dark:border-border-dark divide-y divide-border-light dark:divide-border-dark">
                {/* Ranking Item 1 */}
                <div className="p-4 flex items-center space-x-4">
                    <div className="w-8 h-8 flex-shrink-0 rounded-full bg-blue-500 flex items-center justify-center text-white font-bold text-xl">1</div>
                    <div className="flex-grow grid grid-cols-2 gap-x-2 gap-y-1.5">
                        <div className="col-span-1 flex items-center space-x-2">
                            <h3 className="font-bold text-base truncate">北京·羊肉汤</h3>
                            <span className="text-[10px] font-semibold bg-hot-red text-white px-1.5 py-0.5 rounded">爆品</span>
                        </div>
                        <div className="col-span-1 text-right">
                            <p className="font-semibold text-hot-red text-sm">推荐量 1.8K</p>
                            <div className="text-green-500 text-xs flex items-center justify-end">
                                <span>飙升</span>
                                <span className="material-symbols-outlined !text-sm !font-bold">arrow_upward</span>
                            </div>
                        </div>
                        <div className="col-span-2 flex items-center space-x-2 text-xs">
                             <span className="bg-blue-100 dark:bg-blue-900/50 text-blue-600 dark:text-blue-300 px-2 py-1 rounded">味道赞</span>
                             <span className="bg-blue-100 dark:bg-blue-900/50 text-blue-600 dark:text-blue-300 px-2 py-1 rounded">吃辣爱好者</span>
                        </div>
                    </div>
                </div>

                 {/* Ranking Item 2 */}
                <div className="p-4 flex items-center space-x-4">
                    <div className="w-8 h-8 flex-shrink-0 rounded-full bg-blue-500 flex items-center justify-center text-white font-bold text-xl">2</div>
                    <div className="flex-grow grid grid-cols-2 gap-x-2 gap-y-1.5">
                        <div className="col-span-1 flex items-center space-x-2">
                            <h3 className="font-bold text-base truncate">陕西·肉夹馍</h3>
                            <span className="text-[10px] font-semibold bg-hot-orange text-white px-1.5 py-0.5 rounded">热门</span>
                        </div>
                        <div className="col-span-1 text-right">
                             <p className="font-semibold text-hot-red text-sm">推荐量 1.2K</p>
                             <div className="text-gray-500 text-xs flex items-center justify-end">
                                <span>下降</span>
                                <span className="material-symbols-outlined !text-sm !font-bold">arrow_downward</span>
                            </div>
                        </div>
                        <div className="col-span-2 flex items-center space-x-2 text-xs">
                             <span className="bg-blue-100 dark:bg-blue-900/50 text-blue-600 dark:text-blue-300 px-2 py-1 rounded">实惠</span>
                             <span className="bg-blue-100 dark:bg-blue-900/50 text-blue-600 dark:text-blue-300 px-2 py-1 rounded">肉香</span>
                        </div>
                    </div>
                </div>

                 {/* Ranking Item 3 */}
                <div className="p-4 flex items-center space-x-4">
                    <div className="w-8 h-8 flex-shrink-0 rounded-full bg-blue-500 flex items-center justify-center text-white font-bold text-xl">3</div>
                     <div className="flex-grow grid grid-cols-2 gap-x-2 gap-y-1.5">
                        <div className="col-span-1 flex items-center space-x-2">
                             <h3 className="font-bold text-base truncate">河南·驴肉汤</h3>
                             <span className="text-[10px] font-semibold bg-hot-red text-white px-1.5 py-0.5 rounded">爆品</span>
                        </div>
                         <div className="col-span-1 text-right">
                            <p className="font-semibold text-hot-red text-sm">推荐量 1K</p>
                        </div>
                         <div className="col-span-2 flex items-center space-x-2 text-xs">
                             <span className="bg-blue-100 dark:bg-blue-900/50 text-blue-600 dark:text-blue-300 px-2 py-1 rounded">味道赞</span>
                             <span className="bg-blue-100 dark:bg-blue-900/50 text-blue-600 dark:text-blue-300 px-2 py-1 rounded">人均10-20元</span>
                             <span className="bg-blue-100 dark:bg-blue-900/50 text-blue-600 dark:text-blue-300 px-2 py-1 rounded">吃辣爱好者</span>
                        </div>
                    </div>
                </div>

                {/* Ranking Item 4 */}
                <div className="p-4 flex items-center space-x-4">
                    <div className="w-8 h-8 flex-shrink-0 rounded-full bg-blue-400 flex items-center justify-center text-white font-bold text-xl">4</div>
                    <div className="flex-grow grid grid-cols-2 gap-x-2 gap-y-1.5">
                         <div className="col-span-1 flex items-center space-x-2">
                            <h3 className="font-bold text-base truncate">山西·刀削面</h3>
                            <span className="text-[10px] font-semibold bg-hot-orange text-white px-1.5 py-0.5 rounded">热门</span>
                        </div>
                        <div className="col-span-1 text-right">
                             <p className="font-semibold text-hot-red text-sm">推荐量 865</p>
                        </div>
                    </div>
                </div>

                 {/* Ranking Item 5 */}
                <div className="p-4 flex items-center space-x-4">
                     <div className="w-8 h-8 flex-shrink-0 rounded-full bg-blue-400 flex items-center justify-center text-white font-bold text-xl">5</div>
                     <div className="flex-grow grid grid-cols-2 gap-x-2 gap-y-1.5">
                        <div className="col-span-1">
                             <h3 className="font-bold text-base truncate">湖南·剁椒鱼头</h3>
                        </div>
                         <div className="col-span-1 text-right">
                            <p className="font-semibold text-hot-red text-sm">推荐量 1K</p>
                        </div>
                         <div className="col-span-2 flex items-center space-x-2 text-xs">
                             <span className="bg-blue-100 dark:bg-blue-900/50 text-blue-600 dark:text-blue-300 px-2 py-1 rounded">味道赞</span>
                             <span className="bg-blue-100 dark:bg-blue-900/50 text-blue-600 dark:text-blue-300 px-2 py-1 rounded">人均10-20元</span>
                             <span className="bg-blue-100 dark:bg-blue-900/50 text-blue-600 dark:text-blue-300 px-2 py-1 rounded">吃辣爱好者</span>
                        </div>
                    </div>
                </div>

                {/* Ranking Item 6 */}
                 <div className="p-4 flex items-center space-x-4">
                     <div className="w-8 h-8 flex-shrink-0 rounded-full bg-blue-400 flex items-center justify-center text-white font-bold text-xl">6</div>
                      <div className="flex-grow grid grid-cols-2 gap-x-2 gap-y-1.5">
                        <div className="col-span-1">
                             <h3 className="font-bold text-base truncate">安徽·臭鳜鱼</h3>
                        </div>
                         <div className="col-span-1 text-right">
                             <p className="font-semibold text-hot-red text-sm">推荐量 865</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
      </main>
    </div>
  );
};

export default Rankings;
