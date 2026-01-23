import { create } from 'zustand'
import L from "leaflet"
import { showToast } from '@/utils/showToast'
import type { LatLngLiteral } from 'leaflet'
import type { Restaurant, Stats } from '@/types/restaurant'


interface MapState {

    initialPoint: {
        lat: number;
        lng: number; 
        zoom: number;
    }
    userPosition: LatLngLiteral | null;
    searchRadius: number;
    isSearching: boolean;
    restaurants: Restaurant[];
    restaurantsInRadius: Restaurant[];
    stats: Stats;

    setUserPosition: (userPosition: LatLngLiteral) => void;
    setSearchRadius: (searchRadius: number) => void;
    setRestaurants: (restaurants: Restaurant[]) => void;

    searchRestaurants: () => void;
    resetMap: () => void;
}

export const useMapStore = create<MapState>()((set, get) => ({
   
    initialPoint: {
        lat: 19.4326,
        lng: -99.1332,
        zoom: 14
    },
    userPosition: null,
    searchRadius: 500,
    isSearching: false,

    restaurants: [],
    restaurantsInRadius: [],

    stats: {
        count: 0,
        averageRating: 0,
        stdDeviation: 0
    },


    setUserPosition: (userPosition) => set({ userPosition }),
    setSearchRadius: (searchRadius) => set({ searchRadius }),
    setRestaurants: (restaurants) => set({ restaurants }),

    searchRestaurants: () => {

        const { userPosition, searchRadius, restaurants } = get();

        if (!userPosition) return;

        set({ isSearching: true });

        const results = restaurants.filter((restaurant) => {
            const distance = L
                .latLng(userPosition)
                .distanceTo(
                    L.latLng(
                        restaurant.address.location.lat,
                        restaurant.address.location.lng
                    )
                )

            return distance <= searchRadius;
        });

        const count = results.length;
        const average = results.reduce((sum, r) => sum + r.rating, 0) / count;
        const variance = results.reduce((sum, r) => { return sum + Math.pow(r.rating - average, 2) }, 0) / count;
        const stdDeviation = Math.sqrt(variance);

        if (count == 0){
            showToast.info("No restaurants found in this area. Try increasing the radius.");
        } else {
           showToast.success(
                count === 1
                    ? "1 restaurant found in this area"
                    : `${count} restaurants found in this area. Check the statistics and restaurant results below the map.`,
                {
                    duration: 4500,
                }
            )
        }


        set({
            restaurantsInRadius: results,
            isSearching: false,
            stats: {
                count: count,
                averageRating: Number(average.toFixed(1)),
                stdDeviation: Number(stdDeviation.toFixed(2)),
            },
        });
    },

    resetMap: () => {
        set({
            userPosition: null,
            restaurantsInRadius: [],
            stats: {
                count: 0,
                averageRating: 0,
                stdDeviation: 0
            },
        });
        showToast.info("Map reset to initial view");
    }

}))