import { MapContainer, TileLayer, Marker, Popup, Circle } from "react-leaflet"
import { useMapStore } from "@/stores/map-store";
import { MapClickHandler } from "./MapClickHandler";
import { MapBoundsHandler } from "./MapBoundsHandler";
import { MapResetHandler } from "./MapResetHandler";
import { restaurantIcon, userPositionIcon } from "@/helpers/map/mapIcons";


interface Props {
    centerPoint: {
        lat: number;
        lng: number;
    };
    zoomLevel: number;
}
export const Map = ({ centerPoint, zoomLevel }: Props) => {

    const { userPosition, searchRadius, restaurantsInRadius } = useMapStore();


    return (
        <div className="mt-6 h-125 w-full overflow-hidden rounded-xl border">
            <MapContainer
                center={[centerPoint.lat, centerPoint.lng]}
                zoom={zoomLevel}
                className="h-full w-full"
            >
                
                <TileLayer
                    attribution='&copy; OpenStreetMap contributors'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />

                <MapClickHandler />
                <MapBoundsHandler />
                <MapResetHandler />

                { 
                    userPosition && 
                        <Marker 
                            position={ userPosition }
                            icon={ userPositionIcon }
                        >
                            <Popup>
                                You are here !
                            </Popup>
                        </Marker>
                }

                {
                    userPosition && (
                        <Circle
                            center={ userPosition }
                            radius={ searchRadius }
                            pathOptions={{
                                color: "#ef4444",
                                fillColor: "#ef4444",
                                fillOpacity: 0.15,
                            }}
                        />
                )}

                {
                    restaurantsInRadius.map((restaurant) => (
                        <Marker
                            key={ restaurant.id }
                            position={[
                                restaurant.address.location.lat,
                                restaurant.address.location.lng,
                            ]}
                            icon={ restaurantIcon }
                        >
                            <Popup>
                                <div className="text-center">
                                    <p className="font-semibold">{ restaurant.name }</p>
                                    <p className="text-sm">⭐ { restaurant.rating }</p>
                                </div>
                            </Popup>
                        </Marker>
                    ))
                }

            </MapContainer>
        </div>
    )
}
