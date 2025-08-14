import React, { useState } from "react";
import { Button } from "../ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover";
import { Calendar } from "../ui/calendar";
import { ChevronsUpDown } from "lucide-react";
import { Label } from "../ui/label";

interface DateFieldProps {
  label: string;
  name: string;
  value: string;
  placeholder?: string;
  error?: string;
  onChange: (value: string) => void;
}

export const DateField: React.FC<DateFieldProps> = ({
  label,
  name,
  value,
  placeholder,
  error,
  onChange
}) => {
  const [open, setOpen] = useState(false);

  const parseDBDate = (dateValue: any) => {
    if (!dateValue) return null;
    let dateString = dateValue;
    if (typeof dateString === "string") {
      dateString = dateString.trim();
      if (dateString.includes(" ")) dateString = dateString.split(" ")[0];
      if (dateString.includes("T")) dateString = dateString.split("T")[0];
    }
    try {
      const result = new Date(dateString + "T00:00:00");
      return !isNaN(result.getTime()) ? result : null;
    } catch {
      return null;
    }
  };

  const selectedDate = parseDBDate(value);

  return (
    <div className="space-y-2">
      <Label htmlFor={name}>
        <span dangerouslySetInnerHTML={{ __html: label }} />
      </Label>
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button
            variant="outline"
            className="w-full justify-between font-normal"
          >
            {selectedDate ? selectedDate.toLocaleDateString() : placeholder}
            <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-auto overflow-hidden p-0" align="start">
          <Calendar
            mode="single"
            selected={selectedDate || undefined}
            captionLayout="dropdown"
            fromYear={1900}
            toYear={2050}
            onSelect={date => {
              if (date) {
                const year = date.getFullYear();
                const month = String(date.getMonth() + 1).padStart(2, "0");
                const day = String(date.getDate()).padStart(2, "0");
                const localDateString = `${year}-${month}-${day}`;
                onChange(localDateString);
              } else {
                onChange("");
              }
              setOpen(false);
            }}
          />
        </PopoverContent>
      </Popover>
      {error && <span className="text-sm text-red-500">{error}</span>}
    </div>
  );
};
