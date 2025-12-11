
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const NoteDetail = () => {
  const navigate = useNavigate();
  const [isLiked, setIsLiked] = useState(false);
  const [isFavorite, setIsFavorite] = useState(false);

  return (
    <div className="bg-background-light dark:bg-background-dark min-h-screen text-text-primary-light dark:text-text-primary-dark pb-24">
      {/* Media Carousel (Mocked with one image for now) */}
      <div className="relative w-full h-[60vh] bg-black">
        <img className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuACr0JYY2xLn9-LXr2uMl9f4Nc10RILCcEU-nYPEJNO0KFM1Pmb3XfBFeotTEqTlHSCLiiqAi17mzGa3R_pUbuRfUYDU8zrSzZKrhPeCPRIA4wdoM4bfvuxUbZqC-ItfeRmaoG5X1HBOfUlNeNUibar4CXQjbc4A5H8_tfnpKeWXJdblj_C-lmeTxZw2SziTKxns9s_CybMNxuf8gWSN3uN3A4NBk9LODfNrTbpJAEV5Z6cisZ_xr9RWMMSRLR_AxLZiVR_pyP0mX0" />
        
        {/* Top Bar overlay */}
        <div className="absolute top-0 left-0 right-0 p-4 pt-12 flex justify-between items-center bg-gradient-to-b from-black/50 to-transparent">
             <button onClick={() => navigate(-1)} className="w-10 h-10 flex items-center justify-center rounded-full bg-white/20 backdrop-blur-md hover:bg-white/30 text-white transition">
                <span className="material-symbols-outlined">arrow_back</span>
             </button>
             <div className="flex gap-3">
                 <button className="w-10 h-10 flex items-center justify-center rounded-full bg-white/20 backdrop-blur-md hover:bg-white/30 text-white transition">
                    <span className="material-symbols-outlined">ios_share</span>
                 </button>
                 <button className="w-10 h-10 flex items-center justify-center rounded-full bg-white/20 backdrop-blur-md hover:bg-white/30 text-white transition">
                    <span className="material-symbols-outlined">more_horiz</span>
                 </button>
             </div>
        </div>

        {/* Indicators */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex space-x-1.5">
            <div className="w-1.5 h-1.5 rounded-full bg-white"></div>
            <div className="w-1.5 h-1.5 rounded-full bg-white/50"></div>
            <div className="w-1.5 h-1.5 rounded-full bg-white/50"></div>
        </div>
      </div>

      <div className="px-4 py-4 -mt-6 bg-background-light dark:bg-background-dark rounded-t-3xl relative z-10">
         <div className="flex justify-between items-center mb-4">
             <div className="flex items-center gap-3" onClick={() => navigate('/user/1')}>
                 <img className="w-10 h-10 rounded-full object-cover border border-gray-200 dark:border-gray-700" src="https://lh3.googleusercontent.com/aida-public/AB6AXuACr0JYY2xLn9-LXr2uMl9f4Nc10RILCcEU-nYPEJNO0KFM1Pmb3XfBFeotTEqTlHSCLiiqAi17mzGa3R_pUbuRfUYDU8zrSzZKrhPeCPRIA4wdoM4bfvuxUbZqC-ItfeRmaoG5X1HBOfUlNeNUibar4CXQjbc4A5H8_tfnpKeWXJdblj_C-lmeTxZw2SziTKxns9s_CybMNxuf8gWSN3uN3A4NBk9LODfNrTbpJAEV5Z6cisZ_xr9RWMMSRLR_AxLZiVR_pyP0mX0" />
                 <div>
                     <h3 className="font-bold text-sm text-gray-900 dark:text-white">UserOne</h3>
                     <p className="text-xs text-gray-500 dark:text-gray-400">今天 14:32 · 上海</p>
                 </div>
             </div>
             <button className="bg-primary text-white text-xs font-bold px-5 py-2 rounded-full shadow-md shadow-primary/20">关注</button>
         </div>

         <h1 className="text-xl font-bold mb-3 text-gray-900 dark:text-white">周末爬山，享受大自然!</h1>
         <p className="text-gray-700 dark:text-gray-300 text-sm leading-relaxed mb-4">
             周末有没有一起去爬山的？计划去附近的山区，呼吸一下新鲜空气，享受一下大自然的美景。远离城市的喧嚣，给心灵放个假。我们计划早上8点出发，预计下午4点返回。会准备一些简单的零食和水，也欢迎大家自带美食分享。有兴趣的可以一起组队！
         </p>
         <div className="flex flex-wrap gap-2 mb-4">
             <span className="text-blue-500 text-sm">#爬山</span>
             <span className="text-blue-500 text-sm">#周末去哪儿</span>
             <span className="text-blue-500 text-sm">#户外活动</span>
         </div>
         
         <div className="bg-gray-100 dark:bg-gray-800 rounded-xl p-3 flex items-center justify-between cursor-pointer" onClick={() => navigate('/activity-list')}>
             <div className="flex items-center gap-3">
                 <div className="w-10 h-10 rounded-lg bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-blue-500">
                     <span className="material-symbols-outlined">location_on</span>
                 </div>
                 <div>
                     <h4 className="font-bold text-sm text-gray-900 dark:text-white">黄山风景区</h4>
                     <p className="text-xs text-gray-500 dark:text-gray-400">热门景点榜 第1名</p>
                 </div>
             </div>
             <span className="material-symbols-outlined text-gray-400">chevron_right</span>
         </div>
         
         <div className="mt-8 border-t border-gray-100 dark:border-gray-800 pt-6">
             <div className="flex items-center gap-2 mb-4 text-gray-500 dark:text-gray-400 text-sm">
                 <span>共 128 条评论</span>
             </div>
             
             {/* Comments */}
             <div className="space-y-6">
                 <div className="flex gap-3">
                     <img className="w-8 h-8 rounded-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCgggq58dI3LzrGBsVEhqRTV-4DcD6Ary9J0jFNcqJDYkXdTPrDF9aRJsoULYh-UKmkrWix8I5YnHCvYlTCijFmdEReS-8G13Kag9nS9yAK8SApEC8dQI0AY0-XFoZbFY9lSJ7LmbsQOQGhPsktmW0VTVgvBclk6XA9SMCZuyORAqaLp7TWiZ4kWO1i2_gIBvzth0CDY5MY6weHeIXR-upeFj71QmMbfUH_fWf76KVYs9q5rzjlhPL8mBM5unAiShxXLzH_FO4Xfp4" />
                     <div className="flex-grow">
                         <div className="flex justify-between items-start">
                             <h4 className="text-sm font-medium text-gray-600 dark:text-gray-300">UserTwo</h4>
                             <div className="flex flex-col items-center">
                                 <span className="material-symbols-outlined text-sm text-gray-400">favorite</span>
                                 <span className="text-[10px] text-gray-400">16</span>
                             </div>
                         </div>
                         <p className="text-sm text-gray-800 dark:text-gray-200 mt-0.5">看起来太棒了！我也想去，可以带上我吗？</p>
                         <p className="text-xs text-gray-400 mt-1">今天 14:48</p>
                         
                         {/* Reply */}
                         <div className="mt-3 flex gap-3">
                              <img className="w-6 h-6 rounded-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuACr0JYY2xLn9-LXr2uMl9f4Nc10RILCcEU-nYPEJNO0KFM1Pmb3XfBFeotTEqTlHSCLiiqAi17mzGa3R_pUbuRfUYDU8zrSzZKrhPeCPRIA4wdoM4bfvuxUbZqC-ItfeRmaoG5X1HBOfUlNeNUibar4CXQjbc4A5H8_tfnpKeWXJdblj_C-lmeTxZw2SziTKxns9s_CybMNxuf8gWSN3uN3A4NBk9LODfNrTbpJAEV5Z6cisZ_xr9RWMMSRLR_AxLZiVR_pyP0mX0" />
                               <div className="flex-grow">
                                 <div className="flex justify-between items-start">
                                     <div className="flex items-center gap-1">
                                         <h4 className="text-sm font-medium text-gray-600 dark:text-gray-300">UserOne</h4>
                                         <span className="text-[10px] bg-primary/20 text-primary px-1 rounded">作者</span>
                                     </div>
                                     <div className="flex flex-col items-center">
                                         <span className="material-symbols-outlined text-sm text-gray-400">favorite</span>
                                         <span className="text-[10px] text-gray-400">5</span>
                                     </div>
                                 </div>
                                 <p className="text-sm text-gray-800 dark:text-gray-200 mt-0.5">当然可以！私信你联系方式~</p>
                                 <p className="text-xs text-gray-400 mt-1">今天 15:02</p>
                             </div>
                         </div>
                     </div>
                 </div>

                 <div className="flex gap-3">
                     <img className="w-8 h-8 rounded-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCgggq58dI3LzrGBsVEhqRTV-4DcD6Ary9J0jFNcqJDYkXdTPrDF9aRJsoULYh-UKmkrWix8I5YnHCvYlTCijFmdEReS-8G13Kag9nS9yAK8SApEC8dQI0AY0-XFoZbFY9lSJ7LmbsQOQGhPsktmW0VTVgvBclk6XA9SMCZuyORAqaLp7TWiZ4kWO1i2_gIBvzth0CDY5MY6weHeIXR-upeFj71QmMbfUH_fWf76KVYs9q5rzjlhPL8mBM5unAiShxXLzH_FO4Xfp4" />
                     <div className="flex-grow">
                         <div className="flex justify-between items-start">
                             <h4 className="text-sm font-medium text-gray-600 dark:text-gray-300">UserThree</h4>
                             <div className="flex flex-col items-center">
                                 <span className="material-symbols-outlined text-sm text-pink-500 icon-filled">favorite</span>
                                 <span className="text-[10px] text-pink-500">32</span>
                             </div>
                         </div>
                         <p className="text-sm text-gray-800 dark:text-gray-200 mt-0.5">这个地方我上周刚去过，风景超美！</p>
                         <p className="text-xs text-gray-400 mt-1">今天 11:20</p>
                     </div>
                 </div>
             </div>
         </div>
      </div>

       <div className="fixed bottom-8 left-4 right-4 z-40">
        <div className="bg-white dark:bg-gray-800 shadow-2xl border border-gray-100 dark:border-gray-700 rounded-2xl p-2 px-4 flex items-center justify-between">
           <input className="flex-grow bg-transparent border-none text-sm placeholder:text-gray-400 focus:ring-0" placeholder="留下你的精彩评论吧..." />
           <div className="flex items-center gap-4 text-gray-500">
               <div className="flex items-center gap-1 cursor-pointer" onClick={() => setIsLiked(!isLiked)}>
                   <span className={`material-symbols-outlined ${isLiked ? 'text-red-500 icon-filled' : ''}`}>favorite</span>
                   <span className="text-xs">{isLiked ? '1.2k' : '1.2k'}</span>
               </div>
                <div className="flex items-center gap-1 cursor-pointer" onClick={() => setIsFavorite(!isFavorite)}>
                   <span className={`material-symbols-outlined ${isFavorite ? 'text-yellow-500 icon-filled' : ''}`}>star</span>
                   <span className="text-xs">834</span>
               </div>
               <div className="flex items-center gap-1 cursor-pointer">
                   <span className="material-symbols-outlined">chat_bubble</span>
                   <span className="text-xs">128</span>
               </div>
                <div className="flex items-center gap-1 cursor-pointer">
                   <span className="material-symbols-outlined">ios_share</span>
               </div>
           </div>
        </div>
      </div>
      
       {/* Related Activity */}
      <div className="px-4 pb-20 mt-4">
         <h3 className="font-bold text-lg mb-3">找搭子一起出游的计划</h3>
         <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-sm border border-gray-100 dark:border-gray-700 flex gap-4 overflow-x-auto no-scrollbar">
              <div className="shrink-0 w-64 bg-background-light dark:bg-gray-700 rounded-xl p-3 flex flex-col justify-between">
                   <div>
                       <h4 className="font-bold text-sm leading-tight line-clamp-2 mb-2">川西自驾，寻找蓝色星球上的最后一片净土</h4>
                       <div className="flex items-center gap-3 text-xs text-gray-500">
                           <span className="flex items-center gap-1"><span className="material-symbols-outlined text-[10px]">location_on</span>稻城亚丁</span>
                           <span className="flex items-center gap-1"><span className="material-symbols-outlined text-[10px]">calendar_today</span>8月10日</span>
                       </div>
                   </div>
                   <div className="flex justify-between items-center mt-3">
                       <div className="flex items-center -space-x-1.5">
                           <img className="w-5 h-5 rounded-full border border-white" src="https://lh3.googleusercontent.com/aida-public/AB6AXuACr0JYY2xLn9-LXr2uMl9f4Nc10RILCcEU-nYPEJNO0KFM1Pmb3XfBFeotTEqTlHSCLiiqAi17mzGa3R_pUbuRfUYDU8zrSzZKrhPeCPRIA4wdoM4bfvuxUbZqC-ItfeRmaoG5X1HBOfUlNeNUibar4CXQjbc4A5H8_tfnpKeWXJdblj_C-lmeTxZw2SziTKxns9s_CybMNxuf8gWSN3uN3A4NBk9LODfNrTbpJAEV5Z6cisZ_xr9RWMMSRLR_AxLZiVR_pyP0mX0" />
                           <img className="w-5 h-5 rounded-full border border-white" src="https://lh3.googleusercontent.com/aida-public/AB6AXuACr0JYY2xLn9-LXr2uMl9f4Nc10RILCcEU-nYPEJNO0KFM1Pmb3XfBFeotTEqTlHSCLiiqAi17mzGa3R_pUbuRfUYDU8zrSzZKrhPeCPRIA4wdoM4bfvuxUbZqC-ItfeRmaoG5X1HBOfUlNeNUibar4CXQjbc4A5H8_tfnpKeWXJdblj_C-lmeTxZw2SziTKxns9s_CybMNxuf8gWSN3uN3A4NBk9LODfNrTbpJAEV5Z6cisZ_xr9RWMMSRLR_AxLZiVR_pyP0mX0" />
                           <img className="w-5 h-5 rounded-full border border-white" src="https://lh3.googleusercontent.com/aida-public/AB6AXuACr0JYY2xLn9-LXr2uMl9f4Nc10RILCcEU-nYPEJNO0KFM1Pmb3XfBFeotTEqTlHSCLiiqAi17mzGa3R_pUbuRfUYDU8zrSzZKrhPeCPRIA4wdoM4bfvuxUbZqC-ItfeRmaoG5X1HBOfUlNeNUibar4CXQjbc4A5H8_tfnpKeWXJdblj_C-lmeTxZw2SziTKxns9s_CybMNxuf8gWSN3uN3A4NBk9LODfNrTbpJAEV5Z6cisZ_xr9RWMMSRLR_AxLZiVR_pyP0mX0" />
                           <span className="text-[10px] ml-2 font-medium">3/4 人</span>
                       </div>
                       <button className="bg-gradient-to-r from-purple-500 to-pink-500 text-white text-[10px] font-bold px-3 py-1 rounded-full">立即加入</button>
                   </div>
              </div>
         </div>
      </div>
      
       <div className="px-4 pb-24 mt-4">
         <h3 className="font-bold text-lg mb-3">相关笔记</h3>
         <div className="grid grid-cols-2 gap-3">
             <div className="rounded-xl overflow-hidden bg-white dark:bg-gray-800 shadow-sm border border-gray-100 dark:border-gray-700">
                 <img className="w-full h-32 object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCgggq58dI3LzrGBsVEhqRTV-4DcD6Ary9J0jFNcqJDYkXdTPrDF9aRJsoULYh-UKmkrWix8I5YnHCvYlTCijFmdEReS-8G13Kag9nS9yAK8SApEC8dQI0AY0-XFoZbFY9lSJ7LmbsQOQGhPsktmW0VTVgvBclk6XA9SMCZuyORAqaLp7TWiZ4kWO1i2_gIBvzth0CDY5MY6weHeIXR-upeFj71QmMbfUH_fWf76KVYs9q5rzjlhPL8mBM5unAiShxXLzH_FO4Xfp4" />
                 <div className="p-3">
                     <h4 className="font-bold text-xs leading-tight line-clamp-2 mb-2">发现一家超棒的意大利餐厅！</h4>
                     <div className="flex justify-between items-center text-[10px] text-gray-500">
                         <div className="flex items-center gap-1">
                             <img className="w-4 h-4 rounded-full" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCgggq58dI3LzrGBsVEhqRTV-4DcD6Ary9J0jFNcqJDYkXdTPrDF9aRJsoULYh-UKmkrWix8I5YnHCvYlTCijFmdEReS-8G13Kag9nS9yAK8SApEC8dQI0AY0-XFoZbFY9lSJ7LmbsQOQGhPsktmW0VTVgvBclk6XA9SMCZuyORAqaLp7TWiZ4kWO1i2_gIBvzth0CDY5MY6weHeIXR-upeFj71QmMbfUH_fWf76KVYs9q5rzjlhPL8mBM5unAiShxXLzH_FO4Xfp4" />
                             <span>UserTwo</span>
                         </div>
                          <div className="flex items-center gap-0.5">
                             <span className="material-symbols-outlined text-[10px] text-pink-500 icon-filled">favorite</span> 256
                         </div>
                     </div>
                 </div>
             </div>
              <div className="rounded-xl overflow-hidden bg-white dark:bg-gray-800 shadow-sm border border-gray-100 dark:border-gray-700">
                 <img className="w-full h-32 object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuACr0JYY2xLn9-LXr2uMl9f4Nc10RILCcEU-nYPEJNO0KFM1Pmb3XfBFeotTEqTlHSCLiiqAi17mzGa3R_pUbuRfUYDU8zrSzZKrhPeCPRIA4wdoM4bfvuxUbZqC-ItfeRmaoG5X1HBOfUlNeNUibar4CXQjbc4A5H8_tfnpKeWXJdblj_C-lmeTxZw2SziTKxns9s_CybMNxuf8gWSN3uN3A4NBk9LODfNrTbpJAEV5Z6cisZ_xr9RWMMSRLR_AxLZiVR_pyP0mX0" />
                 <div className="p-3">
                     <h4 className="font-bold text-xs leading-tight line-clamp-2 mb-2">周末公园遛狗搭子，柯基友好！</h4>
                     <div className="flex justify-between items-center text-[10px] text-gray-500">
                         <div className="flex items-center gap-1">
                             <img className="w-4 h-4 rounded-full" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCgggq58dI3LzrGBsVEhqRTV-4DcD6Ary9J0jFNcqJDYkXdTPrDF9aRJsoULYh-UKmkrWix8I5YnHCvYlTCijFmdEReS-8G13Kag9nS9yAK8SApEC8dQI0AY0-XFoZbFY9lSJ7LmbsQOQGhPsktmW0VTVgvBclk6XA9SMCZuyORAqaLp7TWiZ4kWO1i2_gIBvzth0CDY5MY6weHeIXR-upeFj71QmMbfUH_fWf76KVYs9q5rzjlhPL8mBM5unAiShxXLzH_FO4Xfp4" />
                             <span>UserThree</span>
                         </div>
                          <div className="flex items-center gap-0.5">
                             <span className="material-symbols-outlined text-[10px]">favorite</span> 88
                         </div>
                     </div>
                 </div>
             </div>
         </div>
      </div>
    </div>
  );
};

export default NoteDetail;
