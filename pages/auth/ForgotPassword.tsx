
import React from 'react';
import { useNavigate } from 'react-router-dom';

const ForgotPassword = () => {
  const navigate = useNavigate();

  return (
    <div className="relative flex h-screen w-full flex-col group/design-root overflow-x-hidden">
      {/* Background SVG */}
      <div className="absolute inset-0 z-[-1]">
        <svg className="h-full w-full object-cover blur-md scale-110" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
            <defs>
                <linearGradient id="gradForgot" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" style={{stopColor:'#84fab0', stopOpacity:1}} />
                    <stop offset="100%" style={{stopColor:'#8fd3f4', stopOpacity:1}} />
                </linearGradient>
            </defs>
            <rect width="100" height="100" fill="url(#gradForgot)" />
            <path d="M0 0 L100 0 L100 100 L0 100 Z" fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="50" />
        </svg>
        <div className="absolute inset-0 bg-black/10"></div>
      </div>

      <div className="flex items-center p-4 pb-2 justify-between sticky top-0 z-10 text-[#333333]">
        <div className="flex size-12 shrink-0 items-center justify-start">
          <button onClick={() => navigate(-1)} className="p-2 -ml-2 rounded-full hover:bg-white/20 transition-colors">
             <span className="material-symbols-outlined text-3xl">arrow_back_ios_new</span>
          </button>
        </div>
        <h2 className="text-lg font-bold leading-tight tracking-[-0.015em] flex-1 text-center">修改密码</h2>
        <div className="flex size-12 shrink-0 items-center"></div>
      </div>

      <main className="flex-1 flex flex-col items-center px-6">
        <div className="w-full max-w-sm flex flex-col items-center">
            <div className="mt-8 flex h-16 w-16 items-center justify-center rounded-2xl bg-white shadow-lg">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-8 w-8 text-black">
                <path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z"></path>
                </svg>
            </div>
            <h1 className="mt-6 text-3xl font-bold text-[#333333]">找回密码</h1>
            <p className="mt-2 text-base text-[#666666]">重设密码，保护您的账户安全</p>
            
            <div className="mt-8 w-full rounded-xl bg-white/20 p-6 backdrop-blur-xl space-y-4">
                <div>
                    <label className="text-[#333333] text-sm font-medium pb-2 block">手机号</label>
                    <div className="relative">
                        <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-[#999999]">phone_iphone</span>
                        <input type="tel" className="form-input w-full h-14 rounded-xl border-none bg-white/30 pl-12 pr-4 text-[#333333] placeholder:text-[#999999] focus:ring-2 focus:ring-[#333333]/50" placeholder="请输入手机号" />
                    </div>
                </div>

                <div>
                    <label className="text-[#333333] text-sm font-medium pb-2 block">验证码</label>
                    <div className="relative flex items-center">
                         <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-[#999999]">verified</span>
                        <input type="text" className="form-input w-full h-14 rounded-xl border-none bg-white/30 pl-12 pr-28 text-[#333333] placeholder:text-[#999999] focus:ring-2 focus:ring-[#333333]/50" placeholder="请输入 6 位验证码" />
                        <button className="absolute right-2 top-1/2 -translate-y-1/2 rounded-lg bg-gray-400/50 px-3 py-1.5 text-sm text-white/80">获取验证码</button>
                    </div>
                </div>

                <div>
                    <label className="text-[#333333] text-sm font-medium pb-2 block">新密码</label>
                    <div className="relative">
                        <input type="password" className="form-input w-full h-14 rounded-xl border-none bg-white/30 px-4 pr-12 text-[#333333] placeholder:text-[#999999] focus:ring-2 focus:ring-[#333333]/50" placeholder="请输入新密码" />
                        <span className="material-symbols-outlined absolute right-4 top-1/2 -translate-y-1/2 cursor-pointer text-[#999999]">visibility_off</span>
                    </div>
                </div>

                <div>
                    <label className="text-[#333333] text-sm font-medium pb-2 block">确认新密码</label>
                    <div className="relative">
                        <input type="password" className="form-input w-full h-14 rounded-xl border-none bg-white/30 px-4 pr-12 text-[#333333] placeholder:text-[#999999] focus:ring-2 focus:ring-[#333333]/50" placeholder="请再次输入新密码" />
                        <span className="material-symbols-outlined absolute right-4 top-1/2 -translate-y-1/2 cursor-pointer text-[#999999]">visibility_off</span>
                    </div>
                </div>

                <p className="text-xs text-[#666666] text-center pt-1">密码长度为8-16位，需包含字母和数字</p>

                <div className="pt-4">
                    <button 
                      onClick={() => navigate('/login')}
                      className="flex w-full items-center justify-center rounded-xl bg-gradient-to-r from-orange-500 to-red-500 h-14 text-white text-base font-bold leading-normal shadow-lg shadow-red-500/30 active:scale-[0.98] transition-transform"
                    >
                        确认修改
                    </button>
                </div>
            </div>
        </div>
      </main>
    </div>
  );
};

export default ForgotPassword;
    