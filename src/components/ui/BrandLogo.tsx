import Link from "next/link";

interface BrandLogoProps {
  showRegisteredSymbol?: boolean;
  variant?: "dark" | "light";
  compact?: boolean;
}

export function BrandLogo({
  showRegisteredSymbol = false,
  variant = "dark",
  compact = false,
}: BrandLogoProps) {
  const subtitleColor =
    variant === "light" ? "text-white/90" : "text-[var(--wonder-ink)]";
  const wonderColor =
    variant === "light" ? "text-white" : "text-[var(--wonder-plum)]";
  // Accessible high-contrast botanical green on cream (#1F7A24 = 5.05:1) and light leaf on forest
  const sproutColor =
    variant === "light" ? "text-[#A6F08A]" : "text-[#1F7A24]";

  return (
    <Link
      href="/"
      className="group inline-flex shrink-0 items-center gap-1.5 rounded-xl py-1 pr-1 focus-visible:outline-none sm:gap-2.5 sm:pr-2"
    >
      <span className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[var(--wonder-cream)] p-1 ring-1 ring-[var(--wonder-ink)]/10 transition-transform duration-200 group-hover:scale-[1.03] sm:h-11 sm:w-11 sm:rounded-2xl">
        <svg
          viewBox="0 0 88 88"
          fill="none"
          className="h-full w-full"
          aria-hidden="true"
        >
          <path
            d="M10 68C28 59 56 60 78 69C64 73 32 74 10 68Z"
            fill="#176A38"
          />
          <path
            d="M14 66C30 58 54 59 72 66"
            stroke="#43A82B"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <path
            d="M27 65C26 52 28 40 35 30C39 24 46 21 53 20"
            stroke="#43A82B"
            strokeWidth="4.2"
            strokeLinecap="round"
          />
          <path
            d="M30 49C25 43 22 36 22 29"
            stroke="#43A82B"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
          <path
            d="M34 38C41 34 48 33 55 36"
            stroke="#43A82B"
            strokeWidth="2.8"
            strokeLinecap="round"
          />
          <path
            d="M22 29C15 26 12 19 16 14C22 15 25 22 22 29Z"
            fill="#43A82B"
          />
          <path
            d="M31 25C27 18 29 11 35 9C39 14 38 21 31 25Z"
            fill="#F4B92E"
          />
          <path
            d="M43 18C43 11 49 7 55 9C56 15 50 19 43 18Z"
            fill="#E86A33"
          />
          <path
            d="M55 21C61 15 69 17 70 23C65 27 58 26 55 21Z"
            fill="#64105D"
          />
          <path
            d="M56 36C62 32 69 35 69 41C63 44 57 41 56 36Z"
            fill="#43A82B"
          />
          <path
            d="M16 40C10 38 8 32 11 28C16 29 19 34 16 40Z"
            fill="#8BC53F"
          />
          <circle cx="43" cy="49" r="5" fill="#176A38" />
          <path
            d="M35 63C35 56.5 39 54 44 54C49 54 52 57.5 52 63"
            fill="#43A82B"
          />
          <path
            d="M47 56L54 49"
            stroke="#43A82B"
            strokeWidth="3"
            strokeLinecap="round"
          />
        </svg>
      </span>
      <span className="flex flex-col leading-none">
        <span className="font-[family-name:var(--font-jakarta)] text-[0.98rem] font-extrabold tracking-tight min-[375px]:text-[1.1rem] sm:text-[1.32rem]">
          <span className={wonderColor}>Wonder</span>
          <span className={sproutColor}>Sprout</span>
          {showRegisteredSymbol && (
            <sup className={`ml-0.5 text-[0.65em] ${wonderColor}`}>®</sup>
          )}
        </span>
        {!compact && (
          <span
            className={`mt-0.5 hidden whitespace-nowrap text-[0.68rem] font-semibold tracking-[0.02em] min-[390px]:block lg:hidden xl:block sm:text-[0.74rem] ${subtitleColor}`}
          >
            Learning Studio for Toddlers
          </span>
        )}
      </span>
      <span className="sr-only"> (Home)</span>
    </Link>
  );
}
