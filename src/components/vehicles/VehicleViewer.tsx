"use client";

import { useState } from "react";
import Image from "next/image";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { Button } from "@/components/ui/button";
import { PencilIcon } from "lucide-react";
import { InfoRow } from "@/components/vehicles/InfoRow";
import { useRouter } from "next/navigation";
import { Vehicle } from "@/types";
import { useOrderStore } from "@/store/orderStore";

type VehicleViewerProps = {
  vehicle: Vehicle;
  mode?: "configure" | "reservation";
};

export default function VehicleViewer({
  vehicle,
  mode = "configure",
}: VehicleViewerProps) {
  const router = useRouter();
  const { delivery } = useOrderStore();
  const [view, setView] = useState<"exterior" | "interior">("exterior");

  const images = {
    exterior: vehicle.imageUrl || "",
    interior: vehicle.imageUrl || "",
  };

  const summaryList = [
    { label: "Total Price", value: vehicle.price },
    { label: "Today's Deposit", value: vehicle.reserveAmount },
    { label: "Version", value: vehicle.specs },
    { label: "Exterior colour", value: vehicle.color },
    { label: "Delivery option", value: delivery },
  ];

  return (
    <div className="bg-[#E0E0E0] rounded-lg flex justify-center p-4 mb-4">
      <div className="flex flex-col items-center w-full">
        {/* Vehicle image */}
        <div className="relative w-full max-w-4xl h-[300px]">
          <Image
            src={images[view]}
            alt={view}
            fill
            className="object-contain"
            priority
          />
        </div>

        {/* Show toggle only in configure mode */}
        {mode === "configure" && (
          <ToggleGroup
            type="single"
            value={view}
            onValueChange={(val: "exterior" | "interior") => {
              if (val) setView(val);
            }}
            className="mt-6 bg-white rounded-full"
          >
            <ToggleGroupItem
              value="exterior"
              className="text-sm bg-white data-[state=on]:bg-black data-[state=on]:text-white tracking-widest first:rounded-full px-4"
            >
              Exterior
            </ToggleGroupItem>
            <ToggleGroupItem
              value="interior"
              className="text-sm bg-white data-[state=on]:bg-black data-[state=on]:text-white tracking-widest last:rounded-full px-4"
            >
              Interior
            </ToggleGroupItem>
          </ToggleGroup>
        )}

        {/* Show reservation summary only in reservation mode */}
        {mode === "reservation" && (
          <div className="w-full mt-6">
            <div className="flex flex-col md:flex-row items-start md:items-end gap-2 justify-between mb-4 pb-2 border-b">
              <h3 className="uppercase font-semibold text-lg tracking-wider">
                Reservation Summary
              </h3>
              <Button
                variant="link"
                className="uppercase font-semibold text-sm tracking-wider space-x-2 cursor-pointer"
                onClick={() => router.push("/vehicles/1")}
              >
                <PencilIcon className="h-4 w-4" />
                Edit Order
              </Button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-y-3 gap-x-6 tracking-wider">
              {summaryList.map((item, i) => (
                <InfoRow key={i} label={item.label} value={item.value || ""} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
