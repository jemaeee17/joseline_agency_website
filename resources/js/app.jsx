import React from 'react';
import ReactDOM from 'react-dom/client';

import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';

import '../css/app.css';

import LandingPage from './pages/LandingPage';

function App() {
    return (
        <LandingPage />
    );
}

ReactDOM.createRoot(document.getElementById('app')).render(<App />);