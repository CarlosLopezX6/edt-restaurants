import { useMapStore } from "@/stores/map-store"
import { ResultsSummary } from "./ResultsSummary"
import { RestaurantCard } from "./RestaurantCard"


export const RestaurantsResultsInMap = () => {
    
    const { restaurantsInRadius, stats } = useMapStore();


    if (!stats || restaurantsInRadius.length === 0) return null;

    return (
        <section className="space-y-6 animate-fadeInUp">
        
            <ResultsSummary />

            <div className="rounded-xl border-2 border-primary/40 p-2">
                <div className="max-h-80 overflow-y-auto pr-2">
                    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        {restaurantsInRadius.map((restaurant) => (
                            <RestaurantCard
                                key={ restaurant.id }
                                restaurant={ restaurant }
                            />
                        ))}
                    </div>
                </div>
            </div>

        </section>
    )
}