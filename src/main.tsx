import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './main.css'
import TailwindDemo from './TailwindDemo.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <TailwindDemo />
  </StrictMode>,
)
