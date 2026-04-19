// Получение данных о местах
const getLocations = async () => {
  // В текущей версии API нет отдельного эндпоинта для мест
  // Поэтому возвращаем фиксированный список мест
  
  // Фиксированный список мест
  const locations = [
    { value: 'auditorium-101', label: 'Аудитория 101' },
    { value: 'auditorium-102', label: 'Аудитория 102' },
    { value: 'auditorium-201', label: 'Аудитория 201' },
    { value: 'conference-hall', label: 'Конференц-зал' },
    { value: 'sports-hall', label: 'Спортзал' }
  ];
  
  return locations;
};

export default getLocations;