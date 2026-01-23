import { useEffect, useState } from 'react'
import type { Restaurant } from '@/types/restaurant'
import { sleep } from '@/utils/sleep'
import { showToast } from '@/utils/showToast'
import { RESTAURANTS_URL } from '@/config/api';


const url = RESTAURANTS_URL;

export function useRestaurants() {

    const [data, setData] = useState<Restaurant[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);


    const fetchData = async () => {

        await sleep(1);

        try {
            const res = await fetch(url);
            if (!res.ok) throw new Error('Error fetching data');
            const json = await res.json();
            setData(json);
            showToast.success("We found some great places for you!");
        } catch (err) {
            setError('Could not load restaurants');
            showToast.error("We couldn’t load the restaurant list");
        } finally {
            setLoading(false);
        }
    }

    
    useEffect(() => {
        fetchData();
    }, []);


    return { data, loading, error }
}