import { ArrowUp, ArrowDown, ArrowUpDown } from "lucide-react";
import clsx from "clsx";
import type { SortConfig } from "../hooks/usePagination";

type SortableTableHeaderProps<T> = {
  column: keyof T;
  label: string;
  sortConfig: SortConfig<T> | null;
  onSort: (column: keyof T) => void;
  className?: string;
};

export const SortableTableHeader = <T,>({
  column,
  label,
  sortConfig,
  onSort,
  className
}: SortableTableHeaderProps<T>) => {
  const isActive = sortConfig?.key === column;
  const direction = isActive ? sortConfig.direction : null;

  return (
    <th className={clsx("px-6 py-4", className)}>
      <button
        onClick={() => onSort(column)}
        className={clsx(
          "flex items-center gap-2 hover:text-slate-300 transition-colors",
          isActive && "text-blue-400"
        )}
      >
        {label}
        {direction === 'asc' && <ArrowUp className="w-4 h-4" />}
        {direction === 'desc' && <ArrowDown className="w-4 h-4" />}
        {!direction && <ArrowUpDown className="w-4 h-4" />}
      </button>
    </th>
  );
};
