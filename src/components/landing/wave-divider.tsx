import { cn } from "@/lib/utils";

type WaveDividerProps = {
  position: "top" | "bottom";
  className?: string;
};

export function WaveDivider({ position, className }: WaveDividerProps) {
  return (
    <div
      className={cn(
        "absolute left-0 w-full h-16 sm:h-24 lg:h-32",
        position === "top" ? "-top-px" : "-bottom-px",
        className
      )}
      style={{
        transform: position === "top" ? "scaleX(-1)" : ""
      }}
    >
      <svg
        className="w-full h-full"
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        fill="currentColor"
      >
        <path
          d="M1440,21.2101911 C1200,67.0066894 960,90.528315 720,90.528315 C480,90.528315 240,67.0066894 0,21.2101911 L0,120 L1440,120 L1440,21.2101911 Z"
        />
      </svg>
    </div>
  );
}
