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


export default function CooperateAccount() {

    const { formData, updateForm } = useFormStore();

    return (
        <div className='flex flex-col gap-2'>
            <Label>Do you have a cooperate account for your business(es)</Label>
            <Select
                name="corporate_account" // Changed name to be more descriptive
                value={formData.corporate_account || ""} // Get value from store
                onValueChange={(value) => updateForm({ corporate_account: value as "yes" | "no" })}
            >
                <SelectTrigger className="w-full sm:w-[450px] md:w-full">
                    <SelectValue placeholder="Choose" />
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value="yes">Yes</SelectItem>
                    <SelectItem value="no">No</SelectItem>
                </SelectContent>
            </Select>
        </div>
    )
}
