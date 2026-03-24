import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import App from './App.jsx'
import { CmsSiteProvider } from './context/CmsSiteContext.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <CmsSiteProvider>
        <App />
      </CmsSiteProvider>
    </BrowserRouter>
  </StrictMode>,
)
