import { Info } from "lucide-react";
import { cn } from "@/lib/utils";

type InfoRowProps = {
  label: string;
  value: string;
  valueClassName?: string;
  isIcon?: boolean;
};

export function InfoRow({ label, value, valueClassName, isIcon }: InfoRowProps) {
  return (
    <div>
      <p className="text-xs font-extralight text-secondary mb-1 flex items-center gap-1">
        {label}
      </p>
      <p
        className={cn(
          "text-sm font-semibold flex items-center gap-2 capitalize",
          valueClassName
        )}
      >
        {value}
        {isIcon && <Info className="h-5 w-5 text-black cursor-help" />}
      </p>
    </div>
  );
}
