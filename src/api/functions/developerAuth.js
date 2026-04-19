import { API } from "../endpoints";

const Auth = async (email, password) => {
  const response = await fetch(API.login, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password })
  });

  if (!response.ok) {
    let errorMessage = 'Ошибка авторизации';
    try {
      const errorData = await response.json();
      errorMessage = errorData.detail?.[0]?.msg || errorMessage;
    } catch (e) {}
    throw new Error(errorMessage);
  }

  const token = await response.json();
  // Возвращаем токен
  return token;
};

export default Auth;