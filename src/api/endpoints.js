const BASE_URL = import.meta.env.VITE_API_BASE_URL;

export const API = {
    login: BASE_URL + '/token',
    base: BASE_URL + '/osum/',
    getFile: BASE_URL + '/osum/file',
    onDay: BASE_URL + '/osum/on-this-day',
    search: BASE_URL + '/osum/search-events',
    create: BASE_URL + '/osum/create-event',
    update: BASE_URL + '/osum/update-event',
}