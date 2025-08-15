"use client"

import { useState, useEffect, forwardRef, useImperativeHandle, memo } from "react"
import { useForm, Controller } from "react-hook-form"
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
const MemoizedSelectField = memo(({ field, error, onFieldChange, control }: {
  field: FormField;
  error?: string;
  onFieldChange?: (name: string, value: any) => void;
  control: Control<any>;
}) => {
    console.log("===DEBUG===", field.name);
  return (
    <Controller
      name={field.name}
      control={control}
      rules={field.validation}
      render={({ field: { onChange, value } }) => (
        <SelectField
          label={field.label ?? ''}
          name={field.name}
          value={value}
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

  // Estado para previews de archivos
  const [previews, setPreviews] = useState<Record<string, string>>(() => {
    if (!initialValues) return {};
    
    // Verificar cada campo de tipo file en el schema
    return schema.fields.reduce((acc, field) => {
      if (field.type === 'file') {
        // Buscar primero la URL completa (campo_url), luego el archivo original
        const urlField = `${field.name}_url`;
        if (initialValues[urlField]) {
          acc[field.name] = initialValues[urlField];
        } else if (initialValues[field.name]) {
          acc[field.name] = initialValues[field.name];
        }
      }
      return acc;
    }, {} as Record<string, string>);
  })

  const [progress, setProgress] = useState(0)
  const [isSubmitting, setIsSubmitting] = useState(false)

  // Manejo de archivos para previews
  const handleFileChange = (file: File | null, fieldName: string, onChange: (value: any) => void) => {
    onChange(file)
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => {
        setPreviews(prev => ({
          ...prev, // Mantener otros previews existentes
          [fieldName]: reader.result as string
        }))
      }
      reader.readAsDataURL(file)
    } else {
      // Si se limpia el archivo, volver a la URL original si existe
      const urlField = `${fieldName}_url`;
      const originalUrl = initialValues?.[urlField] || initialValues?.[fieldName];
      
      setPreviews(prev => ({
        ...prev, // Mantener otros previews existentes
        [fieldName]: originalUrl || null
      }))
    }
  }

  const handleSubmit = async (data: any) => {
    setIsSubmitting(true)
    setProgress(0)
    try {
      await onSubmit(data, (uploadProgress: number) => {
        setProgress(uploadProgress)
        if (uploadProgress === 100) {
          setTimeout(() => {
            setProgress(0)
            setIsSubmitting(false)
          }, 2000)
        }
      })
    } catch {
      setIsSubmitting(false)
      setProgress(0)
    }
  }

  // Renderizado de campos usando los componentes básicos
  const renderField = (field: FormField) => {
    const error = form.formState.errors[field.name]?.message as string | undefined;
    
    switch (field.type) {
      case "hidden":
        return (
          <HiddenField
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
          <TextField
            label={field.label ?? ''}
            name={field.name}
            type={field.type}
            placeholder={field.placeholder}
            error={error}
            register={form.register}
            validation={field.validation}
            disabled={field.disabled}
            readonly={field.readonly}
          />
        );
      
      case "textarea":
        return (
          <TextareaField
            label={field.label ?? ''}
            name={field.name}
            placeholder={field.placeholder}
            error={error}
            register={form.register}
            validation={field.validation}
            fullWidth={field.fullWidth}
          />
        );
      
      case "richtext":
        return (
          <Controller
            name={field.name}
            control={form.control}
            rules={field.validation}
            render={() => (
              <RichTextField
                field={field}
                control={form.control}
                form={form}
              />
            )}
          />
        );
      
      case "file":
        return (
          <Controller
            name={field.name}
            control={form.control}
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
                onChange={file => handleFileChange(file, field.name, onChange)}
                onRemoveAvatar={field.name === 'avatar' ? onRemoveAvatar : undefined}
                initialFileName={initialValues?.[field.name]?.split?.("/").pop?.()}
              />
            )}
          />
        );
      
      case "select": {
       return <MemoizedSelectField field={field} error={error} onFieldChange={onFieldChange} control={form.control} />
      }
      
      case "switch":
        return (
          <Controller
            name={field.name}
            control={form.control}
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
        );
      
      case "date":
        return (
          <Controller
            name={field.name}
            control={form.control}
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
        );
      
      default:
        return null;
    }
  }

  useEffect(() => {
    if (onFormReady) {
      onFormReady(form.setValue);
    }
    
  }, [onFormReady, form.setValue]);

  // Función para renderizar una sección
  const renderSection = (section: any, index: number) => {
    const getGridClass = (layout: string) => {
      switch (layout) {
        case 'grid-2': return 'grid grid-cols-2 gap-4'
        case 'grid-3': return 'grid grid-cols-3 gap-4'
        case 'grid-4': return 'grid grid-cols-4 gap-4' // <-- Añadido
        case 'full-width': return 'space-y-4'
        case 'mixed': return 'grid grid-cols-2 gap-4'
        default: return 'grid grid-cols-2 gap-4'
      }
    }

    return (
      <div key={index} className="space-y-4">
        {section.title && (
          <div className="bg-gray-100 px-4 py-2 rounded-md">
            <h3 className="text-sm font-semibold text-gray-700 tracking-wider uppercase">
              {section.title}
            </h3>
          </div>
        )}
        <div className={getGridClass(section.layout)}>
          {section.fields.map((field: any) => (
            <div key={field.name}>
              {renderField(field)}
            </div>
          ))}
        </div>
      </div>
    )
  }

  // Renderizado del formulario
  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(handleSubmit)} className={`space-y-8 ${!disableScroll ? 'overflow-y-auto max-h-[70vh]' : ''}`}>
        {/* Si el schema tiene secciones, renderizar por secciones */}
        {schema.sections && schema.sections.length > 0 ? (
          schema.sections.map((section, index) => renderSection(section, index))
        ) : (
          // Renderizado tradicional si no hay secciones
          <>
            {schema.layout?.fullWidthInputFields && schema.layout.fullWidthInputFields.length > 0 && (
              <div className="space-y-4">
                {schema.layout.fullWidthInputFields.map((field) => (
                  <div key={field.name}>{renderField(field)}</div>
                ))}
              </div>
            )}
            {schema.layout?.topInputFields && schema.layout.topInputFields.length > 0 && (
              <div className="grid grid-cols-3 gap-4">
                {schema.layout.topInputFields.map((field) => (
                  <div key={field.name}>{renderField(field)}</div>
                ))}
              </div>
            )}
            {schema.layout?.fileFields && schema.layout.fileFields.length > 0 && (
              <div className="grid grid-cols-2 gap-4">
                {schema.layout.fileFields.map((field) => (
                  <div key={field.name}>{renderField(field)}</div>
                ))}
              </div>
            )}
            {schema.layout?.inputFields && schema.layout.inputFields.length > 0 && (
              <div className="grid grid-cols-2 gap-4">
                {schema.layout.inputFields.map((field) => (
                  <div key={field.name}>{renderField(field)}</div>
                ))}
              </div>
            )}
            {schema.layout?.textareaFields && schema.layout.textareaFields.length > 0 && (
              <div className="grid grid-cols-2 gap-4">
                {schema.layout.textareaFields.map((field) => (
                  <div key={field.name} className={field.fullWidth ? 'col-span-2' : ''}>{renderField(field)}</div>
                ))}
              </div>
            )}
          </>
        )}
        {showSubmitButton && (
        <div className="space-y-4">
          {isSubmitting && progress > 0 && progress < 100 && (
            <Progress value={progress} className="w-full h-2" />
          )}
          <Button type="submit" className="w-full" disabled={isSubmitting}>
            {isSubmitting ? (
              <div className="flex items-center space-x-2">
                <Loader2 className="h-4 w-4 animate-spin" />
                {progress > 0 ? <span>{progress}%</span> : null}
              </div>
            ) : (
              <span>Guardar</span>
            )}
          </Button>
        </div>
        )}
      </form>
    </Form>
  )
});
