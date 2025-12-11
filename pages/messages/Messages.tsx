
import React from 'react';
import { useNavigate } from 'react-router-dom';

const Messages = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background-light dark:bg-background-dark pb-24">
      <header className="pt-8 pb-4 px-4 flex justify-between items-center">
        <h1 className="font-bold text-3xl text-text-primary-light dark:text-text-primary-dark">消息</h1>
        <div className="flex items-center space-x-2">
          <button className="w-10 h-10 flex items-center justify-center rounded-full bg-white/50 dark:bg-black/20 backdrop-blur-md text-slate-700 dark:text-slate-200">
            <span className="material-symbols-outlined" style={{ fontSize: '22px' }}>mark_chat_read</span>
          </button>
          <button className="w-10 h-10 flex items-center justify-center rounded-full bg-white/50 dark:bg-black/20 backdrop-blur-md text-slate-700 dark:text-slate-200">
            <span className="material-symbols-outlined" style={{ fontSize: '22px' }}>person_add</span>
          </button>
        </div>
      </header>

      {/* Quick Access Grid */}
      <div className="px-4 py-4">
        <div className="grid grid-cols-5 gap-3 text-center">
          <QuickAccessIcon icon="favorite" color="bg-gradient-to-br from-red-400 to-red-600" label="赞和评论" count={8} />
          <QuickAccessIcon icon="group_add" color="bg-gradient-to-br from-blue-400 to-blue-600" label="新粉丝" count={5} />
          <QuickAccessIcon icon="alternate_email" color="bg-gradient-to-br from-purple-400 to-purple-600" label="@我" />
          <QuickAccessIcon icon="celebration" color="bg-gradient-to-br from-green-400 to-green-600" label="活动提醒" count={1} />
          <QuickAccessIcon icon="notifications" color="bg-gradient-to-br from-orange-400 to-orange-600" label="系统消息" />
        </div>
      </div>

      {/* Message List */}
      <div className="px-2 py-2 space-y-1">
        <MessageItem 
          avatar="https://lh3.googleusercontent.com/aida-public/AB6AXuBQsmFuYzNsOvyn4ru6blm_Mn25J-ckWjc_ZJF0SYUC7aGOw3FuElhlIx3AJmGFmcnMtesMzfbu6_s-SyecNicOjkRbz0c_pK7_AAK6DNPoVW115x_zPsQE5D91DZhyiNylQGvdVUEC4w-ppUvIxozzj_yooc_yfMs1PrkU4uV5bExv_74XA-ijDtausCE4ndBcgupFqAPQJimF0M4FM9PS9FNCtpL1dRnEYC2kELL9k5buofQpIz9OU4hsex_SYTnYLKgcG98rdO8"
          name="橘子摄影工作室"
          time="10:45 AM"
          message="CityWalk套餐是我们最受欢迎的套餐之一！"
          badge={3}
          onClick={() => navigate('/chat/1')}
          isOnline
        />
        <MessageItem 
          avatar="https://lh3.googleusercontent.com/aida-public/AB6AXuDR9ALEib9AS0hS-aBRWBDYSBAozlG_9mLHa-Vv3Abc4BPubvQ7WIRPmI71bww2_bLTCIiZwH5W6TwuYTGH8_lC5_K_UYgIAiynBi3jxAoxxI8DJw5Q8XDCQv2auk8jLhAULO0vD9Cuuiew3ihetGYjbImQxsgbYtt97_TBnNP0DXpbGOgvgDGGhjCLfyxIuoxhil3XfAjwimwba6zEns3cnPGrHySZQxRlxJnPLGFSrk1-pvaBh8tFjMDrQFAk14zur2flbk7jI5c"
          name="夏天"
          time="9:12 AM"
          message="[语音消息]"
          isOnline
        />
         <MessageItem 
          avatar="https://lh3.googleusercontent.com/aida-public/AB6AXuCj5k_2KlyX9-GeT3xEN0tsaWi4Jgdo07k-79bBl-3x0v9dEyJIKJnJx-OkK_FX7zKr5uZg13TlSicTVMqVVoWIWdho0dFJLgxllAZiJoyb_Y-DHxw1yyBIcaKRGjl32919HbAgbfe7eUPgexWNfNslF9ci-ZCHctOsnXUhL7YYHfqwloGInCMyseF6T0GE7hIpStvUREHY9DLs15Nk_zZefE8ZCOByV2gXcQ37k4gy0LxgD3LUNoMOQuu5XleTgvtaMYoszA6dqAw"
          name="旅行搭子群"
          time="昨天"
          message="[位置] 城市咖啡馆"
          isGroup
        />
      </div>
    </div>
  );
};

const QuickAccessIcon = ({ icon, color, label, count }: any) => (
  <div className="flex flex-col items-center space-y-2 cursor-pointer group">
    <div className="relative">
      <div className={`w-14 h-14 ${color} rounded-2xl flex items-center justify-center shadow-md transform transition-transform group-hover:scale-105`}>
        <span className="material-symbols-outlined text-white" style={{ fontSize: '28px' }}>{icon}</span>
      </div>
      {count && (
        <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] font-bold w-4 h-4 flex items-center justify-center rounded-full border-2 border-white/80 dark:border-slate-800/50">
          {count}
        </span>
      )}
    </div>
    <p className="text-xs text-slate-700 dark:text-slate-300 font-medium">{label}</p>
  </div>
);

const MessageItem = ({ avatar, name, time, message, badge, isOnline, isGroup, onClick }: any) => (
  <div onClick={onClick} className="flex items-center space-x-4 p-3 rounded-xl hover:bg-white/40 dark:hover:bg-white/5 transition-colors cursor-pointer">
    <div className="relative flex-shrink-0">
      <img className="w-14 h-14 rounded-full object-cover border border-white/20" src={avatar} alt={name} />
      {badge && (
        <span className="absolute top-0 right-0 bg-red-500 text-white text-xs font-bold w-5 h-5 flex items-center justify-center rounded-full border-2 border-white dark:border-slate-900">{badge}</span>
      )}
      {isOnline && (
        <span className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-green-500 rounded-full border-2 border-white dark:border-slate-900"></span>
      )}
    </div>
    <div className="flex-grow overflow-hidden">
      <div className="flex justify-between items-baseline">
        <h5 className="font-semibold text-gray-900 dark:text-gray-100 text-base">{name}</h5>
        <p className="text-xs text-slate-500 dark:text-slate-400">{time}</p>
      </div>
      <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5 truncate">{message}</p>
    </div>
  </div>
);

export default Messages;
