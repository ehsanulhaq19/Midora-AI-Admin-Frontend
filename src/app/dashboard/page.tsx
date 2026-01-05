import DetailCard from "@/components/dashboad/DetailCard";
import Subscriptions from "@/components/dashboad/Subscriptions";
import UsersFromDifferentAreas from "@/components/dashboad/UsersFromDifferentAreas";
import UsersSummary from "@/components/dashboad/UsersSummary";
import { AdminLayout } from "@/components/layout";
import HeadingButton from "@/components/ui/heading_button";

export default function Dashboard() {
  return (
    <AdminLayout>
      {/* Your page content here */}
      <div className="mb-[36px]">
        <HeadingButton />
      </div>

      {/* Key Metrics */}
      <p
        className="
        mb-[24px]
    w-full
    [font-family:'Poppins',Helvetica]
    text-[20px]
    font-semibold
    leading-[20px]
    tracking-[-1px]
  "
      >
        Key Metrics
      </p>

      {/* Detail Cards */}
      <div className="flex  flex-wrap items-start gap-6 mb-6 ">
        <DetailCard Title="Total Users" Value="10,000" Percentage="+5%" />
        <DetailCard
          Title="Active Users"
          Value="12,000"
          Percentage="+5%"
          isSuccess={false}
        />
        <DetailCard
          Title="Total Queries"
          Value="11,000"
          Percentage="+5%"
          isSuccess={false}
        />
        <DetailCard Title="Subscriptions" Value="18,000" Percentage="+5%" />
      </div>

      {/* Grid for Last Three Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* First Grid Data  */}
        <div className="flex flex-col gap-5">
          <UsersSummary />
          <Subscriptions />
        </div>
        <UsersFromDifferentAreas />
      </div>
    </AdminLayout>
  );
}
