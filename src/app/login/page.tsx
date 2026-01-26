"use client";
import CustomButton from "@/components/common/Button/CustomButton";
import CustomInput from "@/components/common/Input/CustomInput";
import { GroupWrapper } from "@/components/login/group-wrapper";
import { useRouter } from "next/navigation";
import { useTranslation } from "@/hooks/use-language";
import { useFormik } from "formik";
import * as Yup from "yup";
import { useLogin } from "@/api/hooks/useAuth";
import { useEffect } from "react";
import { useTheme } from "@/hooks/use-theme";

export default function SignupPage() {
  const router = useRouter();
  const { t } = useTranslation();
  const loginMutation = useLogin();
  const { resolvedTheme } = useTheme();
  const isDark = resolvedTheme === "dark";

  const validationSchema = Yup.object().shape({
    username: Yup.string()
      .email("Please enter a valid email")
      .required("Email is required"),
    password: Yup.string()
      .required("Password is required")
      .min(8, "Password must be at least 8 characters"),
  });

  const formik = useFormik({
    initialValues: { username: "", password: "" },
    validationSchema,
    onSubmit: async (values) => {
      loginMutation.mutate({
        email: values.username,
        password: values.password,
      });
    },
  });

  // Redirect to dashboard if already authenticated
  useEffect(() => {
    // This will be handled by the login mutation's onSuccess callback
  }, []);

  const handleForgotPasswordClick = () => {
    router.push("/login/forgot-password");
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
                className="block dark:hidden w-full aspect-[5.19] object-cover"
                alt="Midora AI Logo"
                src="/admin/img/logo.png"
              />

              <img
                className="hidden dark:block w-full object-cover"
                alt="Midora AI Logo"
                src="/admin/img/dark-logo-text.png"
              />
            </a>
          </div>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 xl:gap-16 items-center justify-center">
        <div className="flex items-center justify-center">
          <div className="flex flex-col items-center justify-center gap-[36px] w-full max-w-[408px]">
            <h2 className="app-text-secondary mt-4 md:mt-32 lg:mt-0 text-center font-[Poppins] text-[36px] font-light leading-[36px] tracking-[-1.8px]">
              {t("signup.loginTitle")}
            </h2>

            <form
              onSubmit={formik.handleSubmit}
              className="flex w-full p-[24px] flex-col gap-4 items-center rounded-[24px] bg-white dark:bg-[color:var(--tokens-color-surface-surface-neutral)] shadow-[ -6px_4px_33.2px_0_rgba(77,48,113,0.10) ]"
            >
              <CustomInput
                fullWidth
                id="username"
                name="username"
                placeholder={t("signup.usernamePlaceholder")}
                value={formik.values.username}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={
                  formik.touched.username && formik.errors.username
                    ? String(formik.errors.username)
                    : undefined
                }
              />

              <CustomInput
                fullWidth
                id="password"
                name="password"
                type="password"
                placeholder={t("signup.passwordPlaceholder")}
                value={formik.values.password}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={
                  formik.touched.password && formik.errors.password
                    ? String(formik.errors.password)
                    : undefined
                }
              />

              <CustomButton
                fullWidth
                type="submit"
                isLoading={loginMutation.isPending}
                disabled={loginMutation.isPending || formik.isSubmitting}
              >
                {t("signup.loginButton")}
              </CustomButton>

              <div className="self-end">
                <CustomButton
                  isAnchorTag
                  className="cursor-pointer"
                  onClick={handleForgotPasswordClick}
                >
                  {t("signup.forgotPassword")}
                </CustomButton>
              </div>
            </form>

            <p className="mt-[4px] text-center text-[#A1A1A1] dark:text-[color:var(--tokens-color-text-text-neutral)] font-SF-Pro text-[14px] font-normal leading-normal">
              {t("signup.byContinuing")}&nbsp;
              <span>our </span>
              <span className="text-[#2C1D3D] dark:text-[color:var(--tokens-color-text-text-neutral)] underline font-SF-Pro text-[14px] font-normal leading-normal">
                {t("signup.privacyPolicy")}
              </span>
            </p>
          </div>
        </div>

        <div className="flex justify-center lg:justify-end px-4 py-6 sm:px-6 lg:px-8 h-full">
          <GroupWrapper />
        </div>
      </div>
    </div>
  );
}
