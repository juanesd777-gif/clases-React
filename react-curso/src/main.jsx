import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Saludo } from './lecciones/02-primer-guion-componente/practica.jsx'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Saludo/>
  </StrictMode>,
)
