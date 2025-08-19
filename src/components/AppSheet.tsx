"use client"

import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTrigger,
} from "@/components/ui/sheet"
import { ReactNode } from "react"

interface AppSheetProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  trigger?: ReactNode
  title?: string
  side?: "top" | "bottom" | "left" | "right"
  children: ReactNode
}

export function AppSheet({
  open,
  onOpenChange,
  trigger,
  title,
  side = "right",
  children,
}: AppSheetProps) {
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      {trigger && <SheetTrigger asChild>{trigger}</SheetTrigger>}

      <SheetContent side={side} className="p-0 w-80">
        {title && (
          <SheetHeader className="p-4 font-semibold text-lg border-b">
            {title}
          </SheetHeader>
        )}
        <div className="p-4">{children}</div>
      </SheetContent>
    </Sheet>
  )
}
