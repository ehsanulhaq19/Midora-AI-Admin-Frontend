import { ChevronDown } from "@/icons/chevron-down";
import SearchIcon from "@/icons/search-icon";

export default function HeadingButton({ heading = "Dashboard" }) {
  return (
    <div className="w-full flex items-center justify-between lg:static fixed top-0 left-0 right-0 z-50 bg-[color:var(--tokens-color-surface-surface-neutral)] px-4 py-3 lg:px-0 lg:py-0 lg:z-auto lg:bg-transparent">
      <h2 className="app-text-secondary ml-10 lg:ml-0 lg:mt-0 !font-[Poppins] !text-[24px] font-normal leading-[24px] tracking-[-1.2px]">
        {heading}
      </h2>
      <div className="flex items-center justify-center gap-2">
        <div className="flex items-center justify-center pt-2 pb-2 pl-5 pr-5">
          <SearchIcon width={18} height={18} />
        </div>

        <div className="flex items-center justify-center gap-2">
          <div className="flex items-center justify-center w-[48px] h-[48px] pt-[11px] pb-[13px] bg-[rgb(238,242,255)] rounded-[36px]">
            <p
              className="
      text-[#4F46E5]
      text-center
      font-['Plus_Jakarta_Sans']
      text-[18px]
      font-extrabold
      leading-[24px]
      tracking-[-0.144px]
    "
            >
              SL
            </p>
          </div>

          {/* Chevron Down */}
          <ChevronDown className="w-6 h-6" />
        </div>
      </div>
    </div>
  );
}
