import { API } from "../endpoints";

const createEvent = async (token, eventData) => {
    // const formData = new FormData();

    //     // 2. Добавляем текстовые поля
    //     // Важно: ключи должны точно совпадать с теми, что на скриншоте Swagger (name, organizer и т.д.)
    //     formData.append('name', eventData.name);           // например, "Мой концерт"
    //     formData.append('organizer', eventData.organizer); // например, "Студсовет"
    //     formData.append('location', eventData.location);   // например, "Актовый зал"
        
    //     // Даты и время обычно отправляются как строки
    //     formData.append('dateStart', eventData.dateStart); // "2026-04-04"
    //     formData.append('timeStart', eventData.timeStart); // "17:54:59.814Z" или просто "17:54"
    //     formData.append('timeEnd', eventData.timeEnd);     // "17:57:59.814Z"
        
    //     // Если есть dateEnd, тоже добавь:
    //     if (eventData.dateEnd) {
    //          formData.append('dateEnd', eventData.dateEnd);
    //     }

    //     // 3. Добавляем ФАЙЛ
    //     // Предположим, у тебя есть ref на input type="file" или state с файлом
    //     // fileInputRef.current.files[0] - это сам файл
    //     if (fileInputRef.current && fileInputRef.current.files[0]) {
    //         // Ключ 'uploadFile' должен совпадать с тем, что в Swagger (см. скриншот)
    //         formData.append('uploadFile', fileInputRef.current.files[0]);
    //     } else {
    //         // Если файл необязателен, можно пропустить. Если обязателен - выбросить ошибку.
    //         // throw new Error("Выберите изображение");
    // }
    
    // const response = await fetch(API.create, {
    //     method: 'POST',
    //     headers: {
    //         'Content-Type': 'application/json',
    //         'Authorization': `Bearer ${token}`
    //     },
    //     body: JSON.stringify(body)
    // });

    // if (!response.ok) {
    //     let errorMessage = 'Ошибка поиска событий';
    //     try {
    //         const errorData = await response.json();
    //         errorMessage = errorData.detail?.[0]?.msg || errorMessage;
    //     } catch (e) {}
    //     throw new Error(errorMessage);
    // }

    // const result = await response.json();
    // return result;
};

export default createEvent;