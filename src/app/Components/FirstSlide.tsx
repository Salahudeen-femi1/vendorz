'use client'

import React from 'react'
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"

import { Checkboxes } from "../Components/Checkboxes";
import { Platform } from "../Components/Platform";
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { useFormStore } from '../Components/Store'

export default function FirstSlide() {

    const { formData, updateForm, nextStep } = useFormStore();

    const handleNext = () => {
        // if (!formData.business_registered) {
        //     alert("Please select if your business is registered")
        //     return
        // }
        // if (!formData.business_registered) {
        //     alert("Please select if your business is registered")
        //     return
        // }

        // if (!formData.registration_number) {
        //     alert("Registration number is required")
        //     return
        // }

        // if (!formData.cac_file || !formData.logo_file) {
        //     alert("Please upload both CAC/SMEDAN and Logo files")
        //     return
        // }
        nextStep()
    }

    return (
        <div className='flex flex-col gap-3'>
            <div>
                <Label className='mb-2'>Is your business registered</Label>
                <Select
                    name="business_registered"
                    value={formData.business_registered || ""} // Get value from store
                    onValueChange={(value) => updateForm({ business_registered: value as "yes" | "no" })}
                >
                    <SelectTrigger className="w-full sm:w-[450px] md:w-full">
                        <SelectValue placeholder="Choose" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="yes">Yes</SelectItem> 
                        <SelectItem value="no">No</SelectItem>
                    </SelectContent>
                </Select>

                {formData.business_registered === "yes" && (
                    <div>
                        <Checkboxes />
                    </div>
                )}
            </div>

            <div className="grid w-full sm:w-[450px] md:w-full items-center gap-2">
                <Label htmlFor="number">Kindly input your registration number</Label>
                <Input type="text" placeholder="Enter number" required
                    onChange={(e) => updateForm({ registration_number: e.target.value })}
                />
            </div>

            <div className="grid w-full sm:w-[450px] md:w-full items-center gap-2">
                <Label htmlFor="file">CAC/SMEDAN</Label>
                <Input
                    id="file"
                    name="cac_file"
                    type="file"
                    accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
                    required
                    onChange={(e) => {
                        const file = e.target.files?.[0] || null
                        updateForm({ cac_file: file })
                    }}
                />
            </div>

            <div className="grid w-full sm:w-[450px] md:w-full items-center gap-2">
                <Label htmlFor="file">Logo</Label>
                <Input
                    id="file"
                    name="logo_file"
                    type="file"
                    accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
                    required
                    onChange={(e) => {
                        const file = e.target.files?.[0] || null
                        updateForm({ logo_file: file })
                    }}
                />
            </div>

            <Platform />

            <Button type="button" onClick={handleNext} variant="outline" className="bg-[#B40FBF] text-white ">Next</Button>

        </div>
    )
}
