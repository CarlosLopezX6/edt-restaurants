import { useMapStore } from '@/stores/map-store';
import { Button } from '../ui/button';
import { Slider } from '../ui/slider';
import { Search, Trash2 } from 'lucide-react';


export const MapControls = () => {

    const { 
        userPosition, 
        isSearching, 
        searchRadius, 
        setSearchRadius,
        searchRestaurants,
        resetMap
    } = useMapStore();


    return (
        <div className="w-full rounded-xl border bg-background p-4 shadow-sm">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">

                <div>
                    <h3 className="text-lg font-semibold">
                        Search by area
                    </h3>
                    <p className="text-sm text-muted-foreground">
                        Select a point on the map and adjust the radius. 
                        <span className='font-semibold'>This demo is only available for Mexico City.</span>
                    </p>
                </div>

                <div className="flex w-full flex-col gap-4 md:w-105">
                    <div>
                        <p className="mb-3 md:mb-2 text-sm font-medium">
                            Radius: <span className="font-semibold">{ searchRadius } meters</span>
                        </p>

                        <Slider
                            className='cursor-pointer'
                            min={100}
                            max={3000}
                            step={100}
                            value={[searchRadius]}
                            onValueChange={([value]: any) => setSearchRadius(value)}
                        />
                    </div>
                    
                    <div className="flex gap-3">
                        <Button
                            onClick={ searchRestaurants }
                            disabled={ !userPosition || isSearching }
                            className="flex-1 gap-2 cursor-pointer"
                        >
                            <Search className="h-4 w-4" />
                            { isSearching ? "Searching restaurants..." : "Search restaurants" }
                        </Button>
                        <Button
                            variant="destructive"
                            onClick={ resetMap }
                            disabled={ !userPosition }
                            className="gap-2 cursor-pointer"
                        >
                            <Trash2 className="h-4 w-4" />
                            Reset Map
                        </Button>
                    </div>
                </div>

            </div>
        </div>
    )
}
