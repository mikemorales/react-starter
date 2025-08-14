"use client"

import { TableCell, TableRow } from "@/components/ui/table";

interface TableSkeletonProps {
  columns: number;
  rows: number;
}

export function TableSkeleton({ columns, rows = 5 }: TableSkeletonProps) {
  return (
    <>
      {Array.from({ length: rows }).map((_, rowIndex) => (
        <TableRow key={`skeleton-row-${rowIndex}`} className="animate-pulse">
          {Array.from({ length: columns }).map((_, colIndex) => (
            <TableCell key={`skeleton-cell-${rowIndex}-${colIndex}`}>
              <div className="flex items-center gap-3">
                {/* Avatar skeleton (solo para la primera columna) */}
                {colIndex === 0 && (
                  <div className="w-8 h-8 rounded-full bg-gray-200 dark:bg-gray-700" />
                )}
                
                {/* Texto skeleton con ancho uniforme */}
                <div 
                  className="h-4 bg-gray-200 dark:bg-gray-700 rounded"
                  style={{ 
                    width: "70%", // Ancho fijo para todas las celdas
                    opacity: 0.8 
                  }}
                />
              </div>
            </TableCell>
          ))}
        </TableRow>
      ))}
    </>
  );
}
