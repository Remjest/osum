import React, { useState, useEffect } from 'react';
import ReusableForm from '../../../forms/ReusableForm/ReusableForm';
import getLocations from '../../../../api/functions/getLocations';
import createEvent from '../../../../api/functions/createEvent';
import Cookies from 'js-cookie';
import styles from './AddEventPage.module.css';

const AddEventPage = () => {
  const [locations, setLocations] = useState([]);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState(null);

  // Имитация загрузки данных о местах
  useEffect(() => {
    const loadLocations = async () => {
      setLoading(true);
      try {
        const locationsData = await getLocations();
        setLocations(locationsData);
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
      required: true
    },
    {
      name: 'organizer',
      label: 'Организатор',
      type: 'text',
      placeholder: 'Введите имя организатора',
      required: true
    },
    {
      name: 'location',
      label: 'Место проведения',
      type: 'select',
      options: locations,
      placeholder: 'Выберите место проведения',
      required: true
    },
    {
      name: 'dateStart',
      label: 'Дата начала',
      type: 'date',
      required: true
    },
    {
      name: 'timeStart',
      label: 'Время начала',
      type: 'time',
      required: true
    },
    {
      name: 'timeEnd',
      label: 'Время окончания',
      type: 'time',
      required: true
    },
    {
      name: 'description',
      label: 'Описание события',
      type: 'textarea',
      placeholder: 'Введите описание события',
      required: false
    }
  ];

  const handleSubmit = async (data) => {
    setLoading(true);
    setError(null);
    setSuccess(false);
    
    try {
      const token = Cookies.get('access_token');
      
      await createEvent(token, data);
      
      setSuccess(true);
      
      // Сброс формы через 3 секунды
      setTimeout(() => {
        setSuccess(false);
      }, 3000);
    } catch (err) {
      setError('Ошибка при добавлении события: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.addEventPage}>
      <h2 className={styles.pageTitle}>Добавление нового мероприятия</h2>
      
      {loading && (
        <div className={styles.loadingMessage}>
          Загрузка данных...
        </div>
      )}
      
      {error && (
        <div className={styles.errorMessage}>
          {error}
        </div>
      )}
      
      {success && (
        <div className={styles.successMessage}>
          Мероприятие успешно добавлено!
        </div>
      )}
      
      <div className={styles.formContainer}>
        <ReusableForm 
          fields={formFields}
          onSubmit={handleSubmit}
          submitButtonText="Добавить мероприятие"
        />
      </div>
    </div>
  );
};

export default AddEventPage;