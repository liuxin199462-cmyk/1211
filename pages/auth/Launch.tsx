
import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const Launch = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate('/login');
    }, 2000);
    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="relative flex h-screen min-h-screen w-full flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-[#A8B4FF] to-[#FF8B8B] p-4 dark:from-[#3a428c] dark:to-[#8c3a3a]">
      <div className="absolute inset-0 bg-black/5 dark:bg-black/20"></div>
      
      <div className="relative z-10 flex flex-col items-center justify-center text-center">
        {/* Logo Container with Frosted Glass Effect */}
        <div className="mb-6 flex h-40 w-40 items-center justify-center rounded-xl bg-white/20 p-4 shadow-xl backdrop-blur-lg dark:bg-white/10">
          <span className="material-symbols-outlined text-8xl text-white drop-shadow-lg" data-icon="groups">groups</span>
        </div>
        
        {/* App Name and Tagline */}
        <div className="flex flex-col items-center">
          <h1 className="text-4xl font-bold tracking-tight text-white drop-shadow-md">搭伴</h1>
          <p className="mt-2 text-base font-normal text-white/90 drop-shadow-sm">遇见有趣的同路人</p>
        </div>
      </div>
    </div>
  );
};

export default Launch;
