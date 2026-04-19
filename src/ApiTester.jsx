import React, { useState } from 'react';
import Auth from './api/functions/developerAuth';
import getAllEvents from './api/functions/getAllEvents';
import getEventsOnDay from './api/functions/getEventsOnDay';
import getFileForEvent from './api/functions/getFileForEvent';
import searchEvents from './api/functions/searchEvents';
import createEvent from './api/functions/createEvent';

function ApiTester() {
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState({});

 const handleLogin = async () => {
    setLoading(true);
    
    try {
      const accessToken = await Auth("alice11polovy@gmail.com", "cigymcdqvwmd");
      console.log(accessToken)
      if (accessToken) {
        setToken(accessToken);
        alert('Успешный вход!');
      }
      
    } catch (error) {
      alert(error.message || 'Произошла неизвестная ошибка');
      
    } finally {
      setLoading(false);
    }
  };

  const request = async (fn, body) => {
    if (!token) {
      alert('Сначала нужно выполнить вход');
      return;
    }

    setLoading(true);
    
    try {
      let result = await fn(token, body);

      console.log(result)
    } catch (error) {
      alert(error.message || 'Произошла неизвестная ошибка');
    } finally {
      setLoading(false);
    }
  };

  const endpoints = [
    { fn: getAllEvents, desc: '/osum' },
    {
      fn: getEventsOnDay,
      desc: '/on-day',
      body: {
        "dateStart": "2026-04-04",
      }
    },
    { fn: getFileForEvent, desc: '/file', body: 1 },
    {
      fn: searchEvents, desc: '/search', body: {
        "name": "string",
        "organizer": "string",
        "location": "string",
        "dateStart": "2026-04-04",
        "timeStart": "17:51:47.045Z",
        "timeEnd": "17:51:49.045Z",
        "dateEnd": "2026-04-06"
      }
    },
    {
      fn: createEvent, desc: '/create', body: {
        "uploadFile": "https://avatars.mds.yandex.net/get-altay/14540206/2a0000019335c8f0960e0ac84fdcbaf08618/XXL_height",
        "name": "string",
        "organizer": "string",
        "location": "string",
        "dateStart": "2026-04-04",
        "timeStart": "17:51:47.045Z",
        "timeEnd": "17:51:49.045Z",
        "dateEnd": "2026-04-06"
      }
    },
  ];

  return (
    <div style={{maxWidth: '800px', margin: '0 auto', padding: '20px'}}>
      <h1>Osum API Tester</h1>
      <div style={{marginBottom: '20px'}}>
        <p>Статус: {token ? <span>Авторизован ✅</span> : <span>Нужен вход ❌</span>}</p>
        <button onClick={handleLogin} disabled={!loading || token}>
          {token ? 'Вы вошли' : 'Выполнить вход'}
        </button>
      </div>

      <div style={{display: 'flex', flexDirection: 'column', gap: '15px'}}>
        {endpoints.map((ep) => (
          <div key={ep.desc} style={{padding: '10px', border: '1px solid #eee'}}>
            <div style={{display: 'flex', justifyContent: 'space-between'}}>
              <div>
                <div>{ep.desc}</div>
              </div>
              <button 
                onClick={() => request(ep.fn, ep.body)}
                disabled={loading || !token}
              >
                {loading ? 'Загрузка...' : 'Отправить'}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ApiTester;