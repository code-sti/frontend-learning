"use client"

import {
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Control, FieldValues, Path } from "react-hook-form"

interface FormInputProps<T extends FieldValues> {
  control: Control<T>
  name: Path<T>
  label: string
  type?: string
  placeholder?: string
}
export function FormInput<T extends FieldValues>({
  control,
  name,
  label,
  type = "text",
  placeholder,
}: FormInputProps<T>) {
  return (
    <FormField
      control={control}
      name={name}
      render={({ field }) => (
        <FormItem>
          <FormLabel className="font-base tracking-wider text-sm md:text-base">{label}</FormLabel>
          <FormControl>
            <Input type={type} placeholder={placeholder} {...field} className="border-[#CBCBCB] shadow-none rounded-sm !py-5 font-light text-secondary text-sm "/>
          </FormControl>
          <FormMessage />
        </FormItem>
      )}
    />
  )
}
