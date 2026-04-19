import React, { useState } from 'react';
import Cookies from 'js-cookie';
import searchEvents from '../../../api/functions/searchEvents';
import styles from './SearchPage.module.css';

const SearchPage = () => {
  const [searchParams, setSearchParams] = useState({
    query: '',
    dateFrom: '',
    dateTo: '',
    location: ''
  });
  
  const [searchResults, setSearchResults] = useState([]);
  const [isSearching, setIsSearching] = useState(false);
  const [error, setError] = useState(null);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setSearchParams(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSearching(true);
    setError(null);
    
    try {
      const token = Cookies.get('access_token');
      if (!token) {
        throw new Error('Требуется авторизация');
      }
      
      // Подготавливаем данные для поиска
      const searchBody = {};
      
      if (searchParams.query) {
        searchBody.name = searchParams.query;
      }
      
      if (searchParams.dateFrom) {
        searchBody.dateStart = searchParams.dateFrom;
      }
      
      if (searchParams.dateTo) {
        searchBody.dateEnd = searchParams.dateTo;
      }
      
      if (searchParams.location) {
        searchBody.location = searchParams.location;
      }
      
      // Если не заданы параметры поиска, ищем все события
      if (Object.keys(searchBody).length === 0) {
        searchBody.name = '';
      }
      
      const results = await searchEvents(token, searchBody);
      setSearchResults(Array.isArray(results) ? results : []);
    } catch (err) {
      setError(err.message || 'Ошибка поиска событий');
      setSearchResults([]);
    } finally {
      setIsSearching(false);
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('ru-RU', { 
      weekday: 'long', 
      day: 'numeric', 
      month: 'long' 
    });
  };

  return (
    <div className={styles.searchPage}>
      <h1 className={styles.pageTitle}>Поиск мероприятий</h1>
      
      <form className={styles.searchForm} onSubmit={handleSubmit}>
        <div className={styles.formGroup}>
          <label htmlFor="query">Ключевые слова:</label>
          <input
            type="text"
            id="query"
            name="query"
            value={searchParams.query}
            onChange={handleInputChange}
            placeholder="Введите название или описание события"
          />
        </div>
        
        <div className={styles.formRow}>
          <div className={styles.formGroup}>
            <label htmlFor="dateFrom">Дата от:</label>
            <input
              type="date"
              id="dateFrom"
              name="dateFrom"
              value={searchParams.dateFrom}
              onChange={handleInputChange}
            />
          </div>
          
          <div className={styles.formGroup}>
            <label htmlFor="dateTo">Дата до:</label>
            <input
              type="date"
              id="dateTo"
              name="dateTo"
              value={searchParams.dateTo}
              onChange={handleInputChange}
            />
          </div>
        </div>
        
        <div className={styles.formGroup}>
          <label htmlFor="location">Место проведения:</label>
          <input
            type="text"
            id="location"
            name="location"
            value={searchParams.location}
            onChange={handleInputChange}
            placeholder="Введите аудиторию или место"
          />
        </div>
        
        <button type="submit" className={styles.searchButton}>
          Найти мероприятия
        </button>
      </form>
      
      {isSearching && (
        <div className={styles.searchingMessage}>
          Идет поиск...
        </div>
      )}
      
      {searchResults.length > 0 && (
        <div className={styles.resultsSection}>
          <h2 className={styles.resultsTitle}>Результаты поиска ({searchResults.length})</h2>
          
          <div className={styles.resultsList}>
            {searchResults.map((event) => (
              <div key={event.id} className={styles.resultCard}>
                <div className={styles.resultHeader}>
                  <h3 className={styles.resultName}>{event.name}</h3>
                  <div className={styles.resultDate}>
                    {formatDate(event.date)}
                  </div>
                </div>
                
                <div className={styles.resultDetails}>
                  <div className={styles.resultTime}>
                    Время: {event.timeStart} - {event.timeEnd}
                  </div>
                  <div className={styles.resultLocation}>
                    Место: {event.location}
                  </div>
                  <div className={styles.resultOrganizer}>
                    Организатор: {event.organizer}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
      
      {error && (
        <div className={styles.errorMessage}>
          {error}
        </div>
      )}
      
      {searchResults.length === 0 && !isSearching && !error && (
        <div className={styles.noResults}>
          Введите параметры поиска, чтобы найти мероприятия
        </div>
      )}
    </div>
  );
};

export default SearchPage;
