import axios from 'axios';

import { COINGECKO_API_URl } from './Constants';
const axiosInstance = axios.create({
    baseURL:COINGECKO_API_URl,
})

export default axiosInstance;