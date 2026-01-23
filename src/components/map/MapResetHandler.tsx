import { useEffect } from "react"
import { useMap } from "react-leaflet"
import { useMapStore } from "@/stores/map-store"


export const MapResetHandler = () => {

    const map = useMap();
    const { userPosition, initialPoint } = useMapStore();

    useEffect(() => {
        if (!userPosition) {
            map.setView( [initialPoint.lat, initialPoint.lng], initialPoint.zoom )
        }
    }, [userPosition, map]);

    return null;
}