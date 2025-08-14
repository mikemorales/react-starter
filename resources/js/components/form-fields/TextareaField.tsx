import React from "react";
import { Textarea } from "../ui/textarea";
import { Label } from "../ui/label";

interface TextareaFieldProps {
  label: string;
  name: string;
  placeholder?: string;
  error?: string;
  register: any;
  validation?: any;
  fullWidth?: boolean;
}

export const TextareaField: React.FC<TextareaFieldProps> = ({
  label,
  name,
  placeholder,
  error,
  register,
  validation,
  fullWidth
}) => (
  <div className={`space-y-2 ${fullWidth ? 'col-span-2' : ''}`}>
    <Label htmlFor={name}>
      <span dangerouslySetInnerHTML={{ __html: label }} />
    </Label>
    <Textarea id={name} placeholder={placeholder} {...register(name, validation)} />
    {error && <span className="text-sm text-red-500">{error}</span>}
  </div>
);
