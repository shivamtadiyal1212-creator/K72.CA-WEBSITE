import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import {BrowserRouter} from 'react-router-dom'
import Stairs from './Components/Common/Stairs'
import NavContext from './Context/NavContext.jsx'

createRoot(document.getElementById('root')).render(
  
   
    <BrowserRouter>
        <Stairs>
            <NavContext>
                <App />
            </NavContext>
        </Stairs>
    </BrowserRouter>
   

)
