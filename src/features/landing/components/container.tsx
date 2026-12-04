import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

/** The page's 1440px content width and side gutter. */
export function Container({ className, children, ...props }: ComponentProps<"div">) {
  return (
    <div className={cn("mx-auto w-full max-w-360 px-4 sm:px-6", className)} {...props}>
      {children}
    </div>
  );
}
