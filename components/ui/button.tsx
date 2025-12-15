import { cn } from "@/lib/utils";
import React, { ComponentPropsWithRef } from "react";

type ButtonProps = ComponentPropsWithRef<"button"> & {
  variant?: "primary" | "outline" | "ghost" | "link" | "secondary";
  size?: "lg" | "md" | "sm" | "icon";
};

export const Button = ({ variant = "primary", size = "md", className, type = "button", ...props }: ButtonProps) => {
  return (
    <button
      {...props}
      className={cn(
        "text-sm text-foreground inline-flex items-center gap-2 transition-all active:scale-98 [&_svg]:size-4",
        "backdrop-blur-lg disabled:opacity-50",
        {
          "border border-border bg-secondary-700 hover:bg-secondary-600": variant === "outline",
          "bg-primary hover:bg-primary-600": variant === "primary",
          "bg-secondary-600 hover:bg-secondary-700": variant === "secondary",
          "bg-transparent hover:bg-secondary-600": variant === "ghost",
          "bg-transparent hover:underline": variant === "link",
          "py-3 px-6 rounded-3xl text-base [&_svg]:size-6": size === "lg",
          "py-2 px-4 rounded-2xl": size === "md",
          "py-1 px-2 rounded-xl": size === "sm",
          "p-0 size-10 center rounded-[41%]": size === "icon",
        },
        className
      )}
      type={type}
    />
  );
};
