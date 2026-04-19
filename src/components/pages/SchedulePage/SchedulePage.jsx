import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Cookies from 'js-cookie';
import EditEventModal from '../../forms/EditEventModal/EditEventModal';
import getAllEvents from '../../../api/functions/getAllEvents';
import styles from './SchedulePage.module.css';

const SchedulePage = () => {
  const [weeks, setWeeks] = useState([]);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  // Генерация недель на ближайшие 4 недели
  const generateWeeks = () => {
    const weeks = [];
    const today = new Date();
    
    for (let i = 0; i < 4; i++) {
      const weekStart = new Date(today);
      weekStart.setDate(today.getDate() + (i * 7) - today.getDay() + 1); // Начало недели (понедельник)
      
      const weekEnd = new Date(weekStart);
      weekEnd.setDate(weekStart.getDate() + 6); // Конец недели (воскресенье)
      
      weeks.push({
        id: i,
        start: new Date(weekStart),
        end: new Date(weekEnd),
        days: generateDaysForWeek(weekStart)
      });
    }
    
    return weeks;
  };

  const generateDaysForWeek = (weekStart) => {
    const days = [];
    for (let i = 0; i < 7; i++) {
      const day = new Date(weekStart);
      day.setDate(weekStart.getDate() + i);
      days.push(day);
    }
    return days;
  };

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
          const today = new Date();
          
          // Генерируем события на ближайшие 4 недели
          for (let i = 0; i < 28; i++) {
            const date = new Date(today);
            date.setDate(today.getDate() + i);
            const dateStr = date.toISOString().split('T')[0];
            
            // Генерируем от 0 до 3 событий в день
            const dayEvents = [];
            const eventCount = Math.floor(Math.random() * 4);
            
            for (let j = 0; j < eventCount; j++) {
              dayEvents.push({
                id: `${dateStr}-${j}`,
                name: `Событие ${j + 1} (${date.toLocaleDateString('ru-RU', { day: 'numeric', month: 'short' })})`,
                timeStart: `${8 + j * 2}:00`,
                timeEnd: `${10 + j * 2}:00`,
                location: `Аудитория ${101 + j}`,
                organizer: `Организатор ${j + 1}`
              });
            }
            
            mockEvents[dateStr] = dayEvents;
          }
          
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
        const today = new Date();
        
        // Генерируем события на ближайшие 4 недели
        for (let i = 0; i < 28; i++) {
          const date = new Date(today);
          date.setDate(today.getDate() + i);
          const dateStr = date.toISOString().split('T')[0];
          
          // Генерируем от 0 до 3 событий в день
          const dayEvents = [];
          const eventCount = Math.floor(Math.random() * 4);
          
          for (let j = 0; j < eventCount; j++) {
            dayEvents.push({
              id: `${dateStr}-${j}`,
              name: `Событие ${j + 1} (${date.toLocaleDateString('ru-RU', { day: 'numeric', month: 'short' })})`,
              timeStart: `${8 + j * 2}:00`,
              timeEnd: `${10 + j * 2}:00`,
              location: `Аудитория ${101 + j}`,
              organizer: `Организатор ${j + 1}`
            });
          }
          
          mockEvents[dateStr] = dayEvents;
        }
        
        setEvents(mockEvents);
      } finally {
        setLoading(false);
      }
    };

    const generatedWeeks = generateWeeks();
    setWeeks(generatedWeeks);
    loadEvents();
  }, []);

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
    navigate('/api-tester'); // Временно направляем на страницу авторизации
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

  const formatWeekRange = (start, end) => {
    const options = { day: 'numeric', month: 'short' };
    return `${start.toLocaleDateString('ru-RU', options)} - ${end.toLocaleDateString('ru-RU', options)}`;
  };

  return (
    <div className={styles.schedulePage}>
      <h1 className={styles.pageTitle}>Полное расписание мероприятий</h1>
      
      <div className={styles.weeksContainer}>
        {weeks.map((week) => (
          <div key={week.id} className={styles.weekSection}>
            <h2 className={styles.weekHeader}>
              Неделя {formatWeekRange(week.start, week.end)}
            </h2>
            
            <div className={styles.weekDays}>
              {week.days.map((day, dayIndex) => {
                const dateStr = formatDateKey(day);
                const dayEvents = events[dateStr] || [];
                
                return (
                  <div key={dayIndex} className={styles.dayColumn}>
                    <div className={styles.dayHeader}>
                      <div className={styles.dayOfWeek}>
                        {day.toLocaleDateString('ru-RU', { weekday: 'short' })}
                      </div>
                      <div className={styles.dayDate}>
                        {day.toLocaleDateString('ru-RU', { day: 'numeric' })}
                      </div>
                    </div>
                    
                    <div className={styles.eventsList}>
                      {dayEvents.length > 0 ? (
                        dayEvents.map((event) => (
                          <div 
                            key={event.id} 
                            className={styles.eventCard}
                            onClick={() => handleEventClick(event)}
                          >
                            <div className={styles.eventTime}>
                              {event.timeStart} - {event.timeEnd}
                            </div>
                            <div className={styles.eventName}>
                              {event.name}
                            </div>
                            <div className={styles.eventLocation}>
                              {event.location}
                            </div>
                          </div>
                        ))
                      ) : (
                        <div className={styles.noEvents}>Нет событий</div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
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

export default SchedulePage;
