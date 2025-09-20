import React from 'react'
import  BusinessYears  from './BusinessYears'
import OnlyBusiness from './OnlyBusiness'
import CooperateAccount from './CooperateAccount'
import { useFormStore } from './Store'
import { Button } from '@/components/ui/button'
import { ShortMedium } from './ShortMedium'
import Review from './Review'

export default function ThirdSlide() {

  const { formData }= useFormStore()

   const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Final Data:", formData)
    alert(JSON.stringify(formData, null, 2))
  }


  return (
    <form onSubmit={handleSubmit}> 
    <div className='flex flex-col gap-5'>
      <BusinessYears />
      <OnlyBusiness />
      <CooperateAccount />
      <ShortMedium />
      <Review />
    </div>

    <Button type="submit" variant="outline" className="bg-[#B40FBF] text-white mt-3 w-full ">Sumbit</Button>
    </form>
  )
}
