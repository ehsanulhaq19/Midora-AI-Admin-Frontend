export default function DetailsCard({
  title = "Paid Users",
  titleColor = "#30D5C8",
  value = "1,200",
}: {
  title?: string;
  titleColor?: string;
  value?: string;
}) {
  return (
    <div
      className="
        flex
        flex-col
        flex-[1_1_150px] max-w-[150px]
        whitespace-nowrap
        p-3
        items-start
        gap-2
        rounded-[16px]
        bg-[color:var(--tokens-color-surface-surface-neutral)]
        border-[1.5px]
        border-[rgba(116,70,70,0.2)]
      "
    >
      <p
        style={{ color: titleColor }}
        className={`
    overflow-hidden
    text-ellipsis
    font-['Poppins']
    text-[12px]
    font-medium
    leading-[100%]
  `}
      >
        {title}
      </p>

      {/* Value */}
      <p
        className={`
    overflow-hidden
    text-ellipsis
    font-['Poppins']
    text-[20px]
    font-medium
    leading-[100%]
    tracking-[-0.2px]
    self-stretch
    text-[color:var(--Color-Text-Text-Secondary)]
  `}
      >
        {value}
      </p>
    </div>
  );
}
