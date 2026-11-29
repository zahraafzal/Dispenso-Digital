interface BrandLogoProps {
  light?: boolean;
  className?: string;

  depth?: "sm" | "md";

  height?: number;
}

export default function BrandLogo({
  light = false,
  className = "",
  height = 56,
}: BrandLogoProps) {
  return (
    <span className={`inline-flex items-center gap-1.5 ${className}`.trim()}>
      <img
        src="/logo-mark.png"
        alt="Dispenso Digital logo"
        width={590}
        height={780}
        style={{ height }}
        className="logo-emboss w-auto"
      />
      <span
        className={`wordmark-emboss flex flex-col text-[24px] font-extrabold leading-[0.95] sm:text-[27px] tracking-tight ${light ? "text-white" : "text-royal"}`}
      >
        <span>Dispenso</span>
        <span>Digital</span>
      </span>
    </span>
  );
}
