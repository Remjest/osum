import React, { useState, useEffect } from 'react';
import getEquipmentContacts from '../../../../api/functions/getEquipmentContacts';
import styles from './EquipmentPage.module.css';

const EquipmentPage = () => {
  const [equipment, setEquipment] = useState([]);
  const [loading, setLoading] = useState(false);

  // Имитация загрузки данных о контактной информации
  useEffect(() => {
    const loadEquipment = async () => {
      setLoading(true);
      try {
        const equipmentData = await getEquipmentContacts();
        setEquipment(equipmentData);
      } catch (err) {
        console.error('Ошибка загрузки контактной информации:', err);
      } finally {
        setLoading(false);
      }
    };

    loadEquipment();
  }, []);

  return (
    <div className={styles.equipmentPage}>
      <h2 className={styles.pageTitle}>Контактная информация ОСУМ УИТ</h2>
      
      {loading && (
        <div className={styles.loadingMessage}>
          Загрузка контактной информации...
        </div>
      )}
      
      <div className={styles.equipmentList}>
        {equipment.map((person) => (
          <div key={person.id} className={styles.equipmentCard}>
            <div className={styles.personInfo}>
              <h3 className={styles.personName}>{person.name}</h3>
              <div className={styles.personPosition}>{person.position}</div>
              <div className={styles.personDepartment}>{person.department}</div>
            </div>
            
            <div className={styles.contactInfo}>
              <div className={styles.contactItem}>
                <strong>Телефон:</strong>
                <span>{person.phone}</span>
              </div>
              <div className={styles.contactItem}>
                <strong>Email:</strong>
                <span>{person.email}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default EquipmentPage;