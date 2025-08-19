"use client";

import { cn } from "@/lib/utils";

interface StepOption {
  title: string;
  description: string;
  value: string;
}

interface StepSectionProps {
  step: number;
  title: string;
  description: string;
  options: StepOption[];
  selected: string | null;
  onSelect: (value: string) => void;
}

export default function StepSection({
  step,
  title,
  description,
  options,
  selected,
  onSelect,
}: StepSectionProps) {
  return (
    <div className="space-y-4">
      {/* Step title */}
      <div className="flex items-center gap-2 mb-1 tracking-widest">
        <span className="bg-black text-white text-xs px-2 py-1 rounded-full font-thin">
          STEP {step}
        </span>
        <h2 className="text-lg font-semibold uppercase">{title}</h2>
      </div>
      <span className="text-sm tracking-wider">{description}</span>

      {/* Options */}
      <div className="grid gap-3 mt-4">
        {options.map((option) => (
          <div
            key={option.value}
            className={cn(
              "p-4 cursor-pointer border transition rounded-sm flex justify-between gap-4",
              selected === option.value
                ? "bg-black text-white border-black"
                : "hover:border-gray-400"
            )}
            onClick={() => onSelect(option.value)}
          >
            <p className="font-normal text-sm md:text-base tracking-widest w-36">{option.title}</p>
            <p
              className={cn(
                "text-sm tracking-wider flex-1",
                selected === option.value ? "text-white" : "text-black"
              )}
            >
              {option.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
