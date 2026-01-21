"use client";
import { useRouter } from "next/navigation";
import CustomButton from "@/components/common/Button/CustomButton";
import CustomInput from "@/components/common/Input/CustomInput";
import { useTranslation } from "@/hooks/use-language";
import { useFormik } from "formik";
import * as Yup from "yup";
import { useForgotPassword } from "@/api/hooks/useAuth";

export default function forgotPassword() {
  const router = useRouter();
  const { t } = useTranslation();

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
          router.push("/login/new-password");
        },
      });
    },
  });

  return (
    <div
      className="relative h-full w-auto bg-cover bg-center"
      style={{
        backgroundImage: "url(/img/background-auth.png)",
        backgroundColor: "rgba(255, 255, 255, 0.70)",
        backdropFilter: "blur(10px)",
        // opacity: 0.7,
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
            </a>
          </div>
        </div>
      </header>

      <div className="grid grid-cols-1 items-center justify-center h-screen">
        <div className="flex items-center justify-center">
          <div className="flex flex-col items-center justify-center gap-[36px] w-full max-w-[408px]">
            <h2 className="app-text-secondary lg:mt-0 text-center font-[Poppins] text-[36px] font-light leading-[36px] tracking-[-1.8px]">
              {t("signup.forgotPasswordTitle")}
            </h2>

            <form
              onSubmit={formik.handleSubmit}
              className="flex w-full p-[24px] flex-col gap-[20px] items-center rounded-[24px]"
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
