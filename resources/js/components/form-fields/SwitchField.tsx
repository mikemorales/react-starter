import React from "react";
import { Switch } from "../ui/switch";
import { Label } from "../ui/label";

interface SwitchFieldProps {
  label: string;
  name: string;
  checked: boolean;
  error?: string;
  disabled?: boolean;
  inlineFlag?: boolean; // Indica si el campo debe mostrarse en una sola línea
  onChange: (checked: boolean) => void;
}

export const SwitchField: React.FC<SwitchFieldProps> = ({
  label,
  name,
  checked,
  error,
  disabled,
  inlineFlag = false,
  onChange
}) => (
  <div className="space-y-2">
    {!inlineFlag && (
      <Label htmlFor={name}>
        <span dangerouslySetInnerHTML={{ __html: label }} />
      </Label>
    )}
    <div className="flex items-center space-x-2">
      <Switch
        id={name}
        checked={checked}
        onCheckedChange={onChange}
        disabled={disabled}
      />
      {inlineFlag && (
        <span 
          className="text-sm font-medium" 
          dangerouslySetInnerHTML={{ __html: label }} 
        />
      )}
    </div>
    {error && <span className="text-sm text-red-500">{error}</span>}
  </div>
);