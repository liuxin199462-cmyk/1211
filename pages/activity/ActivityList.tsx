
import React from 'react';
import { useNavigate } from 'react-router-dom';

const ActivityList = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-background-light dark:bg-background-dark min-h-screen text-text-primary-light dark:text-text-primary-dark">
      <header className="sticky top-0 z-10 bg-background-light/70 dark:bg-background-dark/70 backdrop-blur-xl px-4 pt-6 pb-2 space-y-4">
        <div className="flex items-center justify-between">
           <button onClick={() => navigate(-1)} className="p-2 -ml-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700">
                <span className="material-symbols-outlined text-3xl">arrow_back_ios_new</span>
           </button>
           <h1 className="text-xl font-bold">活动列表</h1>
           <div className="w-8 h-8"></div>
        </div>
        <div className="flex items-center space-x-2">
            <button className="flex-shrink-0 flex items-center space-x-1 bg-card-light dark:bg-card-dark backdrop-blur-lg px-3 py-2.5 rounded-full text-sm border border-border-light dark:border-border-dark shadow-soft">
                <span>上海</span>
                <span className="material-symbols-outlined !text-base">expand_more</span>
            </button>
            <div className="relative flex-grow">
                <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-text-secondary-light dark:text-text-secondary-dark">search</span>
                <input className="w-full bg-gray-200/50 dark:bg-gray-700/50 border-none rounded-full py-2.5 pl-12 pr-4 text-sm placeholder:text-text-secondary-light dark:placeholder:text-text-secondary-dark focus:ring-2 focus:ring-primary" placeholder="搜索活动" type="text" />
            </div>
        </div>
      </header>
      
      <div className="flex space-x-3 overflow-x-auto no-scrollbar px-4 py-2">
        <button className="flex-shrink-0 px-4 py-2 text-sm font-semibold rounded-full bg-primary text-white shadow-lg shadow-primary/20">智能推荐</button>
        <button className="flex-shrink-0 px-4 py-2 text-sm font-medium rounded-full bg-card-light dark:bg-card-dark text-text-primary-light dark:text-text-primary-dark border border-gray-100 dark:border-gray-800">按活动类型</button>
        <button className="flex-shrink-0 px-4 py-2 text-sm font-medium rounded-full bg-card-light dark:bg-card-dark text-text-primary-light dark:text-text-primary-dark border border-gray-100 dark:border-gray-800">按距离</button>
        <button className="flex-shrink-0 px-4 py-2 text-sm font-medium rounded-full bg-card-light dark:bg-card-dark text-text-primary-light dark:text-text-primary-dark border border-gray-100 dark:border-gray-800">按活动开始时间</button>
      </div>

      <main className="flex-grow overflow-y-auto pt-2 pb-24 px-4 space-y-4">
        {/* Activity 1 */}
        <div className="bg-card-light/80 dark:bg-card-dark/80 backdrop-blur-lg rounded-xl shadow-soft border border-border-light dark:border-border-dark p-4 space-y-3 cursor-pointer" onClick={() => navigate('/activity/1')}>
             <h4 className="font-bold text-base leading-tight pr-2">川西自驾，寻找蓝色星球上的最后一片净土</h4>
             <div className="flex items-center space-x-4 text-sm text-text-secondary-light dark:text-text-secondary-dark">
                <div className="flex items-center space-x-1">
                    <span className="material-symbols-outlined !text-base">location_on</span>
                    <span>稻城亚丁</span>
                </div>
                 <div className="flex items-center space-x-1">
                    <span className="material-symbols-outlined !text-base">calendar_today</span>
                    <span>8月10日</span>
                </div>
             </div>
             <div className="flex justify-between items-center">
                 <div className="flex items-center space-x-2">
                    <div className="flex -space-x-2">
                         <img className="w-7 h-7 rounded-full border-2 border-white/50 dark:border-background-dark object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuACr0JYY2xLn9-LXr2uMl9f4Nc10RILCcEU-nYPEJNO0KFM1Pmb3XfBFeotTEqTlHSCLiiqAi17mzGa3R_pUbuRfUYDU8zrSzZKrhPeCPRIA4wdoM4bfvuxUbZqC-ItfeRmaoG5X1HBOfUlNeNUibar4CXQjbc4A5H8_tfnpKeWXJdblj_C-lmeTxZw2SziTKxns9s_CybMNxuf8gWSN3uN3A4NBk9LODfNrTbpJAEV5Z6cisZ_xr9RWMMSRLR_AxLZiVR_pyP0mX0" />
                         <img className="w-7 h-7 rounded-full border-2 border-white/50 dark:border-background-dark object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuACr0JYY2xLn9-LXr2uMl9f4Nc10RILCcEU-nYPEJNO0KFM1Pmb3XfBFeotTEqTlHSCLiiqAi17mzGa3R_pUbuRfUYDU8zrSzZKrhPeCPRIA4wdoM4bfvuxUbZqC-ItfeRmaoG5X1HBOfUlNeNUibar4CXQjbc4A5H8_tfnpKeWXJdblj_C-lmeTxZw2SziTKxns9s_CybMNxuf8gWSN3uN3A4NBk9LODfNrTbpJAEV5Z6cisZ_xr9RWMMSRLR_AxLZiVR_pyP0mX0" />
                         <img className="w-7 h-7 rounded-full border-2 border-white/50 dark:border-background-dark object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCgggq58dI3LzrGBsVEhqRTV-4DcD6Ary9J0jFNcqJDYkXdTPrDF9aRJsoULYh-UKmkrWix8I5YnHCvYlTCijFmdEReS-8G13Kag9nS9yAK8SApEC8dQI0AY0-XFoZbFY9lSJ7LmbsQOQGhPsktmW0VTVgvBclk6XA9SMCZuyORAqaLp7TWiZ4kWO1i2_gIBvzth0CDY5MY6weHeIXR-upeFj71QmMbfUH_fWf76KVYs9q5rzjlhPL8mBM5unAiShxXLzH_FO4Xfp4" />
                    </div>
                    <span className="text-sm font-medium text-text-secondary-light dark:text-text-secondary-dark">3/4 人</span>
                 </div>
                 <button className="bg-gradient-to-r from-purple-500 to-pink-500 text-white font-bold text-sm px-5 py-2 rounded-full shadow-lg shadow-primary/30">立即加入</button>
             </div>
        </div>

        {/* Activity 2 */}
         <div className="bg-card-light/80 dark:bg-card-dark/80 backdrop-blur-lg rounded-xl shadow-soft border border-border-light dark:border-border-dark p-4 space-y-3 cursor-pointer" onClick={() => navigate('/activity/2')}>
             <h4 className="font-bold text-base leading-tight pr-2">夏日音乐节狂欢，寻找一起pogo的伙伴！</h4>
             <div className="flex items-center space-x-4 text-sm text-text-secondary-light dark:text-text-secondary-dark">
                <div className="flex items-center space-x-1">
                    <span className="material-symbols-outlined !text-base">location_on</span>
                    <span>海滨公园</span>
                </div>
                 <div className="flex items-center space-x-1">
                    <span className="material-symbols-outlined !text-base">calendar_today</span>
                    <span>8月15日</span>
                </div>
             </div>
             <div className="flex justify-between items-center">
                 <div className="flex items-center space-x-2">
                    <div className="flex -space-x-2">
                         <img className="w-7 h-7 rounded-full border-2 border-white/50 dark:border-background-dark object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCgggq58dI3LzrGBsVEhqRTV-4DcD6Ary9J0jFNcqJDYkXdTPrDF9aRJsoULYh-UKmkrWix8I5YnHCvYlTCijFmdEReS-8G13Kag9nS9yAK8SApEC8dQI0AY0-XFoZbFY9lSJ7LmbsQOQGhPsktmW0VTVgvBclk6XA9SMCZuyORAqaLp7TWiZ4kWO1i2_gIBvzth0CDY5MY6weHeIXR-upeFj71QmMbfUH_fWf76KVYs9q5rzjlhPL8mBM5unAiShxXLzH_FO4Xfp4" />
                         <img className="w-7 h-7 rounded-full border-2 border-white/50 dark:border-background-dark object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuACr0JYY2xLn9-LXr2uMl9f4Nc10RILCcEU-nYPEJNO0KFM1Pmb3XfBFeotTEqTlHSCLiiqAi17mzGa3R_pUbuRfUYDU8zrSzZKrhPeCPRIA4wdoM4bfvuxUbZqC-ItfeRmaoG5X1HBOfUlNeNUibar4CXQjbc4A5H8_tfnpKeWXJdblj_C-lmeTxZw2SziTKxns9s_CybMNxuf8gWSN3uN3A4NBk9LODfNrTbpJAEV5Z6cisZ_xr9RWMMSRLR_AxLZiVR_pyP0mX0" />
                    </div>
                    <span className="text-sm font-medium text-text-secondary-light dark:text-text-secondary-dark">2/5 人</span>
                 </div>
                 <button className="bg-gradient-to-r from-purple-500 to-pink-500 text-white font-bold text-sm px-5 py-2 rounded-full shadow-lg shadow-primary/30">立即加入</button>
             </div>
        </div>

        {/* Activity 3 */}
        <div className="bg-card-light/80 dark:bg-card-dark/80 backdrop-blur-lg rounded-xl shadow-soft border border-border-light dark:border-border-dark p-4 space-y-3 cursor-pointer" onClick={() => navigate('/activity/7')}>
             <h4 className="font-bold text-base leading-tight pr-2">周末Citywalk，探索城市隐藏的角落</h4>
             <div className="flex items-center space-x-4 text-sm text-text-secondary-light dark:text-text-secondary-dark">
                <div className="flex items-center space-x-1">
                    <span className="material-symbols-outlined !text-base">location_on</span>
                    <span>老城区</span>
                </div>
                 <div className="flex items-center space-x-1">
                    <span className="material-symbols-outlined !text-base">calendar_today</span>
                    <span>本周末</span>
                </div>
             </div>
             <div className="flex justify-between items-center">
                 <div className="flex items-center space-x-2">
                    <div className="flex -space-x-2">
                         <img className="w-7 h-7 rounded-full border-2 border-white/50 dark:border-background-dark object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuACr0JYY2xLn9-LXr2uMl9f4Nc10RILCcEU-nYPEJNO0KFM1Pmb3XfBFeotTEqTlHSCLiiqAi17mzGa3R_pUbuRfUYDU8zrSzZKrhPeCPRIA4wdoM4bfvuxUbZqC-ItfeRmaoG5X1HBOfUlNeNUibar4CXQjbc4A5H8_tfnpKeWXJdblj_C-lmeTxZw2SziTKxns9s_CybMNxuf8gWSN3uN3A4NBk9LODfNrTbpJAEV5Z6cisZ_xr9RWMMSRLR_AxLZiVR_pyP0mX0" />
                         <img className="w-7 h-7 rounded-full border-2 border-white/50 dark:border-background-dark object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCgggq58dI3LzrGBsVEhqRTV-4DcD6Ary9J0jFNcqJDYkXdTPrDF9aRJsoULYh-UKmkrWix8I5YnHCvYlTCijFmdEReS-8G13Kag9nS9yAK8SApEC8dQI0AY0-XFoZbFY9lSJ7LmbsQOQGhPsktmW0VTVgvBclk6XA9SMCZuyORAqaLp7TWiZ4kWO1i2_gIBvzth0CDY5MY6weHeIXR-upeFj71QmMbfUH_fWf76KVYs9q5rzjlhPL8mBM5unAiShxXLzH_FO4Xfp4" />
                         <img className="w-7 h-7 rounded-full border-2 border-white/50 dark:border-background-dark object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuACr0JYY2xLn9-LXr2uMl9f4Nc10RILCcEU-nYPEJNO0KFM1Pmb3XfBFeotTEqTlHSCLiiqAi17mzGa3R_pUbuRfUYDU8zrSzZKrhPeCPRIA4wdoM4bfvuxUbZqC-ItfeRmaoG5X1HBOfUlNeNUibar4CXQjbc4A5H8_tfnpKeWXJdblj_C-lmeTxZw2SziTKxns9s_CybMNxuf8gWSN3uN3A4NBk9LODfNrTbpJAEV5Z6cisZ_xr9RWMMSRLR_AxLZiVR_pyP0mX0" />
                         <div className="w-7 h-7 rounded-full border-2 border-white/50 dark:border-background-dark bg-gray-200 dark:bg-gray-600 flex items-center justify-center">
                            <span className="text-text-secondary-light dark:text-text-secondary-dark text-xs">+5</span>
                         </div>
                    </div>
                    <span className="text-sm font-medium text-text-secondary-light dark:text-text-secondary-dark">8/10 人</span>
                 </div>
                 <button className="bg-gray-300 dark:bg-gray-600 text-text-primary-light dark:text-text-primary-dark font-bold text-sm px-5 py-2 rounded-full">已满员</button>
             </div>
        </div>

        {/* Activity 4 */}
        <div className="bg-card-light/80 dark:bg-card-dark/80 backdrop-blur-lg rounded-xl shadow-soft border border-border-light dark:border-border-dark p-4 space-y-3 cursor-pointer" onClick={() => navigate('/activity/8')}>
             <h4 className="font-bold text-base leading-tight pr-2">一起去猫咖撸猫，治愈一下</h4>
             <div className="flex items-center space-x-4 text-sm text-text-secondary-light dark:text-text-secondary-dark">
                <div className="flex items-center space-x-1">
                    <span className="material-symbols-outlined !text-base">location_on</span>
                    <span>市中心猫咖</span>
                </div>
                 <div className="flex items-center space-x-1">
                    <span className="material-symbols-outlined !text-base">calendar_today</span>
                    <span>随时</span>
                </div>
             </div>
             <div className="flex justify-between items-center">
                 <div className="flex items-center space-x-2">
                    <div className="flex -space-x-2">
                         <img className="w-7 h-7 rounded-full border-2 border-white/50 dark:border-background-dark object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuACr0JYY2xLn9-LXr2uMl9f4Nc10RILCcEU-nYPEJNO0KFM1Pmb3XfBFeotTEqTlHSCLiiqAi17mzGa3R_pUbuRfUYDU8zrSzZKrhPeCPRIA4wdoM4bfvuxUbZqC-ItfeRmaoG5X1HBOfUlNeNUibar4CXQjbc4A5H8_tfnpKeWXJdblj_C-lmeTxZw2SziTKxns9s_CybMNxuf8gWSN3uN3A4NBk9LODfNrTbpJAEV5Z6cisZ_xr9RWMMSRLR_AxLZiVR_pyP0mX0" />
                    </div>
                    <span className="text-sm font-medium text-text-secondary-light dark:text-text-secondary-dark">1/3 人</span>
                 </div>
                 <button className="bg-gradient-to-r from-purple-500 to-pink-500 text-white font-bold text-sm px-5 py-2 rounded-full shadow-lg shadow-primary/30">立即加入</button>
             </div>
        </div>

      </main>
    </div>
  );
};

export default ActivityList;
