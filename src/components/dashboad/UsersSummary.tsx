import LinePurple from "@/icons/line-purple";
import { CustomSelect } from "../common/Input/CustomSelect";
import LineGreen from "@/icons/line-green";
import LineYellow from "@/icons/line-yellow";
import LineBlue from "@/icons/line-blue";
import UsersCard from "./UsersSummaryCard";

export default function UsersSummary({
  Value = "10,000",
  Percentage = "+3.4%",
  isSuccess = true,
}) {
  const percentageBg = isSuccess
    ? "bg-[var(--Color-Surface-Surface-Success,rgba(40,199,162,0.20))]"
    : "bg-[var(--Color-Surface-Surface-Info,rgba(255,108,80,0.20))]";

  const percentageText = isSuccess
    ? "text-[var(--Color-Text-Text-Success,#30D5C8)]"
    : "text-[var(--Color-Text-Text-Info,rgba(255,108,80,0.90))]";

  return (
    <div className="flex flex-col p-[23.403px] gap-[30.09px] rounded-[13.373px] bg-[color:var(--tokens-color-surface-surface-neutral)]">
      {/* Total Users, Value, Percentage Flex Container */}
      <div className="flex flex-col justify-center items-start gap-[8.358px]">
        {/* Total Users + Last 7 days Container */}
        <div className="flex w-full justify-between items-start">
          <p className="text-[var(--Color-Text-Text-Seconary,#1F1740)] font-['Poppins'] text-[14px] font-normal leading-[15.045px] tracking-[-0.418px]">
            Total Users
          </p>
          <p className="self-start">
            <CustomSelect
              options={[{ value: "last7days", label: "Last 7 days" }]}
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
              text-[var(--Color-Text-Text-Seconary,#1F1740)]
            "
          >
            {Value}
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

      <div className="flex overflow-x-hidden  gap-4">
        <div className="flex gap-3">
          <LinePurple className=" flex-shrink-0 rotate-90" />
        </div>
        <div className="flex gap-3">
          <LineGreen className=" flex-shrink-0 rotate-90" />
        </div>
        <div className="flex gap-3">
          <LineYellow className=" flex-shrink-0 rotate-90" />
        </div>
        <div className="flex gap-3">
          <LineBlue className=" flex-shrink-0 rotate-90" />
        </div>
      </div>

      {/* Users Card */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-[10.87px]">
        <UsersCard
          Title="New Upcoming Users"
          Value="1,1K"
          Percentage="+3.4%"
          BulletColor="Purple"
        />
        <UsersCard
          Title="Active Users"
          Value="2,3K"
          Percentage="+11.4%"
          BulletColor="Green"
        />
        <UsersCard
          Title="Inactive Users"
          Value="1,1K"
          Percentage="+3.4%"
          BulletColor="Yellow"
        />
        <UsersCard
          Title="Abusive Users"
          Value="1,6K"
          Percentage="+7.0%"
          BulletColor="Black"
        />
      </div>
    </div>
  );
}
