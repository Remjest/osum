import React from 'react';
import styles from './ContactsPage.module.css';

const ContactsPage = () => {
  return (
    <div className={styles.contactsPage}>
      <h1 className={styles.pageTitle}>Контактная информация</h1>
      
      <div className={styles.content}>
        <div className={styles.contactSection}>
          <h2>Отдел ОСУМ УИТ</h2>
          <p>
            По всем вопросам, связанным с организацией и проведением мероприятий, 
            обращайтесь в отдел ОСУМ УИТ.
          </p>
          
          <div className={styles.contactInfo}>
            <div className={styles.contactItem}>
              <strong>Адрес:</strong>
              <span>г. Санкт-Петербург, ул. Профессора Попова, д. 5</span>
            </div>
            
            <div className={styles.contactItem}>
              <strong>Телефон:</strong>
              <span>+7 (812) 123-45-67</span>
            </div>
            
            <div className={styles.contactItem}>
              <strong>Email:</strong>
              <span>osum@uni.ru</span>
            </div>
            
            <div className={styles.contactItem}>
              <strong>Время работы:</strong>
              <span>Пн-Пт: 9:00 - 18:00</span>
            </div>
          </div>
        </div>
        
        <div className={styles.mapSection}>
          <h2>Как нас найти</h2>
          <div className={styles.mapPlaceholder}>
            Здесь будет карта с расположением офиса ОСУМ УИТ
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactsPage;
