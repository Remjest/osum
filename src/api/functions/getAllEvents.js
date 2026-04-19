import { API } from "../endpoints";

const getAllEvents = async (token) => {
  const response = await fetch(API.base, {
    method: 'GET',
    headers: { 'Authorization': `Bearer ${token}` },
  });

  if (!response.ok) {
    let errorMessage = 'Ошибка получения всех событий';
    try {
      const errorData = await response.json();
      errorMessage = errorData.detail?.[0]?.msg || errorMessage;
    } catch (e) {}
    throw new Error(errorMessage);
  }

  const result = await response.json();
  return result;
};

export default getAllEvents;