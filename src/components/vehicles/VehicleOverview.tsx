import { Info } from "lucide-react";
import { InfoRow } from "@/components/vehicles/InfoRow";
import { Vehicle } from "@/types";

interface VehicleOverviewProps {
  vehicle: Vehicle;
}

export default function VehicleOverview({ vehicle }: VehicleOverviewProps) {
  const overviewData = [
    { label: "Grade", value: vehicle.model },
    { label: "Exterior Colour", value: vehicle.color },
    { label: "Fuel", value: vehicle.fuel },
    { label: "Transmission", value: vehicle.transmission },
    { label: "Seats", value: vehicle.seats },
  ];
  return (
    <div className="">
      {/* Price */}
      <div className="flex items-center space-x-2 mb-4">
        <p className="text-2xl md:text-3xl font-bold tracking-widest">
          {vehicle.price}
        </p>
        <Info className="h-5 w-5 text-black" />
      </div>

      {/* Overview */}
      <div className="border-t border-b py-4">
        <h2 className="text-sm font-semibold tracking-widest mb-4">OVERVIEW</h2>

        <div className="grid grid-cols-3 gap-y-4 gap-x-6 text-sm">
          {overviewData.map((item, i) => (
            <InfoRow
              key={i}
              label={item.label}
              value={item.value.toString()}
              valueClassName="font-normal"
            />
          ))}
        </div>
      </div>
    </div>
  );
}
