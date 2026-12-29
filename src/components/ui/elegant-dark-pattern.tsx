import type React from "react";
import { cn } from "@/lib/utils";

interface DarkGradientBgProps {
  children?: React.ReactNode;
  className?: string;
}

export function DarkGradientBg({ children, className }: DarkGradientBgProps) {
  return (
    <div
      className={cn(
        "relative min-h-screen w-full overflow-x-clip bg-[#0f1c17] text-[#FAF4E9]",
        className
      )}
    >
      {/* Fixed ambient sage-green diagonal light streaks + fine dot pattern (GPU-cached single layer) */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
        style={{
          contain: "strict",
          transform: "translateZ(0)",
          willChange: "transform",
        }}
      >
        <div
          className="absolute inset-0 opacity-100"
          style={{
            background:
              "radial-gradient(110% 95% at 0% 0%, rgb(38, 66, 55) 0%, rgb(15, 28, 23) 100%)",
            mask: "radial-gradient(130% 105% at 0% 0%, rgb(0, 0, 0) 0%, rgba(0, 0, 0, 0.42) 82%, rgba(0, 0, 0, 0.12) 100%)",
          }}
        >
          {/* Skewed fading sage-emerald light streaks */}
          <div
            className="absolute inset-0 opacity-24"
            style={{
              background:
                "linear-gradient(rgb(138, 178, 154) 0%, rgba(138, 178, 154, 0) 100%)",
              mask: "linear-gradient(90deg, rgba(0,0,0,0) 0%, rgb(0,0,0) 20%, rgba(0,0,0,0) 36%, rgb(0,0,0) 55%, rgba(0,0,0,0.13) 67%, rgb(0,0,0) 78%, rgba(0,0,0,0) 97%)",
              transform: "skewX(45deg)",
            }}
          />
          <div
            className="absolute inset-0 opacity-18"
            style={{
              background:
                "linear-gradient(rgb(229, 204, 170) 0%, rgba(229, 204, 170, 0) 100%)",
              mask: "linear-gradient(90deg, rgba(0,0,0,0) 11%, rgb(0,0,0) 25%, rgba(0,0,0,0.55) 41%, rgba(0,0,0,0.13) 67%, rgb(0,0,0) 78%, rgba(0,0,0,0) 97%)",
              transform: "skewX(45deg)",
            }}
          />
          <div
            className="absolute inset-0 opacity-22"
            style={{
              background:
                "linear-gradient(rgb(112, 154, 130) 0%, rgba(112, 154, 130, 0) 100%)",
              mask: "linear-gradient(90deg, rgba(0,0,0,0) 9%, rgb(0,0,0) 20%, rgba(0,0,0,0.55) 28%, rgba(0,0,0,0.424) 40%, rgb(0,0,0) 48%, rgba(0,0,0,0.267) 54%, rgba(0,0,0,0.13) 78%, rgb(0,0,0) 88%, rgba(0,0,0,0) 97%)",
              transform: "skewX(45deg)",
            }}
          />
          <div
            className="absolute inset-0 opacity-20"
            style={{
              background:
                "linear-gradient(rgb(138, 178, 154) 0%, rgba(138, 178, 154, 0) 100%)",
              mask: "linear-gradient(90deg, rgba(0,0,0,0) 0%, rgb(0,0,0) 17%, rgba(0,0,0,0.55) 26%, rgb(0,0,0) 35%, rgba(0,0,0,0) 47%, rgba(0,0,0,0.13) 69%, rgb(0,0,0) 79%, rgba(0,0,0,0) 97%)",
              transform: "skewX(45deg)",
            }}
          />
          <div
            className="absolute inset-0 opacity-18"
            style={{
              background:
                "linear-gradient(rgb(214, 194, 158) 0%, rgba(214, 194, 158, 0) 100%)",
              mask: "linear-gradient(90deg, rgba(0,0,0,0) 0%, rgb(0,0,0) 20%, rgba(0,0,0,0.55) 27%, rgb(0,0,0) 42%, rgba(0,0,0,0) 48%, rgba(0,0,0,0.13) 67%, rgb(0,0,0) 74%, rgb(0,0,0) 82%, rgba(0,0,0,0.47) 88%, rgba(0,0,0,0) 97%)",
              transform: "skewX(45deg)",
            }}
          />
        </div>

        {/* Fine sage-cream dot grid overlay */}
        <div
          className="absolute inset-0 opacity-[0.14]"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, rgba(229, 204, 170, 0.55) 1px, transparent 0)",
            backgroundSize: "22px 22px",
          }}
        />

        {/* Secondary subtle bottom-right sage glow */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(60% 50% at 92% 78%, rgba(56, 92, 76, 0.24), transparent 70%)",
          }}
        />
      </div>

      {/* Page content */}
      <div className="relative z-10">{children}</div>
    </div>
  );
}
