import { ChevronDown } from "lucide-react";
import { cn } from "./utils";

export function Accordion({ className, ...props }) {
  return (
    <div
      className={cn("divide-y divide-[#e7ece8]", className)}
      {...props}
    />
  );
}

export function AccordionItem({ className, ...props }) {
  return (
    <details
      className={cn("group", className)}
      {...props}
    />
  );
}

export function AccordionTrigger({ children, className, ...props }) {
  return (
    <summary
      className={cn(
        "flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 px-4 py-3 text-left font-semibold text-[#18372e] outline-none marker:hidden focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#174a3a] [&::-webkit-details-marker]:hidden",
        className,
      )}
      {...props}
    >
      {children}
      <ChevronDown
        aria-hidden="true"
        className="size-4 shrink-0 text-[#64776f] transition-transform group-open:rotate-180"
      />
    </summary>
  );
}

export function AccordionContent({ children, className, ...props }) {
  return (
    <div
      className={cn("px-4 pb-4 pt-1 text-sm leading-6 text-[#52665a]", className)}
      {...props}
    >
      {children}
    </div>
  );
}
