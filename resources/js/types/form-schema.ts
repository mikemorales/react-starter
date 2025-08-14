export type CountryOption = {
  label: string;
  phone_code: string;
  value: string;
};

export interface BaseOption {
  label: string;
  value: string;
}

export interface EditorConfig {
  height?: number;
  menubar?: boolean;
  plugins?: string[];
  toolbar?: string;
}

export interface FieldValidation {
  min?: number;
  max?: number;
  minLength?: {
    value: number;
    message: string;
  };
  pattern?: {
    message: string;
    value: RegExp;
  };
  required?: string;
}

export type FieldGroup = 'files' | 'inputs' | 'textareas';
export type FieldType = 'number' |'text' | 'email' | 'password' | 'file' | 'textarea' | 'richtext' | 'tel' | 'select' | 'hidden' | 'switch' | 'combobox'| 'time' | 'date' | 'maps' | 'image';

export interface FormField {
  accept?: string;
  defaultValue?: any;
  disabled?: boolean;
  readonly?: boolean; // Nueva propiedad para campos de solo lectura
  editorConfig?: EditorConfig;
  fileType?: 'image' | 'document';
  fullWidth?: boolean;
  googleMapsKey?: string;
  group?: FieldGroup;
  inlineFlag?: boolean; // Indica si el campo debe mostrarse en una sola línea
  label?: string;
  name: string;
  options?: SelectOption[];
  placeholder?: string;
  popoverClassName?: string;
  prefix?: (params: PrefixParams) => string;
  preview?: string;
  showPreview?: boolean;
  showProgress?: boolean;
  step?: number;
  type: FieldType;
  validation?: FieldValidation;
  value?: string;
  dependsOn?: string; // Campo del que depende para filtrar opciones

}

export interface FormSection {
  title: string;
  fields: FormField[];
  layout?: 'grid-2' | 'grid-3'| 'grid-4' | 'full-width' | 'mixed';
}

export interface FormSchema {
  fields: FormField[];
  sections?: FormSection[]; // Nueva propiedad para secciones
  layout?: {
    fileFields?: FormField[];
    inputFields?: FormField[];
    mapsFields?: FormField[];
    textareaFields?: FormField[];
    topInputFields?: FormField[];        // Campos pequeños en una línea
    fullWidthInputFields?: FormField[];  // Campos que ocupan todo el ancho
  };
  title: string;
}

export interface FormSchemaProps {
  clientOptions?: SelectOption[];
  agentOptions?: SelectOption[];
  promoterOptions?: SelectOption[];
  catLaboratoryOptions?: SelectOption[];
  planOptions?: SelectOption[];
  packageOptions?: SelectOption[];
  cityOptions?: SelectOption[];
  countryOptions?: SelectOption[];
  editMode?: boolean;
  stateOptions?: SelectOption[];
  googleMapsKey?: string;
  providerTypeOptions?: SelectOption[];
  initialValues?: Record<string, any>;
  isPackageDisabled?: boolean;
  isIvaDisabled?: boolean;
  isFinancingDisabled?: boolean;
  selectedProviderType?: number;
  isPromoterDisabled?: boolean;
  isAgentDisabled?: boolean;
  type?: 'individual' | 'corporate';
  isRenewal?: boolean;
  paymentPlanOptions?: SelectOption[];
  isApproved?: boolean; // Nuevo para el ticket quote
  clientSku?: string; // Para pre-cargar el SKU del cliente en members
  generatedSku?: string; // Para pre-cargar el SKU generado del miembro
  memberId?: number; // Para pre-cargar el ID del miembro en dependents
}

export type FormValues = {
  country_id?: string;
  [key: string]: any;
};

export type PrefixParams = {
  options: {
    countryOptions: CountryOption[];
  };
  values: FormValues;
};

export interface SelectOption {
  label: string;
  phone_code?: string;
  value: string;
}

// Cuando necesitemos validar que es específicamente una opción de país
export const isCountryOption = (option: SelectOption): option is SelectOption & { phone_code: string } => {
  return option.phone_code !== undefined;
};
