'use client'

import React from 'react'
import { Button } from "@/components/ui/button"
import { useFormStore } from '../Components/Store'
import { SocialPlatform } from './SocialPlatform';
import  Website  from './Website';
import { BusinessMode } from './BusinessMode';

export default function SecondSlide() {

    const { nextStep } = useFormStore();
    return (
        <div className='flex flex-col gap-6'>
        <SocialPlatform />
        <Website />
        <BusinessMode />           

        <Button type="button" onClick={nextStep} variant="outline" className="bg-[#B40FBF] text-white ">Next</Button>

        </div>
    )
}
