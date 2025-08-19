"use client";

import { useState } from "react";
import { CircleMinus, CirclePlus } from "lucide-react";
import { InfoRow } from "@/components/vehicles/InfoRow";

interface DetailItem {
  name: string;
  value: string;
}

interface DetailsSectionProps {
  title: string;
  details: DetailItem[];
}

export default function DetailsSection({
  title,
  details,
}: DetailsSectionProps) {
  const [expanded, setExpanded] = useState(false);

  // show only 2 items when collapsed
  const visibleDetails = expanded ? details : details.slice(0, 2);

  return (
    <div className="space-y-4">
      <h3 className="uppercase font-base text-sm border-b pb-3 tracking-widest">
        {title}
      </h3>

      <div className="grid grid-cols-2 gap-y-3 gap-x-6 tracking-wider">
        {visibleDetails.map((item, i) => (
          <InfoRow key={i} label={item.name} value={item.value} valueClassName="font-normal"/>
        ))}
      </div>

      {/* Toggle button */}
      {details.length > 2 && (
        <button
          onClick={() => setExpanded(!expanded)}
          className="flex items-center gap-2 text-base font-semibold cursor-pointer tracking-widest uppercase"
        >
          {expanded ? (
            <>
              <CircleMinus className="h-5 w-5 font-semibold" /> Hide details
            </>
          ) : (
            <>
              <CirclePlus className="h-5 w-5 font-semibold" /> See all details
            </>
          )}
        </button>
      )}
    </div>
  );
}
