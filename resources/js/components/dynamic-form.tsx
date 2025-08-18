"use client"

import { useState, useEffect, forwardRef, useImperativeHandle, memo, useMemo, useCallback } from "react"
import { useForm, Controller, Control } from "react-hook-form"
import { Form } from "./ui/form"
import { Progress } from "@/components/ui/progress"
import { Loader2 } from "lucide-react"
import { Button } from "./ui/button"
import type { FormField, FormSchema } from "@/types/form-schema"
// Importar los componentes de campo necesarios
import { TextField } from "./form-fields/TextField"
import { FileField } from "./form-fields/FileField"
import { SelectField } from "./form-fields/SelectField"
import { TextareaField } from "./form-fields/TextareaField"
import { SwitchField } from "./form-fields/SwitchField"
import { DateField } from "./form-fields/DateField"
import { HiddenField } from "./form-fields/HiddenField"
import { RichTextField } from "./form-fields/RichTextField"


interface DynamicFormProps {
  schema: FormSchema;
  onSubmit: (data: any, onProgress?: (progress: number) => void) => void;
  initialValues?: any;
  onRemoveAvatar?: () => void;
  onFieldChange?: (name: string, value: any) => void;
  onFormReady?: (setValue: (name: string, value: any) => void) => void;
  showSubmitButton?: boolean;
  disableScroll?: boolean;
}

// Componentes memoizados para cada tipo de campo
const MemoizedTextField = memo(({ field, error, register }: {
  field: FormField;
  error?: string;
  register: any;
}) => (
  <TextField
    label={field.label ?? ''}
    name={field.name}
    type={field.type as any}
    placeholder={field.placeholder}
    error={error}
    register={register}
    validation={field.validation}
    disabled={field.disabled}
    readonly={field.readonly}
  />
));

const MemoizedTextareaField = memo(({ field, error, register }: {
  field: FormField;
  error?: string;
  register: any;
}) => (
  <TextareaField
    label={field.label ?? ''}
    name={field.name}
    placeholder={field.placeholder}
    error={error}
    register={register}
    validation={field.validation}
    fullWidth={field.fullWidth}
  />
));

const MemoizedFileField = memo(({ field, error, control, previews, onFileChange, onRemoveAvatar, initialValues }: {
  field: FormField;
  error?: string;
  control: Control<any>;
  previews: Record<string, string>;
  onFileChange: (file: File | null, fieldName: string, onChange: (value: any) => void) => void;
  onRemoveAvatar?: () => void;
  initialValues?: any;
}) => (
  <Controller
    name={field.name}
    control={control}
    rules={field.validation}
    render={({ field: { onChange, value } }) => (
      <FileField
        label={field.label ?? ''}
        name={field.name}
        value={value}
        fileType={field.fileType}
        showPreview={field.showPreview}
        previewUrl={previews[field.name]}
        error={error}
        accept={field.accept}
        onChange={file => onFileChange(file, field.name, onChange)}
        onRemoveAvatar={field.name === 'avatar' ? onRemoveAvatar : undefined}
        initialFileName={initialValues?.[field.name]?.split?.("/").pop?.()}
      />
    )}
  />
));

const MemoizedSelectField = memo(({ field, error, onFieldChange, control }: {
  field: FormField;
  error?: string;
  onFieldChange?: (name: string, value: any) => void;
  control: Control<any>;
}) => {
  console.log("===DEBUG SELECT MEMO===", field.name);
  return (
    <Controller
      name={field.name}
      control={control}
      rules={field.validation}
      render={({ field: { onChange, value } }) => (
        <SelectField
          label={field.label ?? ''}
          name={field.name}
          value={value || ''}
          options={field.options || []}
          placeholder={field.placeholder}
          error={error}
          disabled={field.disabled}
          onChange={(newValue) => {
            onChange(newValue);
            if (onFieldChange) {
              onFieldChange(field.name, newValue);
            }
          }}
        />
      )}
    />
  );
});

const MemoizedSwitchField = memo(({ field, error, control, onFieldChange }: {
  field: FormField;
  error?: string;
  control: Control<any>;
  onFieldChange?: (name: string, value: any) => void;
}) => (
  <Controller
    name={field.name}
    control={control}
    rules={field.validation}
    render={({ field: { onChange, value } }) => (
      <SwitchField
        label={field.label ?? ''}
        name={field.name}
        inlineFlag={field.inlineFlag}
        checked={value === true || value === '1' || value === 1}
        error={error}
        disabled={field.disabled}
        onChange={checked => {
          onChange(checked);
          if (onFieldChange) onFieldChange(field.name, checked);
        }}
      />
    )}
  />
));

const MemoizedDateField = memo(({ field, error, control }: {
  field: FormField;
  error?: string;
  control: Control<any>;
}) => (
  <Controller
    name={field.name}
    control={control}
    rules={field.validation}
    render={({ field: { onChange, value } }) => (
      <DateField
        label={field.label ?? ''}
        name={field.name}
        value={value}
        placeholder={field.placeholder}
        error={error}
        onChange={onChange}
      />
    )}
  />
));

const MemoizedRichTextField = memo(({ field, control, form }: {
  field: FormField;
  control: Control<any>;
  form: any;
}) => (
  <Controller
    name={field.name}
    control={control}
    rules={field.validation}
    render={() => (
      <RichTextField
        field={field}
        control={control}
        form={form}
      />
    )}
  />
));

export const DynamicForm = forwardRef((props: DynamicFormProps, ref) => {
  const { 
    schema, 
    onSubmit, 
    initialValues, 
    onRemoveAvatar, 
    onFieldChange,
    onFormReady,
    showSubmitButton = true,
    disableScroll = false,
  } = props;

  const form = useForm({
    defaultValues: {
      ...(initialValues || {})
    }
  })

  const [progress, setProgress] = useState(0)
  const [isSubmitting, setIsSubmitting] = useState(false)

  useImperativeHandle(ref, () => ({
    async triggerSubmit() {
      const isValid = await form.trigger();
      if (isValid) {
        return form.getValues();
      }
      return null;
    },
    resetSubmitting() {
      setIsSubmitting(false);
      setProgress(0);
    }
  }));

  // Memoizar cálculo de allFields para evitar recalcular en cada render
  const allFields = useMemo(() => {
    if (!schema) return []
    return schema.sections
      ? schema.sections.flatMap((section) => section.fields)
      : Object.values(schema.layout || {}).flat()
  }, [schema])

  // Estado para previews de archivos - memoizado
  const [previews, setPreviews] = useState<Record<string, string>>(() => {
    if (!initialValues || !schema) return {};
    
    const filePreviews: Record<string, string> = {};
    const fields = schema.sections
      ? schema.sections.flatMap((section) => section.fields)
      : Object.values(schema.layout || {}).flat();

    fields.forEach((field) => {
      if (field?.type === 'file') {
        const urlField = `${field.name}_url`;
        if (initialValues[urlField]) {
          filePreviews[field.name] = initialValues[urlField];
        } else if (initialValues[field.name]) {
          filePreviews[field.name] = initialValues[field.name];
        }
      }
    });
    
    return filePreviews;
  })

  // Manejo de archivos para previews - memoizado
  const handleFileChange = useCallback((file: File | null, fieldName: string, onChange: (value: any) => void) => {
    onChange(file)
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => {
        setPreviews(prev => ({
          ...prev,
          [fieldName]: reader.result as string
        }))
      }
      reader.readAsDataURL(file)
    } else {
      // Si se limpia el archivo, volver a la URL original si existe
      const urlField = `${fieldName}_url`;
      const originalUrl = initialValues?.[urlField] || initialValues?.[fieldName];
      
      setPreviews(prev => ({
        ...prev,
        [fieldName]: originalUrl || null
      }))
    }
  }, [initialValues])

  useEffect(() => {
    if (!schema) return

    // Manejar onFormReady
    if (onFormReady) {
      onFormReady((name: string, value: any) => {
        form.setValue(name, value)
      })
    }
  }, [schema, onFormReady, form.setValue])

  // Renderizado de campos usando los componentes memoizados
  const renderField = useCallback((field: FormField) => {
    const error = form.formState.errors[field.name]?.message as string | undefined;
    
    switch (field.type) {
      case "hidden":
        return (
          <HiddenField
            key={field.name}
            name={field.name}
            register={form.register}
            defaultValue={field.defaultValue || field.value}
          />
        );
      
      case "text":
      case "number":
      case "email":
      case "password":
        return (
          <MemoizedTextField 
            key={field.name}
            field={field} 
            error={error} 
            register={form.register} 
          />
        );
      
      case "textarea":
        return (
          <MemoizedTextareaField 
            key={field.name}
            field={field} 
            error={error} 
            register={form.register} 
          />
        );
      
      case "richtext":
        return (
          <MemoizedRichTextField 
            key={field.name}
            field={field} 
            control={form.control} 
            form={form} 
          />
        );
      
      case "file":
        return (
          <MemoizedFileField
            key={field.name}
            field={field}
            error={error}
            control={form.control}
            previews={previews}
            onFileChange={handleFileChange}
            onRemoveAvatar={onRemoveAvatar}
            initialValues={initialValues}
          />
        );
      
      case "select":
        return (
          <MemoizedSelectField 
            key={field.name}
            field={field} 
            error={error} 
            onFieldChange={onFieldChange} 
            control={form.control} 
          />
        );
      
      case "switch":
        return (
          <MemoizedSwitchField 
            key={field.name}
            field={field} 
            error={error} 
            control={form.control} 
            onFieldChange={onFieldChange} 
          />
        );
      
      case "date":
        return (
          <MemoizedDateField 
            key={field.name}
            field={field} 
            error={error} 
            control={form.control} 
          />
        );
      
      default:
        return null;
    }
  }, [form.formState.errors, form.register, form.control, previews, handleFileChange, onRemoveAvatar, initialValues, onFieldChange])

  // Función para obtener clases de grid optimizada
  const getGridClass = useCallback((columns?: number) => {
    switch (columns) {
      case 1: return 'grid-cols-1'
      case 2: return 'grid-cols-1 md:grid-cols-2'
      case 3: return 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
      case 4: return 'grid-cols-1 md:grid-cols-2 lg:grid-cols-4'
      case 6: return 'grid-cols-2 md:grid-cols-3 lg:grid-cols-6'
      default: return 'grid-cols-1 md:grid-cols-2'
    }
  }, [])

  // Función para renderizar secciones optimizada
  const renderSection = useCallback((section: any, index: number) => (
    <div key={index} className="space-y-4">
      {section.title && (
        <div className="border-b pb-2">
          <h3 className="text-lg font-semibold text-gray-700">{section.title}</h3>
          {section.description && (
            <p className="text-sm text-gray-600">{section.description}</p>
          )}
        </div>
      )}
      <div className={`grid gap-4 ${getGridClass(section.columns)}`}>
        {section.fields.map(renderField)}
      </div>
    </div>
  ), [getGridClass, renderField])

  const handleSubmit = form.handleSubmit(async (data) => {
    setIsSubmitting(true)
    setProgress(0)
    try {
      await onSubmit(data, (uploadProgress: number) => {
        setProgress(uploadProgress)
        if (uploadProgress === 100) {
          setTimeout(() => {
            setProgress(0)
            setIsSubmitting(false)
          }, 500)
        }
      })
    } catch (error) {
      console.error('Error submitting form:', error)
      setProgress(0)
      setIsSubmitting(false)
    }
  })

  if (!schema) {
    return <div>Loading...</div>
  }

  return (
    <Form {...form}>
      <form onSubmit={handleSubmit} className={`space-y-6 ${disableScroll ? 'overflow-hidden' : ''}`}>
        {/* Layout basado en secciones */}
        {schema.sections && (
          <div className="space-y-6">
            {schema.sections.map(renderSection)}
          </div>
        )}

        {/* Layout basado en grid layout */}
        {schema.layout && (
          <div className="space-y-6">
            {Object.entries(schema.layout).map(([sectionName, fields], index) => {
              if (Array.isArray(fields) && fields.length > 0) {
                return (
                  <div key={index} className="space-y-4">
                    {sectionName !== 'default' && (
                      <div className="border-b pb-2">
                        <h3 className="text-lg font-semibold text-gray-700">{sectionName}</h3>
                      </div>
                    )}
                    <div className="grid gap-4 grid-cols-1 md:grid-cols-2">
                      {fields.map(renderField)}
                    </div>
                  </div>
                )
              }
              return null
            })}
          </div>
        )}

        {/* Sin layout definido - usar todos los campos en una sola columna */}
        {!schema.sections && !schema.layout && allFields.length > 0 && (
          <div className="space-y-4">
            {allFields.map(renderField)}
          </div>
        )}

        {/* Progress Bar */}
        {isSubmitting && progress > 0 && (
          <div className="space-y-2">
            <div className="flex justify-between text-sm text-gray-600">
              <span>Uploading...</span>
              <span>{progress}%</span>
            </div>
            <Progress value={progress} className="w-full" />
          </div>
        )}

        {/* Submit Button */}
        {showSubmitButton && (
          <div className="flex justify-end pt-4">
            <Button 
              type="submit" 
              disabled={isSubmitting}
              className="min-w-[120px]"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Submitting...
                </>
              ) : (
                "Submit"
              )}
            </Button>
          </div>
        )}
      </form>
    </Form>
  )
})

DynamicForm.displayName = "DynamicForm"
