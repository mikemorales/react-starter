import { Table, TableHeader, TableRow, TableCell, TableBody } from "@/components/ui/table";
import { CustomPagination } from "@/components/ui/CustomPagination";
import { Input } from "@/components/ui/input";
import { TableSkeleton } from "@/components/ui/TableSkeleton";
import React from "react";

// Componente para Avatar con imagen o iniciales
const AvatarCell = ({ 
  avatarUrl, 
  name, 
  size = 32 
}: { 
  avatarUrl?: string | null; 
  name: string; 
  size?: number;
}) => {
  const [imageError, setImageError] = React.useState(false);

  // Función para generar iniciales desde un nombre completo
  const getInitials = (fullName: string): string => {
    if (!fullName) return 'NN';
    
    const words = fullName.trim().split(' ').filter(word => word.length > 0);
    if (words.length === 0) return 'NN';
    if (words.length === 1) return words[0].substring(0, 2).toUpperCase();
    
    // Primera letra del primer nombre + primera letra del primer apellido
    return (words[0][0] + words[1][0]).toUpperCase();
  };

  // Función para generar un color de fondo basado en el nombre
  const getBackgroundColor = (name: string): string => {
    const colors = [
      'bg-blue-500', 'bg-green-500', 'bg-yellow-500', 'bg-red-500', 
      'bg-purple-500', 'bg-pink-500', 'bg-indigo-500', 'bg-teal-500',
      'bg-orange-500', 'bg-cyan-500'
    ];
    const index = name.charCodeAt(0) % colors.length;
    return colors[index];
  };

  const initials = getInitials(name);
  const bgColor = getBackgroundColor(name);
  const showImage = avatarUrl && !imageError;

  // Reset imageError when avatarUrl changes
  React.useEffect(() => {
    setImageError(false);
  }, [avatarUrl]);

  return (
    <div 
      className="inline-flex items-center justify-center rounded-full overflow-hidden"
      style={{ width: size, height: size }}
    >
      {showImage ? (
        <img
          src={avatarUrl}
          alt={name}
          className="w-full h-full object-cover"
          onError={() => setImageError(true)}
        />
      ) : (
        <div 
          className={`w-full h-full flex items-center justify-center text-white font-medium ${bgColor}`}
          style={{ fontSize: size * 0.4 }}
        >
          {initials}
        </div>
      )}
    </div>
  );
};

export type Column<T> = {
  header: string;
  accessor: keyof T | string;
  render?: (row: T) => React.ReactNode;
  searchable?: boolean; // Propiedad para indicar si la columna es buscable
  badge?: {
    enabled?: boolean; // Si debe mostrar como badge
    colorMap?: Record<string | number, string>; // Mapeo de valor a color (hex, tailwind, etc.)
    defaultColor?: string; // Color por defecto si no hay mapeo
    textColor?: string; // Color del texto (opcional)
  };
};

export type DataTableProps<T> = {
  columns: Column<T>[];
  data: T[];
  page: number;
  total: number;
  perPage: number;
  onPageChange: (page: number) => void;
  search?: string;
  onSearch?: (value: string) => void;
  debounceMs?: number; // Tiempo de debounce para la búsqueda
  initialLoading?: boolean; // Prop para indicar si los datos se están cargando inicialmente
  // Nueva propiedad para manejar la ruta de los avatares
  avatarConfig?: {
    // Función que determina la carpeta de la entidad basada en cada fila
    getEntityFolder?: (row: T) => string;
    // O directamente una carpeta estática para todas las filas
    entityFolder?: string;
    // Ruta base para los avatares (por defecto será '/storage/')
    basePath?: string;
  };
};

export function DataTable<T extends object>({
  columns,
  data,
  page,
  total,
  perPage,
  onPageChange,
  search = '',
  onSearch,
  debounceMs = 300,
  initialLoading = false,
  avatarConfig = {},
}: DataTableProps<T>) {
  const [isLoading, setIsLoading] = React.useState(initialLoading);
  const [searchValue, setSearchValue] = React.useState(search);
  const [isPageChanging, setIsPageChanging] = React.useState(false);
  const searchTimeoutRef = React.useRef<NodeJS.Timeout | null>(null);

  // Sincronizar searchValue con prop search
  React.useEffect(() => {
    setSearchValue(search);
  }, [search]);

  // Actualizar isLoading cuando cambia initialLoading
  React.useEffect(() => {
    setIsLoading(initialLoading);
  }, [initialLoading]);

  // Manejar cambios en la búsqueda con debounce
  const handleSearchChange = (value: string) => {
    setSearchValue(value);
    setIsLoading(true); // Mostrar loader inmediatamente cuando el usuario escribe
    
    // Limpiar timeout anterior si existe
    if (searchTimeoutRef.current) {
      clearTimeout(searchTimeoutRef.current);
    }
    
    // Establecer nuevo timeout para debounce
    searchTimeoutRef.current = setTimeout(() => {
      onSearch?.(value);
      // Mantenemos el loader activo por un tiempo mínimo para evitar parpadeos
      setTimeout(() => setIsLoading(false), 300);
    }, debounceMs);
  };

  // Manejar cambio de página
  const handlePageChange = (newPage: number) => {
    setIsPageChanging(true);
    onPageChange(newPage);
    // Damos un tiempo mínimo para el loader
    setTimeout(() => setIsPageChanging(false), 300);
  };

  // Limpiar timeout al desmontar
  React.useEffect(() => {
    return () => {
      if (searchTimeoutRef.current) {
        clearTimeout(searchTimeoutRef.current);
      }
    };
  }, []);

  // Función para detectar si una fila tiene avatar y obtener el nombre
  const getAvatarAndName = (row: any) => {
    let avatarUrl: string | null = null;
    let name: string = '';
    
    // Determinar la ruta base para avatares
    const basePath = avatarConfig.basePath || '/storage/';
    
    // Determinar la carpeta de la entidad
    let entityFolder: string;
    
    if (avatarConfig.getEntityFolder) {
      // Si se proporciona una función personalizada, úsala
      entityFolder = avatarConfig.getEntityFolder(row);
    } else if (avatarConfig.entityFolder) {
      // Si se proporciona una carpeta estática, úsala
      entityFolder = avatarConfig.entityFolder;
    } else {
      // Valor por defecto
      entityFolder = 'users';
    }
    
    // Buscar avatar en diferentes posibles ubicaciones
    if (row.avatar) {
      // Si es solo el nombre del archivo, construir la URL completa
      if (typeof row.avatar === 'string' && !row.avatar.startsWith('http') && !row.avatar.startsWith('/')) {
        // Si se usa getEntityFolder, asumir estructura organizada sin /avatars/
        if (avatarConfig.getEntityFolder) {
          avatarUrl = `${basePath}${entityFolder}/${row.avatar}`;
        } else {
          avatarUrl = `${basePath}${entityFolder}/avatars/${row.avatar}`;
        }
      } else {
        avatarUrl = row.avatar;
      }
    } else if (row.user?.avatar) {
      if (typeof row.user.avatar === 'string' && !row.user.avatar.startsWith('http') && !row.user.avatar.startsWith('/')) {
        avatarUrl = `${basePath}users/avatars/${row.user.avatar}`;
      } else {
        avatarUrl = row.user.avatar;
      }
    }

    // Buscar nombre en diferentes posibles ubicaciones (prioridad: full_name > commercial_name > name > user.name)
    if (row.full_name) {
      name = row.full_name;
    } else if (row.commercial_name) {
      name = row.commercial_name;
    } else if (row.name) {
      name = row.name;
    } else if (row.user?.name) {
      name = row.user.name;
    }

    return { avatarUrl, name };
  };

  // Función para renderizar un badge
  const renderBadge = (value: any, column: Column<T>) => {
    if (!column.badge || !column.badge.enabled) return value;

    // Obtener el color del badge basado en el valor
    let bgColor = column.badge.defaultColor || 'bg-gray-200';
    const textColor = column.badge.textColor || 'text-gray-800';
    
    // Si hay un mapeo de colores y el valor existe en el mapeo, usar ese color
    if (column.badge.colorMap && value in column.badge.colorMap) {
      const color = column.badge.colorMap[value];
      // Si el color empieza con # es un hexadecimal, convertirlo a estilo inline
      if (color.startsWith('#')) {
        return (
          <span 
            className="px-2 py-1 rounded-full text-xs font-medium" 
            style={{ backgroundColor: color, color: column.badge.textColor || '#fff' }}
          >
            {value}
          </span>
        );
      } else {
        // Si no, asumir que es una clase de Tailwind
        bgColor = color;
      }
    }

    return (
      <span className={`px-2 py-1 rounded-full text-xs font-medium ${bgColor} ${textColor}`}>
        {value}
      </span>
    );
  };

  // Función para renderizar celda con avatar si es una columna de nombre
  const renderCellWithAvatar = (column: Column<T>, row: T) => {
    // Verificar primero si la entidad tiene una propiedad avatar
    const hasAvatarProperty = 'avatar' in row || (row as any).user?.avatar !== undefined;
    
    const isNameColumn = column.accessor === 'full_name' || 
                        column.accessor === 'name' || 
                        column.accessor === 'commercial_name' ||
                        column.header.toLowerCase().includes('nombre') ||
                        column.header.toLowerCase().includes('name');

    // Solo aplicar la lógica del avatar si existe la propiedad avatar y es una columna de nombre
    if (hasAvatarProperty && isNameColumn) {
      const { avatarUrl, name } = getAvatarAndName(row);
      
      if (name) {
        return (
          <div className="flex items-center gap-3">
            <AvatarCell 
              avatarUrl={avatarUrl} 
              name={name} 
              size={32} 
            />
            <span className="truncate">{column.render ? column.render(row) : (row as any)[column.accessor]}</span>
          </div>
        );
      }
    }

    // Si hay una función de renderizado personalizada, usarla siempre primero
    if (column.render) {
      return column.render(row);
    }
    
    // Si la columna debe mostrarse como badge y no tiene un render personalizado
    if (column.badge?.enabled) {
      const value = (row as any)[column.accessor];
      return renderBadge(value, column);
    }

    // Renderizado normal para otras columnas
    return (row as any)[column.accessor];
  };

  return (
    <div>
      {onSearch && (
        <div className="relative mb-4">
          <Input
            placeholder="Buscar..."
            value={searchValue}
            onChange={e => handleSearchChange(e.target.value)}
            className={isLoading ? "pr-10" : ""}
          />
          {isLoading && (
            <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
              <div className="animate-spin h-4 w-4 border-2 border-primary border-t-transparent rounded-full"></div>
            </div>
          )}
        </div>
      )}
      <Table>
        <TableHeader>
          <TableRow>
            {columns.map(col => (
              <TableCell key={col.header}>{col.header}</TableCell>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>
          {isLoading || isPageChanging ? (
            <TableSkeleton columns={columns.length} rows={perPage > 5 ? 5 : perPage} />
          ) : data.length > 0 ? (
            data.map((row, i) => (
              <TableRow key={i}>
                {columns.map(col => (
                  <TableCell key={col.header}>
                    {renderCellWithAvatar(col, row)}
                  </TableCell>
                ))}
              </TableRow>
            ))
          ) : (
            <TableRow>
              <TableCell colSpan={columns.length} className="text-center py-8 text-muted-foreground">
                {search ? 'No se encontraron resultados para tu búsqueda' : 'No hay datos disponibles'}
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
      {/* Usar total del backend para la paginación */}
      <div className="relative">
        <CustomPagination
          page={page}
          total={total}
          perPage={perPage}
          onPageChange={handlePageChange}
          disabled={isPageChanging}
        />
      </div>
    </div>
  );
}
