
import React from 'react';
import { useNavigate } from 'react-router-dom';

const City = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background-light dark:bg-background-dark pb-24 font-display">
      {/* Background Gradients */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 left-0 w-72 h-72 bg-purple-300 rounded-full filter blur-3xl opacity-30 dark:opacity-20 animate-pulse"></div>
        <div className="absolute bottom-[-10rem] right-[-5rem] w-80 h-80 bg-pink-300 rounded-full filter blur-3xl opacity-30 dark:opacity-20 animate-pulse" style={{ animationDelay: '4s' }}></div>
        <div className="absolute top-1/4 right-0 w-64 h-64 bg-cyan-200 rounded-full filter blur-3xl opacity-20 dark:opacity-10 animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>

      {/* Header */}
      <header className="sticky top-0 z-20 px-4 pt-6 pb-2 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-xl">
        <div className="flex items-center space-x-3">
          <button className="flex items-center space-x-1 bg-white/60 dark:bg-gray-800/60 backdrop-blur-lg px-3 py-2 rounded-full border border-white/40 dark:border-gray-700 shadow-sm text-gray-800 dark:text-white shrink-0">
            <span className="material-symbols-outlined text-purple-500 text-[18px] icon-filled">location_on</span>
            <span className="text-sm font-bold">上海</span>
            <span className="material-symbols-outlined text-[18px]">expand_more</span>
          </button>
          <div className="relative flex-grow">
            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-[20px]">search</span>
            <input 
              className="w-full bg-white/60 dark:bg-gray-800/60 border border-transparent rounded-full py-2 pl-10 pr-4 text-sm placeholder:text-gray-400 text-gray-900 dark:text-white focus:ring-2 focus:ring-purple-400/50 outline-none shadow-sm backdrop-blur-md" 
              placeholder="搜索本地内容" 
              type="text" 
            />
          </div>
        </div>

        {/* Categories */}
        <div className="flex space-x-2 mt-4 overflow-x-auto no-scrollbar pb-1">
          <button className="flex-shrink-0 px-4 py-1.5 text-sm font-semibold rounded-full bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-md">同城推荐</button>
          <button className="flex-shrink-0 px-4 py-1.5 text-sm font-medium rounded-full bg-white/60 dark:bg-gray-800/60 text-gray-600 dark:text-gray-300 border border-white/20 dark:border-gray-700 backdrop-blur-md">约饭</button>
          <button className="flex-shrink-0 px-4 py-1.5 text-sm font-medium rounded-full bg-white/60 dark:bg-gray-800/60 text-gray-600 dark:text-gray-300 border border-white/20 dark:border-gray-700 backdrop-blur-md">运动</button>
          <button className="flex-shrink-0 px-4 py-1.5 text-sm font-medium rounded-full bg-white/60 dark:bg-gray-800/60 text-gray-600 dark:text-gray-300 border border-white/20 dark:border-gray-700 backdrop-blur-md">旅行</button>
          <button className="flex-shrink-0 px-4 py-1.5 text-sm font-medium rounded-full bg-white/60 dark:bg-gray-800/60 text-gray-600 dark:text-gray-300 border border-white/20 dark:border-gray-700 backdrop-blur-md">看展</button>
          <button className="flex-shrink-0 px-4 py-1.5 text-sm font-medium rounded-full bg-white/60 dark:bg-gray-800/60 text-gray-600 dark:text-gray-300 border border-white/20 dark:border-gray-700 backdrop-blur-md">游戏</button>
        </div>
      </header>

      <main className="px-4 py-4 relative z-10 space-y-6">
        {/* Special Zones */}
        <div className="grid grid-cols-2 gap-3">
          <div className="relative bg-white/60 dark:bg-gray-800/60 backdrop-blur-xl rounded-2xl p-4 overflow-hidden border border-purple-200/40 dark:border-purple-800/20 group cursor-pointer" onClick={() => navigate('/activity/blindbox')}>
             <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-purple-400/20 to-blue-400/20 rounded-bl-full -mr-4 -mt-4 z-0"></div>
             <div className="relative z-10 flex flex-col h-full justify-between">
                <div className="flex items-start justify-between">
                   <div>
                      <h3 className="font-bold text-gray-800 dark:text-gray-100 text-sm">搭子盲盒</h3>
                      <p className="text-[10px] text-gray-500 dark:text-gray-400 mt-1">开启今日份惊喜</p>
                   </div>
                   <div className="bg-purple-100 dark:bg-purple-900/40 p-1.5 rounded-lg">
                      <span className="material-symbols-outlined text-purple-500 text-lg">inventory_2</span>
                   </div>
                </div>
                <div className="mt-3">
                    <span className="text-[10px] font-medium text-white bg-gradient-to-r from-purple-500 to-indigo-500 px-2 py-0.5 rounded-full">限时免费</span>
                </div>
             </div>
          </div>
          
          <div className="relative bg-white/60 dark:bg-gray-800/60 backdrop-blur-xl rounded-2xl p-4 overflow-hidden border border-pink-200/40 dark:border-pink-800/20 group cursor-pointer" onClick={() => navigate('/topic/1')}>
             <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-pink-400/20 to-orange-400/20 rounded-bl-full -mr-4 -mt-4 z-0"></div>
             <div className="relative z-10 flex flex-col h-full justify-between">
                <div className="flex items-start justify-between">
                   <div>
                      <h3 className="font-bold text-gray-800 dark:text-gray-100 text-sm">周末狂欢</h3>
                      <p className="text-[10px] text-gray-500 dark:text-gray-400 mt-1">同城热门聚会</p>
                   </div>
                   <div className="bg-pink-100 dark:bg-pink-900/40 p-1.5 rounded-lg">
                      <span className="material-symbols-outlined text-pink-500 text-lg">celebration</span>
                   </div>
                </div>
                 <div className="mt-3">
                    <span className="text-[10px] font-medium text-white bg-gradient-to-r from-pink-500 to-orange-500 px-2 py-0.5 rounded-full">火热报名</span>
                </div>
             </div>
          </div>
        </div>

        {/* Featured Trips (Horizontal Scroll) */}
        <div>
          <div className="flex justify-between items-center mb-4 px-1">
            <h2 className="text-lg font-bold text-gray-900 dark:text-white">找搭子一起出游的计划</h2>
            <div className="flex items-center text-sm text-gray-500 dark:text-gray-400 cursor-pointer">
              <span>查看详情</span>
              <span className="material-symbols-outlined text-lg">chevron_right</span>
            </div>
          </div>
          
          <div className="flex overflow-x-auto snap-x gap-4 -mx-4 px-4 pb-2 no-scrollbar">
            {/* Trip Card 1 */}
            <div className="flex-shrink-0 snap-start w-[85%] bg-white/70 dark:bg-gray-800/70 backdrop-blur-lg p-4 rounded-xl shadow-sm border border-white/50 dark:border-gray-700/50 cursor-pointer" onClick={() => navigate('/activity/1')}>
               <h4 className="font-bold text-gray-900 dark:text-white mb-2 line-clamp-1">川西自驾，寻找蓝色星球上的最后一片净土</h4>
               <div className="flex items-center space-x-2 text-xs text-gray-500 dark:text-gray-400 mb-3">
                 <span className="flex items-center"><span className="material-symbols-outlined text-sm mr-0.5">location_on</span>稻城亚丁</span>
                 <span className="flex items-center"><span className="material-symbols-outlined text-sm mr-0.5">calendar_today</span>8月10日</span>
               </div>
               <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <div className="flex -space-x-2">
                      <img className="w-7 h-7 rounded-full border-2 border-white dark:border-gray-800" src="https://lh3.googleusercontent.com/aida-public/AB6AXuACr0JYY2xLn9-LXr2uMl9f4Nc10RILCcEU-nYPEJNO0KFM1Pmb3XfBFeotTEqTlHSCLiiqAi17mzGa3R_pUbuRfUYDU8zrSzZKrhPeCPRIA4wdoM4bfvuxUbZqC-ItfeRmaoG5X1HBOfUlNeNUibar4CXQjbc4A5H8_tfnpKeWXJdblj_C-lmeTxZw2SziTKxns9s_CybMNxuf8gWSN3uN3A4NBk9LODfNrTbpJAEV5Z6cisZ_xr9RWMMSRLR_AxLZiVR_pyP0mX0" />
                      <img className="w-7 h-7 rounded-full border-2 border-white dark:border-gray-800" src="https://lh3.googleusercontent.com/aida-public/AB6AXuACr0JYY2xLn9-LXr2uMl9f4Nc10RILCcEU-nYPEJNO0KFM1Pmb3XfBFeotTEqTlHSCLiiqAi17mzGa3R_pUbuRfUYDU8zrSzZKrhPeCPRIA4wdoM4bfvuxUbZqC-ItfeRmaoG5X1HBOfUlNeNUibar4CXQjbc4A5H8_tfnpKeWXJdblj_C-lmeTxZw2SziTKxns9s_CybMNxuf8gWSN3uN3A4NBk9LODfNrTbpJAEV5Z6cisZ_xr9RWMMSRLR_AxLZiVR_pyP0mX0" />
                      <img className="w-7 h-7 rounded-full border-2 border-white dark:border-gray-800" src="https://lh3.googleusercontent.com/aida-public/AB6AXuACr0JYY2xLn9-LXr2uMl9f4Nc10RILCcEU-nYPEJNO0KFM1Pmb3XfBFeotTEqTlHSCLiiqAi17mzGa3R_pUbuRfUYDU8zrSzZKrhPeCPRIA4wdoM4bfvuxUbZqC-ItfeRmaoG5X1HBOfUlNeNUibar4CXQjbc4A5H8_tfnpKeWXJdblj_C-lmeTxZw2SziTKxns9s_CybMNxuf8gWSN3uN3A4NBk9LODfNrTbpJAEV5Z6cisZ_xr9RWMMSRLR_AxLZiVR_pyP0mX0" />
                    </div>
                    <span className="text-sm font-medium ml-2 text-gray-600 dark:text-gray-300">3/4</span>
                  </div>
                  <button className="bg-gradient-to-r from-purple-500 to-pink-500 text-white text-xs font-bold px-4 py-1.5 rounded-full shadow-md">立即加入</button>
               </div>
            </div>
             {/* Trip Card 2 */}
            <div className="flex-shrink-0 snap-start w-[85%] bg-white/70 dark:bg-gray-800/70 backdrop-blur-lg p-4 rounded-xl shadow-sm border border-white/50 dark:border-gray-700/50 cursor-pointer" onClick={() => navigate('/activity/2')}>
               <h4 className="font-bold text-gray-900 dark:text-white mb-2 line-clamp-1">夏日音乐节现场！酣畅淋漓的摇滚派对！</h4>
               <div className="flex items-center space-x-2 text-xs text-gray-500 dark:text-gray-400 mb-3">
                 <span className="flex items-center"><span className="material-symbols-outlined text-sm mr-0.5">location_on</span>上海</span>
                 <span className="flex items-center"><span className="material-symbols-outlined text-sm mr-0.5">calendar_today</span>8月12日</span>
               </div>
               <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <div className="flex -space-x-2">
                       <img className="w-7 h-7 rounded-full border-2 border-white dark:border-gray-800" src="https://lh3.googleusercontent.com/aida-public/AB6AXuACr0JYY2xLn9-LXr2uMl9f4Nc10RILCcEU-nYPEJNO0KFM1Pmb3XfBFeotTEqTlHSCLiiqAi17mzGa3R_pUbuRfUYDU8zrSzZKrhPeCPRIA4wdoM4bfvuxUbZqC-ItfeRmaoG5X1HBOfUlNeNUibar4CXQjbc4A5H8_tfnpKeWXJdblj_C-lmeTxZw2SziTKxns9s_CybMNxuf8gWSN3uN3A4NBk9LODfNrTbpJAEV5Z6cisZ_xr9RWMMSRLR_AxLZiVR_pyP0mX0" />
                       <img className="w-7 h-7 rounded-full border-2 border-white dark:border-gray-800" src="https://lh3.googleusercontent.com/aida-public/AB6AXuACr0JYY2xLn9-LXr2uMl9f4Nc10RILCcEU-nYPEJNO0KFM1Pmb3XfBFeotTEqTlHSCLiiqAi17mzGa3R_pUbuRfUYDU8zrSzZKrhPeCPRIA4wdoM4bfvuxUbZqC-ItfeRmaoG5X1HBOfUlNeNUibar4CXQjbc4A5H8_tfnpKeWXJdblj_C-lmeTxZw2SziTKxns9s_CybMNxuf8gWSN3uN3A4NBk9LODfNrTbpJAEV5Z6cisZ_xr9RWMMSRLR_AxLZiVR_pyP0mX0" />
                    </div>
                    <span className="text-sm font-medium ml-2 text-gray-600 dark:text-gray-300">差1人</span>
                  </div>
                  <button className="bg-gradient-to-r from-orange-400 to-rose-400 text-white text-xs font-bold px-4 py-1.5 rounded-full shadow-md">立即加入</button>
               </div>
            </div>
          </div>
        </div>

        {/* Feed Section */}
        <div>
          <div className="flex justify-between items-center mb-4 px-1">
             <h2 className="text-xl font-bold text-gray-900 dark:text-white">搭子分享</h2>
             <div className="flex items-center text-xs text-gray-500 dark:text-gray-400">
                <span>距离/热度</span>
                <span className="material-symbols-outlined text-base">swap_vert</span>
             </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
             <div className="space-y-3">
                {/* Feed Card 1 */}
                <div className="rounded-xl shadow-sm overflow-hidden bg-white/70 dark:bg-gray-800/70 backdrop-blur-md border border-white/50 dark:border-gray-700/50 break-inside-avoid cursor-pointer" onClick={() => navigate('/activity/3')}>
                   <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuCgggq58dI3LzrGBsVEhqRTV-4DcD6Ary9J0jFNcqJDYkXdTPrDF9aRJsoULYh-UKmkrWix8I5YnHCvYlTCijFmdEReS-8G13Kag9nS9yAK8SApEC8dQI0AY0-XFoZbFY9lSJ7LmbsQOQGhPsktmW0VTVgvBclk6XA9SMCZuyORAqaLp7TWiZ4kWO1i2_gIBvzth0CDY5MY6weHeIXR-upeFj71QmMbfUH_fWf76KVYs9q5rzjlhPL8mBM5unAiShxXLzH_FO4Xfp4" className="w-full h-auto object-cover" />
                   <div className="p-3">
                      <p className="text-sm text-gray-800 dark:text-gray-200 line-clamp-2 mb-2">寻找一个饭搭子，一起探索网红餐厅，分享...</p>
                      <div className="flex items-center justify-between">
                         <div className="flex items-center space-x-1.5">
                            <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuACr0JYY2xLn9-LXr2uMl9f4Nc10RILCcEU-nYPEJNO0KFM1Pmb3XfBFeotTEqTlHSCLiiqAi17mzGa3R_pUbuRfUYDU8zrSzZKrhPeCPRIA4wdoM4bfvuxUbZqC-ItfeRmaoG5X1HBOfUlNeNUibar4CXQjbc4A5H8_tfnpKeWXJdblj_C-lmeTxZw2SziTKxns9s_CybMNxuf8gWSN3uN3A4NBk9LODfNrTbpJAEV5Z6cisZ_xr9RWMMSRLR_AxLZiVR_pyP0mX0" className="w-5 h-5 rounded-full object-cover" />
                            <span className="text-[10px] text-gray-500 dark:text-gray-400 truncate max-w-[60px]">爱吃的小樱</span>
                         </div>
                         <div className="flex items-center text-pink-500 space-x-0.5">
                            <span className="material-symbols-outlined text-[14px]">thumb_up</span>
                            <span className="text-[10px] font-semibold">128</span>
                         </div>
                      </div>
                   </div>
                </div>
                {/* Feed Card 3 */}
                <div className="rounded-xl shadow-sm overflow-hidden bg-white/70 dark:bg-gray-800/70 backdrop-blur-md border border-white/50 dark:border-gray-700/50 break-inside-avoid cursor-pointer" onClick={() => navigate('/activity/4')}>
                   <div className="p-3">
                      <p className="text-sm text-gray-800 dark:text-gray-200 mb-2">VLOG: 周末去看了场live show，现场气氛超赞！下次有人一起吗？</p>
                       <div className="flex items-center justify-between">
                         <div className="flex items-center space-x-1.5">
                            <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuACr0JYY2xLn9-LXr2uMl9f4Nc10RILCcEU-nYPEJNO0KFM1Pmb3XfBFeotTEqTlHSCLiiqAi17mzGa3R_pUbuRfUYDU8zrSzZKrhPeCPRIA4wdoM4bfvuxUbZqC-ItfeRmaoG5X1HBOfUlNeNUibar4CXQjbc4A5H8_tfnpKeWXJdblj_C-lmeTxZw2SziTKxns9s_CybMNxuf8gWSN3uN3A4NBk9LODfNrTbpJAEV5Z6cisZ_xr9RWMMSRLR_AxLZiVR_pyP0mX0" className="w-5 h-5 rounded-full object-cover" />
                            <span className="text-[10px] text-gray-500 dark:text-gray-400 truncate max-w-[60px]">音乐发烧友</span>
                         </div>
                         <div className="flex items-center text-gray-400 space-x-0.5">
                            <span className="material-symbols-outlined text-[14px]">thumb_up_off_alt</span>
                            <span className="text-[10px]">88</span>
                         </div>
                      </div>
                   </div>
                </div>
             </div>

             <div className="space-y-3">
                 {/* Feed Card 2 */}
                <div className="rounded-xl shadow-sm overflow-hidden bg-white/70 dark:bg-gray-800/70 backdrop-blur-md border border-white/50 dark:border-gray-700/50 break-inside-avoid cursor-pointer" onClick={() => navigate('/activity/5')}>
                   <div className="p-3">
                      <p className="text-sm text-gray-800 dark:text-gray-200 line-clamp-3 mb-2">本人每周都会打羽毛球，想找个水平差不多的球友，地点在静安体育中心。</p>
                      <div className="flex items-center justify-between">
                         <div className="flex items-center space-x-1.5">
                            <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuACr0JYY2xLn9-LXr2uMl9f4Nc10RILCcEU-nYPEJNO0KFM1Pmb3XfBFeotTEqTlHSCLiiqAi17mzGa3R_pUbuRfUYDU8zrSzZKrhPeCPRIA4wdoM4bfvuxUbZqC-ItfeRmaoG5X1HBOfUlNeNUibar4CXQjbc4A5H8_tfnpKeWXJdblj_C-lmeTxZw2SziTKxns9s_CybMNxuf8gWSN3uN3A4NBk9LODfNrTbpJAEV5Z6cisZ_xr9RWMMSRLR_AxLZiVR_pyP0mX0" className="w-5 h-5 rounded-full object-cover" />
                            <span className="text-[10px] text-gray-500 dark:text-gray-400 truncate max-w-[60px]">运动健将</span>
                         </div>
                         <div className="flex items-center text-gray-400 space-x-0.5">
                            <span className="material-symbols-outlined text-[14px]">thumb_up_off_alt</span>
                            <span className="text-[10px]">99</span>
                         </div>
                      </div>
                   </div>
                </div>
                 {/* Feed Card 4 */}
                <div className="rounded-xl shadow-sm overflow-hidden bg-white/70 dark:bg-gray-800/70 backdrop-blur-md border border-white/50 dark:border-gray-700/50 break-inside-avoid cursor-pointer" onClick={() => navigate('/activity/6')}>
                   <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuACr0JYY2xLn9-LXr2uMl9f4Nc10RILCcEU-nYPEJNO0KFM1Pmb3XfBFeotTEqTlHSCLiiqAi17mzGa3R_pUbuRfUYDU8zrSzZKrhPeCPRIA4wdoM4bfvuxUbZqC-ItfeRmaoG5X1HBOfUlNeNUibar4CXQjbc4A5H8_tfnpKeWXJdblj_C-lmeTxZw2SziTKxns9s_CybMNxuf8gWSN3uN3A4NBk9LODfNrTbpJAEV5Z6cisZ_xr9RWMMSRLR_AxLZiVR_pyP0mX0" className="w-full h-auto object-cover" />
                   <div className="p-3">
                      <p className="text-sm text-gray-800 dark:text-gray-200 line-clamp-2 mb-2">VLOG: 上海夜景航拍，感受不一样的魔都。</p>
                      <div className="flex items-center justify-between">
                         <div className="flex items-center space-x-1.5">
                            <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuACr0JYY2xLn9-LXr2uMl9f4Nc10RILCcEU-nYPEJNO0KFM1Pmb3XfBFeotTEqTlHSCLiiqAi17mzGa3R_pUbuRfUYDU8zrSzZKrhPeCPRIA4wdoM4bfvuxUbZqC-ItfeRmaoG5X1HBOfUlNeNUibar4CXQjbc4A5H8_tfnpKeWXJdblj_C-lmeTxZw2SziTKxns9s_CybMNxuf8gWSN3uN3A4NBk9LODfNrTbpJAEV5Z6cisZ_xr9RWMMSRLR_AxLZiVR_pyP0mX0" className="w-5 h-5 rounded-full object-cover" />
                            <span className="text-[10px] text-gray-500 dark:text-gray-400 truncate max-w-[60px]">城市漫步者</span>
                         </div>
                         <div className="flex items-center text-pink-500 space-x-0.5">
                            <span className="material-symbols-outlined text-[14px]">thumb_up</span>
                            <span className="text-[10px] font-semibold">205</span>
                         </div>
                      </div>
                   </div>
                </div>
             </div>
          </div>
        </div>

      </main>
    </div>
  );
};

export default City;
