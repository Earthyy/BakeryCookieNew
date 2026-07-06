import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import './index.css' 
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import 'bootstrap-icons/font/bootstrap-icons.css';
import axios from 'axios';

// Configure axios interceptor to locate the calling service filename in development mode
axios.interceptors.request.use(config => {
  if (import.meta.env.DEV) {
    config.metadata = { stack: new Error().stack };
  }
  return config;
}, error => {
  return Promise.reject(error);
});

axios.interceptors.response.use(
  response => response,
  error => {
    if (import.meta.env.DEV && error.config?.metadata?.stack) {
      const stack = error.config.metadata.stack;
      const lines = stack.split('\n');
      for (const line of lines) {
        if (line.includes('requestInterceptor') || line.includes('node_modules') || line.includes('AxiosError')) {
          continue;
        }
        if (line.includes('/API/') || line.includes('Service.jsx') || line.includes('Service.js') || line.includes('Service.')) {
          const match = line.match(/([a-zA-Z0-9_-]+\.[j|t]sx?)/i);
          if (match) {
            error.serviceFile = match[1];
            break;
          }
        }
      }
    }
    return Promise.reject(error);
  }
);

createRoot(document.getElementById('root')).render(
  // <StrictMode> //StrictMode ทำให้เกิดการ render สองครั้งในระหว่างการพัฒนา response ที่ได้เบิ้ลเป็นสองรอบ
  //   <App />
  // </StrictMode>,
  <App /> // ถอด StrictMode ออกชั่วคราว
)
