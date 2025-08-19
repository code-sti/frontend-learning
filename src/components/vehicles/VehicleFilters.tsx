"use client";

import Image from "next/image";
import { Slider } from "@/components/ui/slider";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { Accordion } from "@/components/ui/accordion";
import { X } from "lucide-react";
import { Filters } from "@/types";
import FilterAccordionItem from "@/components/vehicles/FilterAccordionItem";

interface VehicleFiltersProps {
  filters: Filters;
  onFilterChange: (filterName: keyof Filters, value: unknown) => void;
  onClearFilters: () => void;
}

const carModels = [
  { name: "Almera", img: "/images/image 55.png" },
  { name: "Navara", img: "/images/image 55.png" },
  { name: "Patrol", img: "/images/image 55.png" },
  { name: "X-Trail", img: "/images/image 55.png" },
  { name: "Kicks", img: "/images/image 55.png" },
  { name: "NAVARA DOUBLE CAB", img: "/images/image 55.png" },
];

const seatOptions = ["5 Seats", "5-7 Seats"];
const doorOptions = ["5 Doors"];
const categoryOptions = ["SUV"];

export default function VehicleFilters({ filters, onFilterChange, onClearFilters }: VehicleFiltersProps) {
  return (
    <div className="w-full md:w-78 bg-white border rounded-lg p-2">
      <div className="flex justify-between items-center p-2">
        <h3 className="font-semibold">Filters</h3>
        <Button variant="ghost" size="sm" onClick={onClearFilters} className="text-xs">
          <X className="w-4 h-4 mr-1" />
          Clear all
        </Button>
      </div>
      <Accordion type="multiple" defaultValue={["model", "price"]} className="w-full space-y-2">
        <FilterAccordionItem value="model" title="Model">
          <div className="grid grid-cols-3 gap-3 pt-2">
            {carModels.map((model) => (
              <div
                key={model.name}
                onClick={() => onFilterChange('model', model.name)}
                className={`border rounded-md p-2 flex flex-col items-center space-y-1 cursor-pointer transition ${filters.model.includes(model.name) ? 'border-black' : 'hover:border-gray-400'}`}
              >
                <Image
                  src={model.img}
                  alt={model.name}
                  width={64}
                  height={48}
                  className="object-contain"
                />
                <span className="text-xs font-medium text-center">{model.name}</span>
              </div>
            ))}
          </div>
        </FilterAccordionItem>

        <FilterAccordionItem value="price" title="Price">
          <div className="space-y-2 pt-2">
            <Slider
              value={filters.price}
              onValueChange={(value) => onFilterChange('price', value)}
              min={1000000}
              max={1500000}
              step={10000}
            />
            <div className="flex justify-between text-sm">
              <span>CHF{filters.price[0].toLocaleString()}</span>
              <span>CHF{filters.price[1].toLocaleString()}</span>
            </div>
          </div>
        </FilterAccordionItem>

        <FilterAccordionItem value="seats" title="Number of Seats">
          <div className="flex gap-2 pt-2">
            {seatOptions.map(option => (
              <Button
                key={option}
                variant={filters.seats.includes(option) ? "default" : "outline"}
                size="sm"
                className="text-xs h-8"
                onClick={() => onFilterChange('seats', option)}
              >
                {option}
              </Button>
            ))}
          </div>
        </FilterAccordionItem>

        <FilterAccordionItem value="doors" title="Number of Doors">
          <div className="flex gap-2 pt-2">
            {doorOptions.map(option => (
              <Button
                key={option}
                variant={filters.doors.includes(option) ? "default" : "outline"}
                size="sm"
                className="text-xs h-8"
                onClick={() => onFilterChange('doors', option)}
              >
                {option}
              </Button>
            ))}
          </div>
        </FilterAccordionItem>

        <FilterAccordionItem value="category" title="Category">
          <div className="space-y-2 pt-2">
            {categoryOptions.map(option => (
              <label
                key={option}
                htmlFor={option}
                className="flex items-center space-x-2 cursor-pointer"
              >
                <Checkbox
                  id={option}
                  checked={filters.category.includes(option)}
                  onCheckedChange={() => onFilterChange('category', option)}
                  className="border border-black"
                />
                <span className="text-sm">{option}</span>
              </label>
            ))}
          </div>
        </FilterAccordionItem>
      </Accordion>
    </div>
  );
}
