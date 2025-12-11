
import React from 'react';
import { useNavigate } from 'react-router-dom';

const TopicDetail = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-[#1a0b2e] min-h-screen text-white font-display overflow-x-hidden">
      <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-4 pt-12 pb-3 bg-[#1a0b2e]/80 backdrop-blur-md border-b border-white/5">
        <button onClick={() => navigate(-1)} className="w-10 h-10 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 transition">
          <span className="material-symbols-outlined">arrow_back</span>
        </button>
        <h1 className="text-base font-bold tracking-wide">#周末去哪儿</h1>
        <button className="w-10 h-10 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 transition">
          <span className="material-symbols-outlined">share</span>
        </button>
      </nav>

      <div className="pt-32 pb-6 px-6 flex flex-col items-center text-center relative overflow-hidden">
        {/* Background glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[500px] bg-gradient-to-b from-purple-900/40 to-transparent pointer-events-none"></div>

        <div className="mb-5 relative flex items-center justify-center w-24 h-24 rounded-[2rem] bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl border border-white/10 shadow-2xl rotate-3">
          <span className="text-5xl drop-shadow-lg">🏝️</span>
        </div>
        
        <h2 className="text-3xl font-extrabold mb-4 tracking-tight relative z-10">#周末去哪儿</h2>
        
        <div className="flex items-center justify-center gap-4 mb-6 relative z-10">
          <div className="bg-white/5 backdrop-blur-md border border-white/10 px-4 py-1.5 rounded-full flex items-center gap-2 text-xs">
            <span className="font-bold">2.4k</span> <span className="text-white/60">参与</span>
          </div>
          <div className="bg-white/5 backdrop-blur-md border border-white/10 px-4 py-1.5 rounded-full flex items-center gap-2 text-xs">
            <span className="font-bold">150k</span> <span className="text-white/60">浏览</span>
          </div>
        </div>

        <p className="text-white/70 text-sm leading-relaxed max-w-xs font-light mb-8 relative z-10">
          发现周末出行的最佳去处，隐藏的咖啡馆和放松身心的新朋友。
        </p>

        <button className="relative z-10 bg-primary hover:bg-pink-600 text-white px-8 py-3 rounded-full font-bold shadow-lg shadow-pink-500/20 active:scale-95 transition-all flex items-center gap-2">
            <span className="material-symbols-outlined text-sm">add</span> 关注话题
        </button>
      </div>

      <div className="sticky top-[88px] z-40 py-3 pl-4 bg-[#1a0b2e]/95 backdrop-blur-xl border-b border-white/5">
        <div className="flex gap-3 overflow-x-auto no-scrollbar pr-4">
          {['全部', '最新', '最热', '图片', '视频'].map((tab, i) => (
             <button key={tab} className={`shrink-0 px-5 py-1.5 rounded-full text-sm font-medium border transition-all ${i === 0 ? 'bg-white text-purple-900 border-white font-bold' : 'bg-white/5 text-white/70 border-white/10 hover:bg-white/10'}`}>
                {tab}
             </button>
          ))}
        </div>
      </div>

      <div className="px-3 py-4 pb-24 columns-2 gap-3 space-y-3">
         <Card 
            image="https://lh3.googleusercontent.com/aida-public/AB6AXuBVkYauvYsmv_mhqy5b488zuuaDl1neU955P-DEjCvAfnCQ7_nb_IXQaRZVJ5JrSCmzYK6vsDT1P9lXlosyJDJTWeByL0Q_siGiuVlOnQII6R22zzef6b_X7RJkroqj0G5qshN5k8y03UnExey5LCz8xm-qouI3sECzN6M7ZP1DkCoEXeXRIuURNKMGjHHDp87rZvuaDtMNaaYzXUpcOAIsnj_CclAJceFwuYEgk0f8P05MLp46z93trIalVilin2Mn2nbfu51myj4"
            title="城市中心的隐藏宝石 ☕"
            user="Alice"
            likes={42}
            avatar="https://lh3.googleusercontent.com/aida-public/AB6AXuAlmXu_VumKByNfbCX8SQjMF3ixN0dvFJbfKMpiCtDbfilkFjxSuOQFh0XNSaFD1GwffWkNvOS4NDWCq-BiWdoI7Gst5ESI5puO6QnYhaE6oDoRcQd85C8lYO2cMY0CDnuYHlJsGnAnHG_8tik7iM-nvEqgbZqaToDd0UTPiIF9MEFOD4UOE_6DvVnh3Ylxn1n3sMiTS3TLxKsRdq1TfGh3cdl3EVAYRQmkYRp0f4JmOiKHevsLu-wpjW9MpHuj_-QEWRpjoXtVhbE"
         />
         <Card 
            image="https://lh3.googleusercontent.com/aida-public/AB6AXuBGMCVo5dQo6caqEOtqy8pLsbEyhEbbmAvJl-wsF_FUEqxFmeyvka3szOgImfX46B9YW9poEWwjyvC6OFRrX6fVoXe3IHwUPKnfxzazSNi3EVBGdyOdwq_NqGwRtN9ebH4xytIzAt0I4Se6cyzlPw1pzcBXks6wVWIPcG41o6lCsOPP3KNQVlmHfkV8dFEEdBTHtPBu4TPVjB2aEv5clLL1gjPBkksB-aRlpSvyhebEBNXDR4v-UOXcfDw6kHjwU0fas035bCZS5bI"
            title="清晨徒步太棒了! 🏔️"
            user="HikingJoe"
            likes={128}
            video
            avatar="https://lh3.googleusercontent.com/aida-public/AB6AXuC_1dCPFNObzDnrsOzysxCi6Bxqn0sgrB5gmt_gYIszsCe6E8xGsVTUspR9LUcAxnAWd9LDrWEDyOkvY2heZ4lcqh3KdxMxEp72acGTr3uygp2PJA8a86coUYG17wo_9IloTSnfEMAOnsIaxwRc0fSW2CZq5_GrGboHecWC-mIFyFn0_aBjIT82AFglQ39Nwp2hKoGOe0TRghnhim7qSVbIcV0n1dLWy1ZmnAOhKv_qNLdK7gQHHmPRvzJSJgtu7-Epv30ITucrgvY"
         />
          <Card 
            image="https://lh3.googleusercontent.com/aida-public/AB6AXuCYQdSumKr7jqstcgBZVLShxfC4Qz_TNlyq9Ptm5SPVT4TjBrl8HebkR0IbwzBe_iXXz4MmeWjjUfLZf8HImDTU3KQISdAwnF6P0AI3lO2uHUNY9BvIvawy1wX2BDWk7DVCqLbhwbhFWUohI15BGIKFQqEuuDBL9V9-HXeknUwnMMvAm5EsZKfXDTJRpjErRyrWpqIn5CIbGFYZO_xkwjetRNH1FsAma7-Q3hX1Wn1-7j1NrERD0lI0fel3yCYs_zoUXB5vApYZQaQ"
            title="飞盘聚会 🥏"
            user="SarahK"
            likes={8}
            isActivity
            avatar="https://lh3.googleusercontent.com/aida-public/AB6AXuAw3wZ0QLLmJNaO854kgzbcNwaJGceLgoh7RwfXoAknL8a28T8QN8pQY3BQlCK0uDPqOB3hkDpMKC1i38QNH8OQB14BZcRq8-WuBHcCip0YW_kUp9i66LPfuttLpvAELqxCKh1li15j75XE_Jdo4ULt2Rzp0F9r3S2Ok5WtxKz6X8DZDn37xA2lqOpLgqZwjgaT2jWlDknDW9YmqDa3CyDjWcZhcabr9mkEcQRyMSsdBUhh3FO_-vNEdw2q-HDq_K40MQHvR1EXvfk"
         />
      </div>

       <div className="fixed bottom-8 left-0 right-0 z-50 flex justify-center pointer-events-none">
        <button className="pointer-events-auto flex items-center gap-2 bg-gradient-to-r from-primary to-pink-600 text-white px-8 py-3.5 rounded-full shadow-2xl shadow-primary/40 active:scale-95 transition-all border border-white/20 backdrop-blur-md">
            <span className="material-symbols-outlined text-[20px]">edit</span>
            <span className="font-bold text-base tracking-wide">发布</span>
        </button>
        </div>
    </div>
  );
};

const Card = ({ image, title, user, likes, video, isActivity, avatar }: any) => (
  <div className="break-inside-avoid relative group rounded-2xl overflow-hidden bg-white/5 border border-white/5 hover:border-white/10 transition-all cursor-pointer">
    <div className="relative">
       <img src={image} className="w-full h-auto object-cover" />
       {video && (
         <div className="absolute top-2 right-2 w-7 h-7 bg-black/40 backdrop-blur-md rounded-full flex items-center justify-center border border-white/20">
           <span className="material-symbols-outlined text-white text-[16px]">play_arrow</span>
         </div>
       )}
       {isActivity && (
         <div className="absolute bottom-2 left-2 bg-primary/90 backdrop-blur-md rounded px-2 py-0.5 text-[10px] font-bold shadow-lg">
           活动
         </div>
       )}
    </div>
    <div className="p-3">
      <h3 className="font-bold text-sm text-white mb-2 leading-snug line-clamp-2">{title}</h3>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <img src={avatar} className="w-5 h-5 rounded-full border border-white/20" />
          <span className="text-xs text-white/60 truncate max-w-[80px]">{user}</span>
        </div>
        <div className="flex items-center gap-1 text-white/60">
          <span className="material-symbols-outlined text-[14px]">{isActivity ? 'chat_bubble' : 'favorite'}</span>
          <span className="text-xs">{likes}</span>
        </div>
      </div>
    </div>
  </div>
);

export default TopicDetail;
