import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// import './index.css'
import App from './App.jsx'
import { ToggleSwitch } from './components/toggleswitch/ToggleSwitch.jsx'
import { New_switch } from './components/toggleswitch/New_Toggle_Switch.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* <App /> */}
    {/* <ToggleSwitch/> */}
    <New_switch/>
  </StrictMode>,
)
