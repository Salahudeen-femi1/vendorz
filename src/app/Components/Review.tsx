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
import ReviewOptions from './ReviewOptions';


export default function Review() {

    const { formData, updateForm } = useFormStore();

    return (
        <div className='flex flex-col gap-3'>
            <div>

                <Label className='mb-2'>have you ever had a bad review?</Label>
                <Select
                    name="review"
                    value={formData.review || ""} // Get value from store
                    onValueChange={(value) => updateForm({ review: value as "yes" | "no" })}
                >
                    <SelectTrigger className="w-full sm:w-[450px] md:w-full">
                        <SelectValue placeholder="Choose" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="yes">Yes</SelectItem>
                        <SelectItem value="no">No</SelectItem>
                    </SelectContent>
                </Select>

                {formData.review === "yes" && (
                    <div>
                        <ReviewOptions />
                    </div>
                )}
            </div>
        </div>
    )
}
