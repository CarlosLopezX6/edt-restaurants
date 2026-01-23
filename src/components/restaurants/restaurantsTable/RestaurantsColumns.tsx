import { Button } from "@/components/ui/button"
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { ArrowUpDown, Facebook, Share2, Star, ThumbsUp } from "lucide-react"
import type { ColumnDef } from "@tanstack/react-table"
import type { Restaurant } from "@/types/restaurant"


const renderStars = (rating: number) => {
    
    const fullStars = Math.round( rating );

    return (
        <div className="flex items-center gap-1">
            {Array.from({ length: 5 }).map((_, i) => (
                <Star
                    key={i}
                    className={`h-4 w-4 ${
                        i < fullStars
                            ? "fill-yellow-400 text-yellow-400"
                            : "text-muted-foreground"
                    }`}
                />
            ))}
            <span className="ml-1 text-sm text-muted-foreground">
                ({ rating })
            </span>
        </div>
    )
}

export const RestaurantsColumns: ColumnDef<Restaurant>[] = [
    {
        accessorKey: "name",
        header: ({ column }) => (
            <Button
                variant="ghost"
                className="cursor-pointer"
                onClick={() =>
                    column.toggleSorting(column.getIsSorted() === "asc")
                }
            >
                Name
                <ArrowUpDown className="ml-2 h-4 w-4" />
            </Button>
        ),
        sortingFn: (rowA, rowB) => {
            return rowA.original.name.localeCompare(
                rowB.original.name,
                "es",
                { sensitivity: "base" }
            )
        },
        cell: ({ row }) => (
            <span className="font-medium">{ row.original.name }</span>
        ),
    },
    {
        accessorKey: "contact",
        header: "Contact",
        cell: ({ row }) => {
            const { site, email, phone } = row.original.contact
            return (
                <div className="text-sm">
                    <p>{ site }</p>
                    <p className="text-muted-foreground">
                        { email }, Phone: { phone }
                    </p>
                </div>
            )
        },
    },
    {
        accessorKey: "address",
        header: "Address",
        cell: ({ row }) => {
            const { street, city, state } = row.original.address
            return (
                <div className="text-sm">
                    <p>{ street }</p>
                    <p className="text-muted-foreground">
                        { city }, { state }
                    </p>
                </div>
            )
        },
    },
    {
        accessorKey: "rating",
        header: ({ column }) => (
            <Button
                variant="ghost"
                className="cursor-pointer"
                onClick={() =>
                    column.toggleSorting(column.getIsSorted() === "asc")
                }
            >
                Rating
                <ArrowUpDown className="ml-2 h-4 w-4" />
            </Button>
        ),
        filterFn: (row, columnId, value: [number, number]) => {
            const rating = row.getValue<number>(columnId)
            return rating >= value[0] && rating <= value[1]
        },
        cell: ({ row }) => renderStars( row.original.rating) ,
    },
    {
        id: "actions",
        header: "Actions",
        cell: ({ row }) => {
      
            const restaurant = row.original
            const shareUrl = restaurant.contact.site

            return (

                <DropdownMenu>

                    <DropdownMenuTrigger asChild>
                        <Button
                            variant="ghost"
                            className="h-8 w-8 cursor-pointer p-0"
                        >
                            <span className="sr-only">Open menu</span>
                            <Share2 className="h-4 w-4" />
                        </Button>
                    </DropdownMenuTrigger>

                    <DropdownMenuContent align="end">

                        <DropdownMenuItem
                            className="cursor-pointer"
                            onClick={() =>
                                window.open(
                                    `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`, "_blank"
                                )
                            }
                        >
                            <Facebook className="mr-2 h-4 w-4" />
                            Share on Facebook
                        </DropdownMenuItem>

                        <DropdownMenuItem
                            className="cursor-pointer"
                            onClick={() =>
                                window.open(
                                    `https://www.facebook.com/plugins/like.php?href=${encodeURIComponent(shareUrl)}`, "_blank"
                                )
                            }
                        >
                            <ThumbsUp className="mr-2 h-4 w-4" />
                            Like
                        </DropdownMenuItem>

                    </DropdownMenuContent>
                </DropdownMenu>
            )
        },
    },
]