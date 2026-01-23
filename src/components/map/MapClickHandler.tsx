import { useMapEvents } from "react-leaflet"
import { useMapStore } from "@/stores/map-store";


export const MapClickHandler = () => {

    const { setUserPosition } = useMapStore();

    useMapEvents({
        click(e) {
           setUserPosition(e.latlng)
        },
    });

    return null;
}