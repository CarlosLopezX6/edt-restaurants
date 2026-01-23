import { useRestaurants } from "@/hooks/useRestaurants"
import { RestaurantsDataTable } from "./restaurantsTable/RestaurantsDataTable"
import { RestaurantsColumns } from "./restaurantsTable/RestaurantsColumns"
import { SectionTitle } from "../appUI/SectionTitle";
import { AppSpinner } from "../appUI/AppSpinner";


export const RestaurantsSection = () => {

    const { data: restaurants, loading, error } = useRestaurants();


    if ( loading )
        return (
            <div className="mt-20 flex flex-col items-center justify-center gap-2 animate-fadeIn">
                <p className="text-lg font-medium text-muted-foreground">
                    Looking for the best restaurants near you…
                </p>
                <AppSpinner className="size-14" />
            </div>
        )

    if ( error )
        return (
            <div className="mt-20 flex items-center justify-center">
                <p className="text-lg font-medium text-red-600">
                    { error }
                </p>
            </div>
        )

    return (
        <div className="animate-fadeInUp">
            <SectionTitle title="Best Restaurants" />
            <RestaurantsDataTable columns={ RestaurantsColumns } data={ restaurants } />
        </div>
    )
}
