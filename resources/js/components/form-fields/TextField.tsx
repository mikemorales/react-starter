import React from "react";
import { Input } from "../ui/input";
import { Label } from "../ui/label";

interface TextFieldProps {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
  error?: string;
  register: any;
  validation?: any;
  disabled?: boolean;
  readonly?: boolean;
}

export const TextField: React.FC<TextFieldProps> = ({
  label,
  name,
  type = "text",
  placeholder,
  error,
  register,
  validation,
  disabled = false,
  readonly = false
}) => (
  <div className="space-y-2">
    <Label htmlFor={name}>
      <span dangerouslySetInnerHTML={{ __html: label }} />
    </Label>
    <Input 
      id={name} 
      type={type} 
      placeholder={placeholder} 
      disabled={disabled}
      readOnly={readonly}
      {...register(name, validation)} 
    />
    {error && <span className="text-sm text-red-500">{error}</span>}
  </div>
);
