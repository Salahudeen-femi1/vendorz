'use client'

import React from 'react'
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"

import { Label } from "@/components/ui/label"
import { useFormStore } from '../Components/Store'


export default function BusinessYear() {

    const { formData, updateForm } = useFormStore();

    return (
        <div className='flex flex-col gap-3'>
            <Label>How long have you been in business?</Label>
            <Select
                name="business_years" // Changed name to be more descriptive
                value={formData.business_years || ""} // Get value from store
                onValueChange={(value) => updateForm({ business_years: value })}
            >
                <SelectTrigger className="w-full sm:w-[450px] md:w-full">
                    <SelectValue placeholder="Choose" />
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value="less_than_1_year">Less than 1 year</SelectItem>
                    <SelectItem value="1-5_years">1-5 years</SelectItem>
                    <SelectItem value="5-10_years">5-10 years</SelectItem>
                    <SelectItem value="More_than_10_years">More than 10 years</SelectItem>
                </SelectContent>
            </Select>
        </div>
    )
}
