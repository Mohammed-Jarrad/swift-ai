"use client";
import { cn } from "@/lib/utils";
import { motion, useAnimationFrame, useMotionTemplate, useMotionValue, useTransform } from "motion/react";
import { ReactNode, useRef } from "react";

interface MovingButtonProps {
  borderRadius?: string;
  children: ReactNode;
  as?: any;
  containerClassName?: string;
  borderClassName?: string;
  duration?: number;
  className?: string;
  movingColor?: string;
  [key: string]: any;
}

export function MovingButton({
  borderRadius = "1.75rem",
  children,
  as: Component = "button",
  containerClassName,
  borderClassName,
  duration,
  className,
  movingColor = "var(--color-primary)",
  ...otherProps
}: MovingButtonProps) {
  return (
    <Component
      className={cn(
        "relative h-auto w-fit overflow-hidden bg-transparent p-[1px] text-xl group/container active:scale-95 transition-all",
        containerClassName
      )}
      style={{
        borderRadius: borderRadius,
      }}
      {...otherProps}
    >
      <div
        className="absolute inset-0"
        style={{
          borderRadius: `calc(${borderRadius} * 0.96)`,
        }}
      >
        <MovingBorder duration={duration} rx="30%" ry="30%">
          <div
            className={cn("h-20 w-20 opacity-[0.8]", borderClassName)}
            style={{
              backgroundImage: `radial-gradient(${movingColor} 35%, transparent 65%)`,
            }}
          />
        </MovingBorder>
      </div>

      <div
        className={cn(
          "relative h-full w-full center border border-border bg-secondary-600/80 text-sm backdrop-blur-xl",
          "transition-all group-hover/container:bg-secondary-700",
          className
        )}
        style={{
          borderRadius: `calc(${borderRadius} * 0.96)`,
        }}
      >
        {children}
      </div>
    </Component>
  );
}

interface MovingBorderProps {
  children: React.ReactNode;
  duration?: number;
  rx?: string;
  ry?: string;
  [key: string]: any;
}

export const MovingBorder = ({ children, duration = 3000, rx, ry, ...otherProps }: MovingBorderProps) => {
  const pathRef = useRef<any>(null);
  const progress = useMotionValue<number>(0);

  useAnimationFrame((time) => {
    const length = pathRef.current?.getTotalLength();
    if (length) {
      const pxPerMillisecond = length / duration;
      progress.set((time * pxPerMillisecond) % length);
    }
  });

  const x = useTransform(progress, (val) => pathRef.current?.getPointAtLength(val).x);
  const y = useTransform(progress, (val) => pathRef.current?.getPointAtLength(val).y);

  const transform = useMotionTemplate`translateX(${x}px) translateY(${y}px) translateX(-50%) translateY(-50%)`;

  return (
    <>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
        className="absolute h-full w-full"
        width="100%"
        height="100%"
        {...otherProps}
      >
        <rect fill="none" width="100%" height="100%" rx={rx} ry={ry} ref={pathRef} />
      </svg>
      <motion.div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          display: "inline-block",
          transform,
        }}
      >
        {children}
      </motion.div>
    </>
  );
};
