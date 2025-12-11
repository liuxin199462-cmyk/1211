
import React from 'react';
import { useNavigate } from 'react-router-dom';

const Me = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background-light dark:bg-background-dark pb-24">
      {/* Cover Image */}
      <div className="relative h-[220px] w-full">
        <img alt="Profile background" className="h-full w-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuA3GatqmXh58sFy0C6BBjNYyBQeGrTI9vny_IPOOl4N_5ov4PTNKALlZ9lfyaFCmhk0SCdGhh_rH6kqtGTwEnk7rVUGaI7hJqVn6TGrRQo5turivqNQtRTXB8I9SyRhhrApAG8rFb-9OtcAvTlMPEA9x9Fks13yNjhXuNSA5Qkmd6gQRTfDac1_Q48PaR8LS7cgEu7Y313l_ixVY-uOuYkRwYs5Q9cz97n1lFM4DaW_Z8ixDkA5OxahRS26Afht3trtYbiweg6fxzU" />
        <div className="absolute inset-0 bg-gradient-to-t from-background-light via-transparent to-transparent dark:from-background-dark"></div>
        <div className="absolute top-4 right-4 flex space-x-2">
          <button className="bg-black/30 backdrop-blur-md p-2 rounded-full text-white hover:bg-black/40 transition">
            <span className="material-symbols-outlined text-xl">qr_code_2</span>
          </button>
          <button className="bg-black/30 backdrop-blur-md p-2 rounded-full text-white hover:bg-black/40 transition" onClick={() => navigate('/settings')}>
            <span className="material-symbols-outlined text-xl">settings</span>
          </button>
        </div>
      </div>

      {/* Profile Info */}
      <div className="px-4 -mt-12 z-10 relative">
        <div className="flex items-end justify-between">
          <img alt="User avatar" className="w-24 h-24 rounded-full border-4 border-background-light dark:border-background-dark object-cover shadow-lg" src="https://lh3.googleusercontent.com/aida-public/AB6AXuACr0JYY2xLn9-LXr2uMl9f4Nc10RILCcEU-nYPEJNO0KFM1Pmb3XfBFeotTEqTlHSCLiiqAi17mzGa3R_pUbuRfUYDU8zrSzZKrhPeCPRIA4wdoM4bfvuxUbZqC-ItfeRmaoG5X1HBOfUlNeNUibar4CXQjbc4A5H8_tfnpKeWXJdblj_C-lmeTxZw2SziTKxns9s_CybMNxuf8gWSN3uN3A4NBk9LODfNrTbpJAEV5Z6cisZ_xr9RWMMSRLR_AxLZiVR_pyP0mX0" />
          <button className="bg-white dark:bg-gray-800 text-sm font-semibold py-2 px-6 rounded-full border border-gray-200 dark:border-gray-700 shadow-sm mb-2 text-text-primary-light dark:text-text-primary-dark">编辑资料</button>
        </div>
        
        <div className="mt-3">
          <div className="flex items-center space-x-2">
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">搭子AI</h1>
            <span className="bg-yellow-100 text-yellow-800 text-xs font-bold px-1.5 py-0.5 rounded">Lv.4</span>
            <span className="bg-blue-100 text-blue-800 text-xs font-bold px-1.5 py-0.5 rounded flex items-center"><span className="material-symbols-outlined text-[10px] mr-0.5 icon-filled">verified</span>实名</span>
          </div>
          <div className="flex items-center text-gray-500 dark:text-gray-400 text-xs mt-1 space-x-2">
            <span>搭子号：DZ12345678</span>
            <span className="material-symbols-outlined text-sm cursor-pointer">content_copy</span>
          </div>
          <p className="mt-3 text-sm text-gray-700 dark:text-gray-300 leading-relaxed">在这里发现有趣的搭子，一起探索城市的美好！摄影 📸 | 旅行 ✈️ | 咖啡 ☕</p>
        </div>

        {/* Stats */}
        <div className="mt-5 flex space-x-8 text-sm">
          <div className="text-center cursor-pointer">
            <span className="font-bold text-lg text-gray-900 dark:text-white">108</span>
            <span className="text-gray-500 text-xs ml-1">关注</span>
          </div>
          <div className="text-center cursor-pointer">
            <span className="font-bold text-lg text-gray-900 dark:text-white">1.2k</span>
            <span className="text-gray-500 text-xs ml-1">粉丝</span>
          </div>
          <div className="text-center cursor-pointer">
            <span className="font-bold text-lg text-gray-900 dark:text-white">8.5k</span>
            <span className="text-gray-500 text-xs ml-1">获赞</span>
          </div>
        </div>
      </div>

      {/* Grid Menu */}
      <div className="mt-6 px-4">
        <div className="bg-white/60 dark:bg-gray-800/60 backdrop-blur-md rounded-2xl p-4 grid grid-cols-4 gap-4 border border-white/20 dark:border-white/5 shadow-sm">
          <MenuItem icon="event" label="我的活动" color="text-primary" />
          <MenuItem icon="footprint" label="我的足迹" color="text-pink-500" />
          <MenuItem icon="workspace_premium" label="我的徽章" color="text-green-500" />
          <MenuItem icon="verified_user" label="实名认证" color="text-blue-500" />
        </div>
      </div>

      {/* Tabs */}
      <div className="mt-6">
        <div className="flex border-b border-gray-100 dark:border-gray-800 px-4">
          <TabButton label="动态" count="25" active />
          <TabButton label="喜欢" count="128" />
          <TabButton label="收藏" count="42" />
          <TabButton label="草稿" count="5" />
        </div>

        {/* Masonry Content */}
        <div className="columns-2 gap-3 px-4 pt-4 pb-4 space-y-3">
          <ContentCard image="https://lh3.googleusercontent.com/aida-public/AB6AXuAM2rPwLAHMxaaRLBnCCXMFvn9a5hflsNiC2pHZwM_KE0lQYn1aOmQRVUTXyVa1_lVqTKAGDWRDyQNQoAjYdSdMnzPTnit_XHLMIULd4MUD3FIXxeAQ1UCLHSOZCbgiweqRDqt00KKKSB8l3xtLgv4ifBxa-ktg5nvnsb9kTx9j10WxWvtK3_117EUqv5NclhsF8awWDBxsW7Re_6E3nMsIAIY_tR5FQsgFNL8M_J-fBsGOL7wekWA4mv1N25mOjZlIw68Z_HY5bhM" title="周末brunch探店, 用美食唤醒好心情" />
          <ContentCard image="https://lh3.googleusercontent.com/aida-public/AB6AXuDLCVpHyVRsCS_sTVEO3yPnMy9FgyRlTAqw89VczmpRbGylVpggzWBwUzIrN8MOsX1aWtBSTGGPMVrJFfUmRmQ-6xYxJ9W4-6tDciW4tDyOkB7QIfdSip-SQIHoZTAJrywx9ZxuVRxLriXpBcMOd6tw1N2JxePbjlOVWzKf_myBHy1T966XU72DBr06-nJAeyK13BhQKIvER8E-ERu_h7es1cJpZ0NxPutF1IWhSUCOa603x-1W9iBUKsVgJq1fw9zrHLEkTrnTxSE" title="猫咖撸猫, 被毛茸茸治愈的一天" />
          <ContentCard image="https://lh3.googleusercontent.com/aida-public/AB6AXuCHRsJ6kygtFYiXpS6Ok6anZB9HKZ4jgh_b3r-bwC1DDSmo90r_K65yZC1TMAXlSvy1qaNeBvvOC5lm4UzjNnO5EPohWBV9lFBNq7Wvs_Z2_r-xKQXbkcvAjS-r2gtDz234EbO99JLI0_FM7R3U8v9o3VRovLUasPTNFZP9r8AQT5wOWkKXzf_eBVt4VKK2FG57JBuQiSeEhX_OS5svA1Wds9qcHBdxklozvPeHOEbf6OT5XrbMCpROF8V37rbHrIO4_brp61g1VJw3M3fIavCwNq4DEbskpEk8q7gCw" title="沉浸式看展, 感受艺术的魅力" />
        </div>
      </div>
    </div>
  );
};

const MenuItem = ({ icon, label, color }: any) => (
  <div className="flex flex-col items-center justify-center space-y-1 cursor-pointer">
    <span className={`material-symbols-outlined text-3xl ${color}`}>{icon}</span>
    <span className="text-xs text-gray-600 dark:text-gray-400">{label}</span>
  </div>
);

const TabButton = ({ label, count, active }: any) => (
  <button className={`flex-1 pb-3 text-sm font-medium relative ${active ? 'text-gray-900 dark:text-white' : 'text-gray-500'}`}>
    {label} <span className="text-xs ml-0.5 opacity-80">{count}</span>
    {active && <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-4 h-1 bg-primary rounded-t-full"></div>}
  </button>
);

const ContentCard = ({ image, title }: any) => (
  <div className="break-inside-avoid bg-white dark:bg-gray-800 rounded-xl overflow-hidden shadow-sm border border-gray-100 dark:border-gray-800">
    <img src={image} alt="" className="w-full h-auto object-cover" />
    <div className="p-3">
      <h3 className="font-medium text-sm text-gray-800 dark:text-gray-200 line-clamp-2">{title}</h3>
      <div className="flex items-center justify-between mt-2">
        <div className="flex items-center space-x-1">
          <div className="w-4 h-4 rounded-full bg-gray-200 overflow-hidden"><img className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuACr0JYY2xLn9-LXr2uMl9f4Nc10RILCcEU-nYPEJNO0KFM1Pmb3XfBFeotTEqTlHSCLiiqAi17mzGa3R_pUbuRfUYDU8zrSzZKrhPeCPRIA4wdoM4bfvuxUbZqC-ItfeRmaoG5X1HBOfUlNeNUibar4CXQjbc4A5H8_tfnpKeWXJdblj_C-lmeTxZw2SziTKxns9s_CybMNxuf8gWSN3uN3A4NBk9LODfNrTbpJAEV5Z6cisZ_xr9RWMMSRLR_AxLZiVR_pyP0mX0" /></div>
          <span className="text-[10px] text-gray-500">搭子AI</span>
        </div>
        <span className="material-symbols-outlined text-gray-400 text-sm">favorite</span>
      </div>
    </div>
  </div>
);

export default Me;
