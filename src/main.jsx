import React from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import Privacy from './Privacy.jsx'
import './styles.css'

const path = window.location.pathname.replace(/\/+$/, '')
const Page = path === '/personvern' ? Privacy : App

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Page />
  </React.StrictMode>,
)
