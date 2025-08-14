import React from "react";
import { Controller, Control, UseFormReturn  } from "react-hook-form";
import { Editor } from '@tinymce/tinymce-react';
//import type { FieldComponentProps } from "./types";
import type { FormField } from "@/types/form-schema";

interface FieldComponentProps {
  field: FormField;
  control: Control<any>;
  form: UseFormReturn<any>;
  onFieldChange?: (name: string, value: any) => void;
  previews?: Record<string, string>;
  onRemoveAvatar?: () => void;
  handleFileChange?: (file: File | null, onChange: (value: any) => void, fieldName: string) => void;
  normalizeText?: (text: string) => string;
  initialValues?: any;
  schema?: any;
}


export function RichTextField({ field, control }: FieldComponentProps) {
  return (
    <div className="space-y-2">
      {field.label && (
        <label 
          htmlFor={field.name} 
          className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
          dangerouslySetInnerHTML={{ __html: field.label }}
        />
      )}
      <Controller
        name={field.name}
        control={control}
        rules={field.validation}
        render={({ field: { onChange, value } }) => (
          <Editor
            apiKey={import.meta.env.VITE_TINYMCE_API_KEY}
            value={value || ''}
            init={{
              ...field.editorConfig,
              placeholder: field.placeholder,
            }}
            onEditorChange={onChange}
          />
        )}
      />
    </div>
  );
}
