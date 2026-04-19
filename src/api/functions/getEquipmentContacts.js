// Получение контактной информации об оборудовании
const getEquipmentContacts = async () => {
  // В текущей версии API нет отдельного эндпоинта для контактной информации
  // Поэтому возвращаем фиксированный список контактной информации
  
  // Фиксированный список контактной информации
  const contacts = [
    {
      id: 1,
      name: 'Иванов Иван Иванович',
      position: 'Начальник отдела',
      phone: '+7 (812) 123-45-67',
      email: 'ivanov@osum.uit.ru',
      department: 'Отдел ОСУМ УИТ'
    },
    {
      id: 2,
      name: 'Петров Петр Петрович',
      position: 'Инженер',
      phone: '+7 (812) 123-45-68',
      email: 'petrov@osum.uit.ru',
      department: 'Отдел ОСУМ УИТ'
    },
    {
      id: 3,
      name: 'Сидорова Мария Владимировна',
      position: 'Специалист',
      phone: '+7 (812) 123-45-69',
      email: 'sidorova@osum.uit.ru',
      department: 'Отдел ОСУМ УИТ'
    },
    {
      id: 4,
      name: 'Козлов Алексей Сергеевич',
      position: 'Техник',
      phone: '+7 (812) 123-45-70',
      email: 'kozlov@osum.uit.ru',
      department: 'Отдел ОСУМ УИТ'
    },
    {
      id: 5,
      name: 'Морозова Елена Александровна',
      position: 'Координатор',
      phone: '+7 (812) 123-45-71',
      email: 'morozova@osum.uit.ru',
      department: 'Отдел ОСУМ УИТ'
    }
  ];
  
  return contacts;
};

export default getEquipmentContacts;