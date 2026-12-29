import './index.css'
import App from './App.jsx'
import { installCheckoutOverlay } from './checkout'
import { mount } from './mount'

installCheckoutOverlay()
mount(<App />)
