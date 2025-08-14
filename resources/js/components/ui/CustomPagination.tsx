import React from "react";
import { Pagination, PaginationPrevious, PaginationNext, PaginationContent, PaginationItem, PaginationLink } from "@/components/ui/pagination";

interface CustomPaginationProps {
  page: number;
  total: number;
  perPage: number;
  onPageChange: (page: number) => void;
  disabled?: boolean; // Añadimos propiedad disabled
}

export const CustomPagination: React.FC<CustomPaginationProps> = ({ 
  page, 
  total, 
  perPage, 
  onPageChange, 
  disabled = false 
}) => {
  const totalPages = Math.ceil(total / perPage);
  if (totalPages <= 1) return null;

  // Paginación inteligente: limitar número de páginas mostradas
  const getVisiblePages = () => {
    const maxVisible = 5; // Máximo 5 páginas visibles
    const pages = [];
    
    if (totalPages <= maxVisible) {
      // Si hay pocas páginas, mostrar todas
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      // Lógica para mostrar páginas alrededor de la actual
      let start = Math.max(1, page - 2);
      let end = Math.min(totalPages, page + 2);
      
      // Ajustar si estamos cerca del inicio
      if (page <= 3) {
        start = 1;
        end = Math.min(maxVisible, totalPages);
      }
      
      // Ajustar si estamos cerca del final
      if (page >= totalPages - 2) {
        start = Math.max(1, totalPages - maxVisible + 1);
        end = totalPages;
      }
      
      // Añadir primera página y puntos suspensivos si es necesario
      if (start > 1) {
        pages.push(1);
        if (start > 2) pages.push('...');
      }
      
      // Añadir páginas del rango
      for (let i = start; i <= end; i++) {
        pages.push(i);
      }
      
      // Añadir puntos suspensivos y última página si es necesario
      if (end < totalPages) {
        if (end < totalPages - 1) pages.push('...');
        pages.push(totalPages);
      }
    }
    
    return pages;
  };

  const visiblePages = getVisiblePages();
  
  // Función para manejar el cambio de página
  const handlePageClick = (newPage: number) => {
    if (!disabled && newPage !== page) {
      onPageChange(newPage);
    }
  };

  return (
    <Pagination>
      <PaginationContent>
        <PaginationItem>
          <PaginationPrevious 
            size="default" 
            onClick={() => handlePageClick(page - 1)}
            aria-disabled={page === 1 || disabled}
            className={`${page > 1 && !disabled ? 'cursor-pointer' : 'cursor-not-allowed opacity-50'}`}
          />
        </PaginationItem>
        {visiblePages.map((p, index) => (
          <PaginationItem key={index}>
            {p === '...' ? (
              <span className="px-3 py-2 text-muted-foreground">...</span>
            ) : (
              <PaginationLink 
                size="default" 
                isActive={p === page} 
                onClick={() => handlePageClick(p as number)}
                className={disabled ? 'cursor-not-allowed opacity-70' : 'cursor-pointer'}
              >
                {p}
              </PaginationLink>
            )}
          </PaginationItem>
        ))}
        <PaginationItem>
          <PaginationNext 
            size="default" 
            onClick={() => handlePageClick(page + 1)}
            aria-disabled={page === totalPages || disabled}
            className={`${page < totalPages && !disabled ? 'cursor-pointer' : 'cursor-not-allowed opacity-50'}`}
          />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  );
};
