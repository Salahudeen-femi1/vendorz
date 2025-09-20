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
import OnlyBusinessOption from './OnlyBusinessOption'


export default function CooperateAccount() {

    const { formData, updateForm } = useFormStore();
    return (
        <div className='flex flex-col gap-3'>
            <Label>Is this only your only businness</Label>
            <Select
                name="business_registered"
                value={formData.business_registered || ""}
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

            {formData.business_registered === "no" && (
                <div>
                    <OnlyBusinessOption />
                </div>
            )}
        </div>
    )
}
