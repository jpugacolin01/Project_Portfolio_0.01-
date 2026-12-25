import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

// Self-hosted fonts (no network request to Google Fonts).
import '@fontsource-variable/space-grotesk'
import '@fontsource-variable/jetbrains-mono'

import 'lenis/dist/lenis.css'
import './index.css'
import App from './App.jsx'
import startFavicon from './favicon.js'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

// The tab icon draws itself; see favicon.js.
startFavicon()
