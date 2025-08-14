import { FormField, FormSchema } from "@/types/form-schema";

export const organizeFormFields = (fields: FormField[]): FormSchema['layout'] => {
  // Filtrar primero para excluir campos ocultos
  const visibleFields = fields.filter(field => field.type !== 'hidden');
  
  const fileFields = visibleFields.filter(field => field.type === 'file');
  const textareaFields = visibleFields.filter(field => field.type === 'textarea' || field.type === 'richtext');
  const mapsFields = visibleFields.filter(field => field.type === 'maps');
  const inputFields = visibleFields.filter(field => 
    !['file', 'textarea', 'richtext', 'maps'].includes(field.type)
  );

  // Maps fields always take full width
  mapsFields.forEach(field => {
    field.fullWidth = true;
  });

  // If there's only one textarea, make it full width
  if (textareaFields.length === 1) {
    textareaFields[0].fullWidth = true;
  }
  // If there are multiple textareas, make the last one full width if total is odd
  else if (textareaFields.length % 2 !== 0) {
    textareaFields[textareaFields.length - 1].fullWidth = true;
  }

  return {
    fileFields,
    inputFields,
    mapsFields,
    textareaFields
  };
}