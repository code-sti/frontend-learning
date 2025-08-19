"use client";

import Image from "next/image";
import { CircleDot, Fuel, Info } from "lucide-react";
import AutoTransmission from "../icons/autoTransmission";
import SeatRecline from "../icons/seatRecline";
import { Button } from "../ui/button";
import { Vehicle } from "@/types";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useCompareStore } from "@/store/compareStore";

export function VehicleCard(vehicle: Vehicle) {
  const {
    id,
    model,
    specs,
    status,
    transmission,
    seats,
    color,
    fuel,
    price,
    reserveAmount,
    imageUrl,
  } = vehicle;
  const router = useRouter();
  const { selected, addVehicle, removeVehicle } = useCompareStore();

  const isSelected = selected.some((v) => v.id === id);

  return (
    <div
      className={`bg-white rounded-md p-4 flex flex-col gap-3 cursor-pointer transition 
        ${isSelected && "border border-black shadow-lg"}`}
      onClick={() => (isSelected ? removeVehicle(vehicle.id) : addVehicle(vehicle))}
    >
      {/* Top row: title + checkbox */}
      <div className="flex justify-between items-start">
        <div>
          <h3 className="text-lg font-bold uppercase">{model}</h3>
          <p className="text-xs text-black mt-5">{specs}</p>
        </div>
        <input
          type="checkbox"
          checked={isSelected}
          readOnly
          className="w-5 h-5 border-black rounded-sm accent-black cursor-pointer"
        />
      </div>

      {/* Car image */}
      <div className="w-full flex justify-center">
        {imageUrl ? (
          <Image
            src={imageUrl}
            alt={model}
            width={240}
            height={140}
            className="object-contain"
          />
        ) : (
          <div className="h-[140px] flex items-center justify-center text-black text-sm">
            No Image
          </div>
        )}
      </div>

      {/* Features row */}
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
        <div className="flex items-center gap-1 text-[#858585]">
          <CircleDot
            className={`w-4 h-4 ${
              status === "In stock" ? "text-green-500" : "text-black"
            }`}
          />{" "}
          {status}
        </div>
        <div className="flex items-center gap-1 text-[#858585]">
          <AutoTransmission /> {transmission}
        </div>
        <div className="flex items-center gap-1 text-[#858585]">
          <SeatRecline /> {seats}
        </div>
        <div className="flex items-center gap-1 text-[#858585]">
          <span className="w-2.5 h-2.5 rounded-full bg-gray-400"></span> {color}
        </div>
        <div className="flex items-center gap-1 text-[#858585]">
          <Fuel className="w-4 h-4 text-black" /> {fuel}
        </div>
      </div>

      {/* Price section */}
      <div className="border-t border-b py-3">
        <div className="flex items-center gap-1 font-bold text-lg">
          {price}
          <Info size={14} className="text-black" />
        </div>
        <p className="text-xs text-black">Reserve now for {reserveAmount}</p>
      </div>

      {/* Explore button */}
      <Button
        className="rounded-full hover:bg-white hover:border hover:border-black hover:text-black cursor-pointer"
        type="button"
        onClick={(e) => {
          e.stopPropagation(); // prevent toggle select when pressing button
          router.push(`/vehicles/${id}`);
        }}
      >
        EXPLORE
      </Button>
    </div>
  );
}
