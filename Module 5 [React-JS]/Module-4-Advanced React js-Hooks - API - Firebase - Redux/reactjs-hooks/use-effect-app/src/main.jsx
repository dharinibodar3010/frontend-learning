import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './gallery.css'
// import App from './App.jsx'
// import ApiCall from './ApiCall.jsx'
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';
import GalleryApiData from './GalleryApiData.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* <App /> */}
    {/* <ApiCall /> */}
    <GalleryApiData />
  </StrictMode>,
)
