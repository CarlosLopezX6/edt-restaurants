import { useMapStore } from '@/stores/map-store'
import { Card, CardContent } from '../ui/card'
import { Star, BarChart3, MapPin } from 'lucide-react'


export const ResultsSummary = () => {

    const { stats } = useMapStore();


    if (stats.count === 0) return null;

    return (
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">

            <Card>
                <CardContent className="flex items-center gap-4 px-4 py-0">
                    <MapPin className="h-8 w-8 text-primary" />
                    <div>
                        <p className="text-sm text-muted-foreground">
                            Restaurants found
                        </p>
                        <p className="text-2xl font-bold">
                            { stats.count }
                        </p>
                    </div>
                </CardContent>
            </Card>

            <Card>
                <CardContent className="flex items-center gap-4 px-4 py-0">
                    <Star className="h-8 w-8 text-yellow-500" />
                    <div>
                        <p className="text-sm text-muted-foreground">
                            Average rating
                        </p>
                        <p className="text-2xl font-bold">
                            { stats.averageRating }
                        </p>
                    </div>
                </CardContent>
            </Card>

            <Card>
                <CardContent className="flex items-center gap-4 px-4 py-0">
                    <BarChart3 className="h-8 w-8 text-indigo-500" />
                    <div>
                        <p className="text-sm text-muted-foreground">
                            Rating deviation
                        </p>
                        <p className="text-2xl font-bold">
                            { stats.stdDeviation }
                        </p>
                    </div>
                </CardContent>
            </Card>
            
        </div>
    )
}