"use client";

import { useRouter } from "next/navigation";
import CustomButton from "@/components/common/Button/CustomButton";
import CustomInput from "@/components/common/Input/CustomInput";
import { useTranslation } from "@/hooks/use-language";
import { useFormik } from "formik";
import * as Yup from "yup";
import { useForgotPassword } from "@/api/hooks/useAuth";
import { useTheme } from "@/hooks/use-theme";

export default function ForgotPassword() {
  const router = useRouter();
  const { t } = useTranslation();
  const { resolvedTheme } = useTheme();
  const isDark = resolvedTheme === "dark";

  const validationSchema = Yup.object().shape({
    email: Yup.string().email("Invalid email").required("Email is required"),
  });

  const forgotMutation = useForgotPassword();

  const formik = useFormik({
    initialValues: { email: "" },
    validationSchema,
    onSubmit: (values) => {
      forgotMutation.mutate(values, {
        onSuccess: () => {
          router.push(
            `/login/new-password?email=${encodeURIComponent(values.email)}`,
          );
        },
      });
    },
  });

  return (
    <div className="relative h-full w-full">
      {/* Background image with overlay */}
      <div className="absolute inset-0">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url(${isDark ? "/admin/img/dark-auth.jpg" : "/admin/img/background-auth.png"})`,
          }}
        />
        {/* Dark overlay with 50-60% opacity */}
        <div className="absolute inset-0 dark:bg-black/50" />
      </div>

      {/* Content */}
      <div className="relative h-screen grid place-items-center">
        <header className="absolute top-[37px] left-[44px] md:left-[44px] w-auto h-[60px]">
          <div className="max-w-7xl mx-auto">
            <div className="flex justify-center md:justify-start">
              <a
                href="/admin/login"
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

        <div className="flex flex-col items-center justify-center gap-[36px] w-full max-w-[408px] p-[24px] rounded-[24px]">
          <h2 className="app-text-secondary text-center font-[Poppins] text-[36px] font-light leading-[36px] tracking-[-1.8px] dark:text-[var(--Color-Text-Text-Neutral,#FFF)]">
            {t("signup.forgotPasswordTitle")}
          </h2>

          <form
            onSubmit={formik.handleSubmit}
            className="flex w-full flex-col gap-[20px] items-center"
          >
            <CustomInput
              fullWidth
              id="email"
              name="email"
              placeholder={t("signup.emailPlaceholder")}
              className="!bg-transparent border border-[rgba(31,23,64,0.30)] placeholder:text-[rgba(41,50,65,0.90)]"
              value={formik.values.email}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={
                formik.touched.email && formik.errors.email
                  ? String(formik.errors.email)
                  : undefined
              }
            />

            <CustomButton
              type="submit"
              fullWidth
              disabled={forgotMutation.isPending}
            >
              {t("signup.sendEmail")}
            </CustomButton>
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
    </div>
  );
}
