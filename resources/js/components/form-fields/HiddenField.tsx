"use client"

import { UseFormRegister } from "react-hook-form"

interface HiddenFieldProps {
  name: string;
  register: UseFormRegister<any>;
  defaultValue?: any;
}

export function HiddenField({ name, register, defaultValue }: HiddenFieldProps) {
  return (
    <input
      type="hidden"
      {...register(name)}
      defaultValue={defaultValue}
    />
  )
}
