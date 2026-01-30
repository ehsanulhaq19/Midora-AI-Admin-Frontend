// Responsive segmented bar replaces many SVG ticks
import { CustomSelect } from "../common/Input/CustomSelect";
import { useTranslation } from "@/hooks/use-language";
// removed individual line imports
import UsersCard from "./UsersSummaryCard";
import { UserMetrics } from "@/api/dashboard/types";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import { useTheme } from "@/hooks/use-theme";

type UsersSummaryProps = {
  userMetrics?: UserMetrics;
  activeUsers?: string;
  Value?: string;
  Percentage?: string;
  isSuccess?: boolean;
  loading?: boolean;
};

export default function UsersSummary({
  userMetrics,
  Value = "10,000",
  Percentage = "+3.4%",
  isSuccess = true,
  loading = false,
}: UsersSummaryProps) {
  const { t } = useTranslation();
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
    <div className="flex flex-col p-[23.403px] gap-[30.09px] rounded-[13.373px] bg-[color:var(--tokens-color-surface-surface-neutral)]">
      {/* Total Users, Value, Percentage Flex Container */}
      <div className="flex flex-col justify-center items-start gap-[8.358px]">
        {/* Total Users + Last 7 days Container */}
        <div className="flex w-full justify-between items-start">
          <p className="text-[var(--Color-Text-Text-Secondary,#1F1740)] dark:text-[var(--Color-Text-Text-Neutral)] font-['Poppins'] text-[14px] font-normal leading-[15.045px] tracking-[-0.418px]">
            {t("dashboard.totalUsers")}
          </p>
          <p className="self-start">
            <CustomSelect
            defaultValue={"last7days"}
              options={[
                { value: "last7days", label: t("dashboard.last7days") },
              ]}
            />
          </p>
        </div>

        {/* Value + Percentage */}
        <div className="flex items-center justify-center gap-[8.358px]">
          <p
            className="
              font-['Poppins']
              text-[34px]
              font-medium
              leading-[48.478px]
              tracking-[-1.672px]
              text-[var(--Color-Text-Text-Secondary,#1F1740)]
              dark:text-[var(--Color-Text-Text-Neutral,#FFF)]
            "
          >
            {loading ? (
              <Skeleton
                width={90}
                height={34}
                borderRadius={6}
                baseColor={skeletonBaseColor}
                highlightColor={skeletonHighlightColor}
              />
            ) : (
              String(userMetrics?.total_users ?? Value)
            )}
          </p>
          {/* Percentage badge */}
          <div
            className={`
              flex
              pt-[1.672px] pb-[1.672px] pr-[3.343px] pl-[3.343px]
              items-center
              justify-center
              rounded-[3.343px]
              ${percentageBg}
            `}
          >
            <p
              className={`
                text-[10.03px]
                font-medium
                leading-[13.373px]
                ${percentageText}
              `}
            >
              {Percentage}
            </p>
          </div>
        </div>
      </div>

      {/* Responsive segmented bar using repeating-linear-gradient per segment */}
      <div className="w-full">
        <div className="h-[5px] rounded-full overflow-hidden">
          <div className="flex w-full h-full gap-2 items-center">
            {[
              {
                color: "#6b59b5",
                w: 28,
              },
              { color: "var(--Color-Surface-Surface-Success)", w: 24 },
              { color: "var(--Color-Border-Border-Info)", w: 14 },
              { color: "#95A1FC", w: 34 },
            ].map((s, i) => (
              <div
                key={i}
                style={{ flex: s.w }}
                className="h-full rounded-sm"
                aria-hidden
                title={`segment-${i}`}
              >
                <div
                  className="h-full w-full rounded-sm"
                  style={{
                    backgroundImage: `repeating-linear-gradient(90deg, rgba(255,255,255,0.18) 0 6px, rgba(255,255,255,0) 6px 12px), linear-gradient(${s.color}, ${s.color})`,
                    backgroundSize: "auto",
                    backgroundRepeat: "repeat",
                  }}
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Users Card */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-[10.87px]">
        <UsersCard
          Title={t("dashboard.newUpcomingUsers")}
          Value={loading ? undefined : "1,1K"}
          Percentage={loading ? undefined : "+3.4%"}
          BulletColor="Purple"
          loading={loading}
        />
        <UsersCard
          Title={t("dashboard.activeUsers")}
          Value={
            loading ? undefined : String(userMetrics?.active_users ?? "1,6K")
          }
          Percentage={loading ? undefined : "+11.4%"}
          BulletColor="Green"
          loading={loading}
        />
        <UsersCard
          Title={t("dashboard.inactiveUsers")}
          Value={
            loading ? undefined : String(userMetrics?.inactive_users ?? "1,6K")
          }
          Percentage={loading ? undefined : "+3.4%"}
          BulletColor="Yellow"
          loading={loading}
        />
        <UsersCard
          Title={t("dashboard.verifiedUsers")}
          Value={
            loading ? undefined : String(userMetrics?.verified_users ?? "1,6K")
          }
          Percentage={loading ? undefined : "+7.0%"}
          BulletColor="Black"
          loading={loading}
        />
      </div>
    </div>
  );
}
