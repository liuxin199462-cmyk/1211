
import React from 'react';
import { useNavigate } from 'react-router-dom';

const SeasonalRecommendations = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-background-light dark:bg-background-dark min-h-screen text-text-primary-light dark:text-text-primary-dark">
      <header className="sticky top-0 z-10 bg-background-light/70 dark:bg-background-dark/70 backdrop-blur-xl px-4 pt-6 pb-4 space-y-4">
        <div className="flex items-center justify-between">
            <button onClick={() => navigate(-1)} className="p-2 -ml-2">
                <span className="material-symbols-outlined text-3xl">arrow_back_ios_new</span>
            </button>
            <h1 className="text-xl font-bold">当季推荐</h1>
            <button className="p-2 -mr-2">
                <span className="material-symbols-outlined text-3xl">more_horiz</span>
            </button>
        </div>
        <div className="flex items-center space-x-2">
            <button className="flex-shrink-0 flex items-center bg-card-light dark:bg-card-dark rounded-full px-3 py-2 shadow-soft border border-border-light dark:border-border-dark">
                <span className="text-sm font-medium">全国</span>
                <span className="material-symbols-outlined text-base ml-0.5">expand_more</span>
            </button>
            <div className="relative flex-grow">
                <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-text-secondary-light dark:text-text-secondary-dark">search</span>
                <input className="w-full bg-card-light dark:bg-card-dark border-none rounded-full py-2.5 pl-11 pr-4 text-sm placeholder:text-text-secondary-light dark:placeholder:text-text-secondary-dark focus:ring-2 focus:ring-primary shadow-soft" placeholder="搜索关键词 + “夏季”" type="text" />
            </div>
        </div>
      </header>

      <main className="flex-grow overflow-y-auto px-4 space-y-6 pb-24">
         {/* Top Banners */}
         <div className="grid grid-cols-2 gap-3">
             <div className="relative h-20 rounded-xl overflow-hidden shadow-soft bg-[#DCFCE7] p-3 flex flex-col justify-end">
                <h3 className="font-bold text-sm text-green-900">新人福利</h3>
                <p className="text-[10px] text-green-800/80 mt-0.5">首次发帖，流量加倍</p>
             </div>
             <div className="relative h-20 rounded-xl overflow-hidden shadow-soft">
                <img className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCgggq58dI3LzrGBsVEhqRTV-4DcD6Ary9J0jFNcqJDYkXdTPrDF9aRJsoULYh-UKmkrWix8I5YnHCvYlTCijFmdEReS-8G13Kag9nS9yAK8SApEC8dQI0AY0-XFoZbFY9lSJ7LmbsQOQGhPsktmW0VTVgvBclk6XA9SMCZuyORAqaLp7TWiZ4kWO1i2_gIBvzth0CDY5MY6weHeIXR-upeFj71QmMbfUH_fWf76KVYs9q5rzjlhPL8mBM5unAiShxXLzH_FO4Xfp4" alt="Summer Photography Contest" />
                <div className="absolute inset-0 bg-black/30"></div>
                <div className="absolute bottom-2 left-3 right-3 text-white">
                    <h3 className="font-bold text-sm">夏日摄影大赛</h3>
                    <p className="text-[10px] text-white/80 mt-0.5">记录瞬间，赢取好礼</p>
                </div>
             </div>
         </div>

         {/* Section 1 */}
         <div className="space-y-4">
            <div className="flex justify-between items-center">
                <h2 className="text-lg font-bold">找搭子一起出游的计划</h2>
                <a onClick={() => navigate('/activity-list')} className="flex items-center text-sm text-text-secondary-light dark:text-text-secondary-dark cursor-pointer">
                    <span>查看更多</span>
                    <span className="material-symbols-outlined !text-base">chevron_right</span>
                </a>
            </div>
            
            <div className="flex space-x-4 overflow-x-auto no-scrollbar -mx-4 px-4">
                 <div className="flex-shrink-0 w-[260px] bg-card-light dark:bg-card-dark backdrop-blur-2xl rounded-xl shadow-soft border border-border-light dark:border-border-dark p-4 flex flex-col space-y-3">
                    <div className="flex justify-between items-start">
                        <h3 className="font-semibold text-sm leading-tight pr-2">川西自驾，寻找蓝色星球上的最后一片净土</h3>
                        <div className="flex items-center space-x-1 text-text-secondary-light dark:text-text-secondary-dark">
                            <span className="material-symbols-outlined text-base">group</span>
                            <span className="text-xs font-medium">3/4</span>
                        </div>
                    </div>
                    <div className="flex items-center space-x-4 text-xs text-text-secondary-light dark:text-text-secondary-dark">
                        <div className="flex items-center space-x-1">
                            <span className="material-symbols-outlined !text-sm">location_on</span>
                            <span>稻城亚丁</span>
                        </div>
                        <div className="flex items-center space-x-1">
                            <span className="material-symbols-outlined !text-sm">calendar_today</span>
                            <span>8月10日</span>
                        </div>
                    </div>
                    <div className="border-t border-border-light dark:border-border-dark !mt-2 !mb-3"></div>
                    <div className="flex items-center justify-between">
                         <div className="flex -space-x-2">
                            <img className="w-8 h-8 rounded-full object-cover border-2 border-background-light dark:border-background-dark" src="https://lh3.googleusercontent.com/aida-public/AB6AXuACr0JYY2xLn9-LXr2uMl9f4Nc10RILCcEU-nYPEJNO0KFM1Pmb3XfBFeotTEqTlHSCLiiqAi17mzGa3R_pUbuRfUYDU8zrSzZKrhPeCPRIA4wdoM4bfvuxUbZqC-ItfeRmaoG5X1HBOfUlNeNUibar4CXQjbc4A5H8_tfnpKeWXJdblj_C-lmeTxZw2SziTKxns9s_CybMNxuf8gWSN3uN3A4NBk9LODfNrTbpJAEV5Z6cisZ_xr9RWMMSRLR_AxLZiVR_pyP0mX0" />
                            <img className="w-8 h-8 rounded-full object-cover border-2 border-background-light dark:border-background-dark" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCgggq58dI3LzrGBsVEhqRTV-4DcD6Ary9J0jFNcqJDYkXdTPrDF9aRJsoULYh-UKmkrWix8I5YnHCvYlTCijFmdEReS-8G13Kag9nS9yAK8SApEC8dQI0AY0-XFoZbFY9lSJ7LmbsQOQGhPsktmW0VTVgvBclk6XA9SMCZuyORAqaLp7TWiZ4kWO1i2_gIBvzth0CDY5MY6weHeIXR-upeFj71QmMbfUH_fWf76KVYs9q5rzjlhPL8mBM5unAiShxXLzH_FO4Xfp4" />
                            <img className="w-8 h-8 rounded-full object-cover border-2 border-background-light dark:border-background-dark" src="https://lh3.googleusercontent.com/aida-public/AB6AXuACr0JYY2xLn9-LXr2uMl9f4Nc10RILCcEU-nYPEJNO0KFM1Pmb3XfBFeotTEqTlHSCLiiqAi17mzGa3R_pUbuRfUYDU8zrSzZKrhPeCPRIA4wdoM4bfvuxUbZqC-ItfeRmaoG5X1HBOfUlNeNUibar4CXQjbc4A5H8_tfnpKeWXJdblj_C-lmeTxZw2SziTKxns9s_CybMNxuf8gWSN3uN3A4NBk9LODfNrTbpJAEV5Z6cisZ_xr9RWMMSRLR_AxLZiVR_pyP0mX0" />
                         </div>
                         <button className="text-white text-sm font-semibold px-6 py-2 rounded-full bg-gradient-to-r from-secondary to-primary shadow-soft">立即加入</button>
                    </div>
                 </div>
                 <div className="flex-shrink-0 w-[260px] bg-card-light dark:bg-card-dark backdrop-blur-2xl rounded-xl shadow-soft border border-border-light dark:border-border-dark p-4 flex flex-col space-y-3">
                    <div className="flex justify-between items-start">
                        <h3 className="font-semibold text-sm leading-tight pr-2">夏日音乐节现场, 一起嗨翻全场！</h3>
                        <div className="flex items-center space-x-1 text-text-secondary-light dark:text-text-secondary-dark">
                            <span className="material-symbols-outlined text-base">group</span>
                            <span className="text-xs font-medium">5/8</span>
                        </div>
                    </div>
                    <div className="flex items-center space-x-4 text-xs text-text-secondary-light dark:text-text-secondary-dark">
                        <div className="flex items-center space-x-1">
                            <span className="material-symbols-outlined !text-sm">location_on</span>
                            <span>海滨公园</span>
                        </div>
                        <div className="flex items-center space-x-1">
                            <span className="material-symbols-outlined !text-sm">calendar_today</span>
                            <span>8月12日</span>
                        </div>
                    </div>
                    <div className="border-t border-border-light dark:border-border-dark !mt-2 !mb-3"></div>
                    <div className="flex items-center justify-between">
                         <div className="flex -space-x-2">
                            <img className="w-8 h-8 rounded-full object-cover border-2 border-background-light dark:border-background-dark" src="https://lh3.googleusercontent.com/aida-public/AB6AXuACr0JYY2xLn9-LXr2uMl9f4Nc10RILCcEU-nYPEJNO0KFM1Pmb3XfBFeotTEqTlHSCLiiqAi17mzGa3R_pUbuRfUYDU8zrSzZKrhPeCPRIA4wdoM4bfvuxUbZqC-ItfeRmaoG5X1HBOfUlNeNUibar4CXQjbc4A5H8_tfnpKeWXJdblj_C-lmeTxZw2SziTKxns9s_CybMNxuf8gWSN3uN3A4NBk9LODfNrTbpJAEV5Z6cisZ_xr9RWMMSRLR_AxLZiVR_pyP0mX0" />
                            <img className="w-8 h-8 rounded-full object-cover border-2 border-background-light dark:border-background-dark" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCgggq58dI3LzrGBsVEhqRTV-4DcD6Ary9J0jFNcqJDYkXdTPrDF9aRJsoULYh-UKmkrWix8I5YnHCvYlTCijFmdEReS-8G13Kag9nS9yAK8SApEC8dQI0AY0-XFoZbFY9lSJ7LmbsQOQGhPsktmW0VTVgvBclk6XA9SMCZuyORAqaLp7TWiZ4kWO1i2_gIBvzth0CDY5MY6weHeIXR-upeFj71QmMbfUH_fWf76KVYs9q5rzjlhPL8mBM5unAiShxXLzH_FO4Xfp4" />
                            <img className="w-8 h-8 rounded-full object-cover border-2 border-background-light dark:border-background-dark" src="https://lh3.googleusercontent.com/aida-public/AB6AXuACr0JYY2xLn9-LXr2uMl9f4Nc10RILCcEU-nYPEJNO0KFM1Pmb3XfBFeotTEqTlHSCLiiqAi17mzGa3R_pUbuRfUYDU8zrSzZKrhPeCPRIA4wdoM4bfvuxUbZqC-ItfeRmaoG5X1HBOfUlNeNUibar4CXQjbc4A5H8_tfnpKeWXJdblj_C-lmeTxZw2SziTKxns9s_CybMNxuf8gWSN3uN3A4NBk9LODfNrTbpJAEV5Z6cisZ_xr9RWMMSRLR_AxLZiVR_pyP0mX0" />
                         </div>
                         <button className="text-white text-sm font-semibold px-6 py-2 rounded-full bg-gradient-to-r from-secondary to-primary shadow-soft">立即加入</button>
                    </div>
                 </div>
            </div>
         </div>

         {/* Masonry Feed */}
         <div className="masonry-columns pt-4">
              <a onClick={() => navigate('/activity/3')} className="masonry-item block bg-card-light dark:bg-card-dark backdrop-blur-2xl rounded-xl shadow-soft border border-border-light dark:border-border-dark overflow-hidden cursor-pointer">
                <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuACr0JYY2xLn9-LXr2uMl9f4Nc10RILCcEU-nYPEJNO0KFM1Pmb3XfBFeotTEqTlHSCLiiqAi17mzGa3R_pUbuRfUYDU8zrSzZKrhPeCPRIA4wdoM4bfvuxUbZqC-ItfeRmaoG5X1HBOfUlNeNUibar4CXQjbc4A5H8_tfnpKeWXJdblj_C-lmeTxZw2SziTKxns9s_CybMNxuf8gWSN3uN3A4NBk9LODfNrTbpJAEV5Z6cisZ_xr9RWMMSRLR_AxLZiVR_pyP0mX0" className="w-full object-cover" alt="Hiking" />
                <div className="p-3 space-y-2">
                    <p className="text-sm font-semibold">周末徒步，寻找清凉一夏</p>
                    <div className="flex items-center space-x-2">
                        <span className="bg-primary/10 text-primary text-xs font-medium px-2 py-0.5 rounded-full">#夏日徒步</span>
                         <span className="bg-accent-green/10 text-accent-green text-xs font-medium px-2 py-0.5 rounded-full">#周末出行</span>
                    </div>
                    <div className="flex items-center justify-between text-text-secondary-light dark:text-text-secondary-dark mt-3">
                         <div className="flex items-center space-x-2">
                            <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuACr0JYY2xLn9-LXr2uMl9f4Nc10RILCcEU-nYPEJNO0KFM1Pmb3XfBFeotTEqTlHSCLiiqAi17mzGa3R_pUbuRfUYDU8zrSzZKrhPeCPRIA4wdoM4bfvuxUbZqC-ItfeRmaoG5X1HBOfUlNeNUibar4CXQjbc4A5H8_tfnpKeWXJdblj_C-lmeTxZw2SziTKxns9s_CybMNxuf8gWSN3uN3A4NBk9LODfNrTbpJAEV5Z6cisZ_xr9RWMMSRLR_AxLZiVR_pyP0mX0" className="w-6 h-6 rounded-full object-cover" alt="User avatar" />
                            <span className="text-xs">山野旅人</span>
                         </div>
                         <div className="flex items-center space-x-0.5">
                             <span className="material-symbols-outlined text-base text-secondary">favorite_border</span>
                             <span className="text-xs font-medium">128</span>
                         </div>
                    </div>
                </div>
              </a>
              <a onClick={() => navigate('/activity/4')} className="masonry-item block bg-card-light dark:bg-card-dark backdrop-blur-2xl rounded-xl shadow-soft border border-border-light dark:border-border-dark overflow-hidden cursor-pointer">
                <div className="relative">
                    <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuCgggq58dI3LzrGBsVEhqRTV-4DcD6Ary9J0jFNcqJDYkXdTPrDF9aRJsoULYh-UKmkrWix8I5YnHCvYlTCijFmdEReS-8G13Kag9nS9yAK8SApEC8dQI0AY0-XFoZbFY9lSJ7LmbsQOQGhPsktmW0VTVgvBclk6XA9SMCZuyORAqaLp7TWiZ4kWO1i2_gIBvzth0CDY5MY6weHeIXR-upeFj71QmMbfUH_fWf76KVYs9q5rzjlhPL8mBM5unAiShxXLzH_FO4Xfp4" className="w-full object-cover" alt="Music festival" />
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                         <div className="w-10 h-10 bg-black/20 backdrop-blur-md rounded-full flex items-center justify-center border border-white/30">
                            <span className="material-symbols-outlined text-white text-2xl">play_arrow</span>
                         </div>
                    </div>
                </div>
                <div className="p-3 space-y-2">
                    <p className="text-sm font-semibold">夏日音乐节，一起挥洒汗水！</p>
                    <div className="flex items-center space-x-2">
                        <span className="bg-primary/10 text-primary text-xs font-medium px-2 py-0.5 rounded-full">#音乐节</span>
                         <span className="bg-secondary/10 text-secondary text-xs font-medium px-2 py-0.5 rounded-full">#Livehouse</span>
                    </div>
                    <div className="flex items-center justify-between text-text-secondary-light dark:text-text-secondary-dark mt-3">
                         <div className="flex items-center space-x-2">
                            <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuACr0JYY2xLn9-LXr2uMl9f4Nc10RILCcEU-nYPEJNO0KFM1Pmb3XfBFeotTEqTlHSCLiiqAi17mzGa3R_pUbuRfUYDU8zrSzZKrhPeCPRIA4wdoM4bfvuxUbZqC-ItfeRmaoG5X1HBOfUlNeNUibar4CXQjbc4A5H8_tfnpKeWXJdblj_C-lmeTxZw2SziTKxns9s_CybMNxuf8gWSN3uN3A4NBk9LODfNrTbpJAEV5Z6cisZ_xr9RWMMSRLR_AxLZiVR_pyP0mX0" className="w-6 h-6 rounded-full object-cover" alt="User avatar" />
                            <span className="text-xs">摇滚不死</span>
                         </div>
                         <div className="flex items-center space-x-0.5">
                             <span className="material-symbols-outlined text-base icon-filled text-secondary">favorite</span>
                             <span className="text-xs font-medium">512</span>
                         </div>
                    </div>
                </div>
              </a>
              <a onClick={() => navigate('/activity/5')} className="masonry-item block bg-card-light dark:bg-card-dark backdrop-blur-2xl rounded-xl shadow-soft border border-border-light dark:border-border-dark overflow-hidden cursor-pointer">
                <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuA4QngMT9TbEcas4cmHl72ZHAy5SB3Gtg_RU27m4LXNm9mVhVGcLNLXEoM6hapJ9kEG7D9zNRsp1Cj20kKbhkPByfQJYxzdlizodvVWRacqFz5Ynu2oosWcI92BwIc7M-pkQUPabv7gCsP-E7-f4EvOwRagY1WvyaAJfhxWSA3MvFDJxyY7lq2UxIkJUjekyH8Zrr6i2dAimPmE2jqNQl801cBgB0RlZe2JX-19O-arBIgz_4ggdDVp9gORfFjBrerlc-NsB-zJIi0" className="w-full object-cover" alt="City exploring" />
                <div className="p-3 space-y-2">
                    <p className="text-sm font-semibold">城市CityWalk，寻找夏夜晚风里的故事</p>
                    <div className="flex items-center space-x-2">
                        <span className="bg-primary/10 text-primary text-xs font-medium px-2 py-0.5 rounded-full">#CityWalk</span>
                         <span className="bg-accent-blue/10 text-accent-blue text-xs font-medium px-2 py-0.5 rounded-full">#摄影</span>
                    </div>
                    <div className="flex items-center justify-between text-text-secondary-light dark:text-text-secondary-dark mt-3">
                         <div className="flex items-center space-x-2">
                            <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuCgggq58dI3LzrGBsVEhqRTV-4DcD6Ary9J0jFNcqJDYkXdTPrDF9aRJsoULYh-UKmkrWix8I5YnHCvYlTCijFmdEReS-8G13Kag9nS9yAK8SApEC8dQI0AY0-XFoZbFY9lSJ7LmbsQOQGhPsktmW0VTVgvBclk6XA9SMCZuyORAqaLp7TWiZ4kWO1i2_gIBvzth0CDY5MY6weHeIXR-upeFj71QmMbfUH_fWf76KVYs9q5rzjlhPL8mBM5unAiShxXLzH_FO4Xfp4" className="w-6 h-6 rounded-full object-cover" alt="User avatar" />
                            <span className="text-xs">光影捕手</span>
                         </div>
                         <div className="flex items-center space-x-0.5">
                             <span className="material-symbols-outlined text-base text-secondary">favorite_border</span>
                             <span className="text-xs font-medium">88</span>
                         </div>
                    </div>
                </div>
              </a>
               <a onClick={() => navigate('/activity/6')} className="masonry-item block bg-card-light dark:bg-card-dark backdrop-blur-2xl rounded-xl shadow-soft border border-border-light dark:border-border-dark overflow-hidden cursor-pointer">
                <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuB5Gw550AnJO4X0rqAZ8R0v2rbRZ2kPybCkC-zew9bbi9KAEHOphIv5csQt3HcUO4fnrP64A_HvY7K4vTJR2Ic7LwW3ofE6A-8ebt4PbusGL3frtQdIQNl-uqOgSkwzY9W-klVH6QqYMzbJzpt0npsAviDAfEqpBZpmsNqhv0NjiaqMmOD2aeyKQ_SP_iO8CtYabo5Ob6BrVdBpm6fyvtlZrhGlhNULtYAragFtYif1fs51Pb9bdrrFumaGe9hoV7wW9OUmQ90XO50" className="w-full object-cover" alt="Water park" />
                <div className="p-3 space-y-2">
                    <p className="text-sm font-semibold">水上乐园冲浪！有没有一起湿身的</p>
                    <div className="flex items-center space-x-2">
                        <span className="bg-primary/10 text-primary text-xs font-medium px-2 py-0.5 rounded-full">#水上乐园</span>
                    </div>
                    <div className="flex items-center justify-between text-text-secondary-light dark:text-text-secondary-dark mt-3">
                         <div className="flex items-center space-x-2">
                            <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuCgggq58dI3LzrGBsVEhqRTV-4DcD6Ary9J0jFNcqJDYkXdTPrDF9aRJsoULYh-UKmkrWix8I5YnHCvYlTCijFmdEReS-8G13Kag9nS9yAK8SApEC8dQI0AY0-XFoZbFY9lSJ7LmbsQOQGhPsktmW0VTVgvBclk6XA9SMCZuyORAqaLp7TWiZ4kWO1i2_gIBvzth0CDY5MY6weHeIXR-upeFj71QmMbfUH_fWf76KVYs9q5rzjlhPL8mBM5unAiShxXLzH_FO4Xfp4" className="w-6 h-6 rounded-full object-cover" alt="User avatar" />
                            <span className="text-xs">夏日限定</span>
                         </div>
                         <div className="flex items-center space-x-0.5">
                             <span className="material-symbols-outlined text-base text-secondary">favorite_border</span>
                             <span className="text-xs font-medium">256</span>
                         </div>
                    </div>
                </div>
              </a>
         </div>
      </main>

      <button onClick={() => navigate('/publish')} className="fixed bottom-8 right-6 z-20 flex flex-col items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-secondary to-primary text-white shadow-xl-soft transition-transform active:scale-95">
            <span className="material-symbols-outlined text-4xl font-light">add</span>
            <span className="text-[10px] font-semibold -mt-1">发布</span>
      </button>
    </div>
  );
};

export default SeasonalRecommendations;
