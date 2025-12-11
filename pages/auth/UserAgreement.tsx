
import React from 'react';
import { useNavigate } from 'react-router-dom';

const UserAgreement = () => {
  const navigate = useNavigate();

  return (
    <div className="relative flex h-full min-h-screen w-full flex-col bg-background-light dark:bg-background-dark group/design-root overflow-x-hidden">
        <div className="absolute inset-0 z-0 h-full w-full">
            <div className="absolute bottom-0 left-[-20%] top-[-10%] h-[500px] w-[500px] rounded-full bg-gradient-to-br from-[#FF8C42]/50 to-[#A569BD]/50 blur-3xl dark:from-[#FF8C42]/30 dark:to-[#A569BD]/30"></div>
            <div className="absolute bottom-[-15%] right-[-20%] top-[30%] h-[600px] w-[600px] rounded-full bg-gradient-to-tr from-[#A569BD]/40 to-[#FF8C42]/40 blur-3xl dark:from-[#A569BD]/20 dark:to-[#FF8C42]/20"></div>
        </div>

        <div className="relative z-10 flex flex-1 flex-col">
             <header className="fixed top-0 left-0 right-0 z-20 flex items-center justify-between px-4 pt-12 pb-4 backdrop-blur-md bg-background-light/50 dark:bg-background-dark/50">
                <button onClick={() => navigate(-1)} className="flex h-10 w-10 items-center justify-center rounded-full bg-white/60 dark:bg-white/10">
                    <span className="material-symbols-outlined text-[#111718] dark:text-white">arrow_back_ios_new</span>
                </button>
                <h1 className="flex-1 text-center text-lg font-bold text-[#111718] dark:text-white pr-10">用户协议</h1>
            </header>

            <main className="flex-1 overflow-y-auto px-6 pt-28 pb-8">
                <div className="prose prose-sm max-w-none text-[#111718] dark:text-gray-300 prose-headings:font-bold prose-headings:text-[#111718] dark:prose-headings:text-white prose-p:leading-relaxed prose-strong:text-[#111718] dark:prose-strong:text-white">
                    <h2>1. 总则</h2>
                    <p>欢迎您使用知行迹APP！我们深知个人信息对您的重要性，并会尽全力保护您的个人信息安全可靠。我们致力于维持您对我们的信任，恪守以下原则，保护您的个人信息：权责一致原则、目的明确原则、选择同意原则、最少够用原则、确保安全原则、主体参与原则、公开透明原则等。同时，我们承诺，我们将按业界成熟的安全标准，采取相应的安全保护措施来保护您的个人信息。</p>

                    <h2>2. 服务说明</h2>
                    <p>知行迹APP为您提供寻找活动伙伴的服务。您可以在此发布或参与各种线上线下活动，寻找志同道合的“搭子”。所有用户在使用服务前，必须仔细阅读并同意本协议的全部条款。用户的行为将被视为对本协议全部内容的无异议同意。</p>
                    
                    <h3>2.1 账号注册</h3>
                    <p>您需要通过手机号或其他第三方平台授权的方式注册账号。您承诺所提供的注册资料真实、准确、完整、合法有效，并对因注册信息不实而引起的所有责任承担全部责任。</p>

                    <h3>2.2 使用规范</h3>
                    <p>在使用本服务过程中，您承诺遵守以下约定：</p>
                    <ul>
                        <li>不得利用本服务从事任何违法违规行为。</li>
                        <li>不得发布任何虚假、骚扰性、侮辱性、恐吓性、庸俗淫秽或其他任何非法的信息资料。</li>
                        <li>尊重他人隐私，不得侵害他人的合法权益。</li>
                        <li>遵守所有与网络服务有关的网络协议、规定和程序。</li>
                    </ul>

                    <h2>3. 隐私保护</h2>
                    <p>保护用户隐私是知行迹的一项基本政策。我们将按照《隐私政策》收集、使用、储存和分享您的个人信息。本协议对个人信息保护规定的内容与上述《隐私政策》相冲突的，及本协议对个人信息保护相关内容未作明确规定的，均应以《隐私政策》的内容为准。</p>
                    
                     <h2>4. 免责声明</h2>
                     <p>用户明确同意其使用知行迹网络服务所存在的风险将完全由其自己承担；因其使用知行迹网络服务而产生的一切后果也由其自己承担，知行迹对用户不承担任何责任。对于因不可抗力或知行迹不能控制的原因造成的网络服务中断或其它缺陷，知行迹不承担任何责任，但将尽力减少因此而给用户造成的损失和影响。</p>

                    <h2>5. 协议修改</h2>
                    <p>我们有权随时修改本协议的任何条款，一旦本协议的内容发生变动，我们将会通过适当方式向您提示修改内容。如果您不同意我们对本协议相关条款所做的修改，您有权停止使用网络服务。</p>

                     <h2>6. 联系我们</h2>
                    <p>如果您对本协议有任何疑问、意见或建议，可通过以下方式与我们联系：<br/>电子邮件: support@zhixingji.app</p>

                     <p className="text-right text-xs text-gray-500 dark:text-gray-400">最后更新日期：2024年5月20日</p>
                </div>
            </main>
        </div>
    </div>
  );
};

export default UserAgreement;
