
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const navigate = useNavigate();
  const [method, setMethod] = useState<'verification' | 'password'>('verification');

  return (
    <div className="relative flex min-h-screen w-full flex-col items-center justify-center bg-background-light p-4 dark:bg-background-dark group/design-root overflow-x-hidden">
      {/* Background SVG */}
      <div className="absolute inset-0 z-0">
        <svg className="h-full w-full object-cover" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
            <defs>
                <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" style={{stopColor:'#C8B6FF', stopOpacity:1}} />
                    <stop offset="100%" style={{stopColor:'#A2D2FF', stopOpacity:1}} />
                </linearGradient>
            </defs>
            <rect width="100" height="100" fill="url(#grad1)" />
            <circle cx="20" cy="20" r="30" fill="#FFAFCC" fillOpacity="0.4" filter="blur(20px)" />
            <circle cx="80" cy="80" r="30" fill="#B9FBC0" fillOpacity="0.4" filter="blur(20px)" />
        </svg>
        <div className="absolute inset-0 bg-black/5 dark:bg-black/20"></div>
      </div>

      <main className="relative z-10 w-full max-w-md">
        <div className="flex flex-col gap-6 rounded-xl glass-panel px-6 pb-8 pt-8">
          <div className="flex flex-col items-center gap-4 text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white shadow-sm">
              <span className="material-symbols-outlined text-4xl text-[#111718]">diversity_3</span>
            </div>
            <h1 className="text-[#111718] dark:text-white tracking-tight text-3xl font-bold leading-tight">登录你的账户</h1>
          </div>

          <div className="flex flex-col">
            <div className="relative border-b border-gray-200/50 dark:border-gray-700/50">
              <div className="flex items-center">
                <button 
                  className={`flex-1 whitespace-nowrap py-3 text-base font-medium border-b-2 text-center transition-colors ${method === 'verification' ? 'text-[#111718] dark:text-white border-[#111718] dark:border-white font-bold' : 'text-gray-500 dark:text-gray-400 border-transparent'}`}
                  onClick={() => setMethod('verification')}
                >
                  验证码登录
                </button>
                <button 
                  className={`flex-1 whitespace-nowrap py-3 text-base font-medium border-b-2 text-center transition-colors ${method === 'password' ? 'text-[#111718] dark:text-white border-[#111718] dark:border-white font-bold' : 'text-gray-500 dark:text-gray-400 border-transparent'}`}
                  onClick={() => setMethod('password')}
                >
                  密码登录
                </button>
              </div>
            </div>

            <div className="flex flex-col gap-4 pt-6">
              <label className="flex w-full flex-col">
                 <p className="text-[#111718] dark:text-gray-200 text-base font-medium leading-normal pb-2">手机号</p>
                <div className="flex w-full items-center rounded-xl bg-background-light dark:bg-background-dark/60 h-14">
                  <div className="text-[#618389] dark:text-gray-400 flex items-center justify-center pl-4">
                    <span className="material-symbols-outlined">person</span>
                  </div>
                  <input className="form-input flex-1 border-none bg-transparent p-4 text-[#111718] dark:text-white placeholder:text-[#618389] focus:ring-0 text-base font-normal leading-normal" placeholder="请输入您的手机号" type="tel" />
                </div>
              </label>

              {method === 'verification' ? (
                <label className="flex w-full flex-col">
                  <p className="text-[#111718] dark:text-gray-200 text-base font-medium leading-normal pb-2">验证码</p>
                  <div className="flex w-full items-center rounded-xl bg-background-light dark:bg-background-dark/60 h-14">
                    <div className="text-[#618389] dark:text-gray-400 flex items-center justify-center pl-4">
                      <span className="material-symbols-outlined">lock</span>
                    </div>
                    <input className="form-input flex-1 border-none bg-transparent p-4 text-[#111718] dark:text-white placeholder:text-[#618389] focus:ring-0 text-base font-normal leading-normal" placeholder="请输入验证码" type="number" />
                    <button className="whitespace-nowrap rounded-full bg-gray-200 dark:bg-gray-700 px-4 py-2 text-sm font-medium text-[#111718] dark:text-white mr-2">获取验证码</button>
                  </div>
                </label>
              ) : (
                <label className="flex w-full flex-col">
                   <p className="text-[#111718] dark:text-gray-200 text-base font-medium leading-normal pb-2">密码</p>
                  <div className="flex w-full items-center rounded-xl bg-background-light dark:bg-background-dark/60 h-14">
                    <div className="text-[#618389] dark:text-gray-400 flex items-center justify-center pl-4">
                      <span className="material-symbols-outlined">key</span>
                    </div>
                    <input className="form-input flex-1 border-none bg-transparent p-4 text-[#111718] dark:text-white placeholder:text-[#618389] focus:ring-0 text-base font-normal leading-normal" placeholder="请输入您的密码" type="password" />
                    <div className="text-[#618389] dark:text-gray-400 flex items-center justify-center pr-4 cursor-pointer">
                      <span className="material-symbols-outlined">visibility</span>
                    </div>
                  </div>
                </label>
              )}

              {method === 'password' && (
                <div className="flex justify-end pt-1">
                  <a className="text-sm font-medium text-[#111718] dark:text-gray-300 hover:underline cursor-pointer" onClick={() => navigate('/forgot-password')}>忘记密码?</a>
                </div>
              )}
            </div>
          </div>

          <div className="flex flex-col items-center gap-4">
             <div className="flex items-center justify-center gap-2">
              <input className="form-radio h-4 w-4 border-gray-300 dark:border-gray-600 bg-transparent dark:bg-transparent text-[#2563EB] focus:ring-0 focus:ring-offset-0 dark:focus:ring-offset-0" id="consent" type="radio" name="consent" />
              <p className="text-xs text-gray-600 dark:text-gray-400 text-center">
                您同意我们的<a onClick={() => navigate('/user-agreement')} className="text-[#2563EB] cursor-pointer">《用户协议》</a>和<a onClick={() => navigate('/privacy-policy')} className="text-[#2563EB] cursor-pointer">《隐私协议》</a>
              </p>
            </div>
            
            <button 
              onClick={() => navigate('/')}
              className="flex w-full cursor-pointer items-center justify-center overflow-hidden rounded-full h-14 px-5 login-gradient-button text-white text-lg font-bold leading-normal tracking-[0.015em] shadow-lg hover:shadow-xl transition-shadow"
            >
              <span className="truncate">登录</span>
            </button>
            
            <p className="text-center text-sm text-[#618389] dark:text-gray-400">
                还没有账户? <a onClick={() => navigate('/register')} className="font-bold text-[#111718] dark:text-white hover:underline cursor-pointer">注册</a>
            </p>
             <p className="text-center text-sm text-[#618389] dark:text-gray-400 mt-2">
               或者使用 <a onClick={() => navigate('/bind-phone')} className="font-bold text-[#111718] dark:text-white hover:underline cursor-pointer">第三方登录</a>
            </p>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Login;
    