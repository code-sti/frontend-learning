"use client";

import { Button } from "@/components/ui/button";
import VehicleViewer from "@/components/vehicles/VehicleViewer";
import ContactForm from "@/components/vehicles/ContactForm";
import { InfoRow } from "@/components/vehicles/InfoRow";
import { PageHeader } from "@/components/PageHeader";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { Vehicle } from "@/types";
import { getVehicleById } from "@/api/vehicles";

export default function ReservePage() {
  const params = useParams();
  const id = Array.isArray(params.id)
    ? parseInt(params.id[0])
    : parseInt(params.id || "");
  const [vehicle, setVehicle] = useState<Vehicle | null>(null);

  useEffect(() => {
    const fetchVehicle = async () => {
      const vehicle = await getVehicleById(id);
      setVehicle(vehicle);
    };
    fetchVehicle();
  }, [id]);

  if (!vehicle) return <div>Loading...</div>;
  return (
    <div className="flex flex-col min-h-screen">
      <div className="flex-1 container mx-auto p-4 pb-40 sm:pb-32">
        <PageHeader title={vehicle.model} subtitle={vehicle.specs} />
        <main className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
          <div>
            <VehicleViewer mode="reservation" vehicle={vehicle} />
          </div>
          <div>
            <h3 className="uppercase font-semibold text-lg pb-6 tracking-wider">
              Contact Details
            </h3>
            <ContactForm />
          </div>
        </main>
      </div>
      <div className="fixed bottom-0 left-0 right-0 bg-white p-4 flex flex-col sm:flex-row items-center justify-between gap-4 md:gap-2 shadow-md">
        <div>
          <div className="text-sm tracking-wider">{vehicle.model}</div>
          <div className="text-xs text-secondary">{vehicle.specs}</div>
        </div>
        <div className="flex gap-8 w-auto items-center">
          <InfoRow
            label="Due Today ( Refundable )"
            value="₵25,795"
            valueClassName="text-lg font-bold tracking-widest"
            isIcon
          />
          <Button className="flex-1 sm:flex-none rounded-full uppercase text-sm cursor-pointer">
            Pay Your Deposit
          </Button>
        </div>
      </div>
    </div>
  );
}
