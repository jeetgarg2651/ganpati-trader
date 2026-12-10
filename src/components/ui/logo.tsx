
interface LogoProps {
  variant?: "light" | "dark";
  iconOnly?: boolean;
  className?: string;
}

export default function Logo({
  variant = "light",
  iconOnly = false,
  className = "",
}: LogoProps) {
  const isDark = variant === "dark";

  return (
    <div className={`inline-flex items-center gap-3 ${className}`}>

      {/* GT Monogram */}
      <svg
        viewBox="0 0 78 78"
        className="h-12 w-12 shrink-0 sm:h-14 sm:w-14"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="Ganpati Trader logo"
      >
        <rect
          width="78"
          height="78"
          rx="9"
          fill={isDark ? "#c5a052" : "#143d2b"}
        />

        {/* Letter G */}
        <path
          d="M38 20 H20 V57 H38 V40 H29"
          fill="none"
          stroke={isDark ? "#0b281b" : "#ffffff"}
          strokeWidth="5"
        />

        {/* Letter T */}
        <path
          d="M39 20 H64 M52 20 V57"
          fill="none"
          stroke={isDark ? "#0b281b" : "#c5a052"}
          strokeWidth="5"
        />
      </svg>

      {/* Company Name */}
      {!iconOnly && (
        <div className="flex flex-col">

          <span
            className={`font-heading text-xl font-extrabold leading-none tracking-wider ${
              isDark ? "text-white" : "text-primary"
            }`}
          >
            GANPATI
          </span>

          <span
            className={`mt-1 font-heading text-lg font-bold leading-none tracking-[0.25em] ${
              isDark ? "text-white" : "text-primary"
            }`}
          >
            TRADER
          </span>

          <div className="my-1.5 h-0.5 w-full bg-gold" />

          <span
            className={`text-[8px] font-semibold tracking-wider ${
              isDark ? "text-gold" : "text-muted"
            }`}
          >
            AGRICULTURAL COMMODITIES
          </span>

        </div>
      )}

    </div>
  );
}
