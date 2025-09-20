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
  { value: "dhl_express", label: "DHL Express" },
  { value: "ups", label: "UPS" },
  { value: "gigl", label: "GIGL" },
  { value: "fedex", label: "Fedex" },
  { value: "Govada", label: "Govada" },
  { value: "kwik", label: "Kwik" },
  { value: "courier_plus", label: "Courier Plus" },
  { value: "sendBox", label: "SendBox" },
  { value: "ews_speed_post", label: "EMS Speed Post" },
]

export function Platform() {
  // const [selected, setSelected] = React.useState<string[]>([])
  const { formData, updateForm } = useFormStore()
  const selected = formData.platforms || []

  const toggleOption = (value: string) => {

    const newSelected = selected.includes(value)
      ? selected.filter((v) => v !== value)
      : [...selected, value]

    updateForm({ platforms: newSelected })
  }

  return (
    <div className="mt-2 flex flex-col gap-2">
      <Label>Which of the following platforms have you used before or currently use in your busiiness? Click all that apply</Label>
      <Popover>
        <PopoverTrigger asChild>
          <Button
            variant="outline"
            role="combobox"
            className=" w-full sm:w-[450px] md:w-full justify-between"
          >
            Select options
            <ChevronDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-[410px]  p-0">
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