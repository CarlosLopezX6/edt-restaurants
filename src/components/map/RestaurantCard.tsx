import type { Restaurant } from "@/types/restaurant"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Star, MapPin, Phone, Globe } from "lucide-react"

interface Props {
  restaurant: Restaurant;
}

export const RestaurantCard = ({ restaurant }: Props) => {
    return (
        <Card className="hover:shadow-md transition">
        
            <CardHeader>
                <h3 className="text-lg font-semibold">
                    { restaurant.name }
                </h3>
                <div className="flex items-center gap-1 text-sm text-muted-foreground">
                    <MapPin className="h-4 w-4" />
                    { restaurant.address.street }, { restaurant.address.city }
                </div>
            </CardHeader>

            <CardContent className="space-y-3">

                <div className="flex items-center gap-1">
                    {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                            key={i}
                            className={`h-4 w-4 ${
                                i < Math.round( restaurant.rating )
                                ? "fill-yellow-400 text-yellow-400"
                                : "text-muted-foreground"
                            }`}
                        />
                    ))}
                    <span className="ml-2 text-sm text-muted-foreground">
                        ({ restaurant.rating })
                    </span>
                </div>

                <div className="space-y-1 text-sm">
                    <div className="flex items-center gap-2">
                        <Phone className="h-4 w-4" />
                        { restaurant.contact.phone }
                    </div>

                    <div className="flex items-center gap-2">
                        <Globe className="h-4 w-4" />
                        { restaurant.contact.site }
                    </div>
                </div>

            </CardContent>

        </Card>
    )
}