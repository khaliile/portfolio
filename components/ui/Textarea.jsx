import * as React from "react";

import { cn } from "@/lib/utils";

const Textarea = React.forwardRef(({ className, ...props }, ref) => {
  return (
    <textarea
      className={cn(
        " flex h-[118px] rounded-md border border-gray-200 focus:ring-2 focus:ring-accent font-light bg-primary px-4 py-5 text-base placeholder:text-white/60 text-white outline-none",
        className
      )}
      ref={ref}
      {...props}
    />
  );
});
Textarea.displayName = "Textarea";

export { Textarea };
