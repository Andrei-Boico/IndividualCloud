
import React from 'react';
import ReactDOM from 'react-dom/client';
import { AuthProvider } from 'react-oidc-context';
import App from './App.tsx';
import './index.css';

const cognitoAuthConfig = {
  authority:
    'https://cognito-idp.eu-central-1.amazonaws.com/eu-central-1_lhkhwdVaB',
  client_id: '30msiuohm78tif3hcp55fmqhm6',
  redirect_uri: 'http://localhost:5173/',
  response_type: 'code',
  scope: 'email openid phone',
};

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <AuthProvider {...cognitoAuthConfig}>
      <App />
    </AuthProvider>
  </React.StrictMode>,
);
