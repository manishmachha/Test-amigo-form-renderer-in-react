import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { AmigoFormProvider, } from '@amigo/amigo-form-renderer-react';
import "@amigo/amigo-form-renderer-react/styles.css";


createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AmigoFormProvider
          config={{
            apiBaseUrl: "http://3.6.68.94/services/form-builder/forms",
            endpoints: { getFormById: (id: string) => `/${id}` },
          }}
          tokenProvider={() => localStorage.getItem("token")}
        >
      <App />
        </AmigoFormProvider>
  </StrictMode>,
)
