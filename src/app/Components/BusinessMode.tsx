"use client"

import * as React from "react"
import { ChevronDown } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Command, CommandGroup, CommandItem } from "@/components/ui/command"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { useFormStore } from "./Store"


const options = [
  { value: "facebook", label: "Facebook Marketplace" },
  { value: "instagram", label: "Instagram" },
  { value: "whatsapp", label: "Whatsapp Busineses" },
  { value: "jumia", label: "Jumia" },
  { value: "konga", label: "Konga" }
]

export function BusinessMode() {
  // const [selected, setSelected] = React.useState<string[]>([])
  const { formData, updateForm } = useFormStore();
  const selected = formData.business_modes || []

  const toggleOption = (value: string) => {
    const newSelected = selected.includes(value)
      ? selected.filter((v) => v !== value)
      : [...selected, value]

    updateForm({ business_modes: newSelected })
  }

    return (
      <div className="flex flex-col gap-3">
        <Label>How many of the following modes apply to your businness? <br />Click all that apply.</Label>
        <Popover>
          <PopoverTrigger asChild>
            <Button
              variant="outline"
              role="combobox"
              className="w-full sm:w-[450px] md:w-full justify-between"
            >
              Select options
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