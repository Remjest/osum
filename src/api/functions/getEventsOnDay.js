import { API } from "../endpoints";

const getEventsOnDay = async (token, body) => {
    const response = await fetch(API.onDay, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(body)
    });

    if (!response.ok) {
        let errorMessage = 'Ошибка получения событий на выбранную дату';
        try {
            const errorData = await response.json();
            errorMessage = errorData.detail?.[0]?.msg || errorMessage;
        } catch (e) {}
        throw new Error(errorMessage);
    }

    const result = await response.json();
    return result;
};

export default getEventsOnDay;