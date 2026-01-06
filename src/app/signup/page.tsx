"use client";
import CustomButton from "@/components/common/Button/CustomButton";
import CustomInput from "@/components/common/Input/CustomInput";
import { GroupWrapper } from "@/components/signup/group-wrapper";
import { useRouter } from "next/navigation";
import { useTranslation } from '@/hooks/use-language'

export default function SignupPage() {
  const router = useRouter();
  const { t } = useTranslation()

  const handleForgotPasswordClick = () => {
    router.push("/signup/forgot-password");
  };

  const handleLoginClick = () => {
    router.push("/dashboard");
  };

  return (
    <div className="relative h-full w-auto bg-[color:var(--tokens-color-surface-surface-primary)]">
      <header className="relative top-[37px] left-[-2px] md:left-[44px] w-auto md:absolute h-[60px]">
        <div className="max-w-7xl mx-auto ml-0">
          <div className="flex justify-center">
            <a
              href="/"
              className="flex flex-col w-[120px] sm:w-[140px] lg:w-[154px] items-start gap-2.5 cursor-pointer hover:opacity-80 transition-opacity duration-200"
            >
              <img
                className="relative self-stretch w-full aspect-[5.19] object-cover"
                alt="Midora AI Logo"
                src="/img/logo.png"
              />
              {/* <img
              className="relative self-stretch w-full hidden dark:block"
              alt="Midora AI Logo"
              src="/img/dark-logo-text.png"
            /> */}
            </a>
          </div>
        </div>
      </header>

      {/* Log In and bar Section */}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 xl:gap-16 items-center justify-center">
        <div className="flex items-center justify-center">
          <div className="flex flex-col items-center justify-center gap-[36px] w-full max-w-[408px]">
            <h2 className="app-text-secondary mt-4 md:mt-32 lg:mt-0 text-center font-[Poppins] text-[36px] font-light leading-[36px] tracking-[-1.8px]">
              {t('signup.loginTitle')}
            </h2>

            <div
              className="flex w-full p-[24px] flex-col gap-4 items-center 
        rounded-[24px] bg-white 
        shadow-[ -6px_4px_33.2px_0_rgba(77,48,113,0.10) ]"
            >
              <CustomInput fullWidth placeholder={t('signup.usernamePlaceholder')} />
              <CustomInput fullWidth type="password" placeholder={t('signup.passwordPlaceholder')} />
              <CustomButton fullWidth onClick={handleLoginClick}>
                {t('signup.loginButton')}
              </CustomButton>
              <div className="self-end">
                <CustomButton
                  isAnchorTag
                  className="cursor-pointer"
                  onClick={handleForgotPasswordClick}
                >
                  {t('signup.forgotPassword')}
                </CustomButton>
              </div>
            </div>

            <p className="mt-[4px] text-center text-[#A1A1A1] font-SF-Pro text-[14px] font-normal leading-normal">
              {t('signup.byContinuing')}&nbsp;
              <span>our </span>
              <span className="text-[#2C1D3D] underline font-SF-Pro text-[14px] font-normal leading-normal">
                {t('signup.privacyPolicy')}
              </span>
            </p>
          </div>
        </div>

        {/* Sales Funnel Chart */}
        <div className="flex justify-center lg:justify-end px-4 py-6 sm:px-6 lg:px-8 h-full">
          <GroupWrapper />
        </div>
      </div>
    </div>
  );
}
