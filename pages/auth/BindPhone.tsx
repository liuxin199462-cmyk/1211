
import React from 'react';
import { useNavigate } from 'react-router-dom';

const BindPhone = () => {
  const navigate = useNavigate();

  return (
    <div className="relative flex min-h-[100dvh] w-full flex-col overflow-hidden bg-[#FDFDFD]">
        <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
            <div className="absolute top-[-10%] right-[-20%] h-[600px] w-[600px] rounded-full bg-gradient-to-br from-orange-100/60 via-pink-100/50 to-transparent blur-[80px]"></div>
            <div className="absolute bottom-[-10%] left-[-10%] h-[500px] w-[500px] rounded-full bg-gradient-to-tr from-blue-50/40 to-purple-50/40 blur-[80px]"></div>
        </div>

        <header className="relative z-20 flex w-full items-center justify-between px-4 pt-12 pb-2">
            <button onClick={() => navigate(-1)} className="group flex h-10 w-10 items-center justify-center rounded-full text-[#111718] active:bg-black/5 transition-colors">
                <span className="material-symbols-outlined transition-transform group-active:-translate-x-0.5">arrow_back_ios_new</span>
            </button>
            <h1 className="absolute left-1/2 top-[calc(3rem+12px)] -translate-x-1/2 text-[17px] font-bold text-[#111718]">
                完善账号信息
            </h1>
            <div className="w-10"></div>
        </header>

        <main className="relative z-10 flex flex-1 flex-col px-6 pt-8">
            <div className="flex flex-col items-center">
                <div className="relative mb-6">
                    {/* Replaced Image with SVG Avatar */}
                    <div className="h-20 w-20 rounded-full border-4 border-white shadow-lg bg-gray-200 flex items-center justify-center text-gray-400">
                        <svg className="w-12 h-12" fill="currentColor" viewBox="0 0 24 24">
                             <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
                        </svg>
                    </div>
                    <div className="absolute -bottom-1 -right-1 flex h-6 w-6 items-center justify-center rounded-full bg-white shadow-sm p-1">
                        {/* Replaced WeChat Icon with SVG */}
                        <svg className="h-full w-full text-green-500" fill="currentColor" viewBox="0 0 24 24">
                           <path d="M12.87 11.22c.23-.42.1-.94-.32-1.17a.896.896 0 00-1.17.32c-1.35 2.45-3.35 4.1-5.74 4.95-.5.17-.83.66-.66 1.16.17.5.66.83 1.16.66 2.8-1.02 5.1-2.95 6.73-5.92zM21.28 8.27c-1.6-2.97-4.16-5.1-7.2-6.12-.5-.17-1 .16-1.17.66s.16 1 .66 1.17c2.58.88 4.75 2.7 6.13 5.25-.17-.03-.33-.03-.5-.03-4.97 0-9 4.03-9 9 0 .22.01.44.04.66-.5.17-.84.66-.67 1.16.17.5.66.84 1.16.67.07-.02.13-.05.19-.08-1.03 2.15-2.58 3.9-4.52 5.12-.45.28-.6.89-.32 1.34s.89.6 1.34.32c2.2-1.37 3.98-3.33 5.17-5.71.6.08 1.22.13 1.86.13 4.97 0 9-4.03 9-9 0-2.3-.88-4.4-2.28-6z"></path>
                        </svg>
                    </div>
                </div>
                <h2 className="mb-8 text-xl font-bold text-[#111718]">Hi, 微信用户</h2>
            </div>

            <div className="flex flex-col gap-5 mt-4">
                <div className="relative">
                    <div className="group flex items-center rounded-2xl bg-white/70 backdrop-blur-md shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] ring-1 ring-black/5 transition-all duration-300 focus-within:ring-2 focus-within:ring-blue-400 focus-within:bg-white/90">
                        <input type="tel" placeholder="手机号" className="h-16 w-full border-none bg-transparent px-5 text-lg font-medium text-[#111718] placeholder:text-gray-400 focus:ring-0" />
                    </div>
                </div>

                <div className="relative">
                    <div className="group flex items-center rounded-2xl bg-white/70 backdrop-blur-md shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] ring-1 ring-black/5 transition-all duration-300 focus-within:ring-2 focus-within:ring-blue-400 focus-within:bg-white/90">
                        <input type="tel" placeholder="验证码" className="h-16 w-full flex-1 border-none bg-transparent px-5 text-lg font-medium text-[#111718] placeholder:text-gray-400 focus:ring-0" />
                        <div className="pr-3">
                            <button type="button" className="rounded-xl bg-blue-50 px-4 py-2 text-sm font-bold text-blue-600 transition-transform active:scale-95 hover:bg-blue-100">
                                获取验证码
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            <div className="flex-grow"></div>

            <div className="pb-12 pt-4">
                <button 
                  onClick={() => navigate('/')}
                  className="relative h-14 w-full overflow-hidden rounded-full shadow-lg shadow-orange-500/20 transition-transform active:scale-[0.98]"
                >
                    <div className="absolute inset-0 bg-gradient-to-r from-[#4A90E2] to-[#FF6B6B]"></div>
                    <span className="relative z-10 text-lg font-bold text-white tracking-wide">绑定</span>
                </button>
                <p className="mt-4 text-center text-xs text-gray-400 font-medium">
                    绑定后可用于找回密码、接收重要通知
                </p>
            </div>
        </main>
    </div>
  );
};

export default BindPhone;
    