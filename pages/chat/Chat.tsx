
import React from 'react';
import { useNavigate } from 'react-router-dom';

const Chat = () => {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col h-screen bg-background-light dark:bg-background-dark">
      <header className="fixed top-0 left-0 right-0 z-20 bg-white/80 dark:bg-gray-900/80 backdrop-blur-lg border-b border-gray-200 dark:border-gray-800">
        <div className="max-w-md mx-auto px-4 h-14 flex items-center justify-between">
          <button onClick={() => navigate(-1)} className="p-2 -ml-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 text-text-primary-light dark:text-text-primary-dark">
            <span className="material-symbols-outlined">arrow_back_ios_new</span>
          </button>
          <div className="flex flex-col items-center">
            <h1 className="text-base font-bold text-gray-900 dark:text-white">橘子摄影工作室</h1>
            <span className="text-[10px] text-green-500 flex items-center gap-0.5"><span className="w-1.5 h-1.5 bg-green-500 rounded-full"></span>在线</span>
          </div>
          <button className="p-2 -mr-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 text-text-primary-light dark:text-text-primary-dark">
            <span className="material-symbols-outlined">more_horiz</span>
          </button>
        </div>
      </header>

      <main className="flex-grow pt-16 pb-20 px-4 space-y-6 overflow-y-auto">
        <div className="text-center">
          <span className="text-xs text-gray-400 bg-gray-200/50 dark:bg-gray-800/50 px-2 py-1 rounded">昨天 15:30</span>
        </div>

        <div className="flex items-start gap-3">
          <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuBQsmFuYzNsOvyn4ru6blm_Mn25J-ckWjc_ZJF0SYUC7aGOw3FuElhlIx3AJmGFmcnMtesMzfbu6_s-SyecNicOjkRbz0c_pK7_AAK6DNPoVW115x_zPsQE5D91DZhyiNylQGvdVUEC4w-ppUvIxozzj_yooc_yfMs1PrkU4uV5bExv_74XA-ijDtausCE4ndBcgupFqAPQJimF0M4FM9PS9FNCtpL1dRnEYC2kELL9k5buofQpIz9OU4hsex_SYTnYLKgcG98rdO8" className="w-10 h-10 rounded-full object-cover" />
          <div className="flex flex-col gap-1 max-w-[75%]">
            <div className="bg-white dark:bg-gray-800 p-3 rounded-2xl rounded-tl-sm shadow-sm border border-gray-100 dark:border-gray-700">
              <p className="text-sm text-gray-800 dark:text-gray-200">您好，欢迎咨询橘子摄影工作室！请问有什么可以帮您的吗？我们的套餐正在做活动哦～</p>
            </div>
          </div>
        </div>

        <div className="flex items-start gap-3 justify-end">
          <div className="flex flex-col gap-1 max-w-[75%] items-end">
            <div className="bg-primary text-white p-3 rounded-2xl rounded-tr-sm shadow-md">
              <p className="text-sm">你好，我想咨询一下你们的城市漫步 CityWalk 套餐，具体包含哪些服务呢？</p>
            </div>
          </div>
          <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuCgggq58dI3LzrGBsVEhqRTV-4DcD6Ary9J0jFNcqJDYkXdTPrDF9aRJsoULYh-UKmkrWix8I5YnHCvYlTCijFmdEReS-8G13Kag9nS9yAK8SApEC8dQI0AY0-XFoZbFY9lSJ7LmbsQOQGhPsktmW0VTVgvBclk6XA9SMCZuyORAqaLp7TWiZ4kWO1i2_gIBvzth0CDY5MY6weHeIXR-upeFj71QmMbfUH_fWf76KVYs9q5rzjlhPL8mBM5unAiShxXLzH_FO4Xfp4" className="w-10 h-10 rounded-full object-cover" />
        </div>
        
         <div className="flex items-start gap-3">
          <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuBQsmFuYzNsOvyn4ru6blm_Mn25J-ckWjc_ZJF0SYUC7aGOw3FuElhlIx3AJmGFmcnMtesMzfbu6_s-SyecNicOjkRbz0c_pK7_AAK6DNPoVW115x_zPsQE5D91DZhyiNylQGvdVUEC4w-ppUvIxozzj_yooc_yfMs1PrkU4uV5bExv_74XA-ijDtausCE4ndBcgupFqAPQJimF0M4FM9PS9FNCtpL1dRnEYC2kELL9k5buofQpIz9OU4hsex_SYTnYLKgcG98rdO8" className="w-10 h-10 rounded-full object-cover" />
          <div className="flex flex-col gap-1 max-w-[75%]">
            <div className="bg-white dark:bg-gray-800 p-3 rounded-2xl rounded-tl-sm shadow-sm border border-gray-100 dark:border-gray-700">
              <p className="text-sm text-gray-800 dark:text-gray-200">CityWalk套餐是我们最受欢迎的套餐之一！包含一位资深摄影师全程跟拍2小时，提供全套妆造服务，拍摄底片会全部赠送给您，另外还有9张精修照片。这是我们的一些客片，您可以参考一下～</p>
            </div>
            <img className="rounded-xl w-48 h-auto object-cover border border-white dark:border-gray-700 mt-1" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCu27jqSZpRIld6grjCx4Rl15ADVkWwhBFziBJrltVQkMN01JrGTyo7E5XCP7L-q_yhz_g02ZCnwsGJBpwNy_sKvcJ65JN2n7XsyLwkqfsi2m2WvufIdr1GrifaQbI1ZzxgGTMbVy_SgiN41Fuf2E4z36MD6L_Y0FAJBeL0H3hpszlrLhN2ltFUhRIyGE7_Sneb3D6A3kpjRCJvUh6hir2DglgXxvnFtpssxCNNNNew3wfnDlXn3Cy8Qt9mSwRPB42A5tLcWs-qxUw" />
          </div>
        </div>
      </main>

      <footer className="fixed bottom-0 left-0 right-0 bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800 p-3 pb-safe">
        <div className="max-w-md mx-auto flex items-center gap-3">
          <button className="text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800 p-2 rounded-full transition-colors">
             <span className="material-symbols-outlined text-[26px]">add_circle</span>
          </button>
          <div className="flex-grow relative">
            <input type="text" placeholder="输入消息..." className="w-full bg-gray-100 dark:bg-gray-800 border-none rounded-full py-2.5 px-4 text-sm focus:ring-1 focus:ring-primary text-text-primary-light dark:text-text-primary-dark" />
            <button className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 hover:text-primary p-1">
               <span className="material-symbols-outlined text-[20px]">sentiment_satisfied</span>
            </button>
          </div>
           <button className="bg-primary hover:bg-primary/90 text-white w-10 h-10 rounded-full flex items-center justify-center shadow-md transition-colors">
             <span className="material-symbols-outlined text-[20px]">send</span>
          </button>
        </div>
      </footer>
    </div>
  );
};

export default Chat;
