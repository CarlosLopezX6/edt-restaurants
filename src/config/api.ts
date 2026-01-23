
export const RESTAURANTS_URL = import.meta.env.PROD
    ? `${import.meta.env.BASE_URL}data/data_melp.json`
    : '/api/data_melp.json'