import axiosInstance from '../helpers/axiosInstance'

async function fetchCoinData(page=1,currency='usd'){
    const per_Page = 10;
      try {
        const response = await axiosInstance.get(
        `/coins/markets?vs_currency=${currency}&order=market_cap_desc&per_page=${per_Page}&page=${page}`)
        return response.data;
      } catch (error) {
        console.error(error);
        return null
      }
}

export default fetchCoinData;