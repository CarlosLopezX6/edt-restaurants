import { useEffect, useState } from 'react'
import type { Restaurant } from '@/types/restaurant'
import { sleep } from '@/utils/sleep'


const url = '/api/data_melp.json'

export function useRestaurants() {

    const [data, setData] = useState<Restaurant[]>([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState<string | null>(null)


    const fetchData = async () => {

        await sleep(1);

        try {
            const res = await fetch(url)
            if (!res.ok) throw new Error('Error fetching data')
            const json = await res.json()
            setData(json)
        } catch (err) {
            setError('Could not load restaurants')
        } finally {
            setLoading(false)
        }
    }

    
    useEffect(() => {
        fetchData()
    }, [])


    return { data, loading, error }
}