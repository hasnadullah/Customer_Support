"use client";

interface WaveDividerProps {
  fillColor: string;
  bgColor?: string;
  variant?: "coffeelo" | "swoop" | "arch" | "tilt";
  flip?: boolean;
}

export default function WaveDivider({
  fillColor,
  bgColor = "transparent",
  variant = "coffeelo",
  flip = false,
}: WaveDividerProps) {
  // High-amplitude asymmetric editorial curves inspired by Coffeelo
  const paths: Record<NonNullable<WaveDividerProps["variant"]>, string> = {
    coffeelo:
      "M0,48 C190,115 350,155 530,90 C730,18 930,-10 1140,42 C1285,78 1375,88 1440,66 L1440,180 L0,180 Z",
    swoop:
      "M0,128 C260,168 510,12 860,36 C1130,54 1295,126 1440,94 L1440,180 L0,180 Z",
    arch:
      "M0,145 Q720,-25 1440,145 L1440,180 L0,180 Z",
    tilt:
      "M0,140 C380,25 980,165 1440,30 L1440,180 L0,180 Z",
  };

  return (
    <div
      aria-hidden="true"
      style={{ backgroundColor: bgColor }}
      className={`relative z-10 w-full overflow-hidden leading-none select-none -mt-px -mb-px pointer-events-none ${
        flip ? "rotate-180" : ""
      }`}
    >
      <svg
        viewBox="0 0 1440 180"
        preserveAspectRatio="none"
        className="block w-full h-20 sm:h-28 md:h-36 lg:h-40"
      >
        <path d={paths[variant]} fill={fillColor} />
      </svg>
    </div>
  );
}
