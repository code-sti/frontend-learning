"use client"

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Button } from "@/components/ui/button"
import { ChevronDown } from "lucide-react"
import { ReactNode } from "react"

type Mode = "default" | "radio"

interface AppDropdownProps {
  trigger?: ReactNode
  options: { label: string; value: string }[]
  value?: string
  onChange?: (val: string) => void
  mode?: Mode
  align?: "start" | "center" | "end"
  className?: string
}

export function AppDropdown({
  trigger,
  options,
  value,
  onChange,
  mode = "radio",
  align = "end",
  className,
}: AppDropdownProps) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        {trigger ?? (
          <Button
            variant="outline"
            size="sm"
            className="min-w-[180px] justify-between"
          >
            {value ?? "Select"}
            <ChevronDown className="w-4 h-4" />
          </Button>
        )}
      </DropdownMenuTrigger>

      <DropdownMenuContent align={align} className={className ?? "w-[200px]"}>
        {mode === "radio" ? (
          <DropdownMenuRadioGroup value={value} onValueChange={onChange}>
            {options.map((opt) => (
              <DropdownMenuRadioItem key={opt.value} value={opt.value}>
                {opt.label}
              </DropdownMenuRadioItem>
            ))}
          </DropdownMenuRadioGroup>
        ) : (
          options.map((opt) => (
            <DropdownMenuItem
              key={opt.value}
              onClick={() => onChange?.(opt.value)}
            >
              {opt.label}
            </DropdownMenuItem>
          ))
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
