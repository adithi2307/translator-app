import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';   // <-- this loads Tailwind we added
import App from './App'; // or './App.jsx' depending on filename

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
