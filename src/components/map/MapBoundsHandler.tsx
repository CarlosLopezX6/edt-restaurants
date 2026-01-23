import { useEffect } from "react"
import L from "leaflet"
import { useMap } from "react-leaflet"
import { useMapStore } from "@/stores/map-store"


export const MapBoundsHandler = () => {

    const map = useMap();
    const { userPosition, restaurantsInRadius } = useMapStore();


    useEffect(() => {
    
        if (!userPosition || restaurantsInRadius.length === 0) return;

        const points = [
            L.latLng(userPosition.lat, userPosition.lng),
            ...restaurantsInRadius.map((r) =>
                L.latLng(
                    r.address.location.lat,
                    r.address.location.lng
                )
            ),
        ]

        const bounds = L.latLngBounds(points);

        map.fitBounds(bounds, {
            padding: [60, 60],
        });

    }, [userPosition, restaurantsInRadius, map]);

    return null;
}