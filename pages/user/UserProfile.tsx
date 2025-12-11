
import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

const UserProfile = () => {
  const navigate = useNavigate();
  const { id } = useParams(); // Use this to fetch user data
  const [activeTab, setActiveTab] = useState('activities');

  return (
    <div className="min-h-screen bg-background-light dark:bg-background-dark pb-24 font-display">
      {/* Header with Cover */}
      <div className="relative h-[220px] w-full">
        <img alt="Profile cover" className="h-full w-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuA3GatqmXh58sFy0C6BBjNYyBQeGrTI9vny_IPOOl4N_5ov4PTNKALlZ9lfyaFCmhk0SCdGhh_rH6kqtGTwEnk7rVUGaI7hJqVn6TGrRQo5turivqNQtRTXB8I9SyRhhrApAG8rFb-9OtcAvTlMPEA9x9Fks13yNjhXuNSA5Qkmd6gQRTfDac1_Q48PaR8LS7cgEu7Y313l_ixVY-uOuYkRwYs5Q9cz97n1lFM4DaW_Z8ixDkA5OxahRS26Afht3trtYbiweg6fxzU" />
        <div className="absolute inset-0 bg-gradient-to-t from-background-light via-transparent to-transparent dark:from-background-dark"></div>
        <button onClick={() => navigate(-1)} className="absolute top-4 left-4 w-10 h-10 flex items-center justify-center bg-black/20 backdrop-blur-md rounded-full text-white hover:bg-black/30">
             <span className="material-symbols-outlined">arrow_back</span>
        </button>
        <div className="absolute top-4 right-4 flex space-x-2">
            <button className="bg-black/20 backdrop-blur-md p-2 rounded-full text-white hover:bg-black/30">
               <span className="material-symbols-outlined">share</span>
            </button>
            <button className="bg-black/20 backdrop-blur-md p-2 rounded-full text-white hover:bg-black/30">
               <span className="material-symbols-outlined">more_horiz</span>
            </button>
        </div>
      </div>

      <div className="px-4 -mt-12 z-10 relative">
        <div className="flex items-end space-x-4">
            <img alt="User avatar" className="w-24 h-24 rounded-full border-4 border-background-light dark:border-background-dark object-cover shadow-lg" src="https://lh3.googleusercontent.com/aida-public/AB6AXuACr0JYY2xLn9-LXr2uMl9f4Nc10RILCcEU-nYPEJNO0KFM1Pmb3XfBFeotTEqTlHSCLiiqAi17mzGa3R_pUbuRfUYDU8zrSzZKrhPeCPRIA4wdoM4bfvuxUbZqC-ItfeRmaoG5X1HBOfUlNeNUibar4CXQjbc4A5H8_tfnpKeWXJdblj_C-lmeTxZw2SziTKxns9s_CybMNxuf8gWSN3uN3A4NBk9LODfNrTbpJAEV5Z6cisZ_xr9RWMMSRLR_AxLZiVR_pyP0mX0" />
            <div className="flex-grow pb-1">
                 <h1 className="text-2xl font-bold text-gray-900 dark:text-white">小默</h1>
                 <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">IP属地：上海</p>
                 <div className="flex gap-2 mt-1">
                    <span className="bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-300 text-[10px] px-2 py-0.5 rounded-full flex items-center"><span className="material-symbols-outlined !text-[10px] mr-0.5">male</span> 24</span>
                    <span className="bg-pink-100 dark:bg-pink-900/30 text-pink-600 dark:text-pink-300 text-[10px] px-2 py-0.5 rounded-full">天蝎座</span>
                    <span className="bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-300 text-[10px] px-2 py-0.5 rounded-full">设计师</span>
                 </div>
            </div>
        </div>
        
        <p className="mt-4 text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
            一个爱生活、爱摄影的斜杠青年。喜欢在周末探索城市的每个角落，寻找不一样的风景。如果你也喜欢，我们可以一起！
        </p>

        {/* Stats */}
        <div className="mt-4 flex justify-around text-center py-2">
          <div className="cursor-pointer">
            <span className="font-bold text-lg text-gray-900 dark:text-white">108</span>
            <p className="text-gray-500 text-xs">关注</p>
          </div>
          <div className="cursor-pointer">
            <span className="font-bold text-lg text-gray-900 dark:text-white">1.2k</span>
            <p className="text-gray-500 text-xs">粉丝</p>
          </div>
          <div className="cursor-pointer">
            <span className="font-bold text-lg text-gray-900 dark:text-white">88</span>
            <p className="text-gray-500 text-xs">获赞与收藏</p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-3 mt-4">
            <button className="flex-1 bg-primary text-white font-bold py-2.5 rounded-full shadow-lg shadow-primary/30 active:scale-95 transition-transform">关注</button>
            <button className="flex-1 bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-white font-bold py-2.5 rounded-full active:scale-95 transition-transform" onClick={() => navigate('/chat/user_id')}>发消息</button>
        </div>
      </div>

      {/* Tabs */}
      <div className="sticky top-0 z-10 bg-background-light/90 dark:bg-background-dark/90 backdrop-blur-md mt-6 pt-2">
        <div className="flex justify-between px-8 border-b border-gray-200 dark:border-gray-800">
             <button 
                onClick={() => setActiveTab('activities')}
                className={`pb-3 text-sm font-medium relative transition-colors ${activeTab === 'activities' ? 'text-gray-900 dark:text-white' : 'text-gray-500'}`}
             >
                活动
                {activeTab === 'activities' && <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-4 h-0.5 bg-primary rounded-full"></div>}
             </button>
             <button 
                onClick={() => setActiveTab('notes')}
                className={`pb-3 text-sm font-medium relative transition-colors ${activeTab === 'notes' ? 'text-gray-900 dark:text-white' : 'text-gray-500'}`}
             >
                笔记
                {activeTab === 'notes' && <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-4 h-0.5 bg-primary rounded-full"></div>}
             </button>
             <button 
                onClick={() => setActiveTab('collections')}
                className={`pb-3 text-sm font-medium relative transition-colors ${activeTab === 'collections' ? 'text-gray-900 dark:text-white' : 'text-gray-500'}`}
             >
                收藏
                 {activeTab === 'collections' && <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-4 h-0.5 bg-primary rounded-full"></div>}
             </button>
             <button 
                onClick={() => setActiveTab('likes')}
                className={`pb-3 text-sm font-medium relative transition-colors ${activeTab === 'likes' ? 'text-gray-900 dark:text-white' : 'text-gray-500'}`}
             >
                喜欢
                 {activeTab === 'likes' && <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-4 h-0.5 bg-primary rounded-full"></div>}
             </button>
        </div>
      </div>

      {/* Content */}
      <div className="px-4 py-4 space-y-4">
        {activeTab === 'activities' && (
            <>
                <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-sm border border-gray-100 dark:border-gray-700 flex gap-3 cursor-pointer" onClick={() => navigate('/activity/3')}>
                    <img className="w-20 h-20 rounded-lg object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBMr9egllUPdqItIygDHYpmV154T459Nq1-x7gwokYt0R0m5xVa6XZQ-T2qqwXIRuW5O3lUwTx1e6m_ews0HedZCt0mBFK8VAeQOUy0OOsC652zEGdYwviSG2w1VcW1YdmM-QL9UT2hxXouSJTaSopOOfENRsFeEwaFYrsD0Db_UvwVEoU25d_CcyciKLQ18BRSgFp5GxXM8Hb0cjqYBoEFWzZGLZPMk0PIYUrvm3nwqMmOk-O3m1sg8GUdKE_JfmUTWtpPQ8sTUG0" />
                    <div className="flex-1 flex flex-col justify-between">
                        <h3 className="font-bold text-gray-900 dark:text-white text-sm line-clamp-1">周末爬山，呼吸新鲜空气</h3>
                        <div className="space-y-1">
                             <div className="flex items-center text-xs text-gray-500 gap-1">
                                <span className="material-symbols-outlined text-sm">location_on</span>
                                西郊森林公园
                             </div>
                             <div className="flex items-center text-xs text-gray-500 gap-1">
                                <span className="material-symbols-outlined text-sm">calendar_today</span>
                                2023.10.28
                             </div>
                             <div className="flex items-center text-xs text-gray-500 gap-1">
                                <span className="material-symbols-outlined text-sm">group</span>
                                已有3人/招募5人
                             </div>
                        </div>
                    </div>
                </div>

                <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-sm border border-gray-100 dark:border-gray-700 flex gap-3 cursor-pointer" onClick={() => navigate('/activity/7')}>
                     <img className="w-20 h-20 rounded-lg object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCCpidZmWYqRFov6HwXg7VX7UZhF-gx2Ct55kWKrOTLIIgczbJ6mU8-o2k6WFvN1F8Dm9h-euaucVo-0JtEIP6bGQVFh0tHicqTAhiBsM8_1BvZRtuHtn1jwNt7Q9BwT6T556F8Vk-HL6IIKaV1Mr-IqyRkLRaw4sk6kvu7Gn2X3PcCtihBWQeEmrduWiN97ZEW8cxh4EBnC-sj6tArDN-cEvBabIty12vMogbXF45IhXgE9AAfuC050Rz2O6-MUC__rm4a7jUAWXA" />
                     <div className="flex-1 flex flex-col justify-between">
                        <h3 className="font-bold text-gray-900 dark:text-white text-sm line-clamp-1">City Walk | 一起探索老街区</h3>
                         <div className="space-y-1">
                             <div className="flex items-center text-xs text-gray-500 gap-1">
                                <span className="material-symbols-outlined text-sm">location_on</span>
                                静安寺附近
                             </div>
                             <div className="flex items-center text-xs text-gray-500 gap-1">
                                <span className="material-symbols-outlined text-sm">calendar_today</span>
                                2023.11.05
                             </div>
                             <div className="flex items-center text-xs text-gray-500 gap-1">
                                <span className="material-symbols-outlined text-sm">group</span>
                                已有2人/招募4人
                             </div>
                        </div>
                     </div>
                </div>

                 <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-sm border border-gray-100 dark:border-gray-700 flex gap-3 cursor-pointer" onClick={() => navigate('/activity/11')}>
                     <img className="w-20 h-20 rounded-lg object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDBF3U-w7dMzGkJ-x13OZHumnkyZ3L8YWx-bmAm2NoxE20m_pKGpYvheJDLQHo8qZTiP3A8x5zkW1E6bkuZfBMMZB7MQs5EeT4m3YSsLIZtx3prjdOrO54L2-qBHxKCio_STp3cXiLoaGkUjKJAFGNJoK2ZnLLv9UpJ4p0WHaUGdE12niC17fdxecW4-3RkEvZqDos7QO7DAv5SRgjza76evWOjBWJRInSbvwCitinzh72ep9KGz_Z1LfwkQ8a30TRdWJOpPnDUAbA" />
                     <div className="flex-1 flex flex-col justify-between">
                        <h3 className="font-bold text-gray-900 dark:text-white text-sm line-clamp-1">看展搭子 | 现代艺术展</h3>
                         <div className="space-y-1">
                             <div className="flex items-center text-xs text-gray-500 gap-1">
                                <span className="material-symbols-outlined text-sm">location_on</span>
                                龙美术馆
                             </div>
                             <div className="flex items-center text-xs text-gray-500 gap-1">
                                <span className="material-symbols-outlined text-sm">calendar_today</span>
                                2023.11.11
                             </div>
                             <div className="flex items-center text-xs text-gray-500 gap-1">
                                <span className="material-symbols-outlined text-sm">group</span>
                                已有4人/招募6人
                             </div>
                        </div>
                     </div>
                </div>
            </>
        )}
         {activeTab === 'notes' && (
            <div className="text-center text-gray-500 py-10">
                <span className="material-symbols-outlined text-4xl mb-2">sticky_note_2</span>
                <p>暂无笔记</p>
            </div>
         )}
         {activeTab === 'collections' && (
             <div className="text-center text-gray-500 py-10">
                <span className="material-symbols-outlined text-4xl mb-2">bookmark_border</span>
                <p>暂无收藏</p>
            </div>
         )}
         {activeTab === 'likes' && (
             <div className="text-center text-gray-500 py-10">
                <span className="material-symbols-outlined text-4xl mb-2">favorite_border</span>
                <p>暂无喜欢</p>
            </div>
         )}
      </div>
    </div>
  );
};

export default UserProfile;
