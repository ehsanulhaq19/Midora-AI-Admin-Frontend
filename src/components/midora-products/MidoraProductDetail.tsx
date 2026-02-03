import BulletCircleBlack from "@/icons/bullet-circle-black";
import Image from "next/image";
import CustomButton from "../common/Button/CustomButton";

export default function MidoraProductDetail({
  product,
}: {
  product: { name: string; description: string; image: string; active: true };
}) {
  const status = product?.active ? "Active" : "Inactive";

  // Determine color classes
  let colorClass = "";
  let bulletColor = "";
  if (status === "Active") {
    colorClass =
      "text-[var(--Color-Text-Text-Success,#30D5C8)] bg-[var(--Color-Surface-Surface-Success)]";
    bulletColor = "#30D5C8";
  } else if (status === "Inactive") {
    colorClass =
      "text-[var(--Color-Text-Text-Warning,#f40)] bg-[var(--Color-Surface-Surface-Error)]";
    bulletColor = "#f40";
  } else {
    colorClass =
      "text-[var(--Color-Text-Text-Info)] bg-[var(--Color-Surface-Surface-Info)]";
    bulletColor = "rgba(255,108,80,0.9)";
  }

  return (
    <div className="flex flex-col sm:flex-row w-full items-center justify-between gap-5 pt-10 lg:pt-0">
      <div className="flex items-center justify-center gap-3">
        <Image
          src={product.image}
          alt={product.name}
          width={100}
          height={100}
          className="object-cover rounded-2xl"
        />

        <div className="flex flex-col sm:flex-row gap-4">
          <span
            className="
  text-[color:var(--Color-Text-Text-Seconary,#1F1740)]
  dark:text-[var(--Color-Text-Text-Neutral,#FFF)]
  font-[Poppins]
  text-[24px]
  font-normal
  leading-[24px]
  tracking-[-1.2px]
"
          >
            {product.name}
          </span>
          <div
            className={`${colorClass} w-fit flex items-center justify-center pt-[6px] pb-[6px] pr-[10px] pl-[10px] gap-[10px] rounded-2xl`}
          >
            <BulletCircleBlack className="w-[6px] h-[6px]" fill={bulletColor} />
            <span className="text-inherit text-[15px] font-medium leading-[20px] font-['Public_Sans']">
              {status}
            </span>
          </div>
        </div>
      </div>

      {/* Buttons */}
      <div className="flex items-center gap-5">
        <CustomButton variant="secondary">Active</CustomButton>
        <CustomButton variant="third">In-Active</CustomButton>
      </div>
    </div>
  );
}
