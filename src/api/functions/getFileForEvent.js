import { API } from "../endpoints";

const getFileForEvent = async (token, id) => {
    const response = await fetch(API.getFile, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ id }) 
    });

    if (!response.ok) {
        let errorMessage = `Ошибка получения файла для события с id ${id}`;
        try {
            const errorData = await response.json();
            console.log(errorData)
            errorMessage = errorData.detail || errorMessage;
        } catch (e) {}
        throw new Error(errorMessage);
    }

    const result = await response.json();
    return result;
};

export default getFileForEvent;