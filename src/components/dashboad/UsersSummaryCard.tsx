import BulletCircleBlack from "@/icons/bullet-circle-black";
import BulletCircleGreen from "@/icons/bullet-circle-green";
import BulletCircleYellow from "@/icons/bullet-cirlce-yellow";
import BulletCirclePurple from "@/icons/bullet-circle";

import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

type UsersCardProps = {
  BulletColor?: string;
  Title?: string;
  Value?: string;
  Percentage?: string;
  loading?: boolean;
};

export default function UsersCard({
  BulletColor = "Black",
  Title = "New Upcoming Users",
  Value = "1,1K",
  Percentage = "+3.4%",
  loading = false,
}: UsersCardProps) {
  const pctText = Percentage ?? "";
  const isSuccess = String(pctText).trim().startsWith("+");

  const percentageBg = isSuccess
    ? "bg-[var(--Color-Surface-Surface-Success,rgba(40,199,162,0.20))]"
    : "bg-[var(--Color-Surface-Surface-Info,rgba(255,108,80,0.20))]";

  const percentageText = isSuccess
    ? "text-[var(--Color-Text-Text-Success,#30D5C8)]"
    : "text-[var(--Color-Text-Text-Info,rgba(255,108,80,0.90))]";

  const BulletSVG = (() => {
    switch ((BulletColor || "").toLowerCase()) {
      case "green":
        return BulletCircleGreen;
      case "yellow":
        return BulletCircleYellow;
      case "purple":
        return BulletCirclePurple;
      case "black":
      default:
        return BulletCircleBlack;
    }
  })();

  return (
    <div className="flex flex-col justify-center items-start p-[10.03px_149.613px_10.03px_10.03px] gap-[7.522px] rounded-[6.687px] border-[0.836px] border-[var(--Color-Surface-Surface-Primary,#FFF)] bg-[var(--Color-Surface-Surface-Primary,#FFF)]">
      <div className="flex items-center gap-[7.522px]">
        <BulletSVG />
        <p className="text-[var(--Color-Text-Text-Seconary,#1F1740)] font-['Poppins'] text-[11.504px] font-normal leading-[15.045px] tracking-[-0.418px] whitespace-nowrap">
          {Title}
        </p>
      </div>

      {/* Value + Percentage */}
      <div className="flex items-center justify-center gap-[8.358px] font-Inter">
        <p className="text-[20.06px] font-Inter font-medium leading-[23.403px] tracking-[-0.836px] text-[var(--Color-Text-Text-Seconary,#1F1740)]">
          {loading ? <Skeleton width={64} height={20} borderRadius={6} /> : Value}
        </p>
        {/* Percentage badge */}
        <div className={`flex pt-[1.672px] pb-[1.672px] pr-[3.343px] pl-[3.343px] items-center justify-center rounded-[3.343px] ${percentageBg}`}>
          <p className={`text-[10.03px] font-medium leading-[13.373px] ${percentageText}`}>
            {loading ? <Skeleton width={36} height={14} borderRadius={6} /> : Percentage}
          </p>
        </div>
      </div>
    </div>
  );
}
