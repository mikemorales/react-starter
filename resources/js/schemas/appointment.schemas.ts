import { FormSchema, FormField, FieldType, FormSchemaProps } from '@/types/form-schema'
import { organizeFormFields } from '@/utils/form-helpers'
import { routeTypeOptions, TRANSFER_DURATION_OPTIONS } from '@/constants/routes'

const requiredLabel = (label: string) => (
  `${label} <span class="required-marker">*</span>`
);

// Schema de appointment/cita
export const createAppointmentSchema = (props: FormSchemaProps): FormSchema => {
  const fields: FormField[] = [
    {
      name: 'route_type_id',
      label: requiredLabel('Tipo de Ruta'),
      type: 'select' as FieldType,
      group: 'inputs',
      placeholder: 'Seleccione el tipo de ruta',
      options: routeTypeOptions,
      validation: {
        required: 'El tipo de ruta es requerido'
      },
      showPreview: false
    },    
    {
      name: 'chemical_conductor',
      label: 'Químico/Conductor',
      type: 'text' as FieldType,
      group: 'inputs',
      placeholder: 'Ingrese el químico/conductor',
      validation: {},
      showPreview: false
    },
    {
      name: 'hour',
      label: requiredLabel('Hora'),
      type: 'text' as FieldType,
      group: 'inputs',
      placeholder: 'Seleccione la hora',
      validation: {
        required: 'La hora es requerida'
      },
      showPreview: false
    },
    {
      name: 'patient',
      label: requiredLabel('Paciente'),
      type: 'text' as FieldType,
      group: 'inputs',
      placeholder: 'Nombre del paciente',
      validation: {
        required: 'El nombre del paciente es requerido'
      },
      showPreview: false
    },
    {
      name: 'transfer',
      label: 'Traslado',
      type: 'text' as FieldType,
      group: 'inputs',
      placeholder: 'Información del traslado',
      validation: {},
      showPreview: false
    },
   {
      name: 'agenda',
      label: 'Agenda',
      type: 'hidden' as FieldType,
      group: 'inputs',
      validation: {},
      showPreview: false
    },
    {
      name: 'notes',
      label: 'Notas',
      type: 'textarea' as FieldType,
      group: 'textareas',
      placeholder: 'Notas adicionales',
      validation: {},
      fullWidth: true,
      showPreview: false
    },
    {
      name: 'address',
      label: 'Dirección',
      type: 'textarea' as FieldType,
      group: 'textareas',
      placeholder: 'Dirección completa',
      validation: {},
      fullWidth: true,
      showPreview: false
    },
     {
      name: 'transfer_duration',
      label: 'Lapso de traslado',
      type: 'select' as FieldType,
      group: 'inputs',
      placeholder: 'Seleccione el lapso de traslado',
      options: TRANSFER_DURATION_OPTIONS,
      validation: {},
      showPreview: false
    },
    
      
  ]

  return {
    title: props?.editMode ? 'Editar Cita' : 'Crear Nueva Cita',
    fields,
    layout: organizeFormFields(fields)
  }
}
