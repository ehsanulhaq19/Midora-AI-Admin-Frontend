import MidoraIcon from "@/icons/midora-icon";

export default function Loading() {
  const heading = "Loading";

  return (
    <div className="min-h-screen app-bg-primary flex items-center justify-center">
      <div className="flex flex-col items-center gap-6">
        <div
          className="rounded-full p-4 flex items-center justify-center"
          style={{
            boxShadow: "0 8px 30px rgba(16, 24, 40, 0.08)",
            background: "white",
          }}
        >
          <div className="animate-spin text-[40px] text-[var(--Color-Text-Text-Brand,#6B4392)]">
            <MidoraIcon width={40} height={40} />
          </div>
        </div>

        <h2 className="app-text-secondary ml-10 lg:ml-0 lg:mt-0 !font-[Poppins] !text-[24px] font-normal leading-[24px] tracking-[-1.2px]">
          {heading}
        </h2>
      </div>
    </div>
  );
}
