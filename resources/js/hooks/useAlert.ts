import { toast } from 'sonner'

interface AlertMap {
  success: { [key: string]: string }
  warning: { [key: string]: string }
  danger: { [key: string]: string }
  info: { [key: string]: string }
}

const alertMap: AlertMap = {
  success: {
    'saved': 'El registro se guardó correctamente',
    'updated': 'El registro se actualizó correctamente',
    'deleted': 'El registro se eliminó correctamente',
    'restored': 'El registro se restauró correctamente',
    'processed': 'La operación se completó exitosamente',
    'unlocked': 'La galería extendida se desbloqueó correctamente',
    'is_main': 'La mascota se estableció como principal correctamente',
    'publish_lost_pet': 'La mascota perdida se publicó correctamente',
    'publish_found_pet': 'La mascota encontrada se publicó correctamente',
    'unpublish_lost_pet_publics': 'Las publicacion de mascota perdida se eliminaron correctamente',
    'updated_pet_details': 'Los detalles de la mascota se actualizaron correctamente',
    'tracker_search_created': 'Se guardó la búsqueda de rastreo correctamente',
    'printed_pdf': 'Se generó el PDF correctamente',
  },
  warning: {
    'validate': 'Por favor revise los datos ingresados',
    'incomplete': 'Faltan datos requeridos',
    'duplicate': 'El registro ya existe',
    'no_changes': 'No se detectaron cambios',
    'no_active_package': 'No tiene un paquete activo',
    'exist_plan': 'Ya existe un plan con ese nombre',
    'exist_package': 'Ya existe un paquete con ese nombre',
    'exist_service': 'Ya existe un servicio con ese nombre',
    'exist_specialty': 'Ya existe una especialidad con ese nombre',
    'max_people': 'El número máximo de personas ya ha sido alcanzado',
  },
  danger: {
    'error': 'Ocurrió un error inesperado',
    'notFound': 'El registro no existe',
    'unauthorized': 'No tiene permisos para esta acción',
    'validation': 'Los datos proporcionados son inválidos'
  },
  info: {
    'processing': 'La operación está en proceso',
    'loading': 'Cargando datos',
    'waiting': 'Espere un momento'
  }
}

const styles = {
  success: {
    background: 'rgb(34 197 94)',
    color: 'white',
  },
  warning: {
    background: 'rgb(234 179 8)',
    color: 'white',
  },
  danger: {
    background: 'rgb(239 68 68)',
    color: 'white',
  },
  info: {
    background: 'rgb(59 130 246)',
    color: 'white',
  }
}

const titles = {
  success: '¡Éxito!',
  warning: '¡Atención!',
  danger: '¡Error!',
  info: 'Información'
}

export const useAlert = () => {
  const getAlert = (status: string) => {
    // Buscar el status en todos los tipos
    for (const type in alertMap) {
      const message = alertMap[type as keyof AlertMap][status]

      if (message) {
        // Si encontramos el mensaje, mostramos el toast correspondiente
        switch (type) {
          case 'success':
            return toast.success(message, {
              description: titles.success,
              style: styles.success
            })
          case 'warning':
            return toast.warning(message, {
              description: titles.warning,
              style: styles.warning
            })
          case 'danger':
            return toast.error(message, {
              description: titles.danger,
              style: styles.danger
            })
          case 'info':
            return toast.info(message, {
              description: titles.info,
              style: styles.info
            })
        }
        break // Si encontramos coincidencia, salimos del loop
      }
    }

    // Si no encontramos el status en ningún tipo
    console.error('Status no reconocido:', status)
    return toast.error('Estado de operación no reconocido', {
      description: '¡Error!',
      style: styles.danger
    })
  }

  return { getAlert }
}