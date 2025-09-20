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
import { WebsiteList } from './WebsiteList';
import { useFormStore } from './Store';

export default function Website() {

    const { formData, updateForm } = useFormStore();

    return (
        <div className='flex flex-col gap-5'>
            <div>
                <Label>Do you have a website?</Label>
                <Select
                    name="business_registered"
                    value={formData.website || ""} // Get value from store
                    onValueChange={(value) => updateForm({ website: value as "yes" | "no" })}
                >
                    <SelectTrigger className="w-full sm:w-[450px] md:w-full">
                        <SelectValue placeholder="Choose" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="yes">Yes</SelectItem>
                        <SelectItem value="no">No</SelectItem>
                    </SelectContent>
                </Select>

                {formData.website === "yes" && (
                    <div>
                        <WebsiteList />                        
                    </div>
                )}
            </div>
        </div>
    )
}
