
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Home = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('discover');

  return (
    <div className="min-h-screen bg-background-light dark:bg-background-dark pb-24">
      {/* Header */}
      <header className="sticky top-0 z-20 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-xl px-4 pt-6 pb-2">
        <div className="flex items-center justify-center text-lg font-medium text-text-secondary-light dark:text-text-secondary-dark mb-4 space-x-8">
          <button 
            onClick={() => setActiveTab('follow')}
            className={`flex flex-col items-center space-y-1 py-1 transition-all ${activeTab === 'follow' ? 'text-text-primary-light dark:text-text-primary-dark font-bold scale-110' : ''}`}
          >
            <span className="text-lg">关注</span>
             {activeTab === 'follow' && <span className="h-1 w-4 bg-primary rounded-full"></span>}
          </button>
          <button 
            onClick={() => setActiveTab('discover')}
            className={`flex flex-col items-center space-y-1 py-1 transition-all ${activeTab === 'discover' ? 'text-text-primary-light dark:text-text-primary-dark font-bold scale-110' : ''}`}
          >
            <span className="text-lg">发现</span>
            {activeTab === 'discover' && <span className="h-1 w-4 bg-primary rounded-full"></span>}
          </button>
          <button 
            onClick={() => setActiveTab('vlog')}
            className={`flex flex-col items-center space-y-1 py-1 transition-all ${activeTab === 'vlog' ? 'text-text-primary-light dark:text-text-primary-dark font-bold scale-110' : ''}`}
          >
            <span className="text-lg">Vlog</span>
             {activeTab === 'vlog' && <span className="h-1 w-4 bg-primary rounded-full"></span>}
          </button>
        </div>
        <div className="relative w-full mb-2">
          <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-text-secondary-light dark:text-text-secondary-dark pointer-events-none text-xl">search</span>
          <input className="w-full bg-white/60 dark:bg-gray-800/60 border border-white/20 dark:border-white/5 rounded-full py-2.5 pl-12 pr-4 text-sm placeholder:text-text-secondary-light dark:placeholder:text-text-secondary-dark focus:ring-2 focus:ring-primary focus:outline-none backdrop-blur-md" placeholder="搜索搭子/活动/地点" type="text" />
        </div>
      </header>

      {/* Main Content */}
      <div className="px-4 pt-2">
        {activeTab === 'discover' && <DiscoverView navigate={navigate} />}
        {activeTab === 'follow' && <FollowView navigate={navigate} />}
        {activeTab === 'vlog' && <VlogView navigate={navigate} />}
      </div>
    </div>
  );
};

// --- Sub Views ---

const DiscoverView = ({ navigate }: { navigate: any }) => (
  <div className="space-y-6">
    {/* Featured Banners */}
    <div className="grid grid-cols-2 gap-4">
      <div 
        onClick={() => navigate('/seasonal')}
        className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-lg rounded-2xl p-4 flex flex-col justify-between shadow-soft border border-border-light dark:border-border-dark relative overflow-hidden group cursor-pointer h-24"
      >
        <div className="z-10 relative">
          <h3 className="font-bold text-base text-gray-800 dark:text-white">当季推荐</h3>
          <p className="text-xs text-text-secondary-light dark:text-text-secondary-dark mt-1">为你甄选此刻美好</p>
        </div>
        <span className="material-symbols-outlined text-5xl text-orange-400 absolute -bottom-2 -right-2 opacity-20 group-hover:opacity-40 group-hover:scale-110 transition-all">local_florist</span>
        <div className="absolute top-0 right-0 w-16 h-16 bg-orange-400/10 rounded-bl-full"></div>
      </div>
      <div 
        onClick={() => navigate('/rankings')}
        className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-lg rounded-2xl p-4 flex flex-col justify-between shadow-soft border border-border-light dark:border-border-dark relative overflow-hidden group cursor-pointer h-24"
      >
        <div className="z-10 relative">
          <h3 className="font-bold text-base text-gray-800 dark:text-white">榜单排行</h3>
          <p className="text-xs text-text-secondary-light dark:text-text-secondary-dark mt-1">发现最热活动</p>
        </div>
        <span className="material-symbols-outlined text-5xl text-yellow-400 absolute -bottom-2 -right-2 opacity-20 group-hover:opacity-40 group-hover:scale-110 transition-all">emoji_events</span>
        <div className="absolute top-0 right-0 w-16 h-16 bg-yellow-400/10 rounded-bl-full"></div>
      </div>
    </div>

    {/* AI Planning Banner */}
    <div 
      onClick={() => navigate('/ai-guide')}
      className="block relative bg-gradient-to-r from-purple-600 to-indigo-600 rounded-2xl p-5 flex items-center justify-between shadow-lg shadow-purple-500/20 overflow-hidden transition-transform duration-200 active:scale-[0.98] cursor-pointer"
    >
      <div className="z-10 relative">
        <h3 className="font-bold text-white text-lg tracking-wide flex items-center gap-2">
            AI攻略 <span className="text-[10px] bg-white/20 px-2 py-0.5 rounded-full border border-white/10">BETA</span>
        </h3>
        <p className="text-xs text-white/80 mt-1 font-medium">输入目的地，一键生成专属行程</p>
      </div>
      <span className="material-symbols-outlined text-7xl text-white/10 absolute -right-6 -bottom-6 transform -rotate-12">auto_awesome</span>
      <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl -mr-10 -mt-10"></div>
    </div>

    {/* Section: Plan Trips */}
    <div className="space-y-3">
      <div className="flex justify-between items-center px-1">
        <h3 className="font-bold text-lg text-text-primary-light dark:text-text-primary-dark">找搭子一起出游的计划</h3>
        <div 
          onClick={() => navigate('/activity-list')}
          className="text-xs text-text-secondary-light dark:text-text-secondary-dark flex items-center hover:text-primary transition-colors cursor-pointer"
        >
          <span>查看更多</span>
          <span className="material-symbols-outlined !text-sm">chevron_right</span>
        </div>
      </div>
      
      <div className="flex space-x-4 overflow-x-auto no-scrollbar pb-2 -mx-4 px-4">
        {/* Trip Card 1 */}
        <div className="flex-shrink-0 w-[280px] bg-white/90 dark:bg-gray-800/90 backdrop-blur-xl rounded-2xl shadow-soft border border-border-light dark:border-border-dark p-4 space-y-3 relative overflow-hidden group cursor-pointer" onClick={() => navigate('/activity/1')}>
          <div className="absolute top-0 right-0 w-24 h-24 bg-blue-400/10 rounded-full blur-2xl -mr-8 -mt-8"></div>
          <h4 className="font-bold text-base leading-snug pr-2 relative z-10 line-clamp-2 group-hover:text-primary transition-colors text-text-primary-light dark:text-text-primary-dark">川西自驾，寻找蓝色星球上的最后一片净土</h4>
          <div className="flex items-center space-x-3 text-xs text-text-secondary-light dark:text-text-secondary-dark relative z-10">
            <div className="flex items-center space-x-1 bg-gray-100 dark:bg-white/10 px-2 py-1 rounded-md">
              <span className="material-symbols-outlined !text-sm text-primary">location_on</span>
              <span>稻城亚丁</span>
            </div>
            <div className="flex items-center space-x-1 bg-gray-100 dark:bg-white/10 px-2 py-1 rounded-md">
              <span className="material-symbols-outlined !text-sm text-primary">calendar_today</span>
              <span>8月10日</span>
            </div>
          </div>
          <div className="flex justify-between items-end pt-2 relative z-10">
            <div className="flex items-center space-x-2">
              <div className="flex -space-x-2.5">
                <img className="w-8 h-8 rounded-full border-2 border-white dark:border-gray-800 object-cover shadow-sm" src="https://lh3.googleusercontent.com/aida-public/AB6AXuACr0JYY2xLn9-LXr2uMl9f4Nc10RILCcEU-nYPEJNO0KFM1Pmb3XfBFeotTEqTlHSCLiiqAi17mzGa3R_pUbuRfUYDU8zrSzZKrhPeCPRIA4wdoM4bfvuxUbZqC-ItfeRmaoG5X1HBOfUlNeNUibar4CXQjbc4A5H8_tfnpKeWXJdblj_C-lmeTxZw2SziTKxns9s_CybMNxuf8gWSN3uN3A4NBk9LODfNrTbpJAEV5Z6cisZ_xr9RWMMSRLR_AxLZiVR_pyP0mX0" />
                <img className="w-8 h-8 rounded-full border-2 border-white dark:border-gray-800 object-cover shadow-sm" src="https://lh3.googleusercontent.com/aida-public/AB6AXuACr0JYY2xLn9-LXr2uMl9f4Nc10RILCcEU-nYPEJNO0KFM1Pmb3XfBFeotTEqTlHSCLiiqAi17mzGa3R_pUbuRfUYDU8zrSzZKrhPeCPRIA4wdoM4bfvuxUbZqC-ItfeRmaoG5X1HBOfUlNeNUibar4CXQjbc4A5H8_tfnpKeWXJdblj_C-lmeTxZw2SziTKxns9s_CybMNxuf8gWSN3uN3A4NBk9LODfNrTbpJAEV5Z6cisZ_xr9RWMMSRLR_AxLZiVR_pyP0mX0" />
                <img className="w-8 h-8 rounded-full border-2 border-white dark:border-gray-800 object-cover shadow-sm" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCgggq58dI3LzrGBsVEhqRTV-4DcD6Ary9J0jFNcqJDYkXdTPrDF9aRJsoULYh-UKmkrWix8I5YnHCvYlTCijFmdEReS-8G13Kag9nS9yAK8SApEC8dQI0AY0-XFoZbFY9lSJ7LmbsQOQGhPsktmW0VTVgvBclk6XA9SMCZuyORAqaLp7TWiZ4kWO1i2_gIBvzth0CDY5MY6weHeIXR-upeFj71QmMbfUH_fWf76KVYs9q5rzjlhPL8mBM5unAiShxXLzH_FO4Xfp4" />
              </div>
              <span className="text-xs font-semibold text-text-secondary-light dark:text-text-secondary-dark ml-1">3/4 人</span>
            </div>
            <button className="bg-gradient-to-r from-primary to-secondary hover:opacity-90 text-white font-bold text-xs px-5 py-2 rounded-full shadow-lg shadow-primary/20 active:scale-95 transition-all">立即加入</button>
          </div>
        </div>

        {/* Trip Card 2 */}
        <div className="flex-shrink-0 w-[280px] bg-white/90 dark:bg-gray-800/90 backdrop-blur-xl rounded-2xl shadow-soft border border-border-light dark:border-border-dark p-4 space-y-3 relative overflow-hidden opacity-90 cursor-pointer" onClick={() => navigate('/activity/2')}>
          <div className="absolute top-0 right-0 w-24 h-24 bg-pink-400/10 rounded-full blur-2xl -mr-8 -mt-8"></div>
          <h4 className="font-bold text-base leading-snug pr-2 relative z-10 line-clamp-2 text-text-primary-light dark:text-text-primary-dark">夏日音乐节狂欢，寻找一起pogo的伙伴！</h4>
          <div className="flex items-center space-x-4 text-xs text-text-secondary-light dark:text-text-secondary-dark relative z-10">
            <div className="flex items-center space-x-1 bg-gray-100 dark:bg-white/10 px-2 py-1 rounded-md">
              <span className="material-symbols-outlined !text-sm text-primary">location_on</span>
              <span>海滨公园</span>
            </div>
            <div className="flex items-center space-x-1 bg-gray-100 dark:bg-white/10 px-2 py-1 rounded-md">
              <span className="material-symbols-outlined !text-sm text-primary">calendar_today</span>
              <span>8月15日</span>
            </div>
          </div>
          <div className="flex justify-between items-end pt-2 relative z-10">
            <div className="flex items-center space-x-2">
                <div className="flex -space-x-2.5">
                <img className="w-8 h-8 rounded-full border-2 border-white dark:border-gray-800 object-cover shadow-sm" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCgggq58dI3LzrGBsVEhqRTV-4DcD6Ary9J0jFNcqJDYkXdTPrDF9aRJsoULYh-UKmkrWix8I5YnHCvYlTCijFmdEReS-8G13Kag9nS9yAK8SApEC8dQI0AY0-XFoZbFY9lSJ7LmbsQOQGhPsktmW0VTVgvBclk6XA9SMCZuyORAqaLp7TWiZ4kWO1i2_gIBvzth0CDY5MY6weHeIXR-upeFj71QmMbfUH_fWf76KVYs9q5rzjlhPL8mBM5unAiShxXLzH_FO4Xfp4" />
                <img className="w-8 h-8 rounded-full border-2 border-white dark:border-gray-800 object-cover shadow-sm" src="https://lh3.googleusercontent.com/aida-public/AB6AXuACr0JYY2xLn9-LXr2uMl9f4Nc10RILCcEU-nYPEJNO0KFM1Pmb3XfBFeotTEqTlHSCLiiqAi17mzGa3R_pUbuRfUYDU8zrSzZKrhPeCPRIA4wdoM4bfvuxUbZqC-ItfeRmaoG5X1HBOfUlNeNUibar4CXQjbc4A5H8_tfnpKeWXJdblj_C-lmeTxZw2SziTKxns9s_CybMNxuf8gWSN3uN3A4NBk9LODfNrTbpJAEV5Z6cisZ_xr9RWMMSRLR_AxLZiVR_pyP0mX0" />
              </div>
              <span className="text-xs font-semibold text-text-secondary-light dark:text-text-secondary-dark ml-1">2/5 人</span>
            </div>
            <button className="bg-gradient-to-r from-primary to-secondary text-white font-bold text-xs px-5 py-2 rounded-full shadow-lg shadow-primary/20">立即加入</button>
          </div>
        </div>
      </div>
    </div>

    {/* Masonry Feed */}
    <div className="columns-2 gap-4 space-y-4 pb-4">
      <FeedItem 
        image="https://lh3.googleusercontent.com/aida-public/AB6AXuACr0JYY2xLn9-LXr2uMl9f4Nc10RILCcEU-nYPEJNO0KFM1Pmb3XfBFeotTEqTlHSCLiiqAi17mzGa3R_pUbuRfUYDU8zrSzZKrhPeCPRIA4wdoM4bfvuxUbZqC-ItfeRmaoG5X1HBOfUlNeNUibar4CXQjbc4A5H8_tfnpKeWXJdblj_C-lmeTxZw2SziTKxns9s_CybMNxuf8gWSN3uN3A4NBk9LODfNrTbpJAEV5Z6cisZ_xr9RWMMSRLR_AxLZiVR_pyP0mX0"
        title="周末有没有一起去爬山的？计划去附近的山区，享受一下大自然。"
        tag="#活动"
        user="UserOne"
        likes="128"
        userId="user1"
        isActivity={true}
        navigate={navigate}
      />
      <FeedItem 
        image="https://lh3.googleusercontent.com/aida-public/AB6AXuCgggq58dI3LzrGBsVEhqRTV-4DcD6Ary9J0jFNcqJDYkXdTPrDF9aRJsoULYh-UKmkrWix8I5YnHCvYlTCijFmdEReS-8G13Kag9nS9yAK8SApEC8dQI0AY0-XFoZbFY9lSJ7LmbsQOQGhPsktmW0VTVgvBclk6XA9SMCZuyORAqaLp7TWiZ4kWO1i2_gIBvzth0CDY5MY6weHeIXR-upeFj71QmMbfUH_fWf76KVYs9q5rzjlhPL8mBM5unAiShxXLzH_FO4Xfp4"
        title="有人一起去看下个月的音乐节吗？阵容超赞！"
        tag="#活动"
        user="AnotherUser"
        likes="512"
        userId="user2"
        isActivity={true}
        navigate={navigate}
      />
      <FeedItem 
        image="https://lh3.googleusercontent.com/aida-public/AB6AXuCgggq58dI3LzrGBsVEhqRTV-4DcD6Ary9J0jFNcqJDYkXdTPrDF9aRJsoULYh-UKmkrWix8I5YnHCvYlTCijFmdEReS-8G13Kag9nS9yAK8SApEC8dQI0AY0-XFoZbFY9lSJ7LmbsQOQGhPsktmW0VTVgvBclk6XA9SMCZuyORAqaLp7TWiZ4kWO1i2_gIBvzth0CDY5MY6weHeIXR-upeFj71QmMbfUH_fWf76KVYs9q5rzjlhPL8mBM5unAiShxXLzH_FO4Xfp4"
        title="发现了一家超棒的意大利餐厅，环境和口味都绝了！"
        tag="#笔记"
        user="UserTwo"
        likes="256"
        userId="user3"
        isNote={true}
        navigate={navigate}
      />
      <FeedItem 
        image="https://lh3.googleusercontent.com/aida-public/AB6AXuACr0JYY2xLn9-LXr2uMl9f4Nc10RILCcEU-nYPEJNO0KFM1Pmb3XfBFeotTEqTlHSCLiiqAi17mzGa3R_pUbuRfUYDU8zrSzZKrhPeCPRIA4wdoM4bfvuxUbZqC-ItfeRmaoG5X1HBOfUlNeNUibar4CXQjbc4A5H8_tfnpKeWXJdblj_C-lmeTxZw2SziTKxns9s_CybMNxuf8gWSN3uN3A4NBk9LODfNrTbpJAEV5Z6cisZ_xr9RWMMSRLR_AxLZiVR_pyP0mX0"
        title="周末公园遛狗搭子，我家是柯基，非常友好！"
        tag="#笔记"
        user="UserThree"
        likes="88"
        userId="user4"
        isNote={true}
        navigate={navigate}
      />
    </div>
  </div>
);

const FollowView = ({ navigate }: { navigate: any }) => (
  <div className="space-y-4">
    {/* Recent Updates Scroll */}
    <div className="flex space-x-4 overflow-x-auto no-scrollbar py-2 -mx-4 px-4 border-b border-gray-100 dark:border-gray-800">
      <StoryAvatar name="My Story" image="https://lh3.googleusercontent.com/aida-public/AB6AXuACr0JYY2xLn9-LXr2uMl9f4Nc10RILCcEU-nYPEJNO0KFM1Pmb3XfBFeotTEqTlHSCLiiqAi17mzGa3R_pUbuRfUYDU8zrSzZKrhPeCPRIA4wdoM4bfvuxUbZqC-ItfeRmaoG5X1HBOfUlNeNUibar4CXQjbc4A5H8_tfnpKeWXJdblj_C-lmeTxZw2SziTKxns9s_CybMNxuf8gWSN3uN3A4NBk9LODfNrTbpJAEV5Z6cisZ_xr9RWMMSRLR_AxLZiVR_pyP0mX0" isMe />
      <StoryAvatar name="UserTwo" image="https://lh3.googleusercontent.com/aida-public/AB6AXuCgggq58dI3LzrGBsVEhqRTV-4DcD6Ary9J0jFNcqJDYkXdTPrDF9aRJsoULYh-UKmkrWix8I5YnHCvYlTCijFmdEReS-8G13Kag9nS9yAK8SApEC8dQI0AY0-XFoZbFY9lSJ7LmbsQOQGhPsktmW0VTVgvBclk6XA9SMCZuyORAqaLp7TWiZ4kWO1i2_gIBvzth0CDY5MY6weHeIXR-upeFj71QmMbfUH_fWf76KVYs9q5rzjlhPL8mBM5unAiShxXLzH_FO4Xfp4" hasUpdate />
      <StoryAvatar name="SarahK" image="https://lh3.googleusercontent.com/aida-public/AB6AXuAw3wZ0QLLmJNaO854kgzbcNwaJGceLgoh7RwfXoAknL8a28T8QN8pQY3BQlCK0uDPqOB3hkDpMKC1i38QNH8OQB14BZcRq8-WuBHcCip0YW_kUp9i66LPfuttLpvAELqxCKh1li15j75XE_Jdo4ULt2Rzp0F9r3S2Ok5WtxKz6X8DZDn37xA2lqOpLgqZwjgaT2jWlDknDW9YmqDa3CyDjWcZhcabr9mkEcQRyMSsdBUhh3FO_-vNEdw2q-HDq_K40MQHvR1EXvfk" hasUpdate />
      <StoryAvatar name="MikeD" image="https://lh3.googleusercontent.com/aida-public/AB6AXuD3C1iVn5yJSTgSQ1byaupx0IRt7I5i7uj3VH4c0no4fEfl6gYVOyI-1ZMAhQO8SFrVA8R-5E2gbc1BG4uI_BiVAVV7bygZTB9XARu5cTwv0VGd_1Iv7UxYDX_tZxlspjajKsJ8Km147JfBE9hNSUZNstFsBIcd26CQqttKcX6K0hSuuiRlp_34yY5clxrgtj4757kx3Bj27Wc5KfNWFhKDQBJUBqqj1NA68stbeELhJdMuNRwaAxAsxOrEVNAaU2d7b248xeyzF5M" />
      <StoryAvatar name="ArtsyGal" image="https://lh3.googleusercontent.com/aida-public/AB6AXuDTF0UvCOzX7I8xXkwoHj6GceRyDvIycOPU15r_lKlRpxqxWXu7wBkne1skp-lTTeVXxQSJQE1dFM-g_4nZyrLEjlAVEcRqPxW5t6IRDOdWjmjC3evhYowtBbyQscRbFDTkhUoNMS6pYo6OuRnltHJ_WL0MKOnLsJ21djXGnJsTxr4IWuk8VMg06AbxIy6qSWRybUwdjGaPzRp4QaOzkucDtd0jm4MyfScejDkAtj6rwLum8j58TjFTHieJz7Sn66lpZPLOxeyajYY" hasUpdate />
    </div>

    {/* Feed */}
    <div className="space-y-4">
      <FeedCard 
        user="UserTwo" 
        avatar="https://lh3.googleusercontent.com/aida-public/AB6AXuCgggq58dI3LzrGBsVEhqRTV-4DcD6Ary9J0jFNcqJDYkXdTPrDF9aRJsoULYh-UKmkrWix8I5YnHCvYlTCijFmdEReS-8G13Kag9nS9yAK8SApEC8dQI0AY0-XFoZbFY9lSJ7LmbsQOQGhPsktmW0VTVgvBclk6XA9SMCZuyORAqaLp7TWiZ4kWO1i2_gIBvzth0CDY5MY6weHeIXR-upeFj71QmMbfUH_fWf76KVYs9q5rzjlhPL8mBM5unAiShxXLzH_FO4Xfp4"
        time="2小时前"
        content="今天在市中心发现了一家超级好吃的Brunch！氛围感拉满，推荐大家周末去打卡～ 🍳☕"
        images={["https://lh3.googleusercontent.com/aida-public/AB6AXuCuDhS8xWrsZP-_MP6HNhrmxi_t1NenhhRb_7cLTxTBVUxbe05HLzohQaO_iEl4b6uNZjl9IYicazCM2IGMKwOEkflcm6ylJb1YdX4rLi5YGADmVL8qzDnz0Af1eJ6e-V15XJg8xazvTAyyYgg9uO_oTmNhbg6WU-By3RAwCSH7QL1S57wdiHEMo2A5N5jfgiDhkw6IxgG9TzuNcBWiOORZs7APF8vtl8sfvlv-ZawfkpaVpCWqAPrWjKRQ0zF9Sj1rkgJKXffSyRw"]}
        likes={45}
        comments={12}
        onClick={() => navigate('/note/7')}
      />
      <FeedCard 
        user="SarahK" 
        avatar="https://lh3.googleusercontent.com/aida-public/AB6AXuAw3wZ0QLLmJNaO854kgzbcNwaJGceLgoh7RwfXoAknL8a28T8QN8pQY3BQlCK0uDPqOB3hkDpMKC1i38QNH8OQB14BZcRq8-WuBHcCip0YW_kUp9i66LPfuttLpvAELqxCKh1li15j75XE_Jdo4ULt2Rzp0F9r3S2Ok5WtxKz6X8DZDn37xA2lqOpLgqZwjgaT2jWlDknDW9YmqDa3CyDjWcZhcabr9mkEcQRyMSsdBUhh3FO_-vNEdw2q-HDq_K40MQHvR1EXvfk"
        time="5小时前"
        content="周末的飞盘局太开心了！认识了很多新朋友，运动出汗的感觉真好！🥏"
        images={["https://lh3.googleusercontent.com/aida-public/AB6AXuCYQdSumKr7jqstcgBZVLShxfC4Qz_TNlyq9Ptm5SPVT4TjBrl8HebkR0IbwzBe_iXXz4MmeWjjUfLZf8HImDTU3KQISdAwnF6P0AI3lO2uHUNY9BvIvawy1wX2BDWk7DVCqLbhwbhFWUohI15BGIKFQqEuuDBL9V9-HXeknUwnMMvAm5EsZKfXDTJRpjErRyrWpqIn5CIbGFYZO_xkwjetRNH1FsAma7-Q3hX1Wn1-7j1NrERD0lI0fel3yCYs_zoUXB5vApYZQaQ"]}
        likes={89}
        comments={24}
        onClick={() => navigate('/activity/8')}
      />
    </div>
  </div>
);

const VlogView = ({ navigate }: { navigate: any }) => (
  <div className="columns-2 gap-3 space-y-3 pb-4">
    <VlogCard 
      image="https://lh3.googleusercontent.com/aida-public/AB6AXuBGMCVo5dQo6caqEOtqy8pLsbEyhEbbmAvJl-wsF_FUEqxFmeyvka3szOgImfX46B9YW9poEWwjyvC6OFRrX6fVoXe3IHwUPKnfxzazSNi3EVBGdyOdwq_NqGwRtN9ebH4xytIzAt0I4Se6cyzlPw1pzcBXks6wVWIPcG41o6lCsOPP3KNQVlmHfkV8dFEEdBTHtPBu4TPVjB2aEv5clLL1gjPBkksB-aRlpSvyhebEBNXDR4v-UOXcfDw6kHjwU0fas035bCZS5bI"
      title="清晨的黄山，云海日出太美了！"
      user="HikingJoe"
      avatar="https://lh3.googleusercontent.com/aida-public/AB6AXuC_1dCPFNObzDnrsOzysxCi6Bxqn0sgrB5gmt_gYIszsCe6E8xGsVTUspR9LUcAxnAWd9LDrWEDyOkvY2heZ4lcqh3KdxMxEp72acGTr3uygp2PJA8a86coUYG17wo_9IloTSnfEMAOnsIaxwRc0fSW2CZq5_GrGboHecWC-mIFyFn0_aBjIT82AFglQ39Nwp2hKoGOe0TRghnhim7qSVbIcV0n1dLWy1ZmnAOhKv_qNLdK7gQHHmPRvzJSJgtu7-Epv30ITucrgvY"
      likes="1.2k"
      onClick={() => navigate('/activity/9')}
    />
     <VlogCard 
      image="https://lh3.googleusercontent.com/aida-public/AB6AXuCgggq58dI3LzrGBsVEhqRTV-4DcD6Ary9J0jFNcqJDYkXdTPrDF9aRJsoULYh-UKmkrWix8I5YnHCvYlTCijFmdEReS-8G13Kag9nS9yAK8SApEC8dQI0AY0-XFoZbFY9lSJ7LmbsQOQGhPsktmW0VTVgvBclk6XA9SMCZuyORAqaLp7TWiZ4kWO1i2_gIBvzth0CDY5MY6weHeIXR-upeFj71QmMbfUH_fWf76KVYs9q5rzjlhPL8mBM5unAiShxXLzH_FO4Xfp4"
      title="音乐节现场Vlog，氛围感拉满！"
      user="MusicLover"
      avatar="https://lh3.googleusercontent.com/aida-public/AB6AXuCgggq58dI3LzrGBsVEhqRTV-4DcD6Ary9J0jFNcqJDYkXdTPrDF9aRJsoULYh-UKmkrWix8I5YnHCvYlTCijFmdEReS-8G13Kag9nS9yAK8SApEC8dQI0AY0-XFoZbFY9lSJ7LmbsQOQGhPsktmW0VTVgvBclk6XA9SMCZuyORAqaLp7TWiZ4kWO1i2_gIBvzth0CDY5MY6weHeIXR-upeFj71QmMbfUH_fWf76KVYs9q5rzjlhPL8mBM5unAiShxXLzH_FO4Xfp4"
      likes="890"
      onClick={() => navigate('/activity/10')}
    />
    <VlogCard 
      image="https://lh3.googleusercontent.com/aida-public/AB6AXuA1Fm2kwEtNgDfpCkzkQefJIcHlcNsp8PB8ZigsoYaKorncrcPBWCmikyXRYLPKfr31hr_60BWn0IotwPnXJ65unTele6qDJXkpPfKU_-0nsZl2i1pWMKRJuevYsj30TsdC6-p3jDcw9WFWja_qd6o8bRcoEat_HASE5ZW4178B2jj_hacEOtlsYM7NK337OGuN_nA_OEkS_xlKYkUvvFD-OXB68g1er7-j5Ia5ijryM2ji8N_SLBHmGPns2mV7ejlDcBJ5k1K1O58"
      title="沉浸式看展，感受艺术的魅力"
      user="ArtsyGal"
      avatar="https://lh3.googleusercontent.com/aida-public/AB6AXuDTF0UvCOzX7I8xXkwoHj6GceRyDvIycOPU15r_lKlRpxqxWXu7wBkne1skp-lTTeVXxQSJQE1dFM-g_4nZyrLEjlAVEcRqPxW5t6IRDOdWjmjC3evhYowtBbyQscRbFDTkhUoNMS6pYo6OuRnltHJ_WL0MKOnLsJ21djXGnJsTxr4IWuk8VMg06AbxIy6qSWRybUwdjGaPzRp4QaOzkucDtd0jm4MyfScejDkAtj6rwLum8j58TjFTHieJz7Sn66lpZPLOxeyajYY"
      likes="560"
      onClick={() => navigate('/activity/11')}
    />
    <VlogCard 
      image="https://lh3.googleusercontent.com/aida-public/AB6AXuCYQdSumKr7jqstcgBZVLShxfC4Qz_TNlyq9Ptm5SPVT4TjBrl8HebkR0IbwzBe_iXXz4MmeWjjUfLZf8HImDTU3KQISdAwnF6P0AI3lO2uHUNY9BvIvawy1wX2BDWk7DVCqLbhwbhFWUohI15BGIKFQqEuuDBL9V9-HXeknUwnMMvAm5EsZKfXDTJRpjErRyrWpqIn5CIbGFYZO_xkwjetRNH1FsAma7-Q3hX1Wn1-7j1NrERD0lI0fel3yCYs_zoUXB5vApYZQaQ"
      title="第一次玩飞盘，太好玩了！"
      user="SarahK"
      avatar="https://lh3.googleusercontent.com/aida-public/AB6AXuAw3wZ0QLLmJNaO854kgzbcNwaJGceLgoh7RwfXoAknL8a28T8QN8pQY3BQlCK0uDPqOB3hkDpMKC1i38QNH8OQB14BZcRq8-WuBHcCip0YW_kUp9i66LPfuttLpvAELqxCKh1li15j75XE_Jdo4ULt2Rzp0F9r3S2Ok5WtxKz6X8DZDn37xA2lqOpLgqZwjgaT2jWlDknDW9YmqDa3CyDjWcZhcabr9mkEcQRyMSsdBUhh3FO_-vNEdw2q-HDq_K40MQHvR1EXvfk"
      likes="230"
      onClick={() => navigate('/activity/12')}
    />
  </div>
);

// --- Component Helpers ---

const FeedItem = ({ image, title, tag, user, likes, userId, isActivity, isNote, navigate }: any) => {
    const [isLiked, setIsLiked] = useState(false);

    const toggleLike = (e: React.MouseEvent) => {
        e.stopPropagation();
        setIsLiked(!isLiked);
    };

    const handleAvatarClick = (e: React.MouseEvent) => {
        e.stopPropagation();
        navigate(`/user/${userId}`);
    };

    const handleCardClick = () => {
        if (isNote || tag === '#笔记') {
            navigate(`/note/${userId || 1}`); // Fallback id
        } else {
             navigate(`/activity/${userId || 1}`);
        }
    };

    return (
        <div onClick={handleCardClick} className="break-inside-avoid relative group rounded-2xl overflow-hidden bg-white dark:bg-gray-800 shadow-sm hover:shadow-md border border-gray-100 dark:border-gray-700 transition-all cursor-pointer">
            <div className="relative overflow-hidden">
            <img className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-105" src={image} alt="feed" />
            </div>
            <div className="p-3">
            <p className="text-sm mb-2 text-text-primary-light dark:text-text-primary-dark line-clamp-3 leading-relaxed">{title}</p>
            <div className="flex items-center space-x-2 mb-3">
                <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${tag === '#活动' ? 'bg-accent-green/10 text-accent-green' : 'bg-accent-blue/10 text-accent-blue'}`}>{tag}</span>
            </div>
            <div className="flex items-center justify-between text-text-secondary-light dark:text-text-secondary-dark">
                <div className="flex items-center space-x-2" onClick={handleAvatarClick}>
                <img className="w-5 h-5 rounded-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuACr0JYY2xLn9-LXr2uMl9f4Nc10RILCcEU-nYPEJNO0KFM1Pmb3XfBFeotTEqTlHSCLiiqAi17mzGa3R_pUbuRfUYDU8zrSzZKrhPeCPRIA4wdoM4bfvuxUbZqC-ItfeRmaoG5X1HBOfUlNeNUibar4CXQjbc4A5H8_tfnpKeWXJdblj_C-lmeTxZw2SziTKxns9s_CybMNxuf8gWSN3uN3A4NBk9LODfNrTbpJAEV5Z6cisZ_xr9RWMMSRLR_AxLZiVR_pyP0mX0" alt="avatar" />
                <span className="text-xs font-medium hover:text-primary transition-colors">{user}</span>
                </div>
                <div className="flex items-center space-x-1 text-xs cursor-pointer" onClick={toggleLike}>
                <span className={`material-symbols-outlined !text-sm transition-colors ${isLiked ? 'text-red-500 icon-filled' : 'text-gray-400 group-hover:text-secondary'}`}>favorite</span>
                <span className={`font-medium ${isLiked ? 'text-red-500' : 'group-hover:text-secondary'}`}>{isLiked ? parseInt(likes) + 1 : likes}</span>
                </div>
            </div>
            </div>
        </div>
    );
};

const StoryAvatar = ({ name, image, isMe, hasUpdate }: any) => (
  <div className="flex flex-col items-center space-y-1 min-w-[4rem] cursor-pointer">
    <div className={`relative rounded-full p-[2px] ${hasUpdate ? 'bg-gradient-to-tr from-primary to-secondary' : 'bg-transparent border-2 border-transparent'}`}>
      <img className="w-14 h-14 rounded-full border-2 border-background-light dark:border-background-dark object-cover" src={image} alt={name} />
      {isMe && <div className="absolute bottom-0 right-0 w-4 h-4 bg-primary rounded-full border-2 border-background-light dark:border-background-dark flex items-center justify-center text-white"><span className="material-symbols-outlined text-[10px]">add</span></div>}
    </div>
    <span className="text-xs text-text-primary-light dark:text-text-primary-dark truncate w-16 text-center">{name}</span>
  </div>
);

const FeedCard = ({ user, avatar, time, content, images, likes, comments, onClick }: any) => {
    const [isLiked, setIsLiked] = useState(false);
    const toggleLike = (e: React.MouseEvent) => {
        e.stopPropagation();
        setIsLiked(!isLiked);
    }

    return (
        <div onClick={onClick} className="bg-white dark:bg-gray-800 p-4 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 cursor-pointer transition-colors hover:bg-gray-50 dark:hover:bg-gray-700/50">
            <div className="flex justify-between items-center mb-3">
            <div className="flex items-center gap-2">
                <img src={avatar} className="w-8 h-8 rounded-full object-cover" />
                <div>
                <h4 className="text-sm font-bold text-gray-900 dark:text-white">{user}</h4>
                <p className="text-xs text-gray-500">{time}</p>
                </div>
            </div>
            <button className="text-gray-400"><span className="material-symbols-outlined text-lg">more_horiz</span></button>
            </div>
            <p className="text-sm text-gray-800 dark:text-gray-200 mb-3 leading-relaxed">{content}</p>
            {images && images.length > 0 && (
            <div className="rounded-lg overflow-hidden mb-3">
                <img src={images[0]} className="w-full h-auto object-cover" />
            </div>
            )}
            <div className="flex items-center justify-between text-gray-500 text-xs mt-2">
            <div className="flex gap-4">
                <button className={`flex items-center gap-1 hover:text-red-500 transition ${isLiked ? 'text-red-500' : ''}`} onClick={toggleLike}>
                    <span className={`material-symbols-outlined text-base ${isLiked ? 'icon-filled' : ''}`}>favorite</span> {isLiked ? likes + 1 : likes}
                </button>
                <button className="flex items-center gap-1 hover:text-blue-500 transition"><span className="material-symbols-outlined text-base">chat_bubble_outline</span> {comments}</button>
            </div>
            <button className="flex items-center gap-1 hover:text-green-500 transition"><span className="material-symbols-outlined text-base">share</span></button>
            </div>
        </div>
    );
};

const VlogCard = ({ image, title, user, avatar, likes, onClick }: any) => (
  <div onClick={onClick} className="break-inside-avoid relative group rounded-2xl overflow-hidden bg-black shadow-md cursor-pointer mb-3">
    <div className="relative">
      <img src={image} className="w-full h-auto object-cover opacity-90 group-hover:opacity-100 transition-opacity" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
      <div className="absolute top-2 right-2 w-6 h-6 bg-black/30 backdrop-blur-md rounded-full flex items-center justify-center border border-white/20">
         <span className="material-symbols-outlined text-white text-[14px]">play_arrow</span>
      </div>
    </div>
    <div className="absolute bottom-0 left-0 right-0 p-3">
      <h3 className="text-white font-bold text-sm mb-2 line-clamp-2 drop-shadow-md">{title}</h3>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <img src={avatar} className="w-4 h-4 rounded-full border border-white/50" />
          <span className="text-xs text-white/80 truncate max-w-[60px]">{user}</span>
        </div>
        <div className="flex items-center gap-0.5 text-white/80">
          <span className="material-symbols-outlined text-[12px]">favorite</span>
          <span className="text-[10px]">{likes}</span>
        </div>
      </div>
    </div>
  </div>
);

export default Home;
