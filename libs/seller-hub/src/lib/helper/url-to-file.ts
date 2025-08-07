import axios from 'axios';

export async function urlToFile(url: string) {
  const response = await axios.get(url, {
    method: 'get',
    responseType: 'blob',
  });
  return response.data;
}
