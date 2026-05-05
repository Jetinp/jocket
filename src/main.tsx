import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import { ActionProvider } from './context/ActionContext'
import { AIAssistantProvider } from './context/AIAssistantContext'
import '@fontsource/geist-sans/400.css';
import '@fontsource/geist-sans/500.css';
import '@fontsource/geist-sans/600.css';
import '@fontsource/geist-sans/700.css';
import '@fontsource/geist-mono/400.css';
import '@fontsource/geist-mono/500.css';
import '@fontsource/geist-mono/600.css';
import '@fontsource/geist-mono/700.css';
import './index.css'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <AIAssistantProvider>
      <ActionProvider>
        <App />
      </ActionProvider>
    </AIAssistantProvider>
  </React.StrictMode>
)
