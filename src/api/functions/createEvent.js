import { API } from "../endpoints";

const createEvent = async (token, eventData) => {
    const formData = new FormData();

    // Добавляем текстовые поля
    formData.append('name', eventData.name);
    formData.append('organizer', eventData.organizer);
    formData.append('location', eventData.location);
    formData.append('dateStart', eventData.dateStart);
    formData.append('timeStart', eventData.timeStart);
    formData.append('timeEnd', eventData.timeEnd);
    
    // Если есть dateEnd, тоже добавляем:
    if (eventData.dateEnd) {
        formData.append('dateEnd', eventData.dateEnd);
    }

    // Добавляем файл, если он есть
    if (eventData.uploadFile) {
        formData.append('uploadFile', eventData.uploadFile);
    }
    
    const response = await fetch(API.create, {
        method: 'POST',
        headers: {
            'Authorization': `Bearer ${token}`
        },
        body: formData
    });

    if (!response.ok) {
        let errorMessage = 'Ошибка создания события';
        try {
            const errorData = await response.json();
            errorMessage = errorData.detail?.[0]?.msg || errorMessage;
        } catch (e) {}
        throw new Error(errorMessage);
    }

    const result = await response.json();
    return result;
};

export default createEvent;