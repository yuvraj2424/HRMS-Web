import { memo, ReactNode } from 'react';

interface TableProps {
  children: ReactNode;
  className?: string;
}

const Table = memo(({ children, className = '' }: TableProps) => {
  return (
    <div className="overflow-x-auto">
      <table className={`w-full ${className}`}>{children}</table>
    </div>
  );
});

Table.displayName = 'Table';

interface TableHeaderProps {
  children: ReactNode;
  className?: string;
}

const TableHeader = memo(({ children, className = '' }: TableHeaderProps) => {
  return <thead className={`bg-gradient-to-r from-teal-50 to-cyan-50 ${className}`}>{children}</thead>;
});

TableHeader.displayName = 'TableHeader';

interface TableBodyProps {
  children: ReactNode;
  className?: string;
}

const TableBody = memo(({ children, className = '' }: TableBodyProps) => {
  return <tbody className={`bg-white divide-y divide-gray-200 ${className}`}>{children}</tbody>;
});

TableBody.displayName = 'TableBody';

interface TableRowProps {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
}

const TableRow = memo(({ children, className = '', onClick }: TableRowProps) => {
  return (
    <tr className={`hover:bg-teal-50/50 transition-colors ${onClick ? 'cursor-pointer' : ''} ${className}`} onClick={onClick}>
      {children}
    </tr>
  );
});

TableRow.displayName = 'TableRow';

interface TableHeadProps {
  children: ReactNode;
  className?: string;
}

const TableHead = memo(({ children, className = '' }: TableHeadProps) => {
  return (
    <th className={`px-6 py-4 text-left text-xs font-bold text-teal-900 uppercase tracking-wider ${className}`}>
      {children}
    </th>
  );
});

TableHead.displayName = 'TableHead';

interface TableCellProps {
  children: ReactNode;
  className?: string;
}

const TableCell = memo(({ children, className = '' }: TableCellProps) => {
  return <td className={`px-6 py-4 whitespace-nowrap text-sm ${className}`}>{children}</td>;
});

TableCell.displayName = 'TableCell';

export { Table, TableHeader, TableBody, TableRow, TableHead, TableCell };
