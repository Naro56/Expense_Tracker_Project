import React from 'react';
import ReactDOM from 'react-dom/client';
import '@fortawesome/fontawesome-free/css/all.min.css';


import App from './App';
// import reportWebVitals from './reportWebVitals';
import { GlobalStyle } from './styles/GlobalStyle';
import { GlobalProvider } from './context/globalContext';
// import LoginForm from './login/login';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <>
    <GlobalStyle></GlobalStyle>
    {/* <LoginForm></LoginForm> */}
    <GlobalProvider>
      <App />
    </GlobalProvider>
  
  </>
);
