"use client"

import React from "react"
import FirstSlide from "./Components/FirstSlide"
import { useFormStore } from "./Components/Store"
import SecondSlide from "./Components/SecondSlide"
import ThirdSlide from "./Components/ThirdSlide"

export default function Page() {
  const step = useFormStore((state) => state.step)

  return (
    <div>
      <p className="mb-2">Kindly put the necessary correct information for the questionaire</p>

      <div className="flex flex-col gap-">
        {step === 1 && <FirstSlide />}
        {step === 2 && <SecondSlide />}
        {step === 3 && <ThirdSlide/>}
      </div>
    </div>
  )
}
