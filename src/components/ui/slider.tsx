"use client";

import * as React from "react";
import * as SliderPrimitive from "@radix-ui/react-slider";
import { cn } from "@/lib/utils";

const Slider = React.forwardRef<
  React.ElementRef<typeof SliderPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof SliderPrimitive.Root>
>(({ className, ...props }, ref) => (
  <SliderPrimitive.Root
    ref={ref}
    className={cn(
      "relative flex w-full touch-none select-none items-center",
      className
    )}
    {...props}
  >
    {/* Track (thin black line) */}
    <SliderPrimitive.Track className="relative h-0.5 w-full bg-black">
      {/* Filled range (black line between thumbs) */}
      <SliderPrimitive.Range className="absolute h-full bg-black" />
    </SliderPrimitive.Track>

    {/* A single thumb, which will be cloned by Radix for each value in the `value` array */}
    <SliderPrimitive.Thumb className="block h-4 w-4 rounded-full border-2 border-black bg-white" />
  </SliderPrimitive.Root>
));
Slider.displayName = SliderPrimitive.Root.displayName;

export { Slider };
