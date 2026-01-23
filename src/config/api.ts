export const RESTAURANTS_URL = import.meta.env.PROD
    ? 'https://recruiting-datasets.s3.us-east-2.amazonaws.com/data_melp.json'
    : '/api/data_melp.json'