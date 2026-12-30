import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import '@fontsource-variable/bricolage-grotesque'
import '@fontsource-variable/instrument-sans'
import './styles.css'
import { protectImages } from './protect.js'
protectImages()
createRoot(document.getElementById('root')).render(<App />)
