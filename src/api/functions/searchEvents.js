import { API } from "../endpoints";

const searchEvents = async (token, body) => {
    const response = await fetch(API.search, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(body)
    });

    if (!response.ok) {
        let errorMessage = 'Ошибка поиска событий';
        try {
            const errorData = await response.json();
            errorMessage = errorData.detail?.[0]?.msg || errorMessage;
        } catch (e) {}
        throw new Error(errorMessage);
    }

    const result = await response.json();
    return result;
};

export default searchEvents;