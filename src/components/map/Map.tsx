import { MapContainer, TileLayer } from "react-leaflet"


interface Props {
    centerPoint: {
        lat: number;
        lng: number;
    };
    zoomLevel: number;
}
export const Map = ({ centerPoint, zoomLevel }: Props) => {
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
            </MapContainer>
        </div>
    )
}
