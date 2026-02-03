"use client";
import MidoraProductDetail from "@/components/midora-products/MidoraProductDetail";
import HeadingButton from "@/components/ui/heading_button";
import { useTranslation } from "@/hooks/use-language";
import { useTheme } from "@/hooks/use-theme";
import Image from "next/image";
import { useState } from "react";

export const midoraProducts = [
  {
    id: 1,
    name: "AI Detector",
    description: "Detect AI-Generated Content with our tool and best value.",
    image: "/admin/img/aiDetector.jpg",
    active: true,
  },
  {
    id: 2,
    name: "Plagiarism",
    description: "Detect AI-Generated Content with our tool and best value.",
    image: "/admin/img/plagiarism.png",
    active: true,
  },
  {
    id: 3,
    name: "Humanizer AI",
    description: "Detect AI-Generated Content with our tool and best value.",
    image: "/admin/img/humanizarAi.png",
    active: true,
  },
  {
    id: 4,
    name: "Stock Price Alert",
    description: "Detect AI-Generated Content with our tool and best value.",
    image: "/admin/img/stockPriceAlert.png",
    active: true,
  },
  {
    id: 5,
    name: "EFT Explorer",
    description: "Detect AI-Generated Content with our tool and best value.",
    image: "/admin/img/eftExplorer.png",
    active: true,
  },
  {
    id: 6,
    name: "Daily Market Cap",
    description: "Detect AI-Generated Content with our tool and best value.",
    image: "/admin/img/dailyMarketCap.png",
    active: true,
  },
];

export default function MidoraProducts() {
  const { resolvedTheme } = useTheme();
  const isDark = resolvedTheme === "dark";
  const { t } = useTranslation();

  const [productSelected, setIsProductSelected] = useState<undefined | any>(
    undefined,
  );
  return (
    <>
      <div className="mb-9">
        <HeadingButton
          heading={t("midora.title")}
          showBackButton={!!productSelected}
          onBack={() => setIsProductSelected(undefined)}
        />
      </div>

      {!productSelected && (
        <div className="flex flex-col justify-center">
          <h2 className="text-[var(--Color-Text-Text-Brand)] text-center font-[Poppins] text-[36px] font-normal leading-[36px] mb-[56px] tracking-[-1.8px] dark:text-[var(--Color-Text-Text-Neutral,#FFF)]">
            Midora's Products
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-[repeat(2,minmax(0,360px))] justify-center gap-5">
            {midoraProducts.map((product) => (
              <div
                onClick={() => setIsProductSelected(product)}
                key={product.id}
                className="bg-[var(--Color-Surface-Surface-Tertiary,rgba(107,67,146,0.10))] rounded-[20px] p-5 flex items-center gap-4 cursor-pointer"
              >
                <Image
                  src={product.image}
                  alt={product.name}
                  width={100}
                  height={100}
                  className="object-cover rounded-2xl"
                />

                <div className="flex flex-col gap-2">
                  <h3 className="text-[color:var(--Color-Text-Text-Brand,#6B4392)] font-[Poppins] text-[20px] font-medium leading-[20px] tracking-[-1px] dark:text-[var(--Color-Text-Text-Neutral,#FFF)]">
                    {product.name}
                  </h3>
                  <p className="text-[color:var(--Color-Text-Text-Seconary,#1F1740)] font-[Poppins] text-[14px] font-normal leading-[19.6px] dark:text-[var(--Color-Text-Text-Neutral,#FFF)]">
                    {product.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {productSelected && <MidoraProductDetail product={productSelected} />}
    </>
  );
}
