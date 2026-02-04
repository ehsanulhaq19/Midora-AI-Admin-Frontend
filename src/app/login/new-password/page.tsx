"use client";

import { useSearchParams } from "next/navigation";
import CustomButton from "@/components/common/Button/CustomButton";
import CustomInput from "@/components/common/Input/CustomInput";
import { useTranslation } from "@/hooks/use-language";
import { useFormik } from "formik";
import * as Yup from "yup";
import { useRouter } from "next/navigation";
import { useTheme } from "@/hooks/use-theme";
import { useResetPassword } from "@/api/hooks/useAuth";

export interface ResetPasswordRequest {
  email: string;
  otp_code: string;
  new_password: string;
}

export default function ResetPassword() {
  const { t } = useTranslation();
  const router = useRouter();
  const { resolvedTheme } = useTheme();
  const isDark = resolvedTheme === "dark";
  const searchParams = useSearchParams();
  const email = searchParams.get("email") || "";

  const resetPasswordMutation = useResetPassword(); // your API hook

  const formik = useFormik({
    initialValues: { otp: "", password: "", confirmPassword: "" },
    validationSchema: Yup.object({
      otp: Yup.string()
        .required("OTP is required")
        .matches(/^\d+$/, "OTP must be numeric"),
      password: Yup.string()
        .required("Password is required")
        .min(8, "Password must be at least 8 characters"),
      confirmPassword: Yup.string()
        .oneOf([Yup.ref("password")], "Passwords must match")
        .required("Confirm password is required"),
    }),
    onSubmit: async (values) => {
      try {
        const payload: ResetPasswordRequest = {
          email: email,
          otp_code: values.otp,
          new_password: values.password,
        };
        await resetPasswordMutation.mutateAsync(payload);
        router.push("/login");
      } catch (err) {
        console.error(err);
      }
    },
  });

  return (
    <div className="relative h-full w-full">
      {/* Background image with overlay */}
      <div className="absolute inset-0">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url(${
              isDark
                ? "/admin/img/dark-auth.jpg"
                : "/admin/img/background-auth.png"
            })`,
          }}
        />
        <div className="absolute inset-0 dark:bg-black/50" />
      </div>

      {/* Content */}
      <div className="relative h-screen grid place-items-center">
        <header className="absolute top-[37px] left-[44px] w-auto h-[60px]">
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
            {t("signup.setNewPasswordTitle")}
          </h2>

          <form
            onSubmit={formik.handleSubmit}
            className="flex w-full flex-col gap-[20px] items-center"
          >
            {/* OTP Field */}
            <CustomInput
              fullWidth
              type="text"
              id="otp"
              name="otp"
              placeholder={t("signup.otpPlaceholder") || "Enter OTP"}
              className="!bg-transparent border border-[rgba(31,23,64,0.30)] placeholder:text-[rgba(41,50,65,0.90)]"
              value={formik.values.otp}
              onChange={(e) => {
                // Only allow numbers
                const numericValue = e.target.value.replace(/\D/g, "");
                formik.setFieldValue("otp", numericValue);
              }}
              onBlur={formik.handleBlur}
              error={
                formik.touched.otp && formik.errors.otp
                  ? String(formik.errors.otp)
                  : undefined
              }
            />

            {/* New Password */}
            <CustomInput
              fullWidth
              type="password"
              id="password"
              name="password"
              placeholder={t("signup.passwordPlaceholder")}
              className="!bg-transparent border border-[rgba(31,23,64,0.30)] placeholder:text-[rgba(41,50,65,0.90)]"
              value={formik.values.password}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={
                formik.touched.password && formik.errors.password
                  ? String(formik.errors.password)
                  : undefined
              }
            />

            {/* Confirm Password */}
            <CustomInput
              fullWidth
              type="password"
              id="confirmPassword"
              name="confirmPassword"
              placeholder={t("signup.confirmPasswordPlaceholder")}
              className="!bg-transparent border border-[rgba(31,23,64,0.30)] placeholder:text-[rgba(41,50,65,0.90)]"
              value={formik.values.confirmPassword}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={
                formik.touched.confirmPassword && formik.errors.confirmPassword
                  ? String(formik.errors.confirmPassword)
                  : undefined
              }
            />

            <CustomButton
              type="submit"
              fullWidth
              disabled={formik.isSubmitting}
            >
              {t("signup.setPasswordButton")}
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
