import { useEffect } from 'react'
import { useRestaurants } from '@/hooks/useRestaurants'
import { useMapStore } from '@/stores/map-store'
import { SectionTitle } from '../appUI/SectionTitle'
import { Map } from './Map'
import { MapControls } from './MapControls'
import { ResultsSummary } from './ResultsSummary'


export const MapSection = () => {

    const { data } = useRestaurants()
    const { initialPoint, setRestaurants } = useMapStore()


    useEffect(() => {
        if (data) {
            setRestaurants(data)
        }
    }, [data, setRestaurants])


    return (
        <div className="animate-fadeInUp">
            <SectionTitle title="Discover Restaurants Around You" />

            <MapControls />

            <ResultsSummary />

            <Map 
                centerPoint={{ lat: initialPoint.lat, lng: initialPoint.lng }} 
                zoomLevel={ initialPoint.zoom } 
            />
        </div>
    )
}
