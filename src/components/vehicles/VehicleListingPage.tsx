"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Filter } from "lucide-react";
import { VehicleCard } from "@/components/vehicles/VehicleCard";
import { Vehicle, Filters } from "@/types";
import dynamic from "next/dynamic";
import { getAllVehicles } from "@/api/vehicles";
import { AppSheet } from "@/components/AppSheet";
import { AppDropdown } from "@/components/AppDropdown";
import { CompareBar } from "./CompareBar";
import { VehicleListingSkeleton } from "../skeleton/VehicleListingSkeleton";

const VehicleFilters = dynamic(
  () => import("@/components/vehicles/VehicleFilters")
);

export default function VehicleListingPage() {
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState(false);
  const [sortOption, setSortOption] = useState("Price (Low to High)");
  const [filters, setFilters] = useState<Filters>({
    model: [],
    price: [1000000, 2000000],
    seats: [],
    doors: [],
    category: [],
  });

  useEffect(() => {
    const fetchVehicles = async () => {
      setLoading(true);
      const data = await getAllVehicles();
      setVehicles(data);
      setLoading(false);
    };
    fetchVehicles();
  }, []);

  const handleFilterChange = (filterName: keyof Filters, value: unknown) => {
    setFilters((prev) => {
      if (filterName === "price") {
        if (
          Array.isArray(value) &&
          typeof value[0] === "number" &&
          typeof value[1] === "number"
        ) {
          return { ...prev, price: value as [number, number] };
        }
      } else {
        if (typeof value === "string") {
          const currentValues = prev[filterName];
          const newValues = currentValues.includes(value)
            ? currentValues.filter((v) => v !== value)
            : [...currentValues, value];
          return { ...prev, [filterName]: newValues };
        }
      }
      return prev;
    });
  };

  const handleClearFilters = () => {
    setFilters({
      model: [],
      price: [1000000, 1500000],
      seats: [],
      doors: [],
      category: [],
    });
  };

  const filteredVehicles = vehicles.filter((vehicle) => {
    const { model, price, seats, category, doors } = filters;
    const vehiclePrice = parseInt(vehicle.price.replace(/[^0-9]/g, ""));

    if (model.length > 0 && !model.includes(vehicle.model)) {
      return false;
    }
    if (price && (vehiclePrice < price[0] || vehiclePrice > price[1])) {
      return false;
    }
    if (seats.length > 0 && !seats.includes(vehicle.seats)) {
      return false;
    }
    if (doors.length > 0 && !doors.includes(vehicle.doors!)) {
      return false;
    }
    if (category.length > 0 && !category.includes(vehicle.category!)) {
      return false;
    }
    return true;
  });

  if (loading) {
    return <VehicleListingSkeleton />;
  }

  if (!filteredVehicles || filteredVehicles.length === 0) {
    return <p className="text-center text-gray-500">No vehicles found</p>;
  }

  return (
    <div className="flex flex-col md:flex-row gap-6">
      {/* Mobile filter button */}
      <div className="md:hidden flex justify-between items-center mb-4">
        <span className="text-sm text-secondary">
          {filteredVehicles.length} Vehicles Available
        </span>
        <AppSheet
          open={open}
          onOpenChange={setOpen}
          title="Filters"
          side="left"
          trigger={
            <Button variant="outline" size="sm">
              <Filter className="w-4 h-4 mr-2" /> Filters
            </Button>
          }
        >
          <VehicleFilters
            filters={filters}
            onFilterChange={handleFilterChange}
            onClearFilters={handleClearFilters}
          />
        </AppSheet>
      </div>

      {/* Desktop Filters */}
      <div className="hidden md:block">
        <VehicleFilters
          filters={filters}
          onFilterChange={handleFilterChange}
          onClearFilters={handleClearFilters}
        />
      </div>

      {/* Vehicle list */}
      <div className="flex-1 space-y-4">
        <div className="hidden md:flex justify-between items-center">
          <span className="text-sm text-black">
            {filteredVehicles.length} Vehicles Available
          </span>
          <AppDropdown
            value={sortOption}
            onChange={setSortOption}
            options={[
              { label: "Price (Low to High)", value: "Price (Low to High)" },
              { label: "Price (High to Low)", value: "Price (High to Low)" },
            ]}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filteredVehicles.map((vehicle) => (
            <VehicleCard key={vehicle.id} {...vehicle} />
          ))}
          <CompareBar />
        </div>
      </div>
    </div>
  );
}
