import React from 'react';
import styles from './HomePage.module.css';

const DaySchedule = ({ date, events = [], onEventClick }) => {
  // Форматирование даты для отображения
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('ru-RU', { 
      weekday: 'long', 
      day: 'numeric', 
      month: 'long' 
    });
  };

  return (
    <div className={styles.daySchedule}>
      <h3 className={styles.dayHeader}>{formatDate(date)}</h3>
      {events.length > 0 ? (
        <div className={styles.eventsList}>
          {events.map((event) => (
            <div 
              key={event.id} 
              className={styles.eventCard}
              onClick={() => onEventClick(event)}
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
          ))}
        </div>
      ) : (
        <p className={styles.noEvents}>Нет событий на этот день</p>
      )}
    </div>
  );
};

export default DaySchedule;