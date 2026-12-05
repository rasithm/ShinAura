import {AccountProvider} from './lib/account';
import '@fontsource-variable/cormorant-garamond/wght.css';
import '@fontsource-variable/montserrat/wght.css';
import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { ConfigProvider } from './components/ConfigProvider';
import App from './App';
import './styles/index.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <BrowserRouter>
      <ConfigProvider><AccountProvider><App /></AccountProvider></ConfigProvider>
    </BrowserRouter>
  </React.StrictMode>,
);
import './styles/navigation.css';
