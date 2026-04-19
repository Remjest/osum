import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import Cookies from 'js-cookie';
import DaySchedule from './DaySchedule';
import EditEventModal from '../../forms/EditEventModal/EditEventModal';
import getAllEvents from '../../../api/functions/getAllEvents';
import getEventsOnDay from '../../../api/functions/getEventsOnDay';
import styles from './HomePage.module.css';

const HomePage = () => {
  const [activeTab, setActiveTab] = useState(0);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const navigate = useNavigate();
  const location = useLocation();

  // Генерация дней до конца недели
  const generateDays = () => {
    const days = [];
    const today = new Date();
    const endOfWeek = new Date(today);
    endOfWeek.setDate(today.getDate() + (7 - today.getDay()));
    
    for (let d = new Date(today); d <= endOfWeek; d.setDate(d.getDate() + 1)) {
      days.push(new Date(d));
    }
    
    return days;
  };

  const [days] = useState(generateDays);

  // Данные событий
  const [events, setEvents] = useState({});

  useEffect(() => {
    const loadEvents = async () => {
      setLoading(true);
      setError(null);
      
      try {
        const token = Cookies.get('access_token');
        if (!token) {
          // Если нет токена, показываем ограниченные данные
          const mockEvents = {};
          
          days.forEach((day, index) => {
            const dateStr = day.toISOString().split('T')[0];
            mockEvents[dateStr] = [
              {
                id: `${index}-1`,
                name: `Событие ${index + 1}`,
                timeStart: '10:00',
                timeEnd: '12:00',
                location: 'Аудитория 101',
                organizer: 'Организатор 1'
              },
              {
                id: `${index}-2`,
                name: `Событие ${index + 2}`,
                timeStart: '14:00',
                timeEnd: '16:00',
                location: 'Аудитория 102',
                organizer: 'Организатор 2'
              }
            ];
          });
          
          setEvents(mockEvents);
          return;
        }
        
        // Если есть токен, загружаем реальные данные
        const allEvents = await getAllEvents(token);
        
        // Группируем события по датам
        const eventsByDate = {};
        
        if (Array.isArray(allEvents)) {
          allEvents.forEach(event => {
            const eventDate = event.dateStart || event.date; // Адаптируем к разным форматам
            if (eventDate) {
              if (!eventsByDate[eventDate]) {
                eventsByDate[eventDate] = [];
              }
              eventsByDate[eventDate].push(event);
            }
          });
        }
        
        setEvents(eventsByDate);
      } catch (err) {
        setError(err.message || 'Ошибка загрузки событий');
        // В случае ошибки показываем имитационные данные
        const mockEvents = {};
        
        days.forEach((day, index) => {
          const dateStr = day.toISOString().split('T')[0];
          mockEvents[dateStr] = [
            {
              id: `${index}-1`,
              name: `Событие ${index + 1}`,
              timeStart: '10:00',
              timeEnd: '12:00',
              location: 'Аудитория 101',
              organizer: 'Организатор 1'
            },
            {
              id: `${index}-2`,
              name: `Событие ${index + 2}`,
              timeStart: '14:00',
              timeEnd: '16:00',
              location: 'Аудитория 102',
              organizer: 'Организатор 2'
            }
          ];
        });
        
        setEvents(mockEvents);
      } finally {
        setLoading(false);
      }
    };

    loadEvents();
  }, [days]);

  const handleEventClick = (event) => {
    const token = Cookies.get('access_token');
    
    if (!token) {
      setSelectedEvent(event);
      setShowAuthModal(true);
    } else {
      setSelectedEvent(event);
      setShowEditModal(true);
    }
  };

  const handleAuthConfirm = () => {
    setShowAuthModal(false);
    navigate('/login', { state: { from: location.pathname } }); // Перенаправляем на страницу авторизации
  };

  const handleSaveEvent = async (updatedEvent) => {
    try {
      const token = Cookies.get('access_token');
      if (!token) {
        throw new Error('Требуется авторизация');
      }
      
      // Обновляем список событий после сохранения
      // Перезагружаем все события
      const allEvents = await getAllEvents(token);
      
      // Группируем события по датам
      const eventsByDate = {};
      
      if (Array.isArray(allEvents)) {
        allEvents.forEach(event => {
          const eventDate = event.dateStart || event.date; // Адаптируем к разным форматам
          if (eventDate) {
            if (!eventsByDate[eventDate]) {
              eventsByDate[eventDate] = [];
            }
            eventsByDate[eventDate].push(event);
          }
        });
      }
      
      setEvents(eventsByDate);
    } catch (err) {
      console.error('Ошибка при сохранении события:', err);
    }
  };

  const formatDateKey = (date) => {
    return date.toISOString().split('T')[0];
  };

  return (
    <div className={styles.homePage}>
      <h1 className={styles.pageTitle}>Расписание мероприятий ОСУМ</h1>
      
      <div className={styles.tabsContainer}>
        {days.map((day, index) => (
          <div
            key={index}
            className={`${styles.tab} ${activeTab === index ? styles.active : ''}`}
            onClick={() => setActiveTab(index)}
          >
            {day.toLocaleDateString('ru-RU', { weekday: 'short' })}
          </div>
        ))}
      </div>
      
      <div className={styles.tabContent}>
        {days.map((day, index) => (
          <div key={index} style={{ display: activeTab === index ? 'block' : 'none' }}>
            <DaySchedule 
              date={day.toISOString()} 
              events={events[formatDateKey(day)] || []}
              onEventClick={handleEventClick}
            />
          </div>
        ))}
      </div>
      
      {showAuthModal && (
        <div className={styles.modalOverlay}>
          <div className={styles.modalContent}>
            <button 
              className={styles.closeButton} 
              onClick={() => setShowAuthModal(false)}
            >
              ×
            </button>
            <h2 className={styles.modalTitle}>Требуется авторизация</h2>
            <p>Для просмотра и редактирования деталей события необходимо авторизоваться.</p>
            <div className={styles.modalButtons}>
              <button 
                className={`${styles.modalButton} ${styles.confirmButton}`}
                onClick={handleAuthConfirm}
              >
                Перейти к авторизации
              </button>
              <button 
                className={`${styles.modalButton} ${styles.cancelButton}`}
                onClick={() => setShowAuthModal(false)}
              >
                Отмена
              </button>
            </div>
          </div>
        </div>
      )}
      
      {showEditModal && (
        <EditEventModal
          event={selectedEvent}
          onClose={() => setShowEditModal(false)}
          onSave={handleSaveEvent}
        />
      )}
    </div>
  );
};

export default HomePage;