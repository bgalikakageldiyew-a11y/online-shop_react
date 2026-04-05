// src/main.jsx
import React from 'react';
import ReactDOM from 'react-dom/client';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from 'react-hot-toast';
import App from './App.jsx';
import './index.css';

// Создаём клиент TanStack Query (для будущих запросов к бэкенду)
const queryClient = new QueryClient({
    defaultOptions: {
        queries: {
            refetchOnWindowFocus: false, // не перезапрашивать при возврате на вкладку
            retry: 1,
        },
    },
});

ReactDOM.createRoot(document.getElementById('root')).render(
    <React.StrictMode>
        <QueryClientProvider client={queryClient}>
            <App />
            {/* Глобальные toast-уведомления */}
            <Toaster
                position="top-right"
                toastOptions={{
                    style: {
                        background: '#141414',
                        color: '#F0EDE8',
                        border: '1px solid #C8A96E',
                    },
                }}
            />
        </QueryClientProvider>
    </React.StrictMode>
);
