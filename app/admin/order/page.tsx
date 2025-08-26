'use client';

import * as React from 'react';
import {
  ColumnDef,
  ColumnFiltersState,
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  SortingState,
  useReactTable,
  VisibilityState,
} from '@tanstack/react-table';
import {
  ArrowDown,
  ArrowUp,
  ArrowUpDown,
  BadgeCheckIcon,
  Copy,
  SquareCheckBig,
} from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
} from '@/components/ui/form';

import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { Order } from '@/lib/types';
import Link from 'next/link';
import { Badge } from '@/components/ui/badge';

const columns: ColumnDef<Order>[] = [
  {
    id: 'select',
    header: ({ table }) => (
      <Checkbox
        checked={
          table.getIsAllPageRowsSelected() || (table.getIsSomePageRowsSelected() && 'indeterminate')
        }
        onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
        aria-label="Select all"
      />
    ),
    cell: ({ row }) => (
      <Checkbox
        checked={row.getIsSelected()}
        onCheckedChange={(value) => row.toggleSelected(!!value)}
        aria-label="Select row"
      />
    ),
    enableSorting: false,
    enableHiding: false,
  },
  {
    accessorKey: 'number',
    header: 'Number',
    cell: ({ row }) => <Link href={'./order/' + row.original.orderId}>{row.original.orderId}</Link>,
  },
  {
    accessorKey: 'status',
    header: 'Status',
    cell: ({ row }) => (
      <div className="capitalize">
        <Badge>
          {' '}
          <BadgeCheckIcon />
          {row.getValue('status')}
        </Badge>
      </div>
    ),
  },
  {
    accessorKey: 'email',
    header: ({ column }) => {
      return (
        <Button
          variant="ghost"
          onClick={() => {
            if (!column.getIsSorted()) {
              column.toggleSorting(false);
            } else if (column.getIsSorted() === 'asc') {
              column.toggleSorting(true);
            } else {
              column.clearSorting();
            }
          }}
        >
          Email
          {column.getIsSorted() === false ? (
            <ArrowUpDown />
          ) : column.getIsSorted() === 'asc' ? (
            <ArrowUp />
          ) : (
            <ArrowDown />
          )}
        </Button>
      );
    },
    cell: ({ row }) => <div className="lowercase">{row.original.buyer.email}</div>,
  },
  {
    accessorKey: 'amount',
    header: () => <div className="text-center">Amount</div>,
    cell: ({ row }) => {
      const amount = row.original.payment.payableAmount;

      // Format the amount as a dollar amount
      const formatted = new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
      }).format(amount);

      return <div className="text-center font-medium">{formatted}</div>;
    },
  },

  {
    id: 'actions',
    enableHiding: false,
    cell: ({ row }) => {
      const [isCopied, setIsCopied] = React.useState(false);
      const [showTooltip, setTooltip] = React.useState(false);

      return (
        <div className="text-center">
          <TooltipProvider>
            <Tooltip
              delayDuration={300}
              open={showTooltip ? true : undefined}
              onOpenChange={(isOpen) => {
                if (!isOpen) {
                  setTooltip(false);
                }
              }}
            >
              <TooltipTrigger asChild>
                <Button
                  variant="ghost"
                  onClick={() => {
                    if (navigator.clipboard && navigator.clipboard.writeText) {
                      navigator.clipboard
                        .writeText(row.getValue('email'))
                        .then(() => {
                          setIsCopied(true);
                          setTooltip(true);
                          // 5秒后重置状态
                          setTimeout(() => setIsCopied(false), 5000);
                        })
                        .catch((error) => {
                          console.error('Failed to copy text: ', error);
                        });
                    } else {
                      console.error('Clipboard API is not supported in this environment.');
                    }
                  }}
                >
                  <span className="sr-only">Copy Email</span>
                  {!isCopied ? <Copy /> : <SquareCheckBig style={{ color: 'var(--success)' }} />}
                </Button>
              </TooltipTrigger>
              <TooltipContent side="bottom">
                <p>{isCopied ? 'Copied' : 'Copy Email'}</p>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>

          {/*<DropdownMenu>*/}
          {/*    <DropdownMenuTrigger asChild>*/}
          {/*        <Button variant="ghost" className="h-8 w-8 p-0">*/}
          {/*            <span className="sr-only">Open menu</span>*/}
          {/*            <MoreHorizontal/>*/}
          {/*        </Button>*/}
          {/*    </DropdownMenuTrigger>*/}
          {/*    <DropdownMenuContent align="end">*/}
          {/*        <DropdownMenuLabel>Actions</DropdownMenuLabel>*/}
          {/*        <DropdownMenuItem*/}
          {/*            onClick={() => navigator.clipboard.writeText(payment.id)}*/}
          {/*        >*/}
          {/*            Copy payment ID*/}
          {/*        </DropdownMenuItem>*/}
          {/*        <DropdownMenuSeparator/>*/}
          {/*        <DropdownMenuItem>View customer</DropdownMenuItem>*/}
          {/*        <DropdownMenuItem>View payment details</DropdownMenuItem>*/}
          {/*    </DropdownMenuContent>*/}
          {/*</DropdownMenu>*/}
        </div>
      );
    },
  },
];

export default function DataTableDemo() {
  const [data, setData] = React.useState<Order[]>([]);
  const [sorting, setSorting] = React.useState<SortingState>([]);
  const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>([]);
  const [columnVisibility, setColumnVisibility] = React.useState<VisibilityState>({});
  const [rowSelection, setRowSelection] = React.useState({});

  React.useEffect(() => {
    async function fetchData() {
      const response = await fetch('/api/mock-data');
      const result = await response.json();
      if (result.code === 0) {
        setData(result.data);
      }
    }

    fetchData();
  }, []);

  const table = useReactTable({
    data,
    columns,
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    onColumnVisibilityChange: setColumnVisibility,
    onRowSelectionChange: setRowSelection,
    state: {
      sorting,
      columnFilters,
      columnVisibility,
      rowSelection,
    },
  });

  return (
    <div className="w-full px-4 sm:px-6 lg:px-8">
      <div className="py-4">
        <div className="grid grid-cols-8 gap-4">
          {/* 过滤输入框占用3个元素位置 */}
          <div className="col-span-3 flex gap-4">
            <Input
              placeholder="Filter emails..."
              value={(table.getColumn('email')?.getFilterValue() as string) ?? ''}
              onChange={(event) => table.getColumn('email')?.setFilterValue(event.target.value)}
              className="w-full"
            />
            <Input
              placeholder="Filter number..."
              value={(table.getColumn('number')?.getFilterValue() as string) ?? ''}
              onChange={(event) => table.getColumn('number')?.setFilterValue(event.target.value)}
              className="w-full"
            />
            <Select
              value={(table.getColumn('status')?.getFilterValue() as string) ?? ''}
              onValueChange={(value) =>
                table.getColumn('status')?.setFilterValue(value === 'all' ? '' : value)
              }
            >
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="processing">Processing</SelectItem>
                <SelectItem value="completed">Completed</SelectItem>
                <SelectItem value="cancelled">Cancelled</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* 预留5个元素的位置，可以用于其他控件 */}
          <div className="col-span-5"></div>
        </div>
      </div>
      <div className="rounded-md border overflow-x-auto">
        <Table className="min-w-[600px] sm:min-w-[700px] md:min-w-[800px] lg:min-w-[900px]">
          <TableHeader>
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map((header) => {
                  return (
                    <TableHead key={header.id}>
                      {header.isPlaceholder
                        ? null
                        : flexRender(header.column.columnDef.header, header.getContext())}
                    </TableHead>
                  );
                })}
              </TableRow>
            ))}
          </TableHeader>

          <TableBody>
            {/* 选中行时显示导出按钮区域 - 作为TableBody的第一行 */}
            {Object.keys(rowSelection).length > 0 && (
              <TableRow className="bg-muted/50">
                <TableCell colSpan={columns.length} className="py-2">
                  <div className="flex items-center gap-4 ">
                    <span className="text-sm text-muted-foreground">
                      {table.getFilteredSelectedRowModel().rows.length} Selected
                    </span>
                    <Button size="sm" variant="outline">
                      Export
                    </Button>
                    <Button size="sm" variant="destructive">
                      Close
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            )}

            {table.getRowModel().rows?.length ? (
              table.getRowModel().rows.map((row) => (
                <TableRow key={row.id} data-state={row.getIsSelected() && 'selected'}>
                  {row.getVisibleCells().map((cell) => (
                    <TableCell key={cell.id}>
                      {flexRender(cell.column.columnDef.cell, cell.getContext())}
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={columns.length} className="h-24 text-center">
                  No results.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
      <div className="flex items-center justify-end space-x-2 py-4">
        <div className="space-x-1">
          <Button
            variant="outline"
            size="sm"
            onClick={() => table.previousPage()}
            disabled={!table.getCanPreviousPage()}
          >
            Previous
          </Button>
          <div className="space-x-2 inline">{table.getState().pagination.pageIndex + 1}</div>
          <Button
            variant="outline"
            size="sm"
            onClick={() => table.nextPage()}
            disabled={!table.getCanNextPage()}
          >
            Next
          </Button>
        </div>
      </div>
    </div>
  );
}
