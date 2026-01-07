"use client";

import CustomButton from "@/components/common/Button/CustomButton";
import CustomInput from "@/components/common/Input/CustomInput";
import { useTranslation } from "@/hooks/use-language";
import { useFormik } from "formik";
import * as Yup from "yup";
import { useRouter } from "next/navigation";

export default function resetPassword() {
  const { t } = useTranslation();
  const router = useRouter();

  const formik = useFormik({
    initialValues: { password: "", confirmPassword: "" },
    validationSchema: Yup.object({
      password: Yup.string()
        .required("Password is required")
        .min(8, "Password must be at least 8 characters"),
      confirmPassword: Yup.string()
        .oneOf([Yup.ref("password")], "Passwords must match")
        .required("Confirm password is required"),
    }),
    onSubmit: (values) => {
      // TODO: call API to set the new password
      router.push("/login");
    },
  });

  return (
    <div
      className="relative h-full w-auto bg-cover bg-center"
      style={{
        backgroundImage: "url(/img/background-auth.png)",
        backgroundColor: "rgba(255, 255, 255, 0.70)",
        backdropFilter: "blur(10px)",
      }}
    >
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

      <div className="grid grid-cols-1 items-center justify-center h-screen">
        <div className="flex items-center justify-center">
          <div className="flex flex-col items-center justify-center gap-[36px] w-full max-w-[408px]">
            <h2 className="app-text-secondary lg:mt-0 text-center font-[Poppins] text-[36px] font-light leading-[36px] tracking-[-1.8px]">
              {t("signup.setNewPasswordTitle")}
            </h2>

            <form
              onSubmit={formik.handleSubmit}
              className="flex w-full p-[24px] flex-col gap-[20px] items-center rounded-[24px]"
            >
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
                  formik.touched.confirmPassword &&
                  formik.errors.confirmPassword
                    ? String(formik.errors.confirmPassword)
                    : undefined
                }
              />

              <CustomButton
                fullWidth
                type="submit"
                disabled={formik.isSubmitting}
              >
                {t("signup.setPasswordButton")}
              </CustomButton>
            </form>

            <p className="mt-[4px] text-center text-[#A1A1A1] font-SF-Pro text-[14px] font-normal leading-normal">
              By continuing, you acknowledge&nbsp;
              <span>our </span>
              <span className="text-[#2C1D3D] underline font-SF-Pro text-[14px] font-normal leading-normal">
                Privacy Policy
              </span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
