
import React from 'react';
import { useNavigate } from 'react-router-dom';

const Settings = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background-light dark:bg-background-dark">
      <header className="sticky top-0 z-10 bg-white/80 dark:bg-slate-900/80 backdrop-blur-lg border-b border-gray-100 dark:border-gray-800">
        <div className="flex items-center justify-between p-4 h-14">
          <button onClick={() => navigate(-1)} className="p-2 -ml-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 text-text-primary-light dark:text-text-primary-dark">
            <span className="material-symbols-outlined">arrow_back_ios_new</span>
          </button>
          <h1 className="text-lg font-bold text-text-primary-light dark:text-text-primary-dark">设置</h1>
          <div className="w-8"></div>
        </div>
      </header>

      <main className="p-4 space-y-4">
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm overflow-hidden border border-gray-100 dark:border-gray-700">
          <SettingItem label="账号与安全" subtitle="保护账号安全" />
          <SettingItem label="隐私设置" border={false} />
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm overflow-hidden border border-gray-100 dark:border-gray-700">
           <SettingItem label="通知设置" border={false} />
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm overflow-hidden border border-gray-100 dark:border-gray-700">
          <SettingItem label="帮助与反馈" />
          <SettingItem label="用户协议" />
          <SettingItem label="隐私政策" />
          <SettingItem label="关于我们" />
          <div className="flex items-center justify-between p-4 hover:bg-gray-50 dark:hover:bg-gray-700/50 cursor-pointer">
            <span className="font-medium text-text-primary-light dark:text-text-primary-dark">清除缓存</span>
            <div className="flex items-center space-x-2 text-gray-500">
              <span className="text-sm">128MB</span>
              <span className="material-symbols-outlined text-lg">chevron_right</span>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm overflow-hidden border border-gray-100 dark:border-gray-700">
          <button className="w-full flex items-center justify-center p-4 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors font-medium">
            退出登录
          </button>
        </div>
      </main>
    </div>
  );
};

const SettingItem = ({ label, subtitle, border = true }: any) => (
  <div className={`flex items-center justify-between p-4 hover:bg-gray-50 dark:hover:bg-gray-700/50 cursor-pointer transition-colors ${border ? 'border-b border-gray-100 dark:border-gray-700' : ''}`}>
    <span className="font-medium text-gray-900 dark:text-white">{label}</span>
    <div className="flex items-center space-x-2 text-gray-500 dark:text-gray-400">
      {subtitle && <span className="text-sm">{subtitle}</span>}
      <span className="material-symbols-outlined text-lg">chevron_right</span>
    </div>
  </div>
);

export default Settings;
