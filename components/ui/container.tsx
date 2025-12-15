import { cn } from "@/lib/utils";
import React, { ComponentProps } from "react";

interface ContainerProps extends ComponentProps<"div"> { }

const Container = ({ children, className, ...props }: ContainerProps) => {
   return (
      <div className={cn("container", className)} {...props}>
         {children}
      </div>
   );
};

export default Container;
