export function SectionDivider({
  tone = "cream",
}: {
  tone?: "cream" | "sage" | "oat" | "plum";
}) {
  const fillMap = {
    cream: "#FFF9EC",
    sage: "#EBF3EC",
    oat: "#F8F0DF",
    plum: "#F7ECF6",
  };

  return (
    <div className="pointer-events-none relative w-full overflow-hidden" aria-hidden="true">
      <svg
        viewBox="0 0 1440 56"
        fill="none"
        preserveAspectRatio="none"
        className="block h-7 w-full sm:h-10"
      >
        <path
          d="M0 24C240 52 480 4 720 26C960 48 1200 10 1440 28V56H0V24Z"
          fill={fillMap[tone]}
        />
      </svg>
    </div>
  );
}
