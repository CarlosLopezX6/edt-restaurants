import { SectionTitle } from '../appUI/SectionTitle'
import { Map } from './Map'


export const MapSection = () => {
    return (
        <div className="animate-fadeInUp">
            <SectionTitle title="Best Restaurants" />
            <Map 
                centerPoint={{ lat: 19.4326, lng: -99.1332 }} 
                zoomLevel={12} 
            />
        </div>
    )
}
