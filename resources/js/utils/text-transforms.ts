/**
 * Utilidades para transformación de texto
 * Evita que los usuarios escriban todo en mayúsculas y mejora la presentación visual
 */

export const textTransforms = {
  /**
   * Capitaliza la primera letra de cada palabra (para nombres de personas/empresas)
   * Ejemplo: "JUAN PÉREZ" -> "Juan Pérez"
   */
  capitalizeWords: (text: string): string => {
    if (!text || typeof text !== 'string') return text;
    return text.toLowerCase()
              .split(' ')
              .map(word => word.charAt(0).toUpperCase() + word.slice(1))
              .join(' ');
  },

  /**
   * Capitaliza solo la primera letra del texto completo
   * Ejemplo: "DESCRIPCIÓN DEL SERVICIO" -> "Descripción del servicio"
   */
  capitalizeFirst: (text: string): string => {
    if (!text || typeof text !== 'string') return text;
    return text.charAt(0).toUpperCase() + text.slice(1).toLowerCase();
  },

  /**
   * Convierte todo a minúsculas (para emails, usernames, etc.)
   * Ejemplo: "USUARIO@EMAIL.COM" -> "usuario@email.com"
   */
  toLowerCase: (text: string): string => {
    if (!text || typeof text !== 'string') return text;
    return text.toLowerCase();
  },

  /**
   * Mantiene el texto original sin transformaciones (para teléfonos, códigos, etc.)
   */
  noTransform: (text: string): string => {
    return text;
  }
};

/**
 * Aplica transformaciones a un objeto de datos basado en reglas predefinidas
 */
export const applyTextTransforms = (data: Record<string, any>, transformRules: Record<string, keyof typeof textTransforms>): Record<string, any> => {
  const transformedData = { ...data };
  
  Object.entries(transformRules).forEach(([fieldName, transformType]) => {
    if (transformedData[fieldName] && typeof transformedData[fieldName] === 'string') {
      transformedData[fieldName] = textTransforms[transformType](transformedData[fieldName]);
    }
  });
  
  return transformedData;
};

/**
 * Reglas de transformación para campos comunes en todos los módulos
 */
export const commonTransformRules = {
  // Nombres de personas y empresas
  full_name: 'capitalizeWords' as const,
  name: 'capitalizeWords' as const,
  commercial_name: 'capitalizeWords' as const,
  admin_contact_name: 'capitalizeWords' as const,
  operative_contact_name: 'capitalizeWords' as const,
  
  // Emails y usernames siempre en minúsculas
  email: 'toLowerCase' as const,
  username: 'toLowerCase' as const,
  admin_contact_email: 'toLowerCase' as const,
  operative_contact_email: 'toLowerCase' as const,
  
  // Teléfonos sin transformación
  phone: 'noTransform' as const,
  admin_contact_phone: 'noTransform' as const,
  operative_contact_phone: 'noTransform' as const,
};
