
import React from 'react';
import { useNavigate } from 'react-router-dom';

const PrivacyPolicy = () => {
  const navigate = useNavigate();

  return (
    <div className="relative flex h-screen min-h-screen w-full flex-col bg-background-light dark:bg-background-dark group/design-root overflow-hidden">
        <div className="absolute inset-0 z-0 h-full w-full">
             <div className="absolute bottom-0 left-[-20%] top-[-10%] h-[500px] w-[500px] rounded-full bg-gradient-to-br from-[#FF8C42]/50 to-[#A569BD]/50 blur-3xl dark:from-[#FF8C42]/30 dark:to-[#A569BD]/30"></div>
            <div className="absolute bottom-[-15%] right-[-20%] top-[30%] h-[600px] w-[600px] rounded-full bg-gradient-to-tr from-[#A569BD]/40 to-[#FF8C42]/40 blur-3xl dark:from-[#A569BD]/20 dark:to-[#FF8C42]/20"></div>
        </div>

        <div className="relative z-10 flex h-full flex-col">
            <header className="sticky top-0 z-20 flex w-full items-center justify-between bg-white/20 px-4 py-3 backdrop-blur-lg dark:bg-black/20">
                <button onClick={() => navigate(-1)} className="flex h-10 w-10 items-center justify-center rounded-full text-[#111718] dark:text-white">
                     <span className="material-symbols-outlined">arrow_back_ios_new</span>
                </button>
                <h1 className="text-lg font-bold text-[#111718] dark:text-white">隐私政策</h1>
                <div className="h-10 w-10"></div>
            </header>

            <main className="flex-1 overflow-y-auto px-6 pb-12 pt-6 text-[#111718] dark:text-gray-200">
                 <div className="space-y-6 text-sm leading-relaxed">
                    <section className="space-y-2">
                        <h2 className="text-lg font-bold">引言</h2>
                        <p>欢迎您使用知行迹APP（以下简称“本应用”）。我们深知个人信息对您的重要性，并会尽全力保护您的个人信息安全可靠。我们致力于维持您对我们的信任，恪守以下原则，保护您的个人信息：权责一致原则、目的明确原则、选择同意原则、最少够用原则、确保安全原则、主体参与原则、公开透明原则等。</p>
                    </section>
                    
                    <section className="space-y-2">
                        <h2 className="text-lg font-bold">一、我们如何收集和使用您的个人信息</h2>
                        <p>个人信息是指以电子或者其他方式记录的能够单独或者与其他信息结合识别特定自然人身份或者反映特定自然人活动情况的各种信息。</p>
                        <p>1. 帮助您完成注册：为便于我们为您提供服务，您需要提供基本注册信息，例如手机号码、电子邮箱地址等，并创建您的用户名和密码。</p>
                        <p>2. 向您提供商品或服务：我们可能会收集和使用您在服务过程中提供或产生的个人信息，包括您的姓名、性别、出生日期、身份证号码、个人生物识别信息、住址、通信通讯联系方式、通信记录和内容、账号密码、财产信息、征信信息、行踪轨迹、住宿信息、健康生理信息、交易信息等。</p>
                    </section>

                    <section className="space-y-2">
                        <h2 className="text-lg font-bold">二、我们如何使用 Cookie 和同类技术</h2>
                        <p>为确保网站正常运转，我们会在您的计算机或移动设备上存储名为 Cookie 的小数据文件。Cookie 通常包含标识符、站点名称以及一些号码和字符。借助于 Cookie，我们能够存储您的偏好等数据。</p>
                    </section>

                     <section className="space-y-2">
                        <h2 className="text-lg font-bold">三、我们如何共享、转让、公开披露您的个人信息</h2>
                        <p>（一）共享</p>
                        <p>我们不会与本公司以外的任何公司、组织和个人分享您的个人信息，但以下情况除外：</p>
                        <p>1. 在获取明确同意的情况下共享：获得您的明确同意后，我们会与其他方共享您的个人信息。</p>
                        <p>2. 我们可能会根据法律法规规定，或按政府主管部门的强制性要求，对外共享您的个人信息。</p>
                         <p>（二）转让</p>
                        <p>我们不会将您的个人信息转让给任何公司、组织和个人，但以下情况除外：</p>
                        <p>1. 在获取明确同意的情况下转让。</p>
                        <p>2. 在涉及合并、收购或破产清算时，如涉及到个人信息转让，我们会在要求新的持有您个人信息的公司、组织继续受此隐私政策的约束，否则我们将要求该公司、组织重新向您征求授权同意。</p>
                    </section>

                     <section className="space-y-2">
                        <h2 className="text-lg font-bold">四、我们如何保护您的个人信息</h2>
                        <p>我们已使用符合业界标准的安全防护措施保护您提供的个人信息，防止数据遭到未经授权访问、公开披露、使用、修改、损坏或丢失。</p>
                    </section>

                     <section className="space-y-2">
                        <h2 className="text-lg font-bold">五、本政策如何更新</h2>
                        <p>我们的隐私政策可能变更。未经您明确同意，我们不会削减您按照本隐私政策所应享有的权利。我们会在本页面上发布对本政策所做的任何变更。</p>
                        <p className="pt-4 text-xs text-gray-500 dark:text-gray-400">最后更新日期：2024年5月20日</p>
                    </section>
                 </div>
            </main>
        </div>
    </div>
  );
};

export default PrivacyPolicy;
