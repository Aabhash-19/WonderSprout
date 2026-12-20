import type { SVGProps } from "react";
import type { PillarIconKey } from "@/types/content";

type IconProps = SVGProps<SVGSVGElement>;

/**
 * Unified WonderSprout line icon set (Section 11):
 * Consistent 1.75 stroke weight, rounded caps/joins, no mixed clip-art or emoji.
 */

export function ExploreIcon(props: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <circle cx="10.5" cy="10.5" r="6.5" />
      <path d="M15.5 15.5L20 20" />
      <path d="M10.5 7.5C8.5 8 7.5 9.8 8 11.8C9.8 12.2 11.8 11.2 12.5 9.2C12 8.2 11.3 7.6 10.5 7.5Z" />
    </svg>
  );
}

export function MoveIcon(props: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <circle cx="14" cy="5.5" r="2" />
      <path d="M7.5 11.5L11.5 9.5L15 11.5L18.5 9.5" />
      <path d="M12.5 9.5L11 15L7 19" />
      <path d="M11 15L15 17.5L16.5 21" />
      <path d="M4 15.5H6.5" />
    </svg>
  );
}

export function CreateIcon(props: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M12 3.5C7.3 3.5 3.5 7.2 3.5 11.8C3.5 16.4 7.1 20 11.5 20C12.9 20 13.8 19.1 13.8 17.9C13.8 17.2 13.5 16.7 13.1 16.2C12.7 15.7 12.6 15.1 13.1 14.5C13.5 14 14.2 13.9 15 13.9H16.8C18.9 13.9 20.5 12.3 20.5 10.3C20.5 6.4 16.7 3.5 12 3.5Z" />
      <circle cx="8" cy="10.5" r="0.9" fill="currentColor" />
      <circle cx="11" cy="7.5" r="0.9" fill="currentColor" />
      <circle cx="15" cy="8" r="0.9" fill="currentColor" />
    </svg>
  );
}

export function ThinkIcon(props: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M9 17.5H15" />
      <path d="M10 20.5H14" />
      <path d="M12 3.5C8.7 3.5 6.5 5.9 6.5 8.9C6.5 11 7.6 12.6 8.8 13.8C9.3 14.3 9.5 14.9 9.5 15.5H14.5C14.5 14.9 14.7 14.3 15.2 13.8C16.4 12.6 17.5 11 17.5 8.9C17.5 5.9 15.3 3.5 12 3.5Z" />
      <path d="M12 7.5V10.5" />
      <path d="M10.5 9H13.5" />
    </svg>
  );
}

export function ConnectIcon(props: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <circle cx="8.5" cy="8" r="2.75" />
      <circle cx="15.5" cy="8" r="2.75" />
      <path d="M3.5 19C3.5 15.8 5.7 13.8 8.5 13.8C10.1 13.8 11.4 14.4 12.2 15.5" />
      <path d="M20.5 19C20.5 15.8 18.3 13.8 15.5 13.8C13.9 13.8 12.6 14.4 11.8 15.5" />
    </svg>
  );
}

export function IncludeIcon(props: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M12 20C12 20 4.5 15.2 4.5 9.6C4.5 6.9 6.6 5 9.1 5C10.6 5 11.6 5.8 12 6.8C12.4 5.8 13.4 5 14.9 5C17.4 5 19.5 6.9 19.5 9.6C19.5 15.2 12 20 12 20Z" />
      <path d="M9.5 11.2C10.3 12 11.2 12.4 12 12.4C12.8 12.4 13.7 12 14.5 11.2" />
    </svg>
  );
}

export function LanguageIcon(props: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M4.5 6.5C4.5 5.4 5.4 4.5 6.5 4.5H11V18.5H6.5C5.4 18.5 4.5 19.2 4.5 20V6.5Z" />
      <path d="M19.5 6.5C19.5 5.4 18.6 4.5 17.5 4.5H13V18.5H17.5C18.6 18.5 19.5 19.2 19.5 20V6.5Z" />
      <path d="M7.5 8.5H9" />
      <path d="M15 8.5H16.5" />
    </svg>
  );
}

export function NumeracyIcon(props: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <rect x="4" y="4" width="6.5" height="6.5" rx="1.5" />
      <rect x="13.5" y="4" width="6.5" height="6.5" rx="1.5" />
      <rect x="4" y="13.5" width="6.5" height="6.5" rx="1.5" />
      <path d="M13.5 16.75H20" />
      <path d="M16.75 13.5V20" />
    </svg>
  );
}

export function PillarIcon({
  iconKey,
  className = "w-6 h-6",
}: {
  iconKey: PillarIconKey;
  className?: string;
}) {
  switch (iconKey) {
    case "explore":
      return <ExploreIcon className={className} />;
    case "move":
      return <MoveIcon className={className} />;
    case "create":
      return <CreateIcon className={className} />;
    case "think":
      return <ThinkIcon className={className} />;
    case "connect":
      return <ConnectIcon className={className} />;
    case "include":
      return <IncludeIcon className={className} />;
    case "language":
      return <LanguageIcon className={className} />;
    case "numeracy":
      return <NumeracyIcon className={className} />;
  }
}

export function ArrowRightIcon(props: IconProps) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M4.5 10H15.5" />
      <path d="M11 5.5L15.5 10L11 14.5" />
    </svg>
  );
}

export function ChevronDownIcon(props: IconProps) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M5.5 7.5L10 12L14.5 7.5" />
    </svg>
  );
}

export function CheckIcon(props: IconProps) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.85}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M4.5 10.5L8.2 14.2L15.5 6.2" />
    </svg>
  );
}

export function MapPinIcon(props: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M12 20.5C12 20.5 18.5 14.6 18.5 9.8C18.5 6.3 15.6 3.5 12 3.5C8.4 3.5 5.5 6.3 5.5 9.8C5.5 14.6 12 20.5 12 20.5Z" />
      <circle cx="12" cy="9.8" r="2.25" />
    </svg>
  );
}

export function ClockIcon(props: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.5V12L15 14" />
    </svg>
  );
}

export function CalendarIcon(props: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <rect x="4" y="5.5" width="16" height="14.5" rx="2.5" />
      <path d="M8 3.5V7" />
      <path d="M16 3.5V7" />
      <path d="M4 10H20" />
    </svg>
  );
}

export function ShieldCheckIcon(props: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M12 3.5L5 6.3V11.8C5 16.2 8 19.7 12 20.8C16 19.7 19 16.2 19 11.8V6.3L12 3.5Z" />
      <path d="M9 12L11.2 14.2L15.2 9.8" />
    </svg>
  );
}

export function MenuIcon(props: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.85}
      strokeLinecap="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M4.5 7H19.5" />
      <path d="M4.5 12H19.5" />
      <path d="M4.5 17H19.5" />
    </svg>
  );
}

export function CloseIcon(props: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.85}
      strokeLinecap="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M6 6L18 18" />
      <path d="M18 6L6 18" />
    </svg>
  );
}

export function SproutAccentIcon(props: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M12 20V11" />
      <path d="M12 13C12 9 14.8 6 19 6C19 10 16.2 13 12 13Z" />
      <path d="M12 15C12 11.5 9.2 8.5 5 8.5C5 12.2 7.8 15 12 15Z" />
    </svg>
  );
}

export function ExpandIcon(props: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M14.5 4.5H19.5V9.5" />
      <path d="M19.5 4.5L13.5 10.5" />
      <path d="M9.5 19.5H4.5V14.5" />
      <path d="M4.5 19.5L10.5 13.5" />
    </svg>
  );
}
