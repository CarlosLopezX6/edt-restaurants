
export interface Restaurant {
    id: string;
    name: string;
    contact: {
        site: string;
        email: string;
        phone: string;
    }
    address: {
        street: string;
        city: string;
        state: string;
        location: {
            lat: number;
            lng: number;
        }
    },
    rating: number;
}

export interface Stats {
    count: number;
    averageRating: number;
    stdDeviation: number;
}
