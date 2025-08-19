"use client";

import { useRouter } from "next/navigation";
import { ChevronLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

type PageHeaderProps = {
  title: string;
  subtitle?: string;
  onBack?: () => void;
};

export function PageHeader({ title, subtitle, onBack }: PageHeaderProps) {
  const router = useRouter();

  return (
    <div className="mb-6">
      {/* Back Button */}
      <Button
        variant="link"
        className="text-sm mb-4 font-light !p-0 cursor-pointer"
        onClick={onBack || (() => router.back())}
      >
        <ChevronLeft className="h-4 w-4 text-black !font-bold" /> Back
      </Button>

      {/* Title & Subtitle */}
      <div className="flex flex-col md:flex-row items-start md:items-end gap-2">
        <h1 className="text-2xl font-bold tracking-wider">{title}</h1>
        {subtitle && (
          <span className="text-sm text-black text-end tracking-wider font-light">
            {subtitle}
          </span>
        )}
      </div>
    </div>
  );
}
