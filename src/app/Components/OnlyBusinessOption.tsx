import React from 'react'
import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'
import { useFormStore } from './Store';

export default function OnlyBusinessOption() {

  const { updateForm } = useFormStore();

  return (
    <div className="grid w-full sm:w-[450px] md:w-full items-center gap-2 mt-4">
      <Label htmlFor="number">If no kindly input the name of other Business(es)</Label>
      <Input type="text" placeholder="Enter name"
        onChange={(e) => updateForm({ other_business_name: e.target.value })}
      />
    </div>
  )
}
