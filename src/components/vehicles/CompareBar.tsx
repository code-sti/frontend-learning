"use client";

import { useCompareStore } from "@/store/compareStore";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";

export function CompareBar() {
  const { selected, removeVehicle, clear } = useCompareStore();

  if (selected.length === 0) return null;
  const slots = Array.from({ length: 3 }, (_, i) => selected[i] || null);

  return (
    <Card className="fixed left-[25%] w-[95%] md:w-auto bottom-[30%] flex flex-row items-center justify-between px-4 !py-1 shadow-sm  rounded-md border border-black z-50">
      {/* Cars preview (scrollable if >3 in future) */}
      <ScrollArea className="flex items-center w-full">
        <div className="flex items-center gap-3 pr-4">
          {slots.map((car, idx) => (
            <Card
              key={idx}
              className="flex items-center gap-0 !p-0 border-0 shadow-none"
            >
              {car ? (
                <>
                  <Image
                    src={car.imageUrl || ""}
                    alt={car.model}
                    width={150}
                    height={150}
                    className="object-contain"
                  />
                  <span className="text-sm font-semibold">{car.model}</span>
                </>
              ) : (
                <Image
                  src="/images/car shadow.png"
                  alt="Empty slot"
                  width={150}
                  height={150}
                  className="object-contain opacity-50"
                />
              )}
            </Card>
          ))}
        </div>
      </ScrollArea>

      {/* Actions */}
      <div className="flex items-center gap-2 pl-4">
        <Button disabled={selected.length < 2} className="rounded-full">
          Compare
        </Button>
        <Button variant="outline" onClick={clear} className="rounded-full">
          Cancel All
        </Button>
      </div>
    </Card>
  );
}
