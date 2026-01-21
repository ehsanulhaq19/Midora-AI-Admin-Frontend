import GreenLineSuccess from "@/icons/green-line-success";
import InfoLineSuccess from "@/icons/info-line-success";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import { useTheme } from "@/hooks/use-theme";

export default function DetailCard({
  Title = "Some Title",
  Value = "10,000",
  Percentage = "+5.32%",
  loading = false,
}: {
  Title?: string;
  Value?: string | React.ReactNode;
  Percentage?: string | React.ReactNode;
  loading?: boolean;
}) {
  // Determine success based on first character of Percentage
  const pctText = typeof Percentage === "string" ? Percentage : String(Percentage ?? "")
  const isSuccess = pctText.trim().startsWith("+");
  // Dynamic colors
  const titleColor = isSuccess
    ? "text-[var(--Color-Text-Text-Success,#30D5C8)]"
    : "text-[var(--Color-Text-Text-Info,rgba(255,108,80,0.90))]";

  const percentageBg = isSuccess
    ? "bg-[var(--Color-Surface-Surface-Success,rgba(40,199,162,0.20))]"
    : "bg-[var(--Color-Surface-Surface-Info,rgba(255,108,80,0.20))]";

  const percentageText = isSuccess
    ? "text-[var(--Color-Text-Text-Success,#30D5C8)]"
    : "text-[var(--Color-Text-Text-Info,rgba(255,108,80,0.90))]";

  const { resolvedTheme, mounted } = useTheme();
  const isDark = mounted ? resolvedTheme === "dark" : false;

  const skeletonBaseColor = isDark ? "#2C2C2C" : "#E0E0E0";
  const skeletonHighlightColor = isDark ? "#3A3A3A" : "#F5F5F5";

  return (
    <div
      className="
        flex
        p-6
        flex-col
        items-start
        gap-4
        flex-[1_0_0]
        rounded-[28px]
        bg-[color:var(--tokens-color-surface-surface-neutral)]
        border-[1.5px]
        border-[rgba(116,70,70,0.2)]
      "
    >
      {/* Title */}
      <p
        className={`
          overflow-hidden
          text-ellipsis
          text-[17px]
          font-['Poppins']
          font-medium
          leading-[24px]
          ${titleColor}
        `}
      >
        {Title}
      </p>

      {/* Value + Chart */}
      <div className="flex items-start self-stretch">
        {/* Value + Percentage */}
        <div className="flex flex-col items-start gap-1 flex-[1_0_0]">
          {/* Value stays the same color */}
          <p
            className="
              overflow-hidden
              text-ellipsis
              text-[34px]
              font-['Plus_Jakarta_Sans']
              font-bold
              leading-[40px]
              tracking-[-0.34px]
              text-[var(--Color-Text-Text-Secondary,#1F1740)]
            "
          >
            {loading ? (
              <Skeleton
                width={80}
                height={28}
                borderRadius={6}
                baseColor={skeletonBaseColor}
                highlightColor={skeletonHighlightColor}
              />
            ) : (
              Value
            )}
          </p>

          {/* Percentage badge */}
          <div
            className={`
              flex
              p-1
              items-center
              justify-center
              rounded-[16px]
              ${percentageBg}
            `}
          >
            <p
              className={`
                text-[13px]
                font-['Plus_Jakarta_Sans']
                font-semibold
                leading-[16px]
                ${percentageText}
              `}
            >
              {loading ? (
                <Skeleton
                  width={40}
                  height={18}
                  borderRadius={6}
                  baseColor={skeletonBaseColor}
                  highlightColor={skeletonHighlightColor}
                />
              ) : (
                Percentage
              )}
            </p>
          </div>
        </div>

        {/* Chart */}
        {isSuccess ? <GreenLineSuccess /> : <InfoLineSuccess />}
      </div>
    </div>
  );
}
