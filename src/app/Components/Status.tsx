'use client'

import React from 'react'
import { ArrowLeft } from "lucide-react"
import { useFormStore } from './Store'

export default function Status() {

  const step = useFormStore((state) => (state.step))
  const prevStep = useFormStore((state) => (state.prevStep))


  const steps = [1, 2, 3]
  return (
    <div className='flex flex-col gap-4'>

      <div className='flex gap-5 items-center justify-center'>
        {steps.map((s, i) => (
          <React.Fragment key={s}>
            {/* Circle */}
            <div
              className={`w-9 h-8 flex items-center justify-center rounded-full 
              ${s <= step ? "bg-[#54AAAA] text-white font-semibold" : "bg-gray-300 text-black font-semibold"}`}
            >
              {s}
            </div>

            {/* Line (only between steps) */}
            {i <= steps.length - 1 && (
              <div
                className={`h-1 w-22 rounded-full 
                ${s <= step ? "bg-[#54AAAA]" : "bg-gray-300"}`}
              ></div>
            )}
          </React.Fragment>
        ))}

      </div>
      
      <div className="flex items-center space-x-30">
        <button type='button' onClick={prevStep} className="flex gap-2 text-[#B40FBF] items-center font-semibold ">
          <ArrowLeft size={20} />
          <label>Back</label>
        </button >
        <h2 className="text-center font-semibold">Vendor Setup</h2>
      </div>
    </div>
  )
}
