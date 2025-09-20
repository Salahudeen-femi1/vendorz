"use client"

import * as React from "react"
import { ChevronDown } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Command, CommandGroup, CommandItem } from "@/components/ui/command"
import { Checkbox } from "@/components/ui/checkbox"
import { useFormStore } from "./Store"
import { Label } from "@/components/ui/label"

const options = [
  { value: "physical_store", label: "Open your first physical store" },
  { value: "move__business_online", label: "Move your business online" },
  { value: "more_location", label: "Expand to more locations" },
  { value: "none", label: "None of the above" }
]

export function ShortMedium() {

  // const [selected, setSelected] = React.useState<string[]>([])
  const { formData, updateForm } = useFormStore();
  const selected = formData.short_medium || []

  const toggleOption = (value: string) => {
    const newSelected = selected.includes(value)
      ? selected.filter((v) => v !== value)
      : [...selected, value]

    updateForm({ short_medium: newSelected })
  }

  return (
    <div className="mt-4 flex flex-col gap-3">
      <Label>Which of the following is one of your short-medium plans for your busiiness. Click all all that aplly.</Label>
      <Popover>
        <PopoverTrigger asChild>
          <Button
            variant="outline"
            role="combobox"
            className="w-full sm:w-[450px] md:w-full justify-between"
          >
            Select
            <ChevronDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-[410px] p-0">
          <Command>
            <CommandGroup>
              {options.map((opt) => (
                <CommandItem
                  key={opt.value}
                  onSelect={() => toggleOption(opt.value)}
                >
                  <Checkbox
                    checked={selected.includes(opt.value)}
                    onCheckedChange={() => toggleOption(opt.value)}
                    className="mr-2"
                  />
                  {opt.label}
                </CommandItem>
              ))}
            </CommandGroup>
          </Command>
        </PopoverContent>
      </Popover>
    </div>
  )
}