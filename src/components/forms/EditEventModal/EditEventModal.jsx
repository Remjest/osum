import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import Cookies from 'js-cookie';
import ReusableForm from '../../forms/ReusableForm/ReusableForm';
import updateEvent from '../../../api/functions/updateEvent';
import createEvent from '../../../api/functions/createEvent';
import getLocations from '../../../api/functions/getLocations';
import styles from './EditEventModal.module.css';

const EditEventModal = ({ event, onClose, onSave }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [locations, setLocations] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Загрузка данных о местах
  useEffect(() => {
    const loadLocations = async () => {
      setLoading(true);
      try {
        const locations = await getLocations();
        setLocations(locations);
      } catch (err) {
        setError('Ошибка загрузки списка мест');
      } finally {
        setLoading(false);
      }
    };

    loadLocations();
  }, []);

  const formFields = [
    {
      name: 'name',
      label: 'Название события',
      type: 'text',
      placeholder: 'Введите название события',
      required: true,
      defaultValue: event?.name || ''
    },
    {
      name: 'organizer',
      label: 'Организатор',
      type: 'text',
      placeholder: 'Введите имя организатора',
      required: true,
      defaultValue: event?.organizer || ''
    },
    {
      name: 'location',
      label: 'Место проведения',
      type: 'select',
      options: locations,
      placeholder: 'Выберите место проведения',
      required: true,
      defaultValue: event?.location || ''
    },
    {
      name: 'dateStart',
      label: 'Дата начала',
      type: 'date',
      required: true,
      defaultValue: event?.dateStart || ''
    },
    {
      name: 'timeStart',
      label: 'Время начала',
      type: 'time',
      required: true,
      defaultValue: event?.timeStart || ''
    },
    {
      name: 'timeEnd',
      label: 'Время окончания',
      type: 'time',
      required: true,
      defaultValue: event?.timeEnd || ''
    },
    {
      name: 'description',
      label: 'Описание события',
      type: 'textarea',
      placeholder: 'Введите описание события',
      required: false,
      defaultValue: event?.description || ''
    }
  ];

  const handleSubmit = async (data) => {
    setLoading(true);
    setError(null);
    
    try {
      const token = Cookies.get('access_token');
      if (!token) {
        // Если пользователь не авторизован, перенаправляем на страницу авторизации
        // с сохранением текущего пути для возврата
        navigate('/login', { state: { from: location.pathname } });
        return;
      }
      
      let result;
      
      if (event?.id) {
        // Обновление существующего события
        result = await updateEvent(token, event.id, data);
      } else {
        // Создание нового события
        result = await createEvent(token, data);
      }
      
      console.log('Результат операции:', result);
      
      // Вызываем функцию сохранения из родительского компонента
      if (onSave) {
        onSave(result);
      }
      
      // Закрываем модальное окно
      onClose();
    } catch (err) {
      setError('Ошибка при обновлении события: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.modalOverlay}>
      <div className={styles.modalContent}>
        <button 
          className={styles.closeButton} 
          onClick={onClose}
        >
          ×
        </button>
        
        <h2 className={styles.modalTitle}>
          {event?.id ? 'Редактирование события' : 'Добавление события'}
        </h2>
        
        {loading && (
          <div className={styles.loadingMessage}>
            Обработка данных...
          </div>
        )}
        
        {error && (
          <div className={styles.errorMessage}>
            {error}
          </div>
        )}
        
        <div className={styles.formContainer}>
          <ReusableForm 
            fields={formFields}
            onSubmit={handleSubmit}
            submitButtonText={event?.id ? "Сохранить изменения" : "Добавить событие"}
            defaultValues={{
              name: event?.name || '',
              organizer: event?.organizer || '',
              location: event?.location || '',
              dateStart: event?.dateStart || '',
              timeStart: event?.timeStart || '',
              timeEnd: event?.timeEnd || '',
              description: event?.description || ''
            }}
          />
        </div>
      </div>
    </div>
  );
};

export default EditEventModal;