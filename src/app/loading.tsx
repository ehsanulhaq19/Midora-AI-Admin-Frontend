import MidoraIcon from "@/icons/midora-icon";

export default function Loading() {
  const heading = "Loading";

  return (
    <div className="min-h-screen flex items-center justify-center app-bg-primary">
      <div className="flex flex-col items-center justify-center gap-6">
        <div className="rounded-full p-4 flex items-center justify-center">
          <div className="animate-spin text-[40px] text-[var(--Color-Text-Text-Brand,#6B4392)]">
            <MidoraIcon width={40} height={40} />
          </div>
        </div>

        <h2 className="app-text-secondary !font-[Poppins] !text-[24px] font-normal leading-[24px] tracking-[-1.2px] text-center">
          {heading}
        </h2>
      </div>
    </div>
  );
}
