import axios from 'axios';

function create(baseUrl, options) {
  const instance = axios.create(Object.assign({ baseURL: baseUrl }, options));
  return instance;
}

export const posts = create(
  `${import.meta.env.VITE_APP_API_URL || 'http://localhost:3000/'}posts/`,
);
