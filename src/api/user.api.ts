import api from './axios.instance';

export async function getUsers() {
  const response = await api.get('/users/all'); // Backend implementation needs update to have this endpoint
  return response.data;
}
