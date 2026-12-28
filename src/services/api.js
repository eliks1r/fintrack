export const PRODUCTS_URL = 'https://dummyjson.com/products?limit=0';
export const USERS_URL = 'https://jsonplaceholder.typicode.com/users';
export const productUrl = (id) => `https://dummyjson.com/products/${encodeURIComponent(id)}`;

export async function requestJson(url, { signal } = {}) {
  const response = await fetch(url, { signal });
  if (!response.ok) throw new Error(`Сервер вернул ошибку HTTP ${response.status}.`);
  return response.json();
}

export const getUsers = (signal) => requestJson(USERS_URL, { signal });
export function apiErrorMessage(cause) {
  return cause instanceof Error && cause.message.startsWith('Сервер') ? cause.message
    : 'Не удалось загрузить данные. Проверьте подключение и повторите запрос.';
}
