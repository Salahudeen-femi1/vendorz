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


export default function ReviewOptions() {

    const { formData, updateForm } = useFormStore();

    const options = [
        { value: "blocked_customer", label: "I blocked the person from my comment section and..." },
        { value: "reached_out", label: "I reached out privately to the customer to address the issue" },
        { value: "posted_screenshot", label: "I posted screenshot and evidence of my own position and how it was resolved" },
        { value: "Ignored", label: "I ignore the review and continued my business" }
    ]

    return (
        <div className='flex flex-col gap-3'>
            <div>
                <Label>If yes, How did you resolve it?</Label>
                <Select
                    name="review_options" // Changed name to be more descriptive
                    value={formData.review_options || ""} // Get value from store
                    onValueChange={(value) => updateForm({ review_options: value })}
                >
                    <SelectTrigger className="w-full sm:w-[450px] md:w-full">
                        <SelectValue placeholder="Choose" />
                    </SelectTrigger>
                    <SelectContent>
                        {
                            options.map((option) => (
                                <SelectItem key={option.value} value={option.value}
                                    className={formData.review_options === option.value ? " bg-[#B40FBF] text-white" : "red"}
                                >
                                    {
                                        option.label
                                    }
                                </SelectItem>
                            ))
                        }
                    </SelectContent>
                </Select>
            </div>
        </div>
    )
}
