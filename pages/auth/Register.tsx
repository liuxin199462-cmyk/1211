
import React from 'react';
import { useNavigate } from 'react-router-dom';

const Register = () => {
  const navigate = useNavigate();

  return (
    <div className="relative flex min-h-screen w-full flex-col bg-background-light dark:bg-background-dark group/design-root overflow-x-hidden">
      {/* Background SVG */}
      <div className="absolute inset-0 z-0">
         <svg className="h-full w-full object-cover" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
            <defs>
                <linearGradient id="gradReg" x1="100%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" style={{stopColor:'#FF9A9E', stopOpacity:1}} />
                    <stop offset="100%" style={{stopColor:'#FECFEF', stopOpacity:1}} />
                </linearGradient>
            </defs>
            <rect width="100" height="100" fill="url(#gradReg)" />
            <circle cx="10" cy="90" r="40" fill="#A18CD1" fillOpacity="0.4" filter="blur(30px)" />
            <circle cx="90" cy="10" r="30" fill="#FBC2EB" fillOpacity="0.4" filter="blur(30px)" />
        </svg>
        <div className="absolute inset-0 bg-background-light/50 dark:bg-background-dark/70 backdrop-blur-3xl z-10"></div>
      </div>

      <div className="relative z-20 flex h-full flex-1 flex-col">
        <div className="flex items-center p-4 justify-start">
          <button 
            onClick={() => navigate(-1)}
            className="text-slate-900 dark:text-white flex size-12 shrink-0 items-center justify-center rounded-full bg-white/20 dark:bg-black/20 backdrop-blur-sm"
          >
            <span className="material-symbols-outlined text-lg">arrow_back_ios_new</span>
          </button>
        </div>

        <div className="flex-grow px-6 flex flex-col justify-center pb-4">
          <div className="flex justify-center mb-6">
            <div className="bg-white rounded-lg p-3">
              <span className="material-symbols-outlined text-black text-4xl">groups</span>
            </div>
          </div>
          
          <div className="text-center mb-8">
            <h1 className="text-slate-900 dark:text-white tracking-tight text-3xl font-bold leading-tight">创建你的账户</h1>
            <p className="text-slate-600 dark:text-slate-300 mt-2">加入我们，寻找有趣的搭子</p>
          </div>

          <div className="bg-white/40 dark:bg-black/20 backdrop-blur-xl p-6 rounded-lg space-y-4">
             <div className="space-y-1">
              <label htmlFor="username" className="text-slate-800 dark:text-slate-200 text-sm font-medium">用户名/昵称</label>
              <div className="flex w-full items-center rounded-lg bg-white/50 dark:bg-black/30">
                <input id="username" className="form-input flex-1 border-0 bg-transparent h-12 p-3 text-slate-900 dark:text-white placeholder:text-slate-500 dark:placeholder:text-slate-400 focus:ring-0" placeholder="请输入用户名" type="text" />
              </div>
            </div>

            <div className="space-y-1">
              <label htmlFor="phone" className="text-slate-800 dark:text-slate-200 text-sm font-medium">手机号</label>
              <div className="flex w-full items-center rounded-lg bg-white/50 dark:bg-black/30">
                <input id="phone" className="form-input flex-1 border-0 bg-transparent h-12 p-3 text-slate-900 dark:text-white placeholder:text-slate-500 dark:placeholder:text-slate-400 focus:ring-0" placeholder="请输入手机号" type="tel" />
              </div>
            </div>

            <div className="space-y-1">
              <label htmlFor="code" className="text-slate-800 dark:text-slate-200 text-sm font-medium">验证码</label>
              <div className="flex w-full items-center rounded-lg bg-white/50 dark:bg-black/30 pl-3">
                <span className="material-symbols-outlined text-slate-500 dark:text-slate-400">verified_user</span>
                <input id="code" className="form-input flex-1 border-0 bg-transparent h-12 p-3 text-slate-900 dark:text-white placeholder:text-slate-500 dark:placeholder:text-slate-400 focus:ring-0" placeholder="请输入6位验证码" type="text" />
                <button className="text-sm font-medium text-slate-400 dark:text-slate-500 pr-3 whitespace-nowrap">获取验证码</button>
              </div>
            </div>

            <div className="space-y-1">
              <label htmlFor="password" className="text-slate-800 dark:text-slate-200 text-sm font-medium">密码</label>
              <div className="flex w-full items-center rounded-lg bg-white/50 dark:bg-black/30">
                <input id="password" className="form-input flex-1 border-0 bg-transparent h-12 p-3 text-slate-900 dark:text-white placeholder:text-slate-500 dark:placeholder:text-slate-400 focus:ring-0" placeholder="请输入密码" type="password" />
                <button className="text-slate-500 dark:text-slate-400 flex items-center justify-center px-3">
                  <span className="material-symbols-outlined">visibility_off</span>
                </button>
              </div>
            </div>

            <div className="space-y-1">
              <label htmlFor="confirm_password" className="text-slate-800 dark:text-slate-200 text-sm font-medium">确认密码</label>
              <div className="flex w-full items-center rounded-lg bg-white/50 dark:bg-black/30">
                <input id="confirm_password" className="form-input flex-1 border-0 bg-transparent h-12 p-3 text-slate-900 dark:text-white placeholder:text-slate-500 dark:placeholder:text-slate-400 focus:ring-0" placeholder="请再次输入密码" type="password" />
                <button className="text-slate-500 dark:text-slate-400 flex items-center justify-center px-3">
                  <span className="material-symbols-outlined">visibility_off</span>
                </button>
              </div>
            </div>

            <div className="pt-2">
              <button 
                onClick={() => navigate('/login')}
                className="flex w-full items-center justify-center rounded-lg bg-gradient-to-r from-orange-500 to-red-500 h-12 text-white text-base font-bold shadow-lg shadow-orange-500/30"
              >
                注册
              </button>
            </div>
             <p className="text-center text-xs text-slate-600 dark:text-slate-300 pt-2 px-2">注册即表示您同意我们的<a className="font-semibold text-[#2563EB] cursor-pointer" onClick={() => navigate('/user-agreement')}>《用户协议》</a>和<a className="font-semibold text-[#2563EB] cursor-pointer" onClick={() => navigate('/privacy-policy')}>《隐私政策》</a></p>
          </div>
        </div>
        <div className="pb-8 pt-4 px-4 text-center">
            <p className="text-slate-600 dark:text-slate-300">已有账户？ <a onClick={() => navigate('/login')} className="font-bold text-orange-500 cursor-pointer">立即登录</a></p>
        </div>
      </div>
    </div>
  );
};

export default Register;
    