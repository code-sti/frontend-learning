"use client";

import { Button } from "@/components/ui/button";
import VehicleOverview from "@/components/vehicles/VehicleOverview";
import CheckoutSteps from "@/components/vehicles/CheckoutSteps";
import DetailsSection from "@/components/vehicles/DetailsSection";
import { FAQs } from "@/components/vehicles/FAQs";
import VehicleViewer from "@/components/vehicles/VehicleViewer";
import { InfoRow } from "@/components/vehicles/InfoRow";
import { PageHeader } from "@/components/PageHeader";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Vehicle } from "@/types";
import { getVehicleById } from "@/api/vehicles";

export default function VehicleDetailPage() {
  const router = useRouter();
  const params = useParams();
  const id =  Array.isArray(params.id) ? parseInt(params.id[0]) : parseInt(params.id || '');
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
      <div className="flex-1 container mx-auto p-4 pb-40 sm:pb-32 md:pb-8">
        <PageHeader title={vehicle.model} subtitle={vehicle.specs} />
        <main className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
          <div>
            <VehicleViewer vehicle={vehicle} />
          </div>
          <div className="space-y-10">
            <VehicleOverview vehicle={vehicle} />
            <CheckoutSteps />
          </div>
        </main>
        <div className="py-16 md:px-16 space-y-16">
          {/* Specs & Features */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <DetailsSection
              title="Technical Specifications"
              details={vehicle.techSpecs}
            />
            <DetailsSection
              title="Design & Features"
              details={vehicle.features}
            />
          </div>

          {/* FAQs */}
          <FAQs items={vehicle.faqs} />
        </div>
      </div>

      {/* Sticky bottom bar */}
      <div className="fixed bottom-0 left-0 right-0 bg-white p-4 flex flex-col sm:flex-row items-center justify-between gap-4 md:gap-2 shadow-md">
        <div>
          <div className="text-sm tracking-wider">{vehicle.model}</div>
          <div className="text-xs text-secondary">
            {vehicle.specs}
          </div>
        </div>
        <div className="text-center sm:text-left flex gap-6">
          <InfoRow
            label="Total Amount"
            value={vehicle.price}
            valueClassName="text-lg font-bold tracking-widest"
            isIcon
          />
          <hr className="border h-auto" />
          <InfoRow
            label="Due Today ( Refundable )"
            value="₵25,795"
            valueClassName="text-lg font-bold tracking-widest"
            isIcon
          />
        </div>
        <div className="flex gap-2 w-auto">
          <Button
            className="flex-1 sm:flex-none rounded-full uppercase text-sm cursor-pointer"
            onClick={() => router.push(`/vehicles/${vehicle.id}/reserve`)}
          >
            Reserve Now
          </Button>
          <Button
            variant="outline"
            className="flex-1 sm:flex-none rounded-full uppercase text-sm cursor-pointer"
          >
            Book a Test Drive
          </Button>
        </div>
      </div>
    </div>
  );
}
