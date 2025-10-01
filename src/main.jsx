import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import ContexProvider from './components/contex/contex.jsx'

createRoot(document.getElementById('root')).render(
  <ContexProvider>
    <App />
 </ContexProvider>,
)
