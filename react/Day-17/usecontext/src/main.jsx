import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import ProviderContext from './provider/ProviderContext.jsx'

createRoot(document.getElementById('root')).render(
<ProviderContext>
    <BrowserRouter>
    <App />
  </BrowserRouter>,
</ProviderContext>
)
