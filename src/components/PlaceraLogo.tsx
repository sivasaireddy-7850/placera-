/**
 * Centralized PLACERA brand mark:
 * Deep navy "P" monogram containing a rising zig-zag growth staircase arrow + electric blue accent,
 * paired with crisp geometric "PLACERA" typography (with blue triangle accents in both A's).
 * Supports light (`darkText=true`) and dark (`darkText=false`) surfaces without white box artifacts.
 * Original raster asset preserved at `/placera-logo.jpg`.
 */
export default function PlaceraLogo({
  size = "md",
  darkText = true,
  subtitle,
}: {
  size?: "sm" | "md" | "lg";
  darkText?: boolean;
  subtitle?: string;
}) {
  const iconBox =
    size === "sm"
      ? "h-8 w-8 rounded-lg"
      : size === "lg"
      ? "h-12 w-12 rounded-xl"
      : "h-9 w-9 rounded-xl";
  const textSize =
    size === "sm" ? "text-lg" : size === "lg" ? "text-2xl" : "text-xl";

  return (
    <div className="inline-flex items-center gap-2.5 select-none">
      <div
        className={`${iconBox} ${
          darkText
            ? "bg-white border border-slate-200/80 shadow-sm"
            : "bg-white shadow-md shadow-sky-950/30"
        } flex items-center justify-center p-1 shrink-0`}
      >
        <svg
          viewBox="0 0 64 64"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-full w-full"
          aria-label="PLACERA Monogram"
        >
          <path
            d="M15 8H36.5C47.5 8 54 14.5 54 24.5C54 34.5 47.5 41 36.5 41H27.5V51.5C27.5 54 25.5 56 23 56H15V8Z"
            fill="#071C4B"
          />
          <path
            d="M13 39L22.5 29.5H31.5V21H40.5L38 18.5L48 16.5L46 26.5L43.5 24L34.5 33H25.5V41.5L16.5 50.5L13 39Z"
            fill="#FFFFFF"
          />
          <path
            d="M14.5 40.5L22.5 32.5H31.5V24H39.5"
            stroke="#FFFFFF"
            strokeWidth="4.4"
            strokeLinecap="square"
            strokeLinejoin="miter"
          />
          <path
            d="M36 16.5L48.5 16L45 28.5L41.2 23.8L36 16.5Z"
            fill="#0066FF"
          />
          <path
            d="M38.2 18L46.6 17.7L44.2 26.2L38.2 18Z"
            fill="#FFFFFF"
          />
        </svg>
      </div>

      <div className="flex flex-col leading-none">
        <span
          className={`${textSize} font-black tracking-wider ${
            darkText ? "text-[#071C4B]" : "text-white"
          }`}
        >
          PL<span className="text-[#0066FF]">A</span>CER
          <span className="text-[#0066FF]">A</span>
        </span>
        {subtitle ? (
          <span
            className={`text-[10px] font-bold uppercase tracking-widest mt-0.5 ${
              darkText ? "text-[#0066FF]" : "text-sky-300"
            }`}
          >
            {subtitle}
          </span>
        ) : null}
      </div>
    </div>
  );
}
