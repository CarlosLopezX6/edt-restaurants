import { useState } from "react"
import {
    type ColumnDef,
    flexRender,
    getCoreRowModel,
    getPaginationRowModel,
    getSortedRowModel,
    type SortingState,
    useReactTable,
    getFilteredRowModel,
    type ColumnFiltersState,
} from "@tanstack/react-table"
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"
import { DataTablePagination } from "@/components/dataTable/DataTablePagination"
import { Input } from "@/components/ui/input"
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"


interface DataTableProps<TData, TValue> {
    columns: ColumnDef<TData, TValue>[]
    data: TData[]
}
 

export function RestaurantsDataTable<TData, TValue>({ columns, data, }: DataTableProps<TData, TValue>) {

    const [sorting, setSorting] = useState<SortingState>([
        { id: "name", desc: false },
    ])

    const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([])
  
    const table = useReactTable({
        data,
        columns,
        getCoreRowModel: getCoreRowModel(),
        getPaginationRowModel: getPaginationRowModel(),
        getSortedRowModel: getSortedRowModel(),
        getFilteredRowModel: getFilteredRowModel(),
        onSortingChange: setSorting,
        onColumnFiltersChange: setColumnFilters,
        state: {
            sorting,
            columnFilters,
        },
    })
 
    return (
        <>
            <div className="flex items-center gap-4 py-4">
                <Input
                    placeholder="Search restaurants..."
                    value={(table.getColumn("name")?.getFilterValue() as string) ?? ""}
                    onChange={(event) =>
                        table.getColumn("name")?.setFilterValue(event.target.value)
                    }
                    className="max-w-sm"
                />

                <Select
                    onValueChange={(value) => {
                        const [min, max] = value.split("-").map(Number)
                        table.getColumn("rating")?.setFilterValue([min, max])
                    }}
                >
                    <span>Rating:</span>
                    <SelectTrigger className="w-45 cursor-pointer">
                        <SelectValue placeholder="Filter by rating" />
                    </SelectTrigger>

                    <SelectContent>
                        <SelectItem className="cursor-pointer" value="0-5">All ratings</SelectItem>
                        <SelectItem className="cursor-pointer" value="0-2">0 – 2 stars</SelectItem>
                        <SelectItem className="cursor-pointer" value="2-3">2 – 3 stars</SelectItem>
                        <SelectItem className="cursor-pointer" value="3-4">3 – 4 stars</SelectItem>
                        <SelectItem className="cursor-pointer" value="4-5">4 – 5 stars</SelectItem>
                    </SelectContent>
                </Select>
            </div>
        
            <div className="overflow-hidden rounded-md border">
                <Table>

                    <TableHeader className="bg-primary-foreground">
                        {table.getHeaderGroups().map((headerGroup) => (
                            <TableRow key={headerGroup.id}>
                                {headerGroup.headers.map((header) => {
                                    return (
                                        <TableHead key={header.id}>
                                            {header.isPlaceholder
                                                ? null
                                                : flexRender(
                                                    header.column.columnDef.header,
                                                    header.getContext()
                                                )
                                            }
                                        </TableHead>
                                    )
                                })}
                            </TableRow>
                        ))}
                    </TableHeader>

                    <TableBody>
                        {table.getRowModel().rows?.length ? (
                            table.getRowModel().rows.map((row) => (
                                <TableRow
                                    key={row.id}
                                    data-state={row.getIsSelected() && "selected"}
                                >
                                    {row.getVisibleCells().map((cell) => (
                                            <TableCell key={cell.id}>
                                                {flexRender(cell.column.columnDef.cell, cell.getContext())}
                                            </TableCell>
                                        ))
                                    }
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
                
                <DataTablePagination table={table} />
            </div>
        </>
    )
}