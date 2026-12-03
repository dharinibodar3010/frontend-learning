import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import { RsvpProvider } from './context/RsvpContext.jsx';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')).render(
    <React.StrictMode>
        <RsvpProvider>
            <App />
        </RsvpProvider>
    </React.StrictMode>
);