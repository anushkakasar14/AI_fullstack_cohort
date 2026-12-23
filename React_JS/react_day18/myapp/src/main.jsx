import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)





// form handelling process
// 1. form design with form tag including name, id, value attribute
// 2. define initial state and pass initial form field values as a initial state
// 3. set initial values inside into each input field from initial state object
// 4. event handelling (onchange) when user type something onchange event will handle the user data
// 5. define function to fetch or to handle onchange data
// 6. set onsubmit event on inside form tag
// so here we can fetch entire data when click on submit button
// 7. use exhaust package and exhause post package to send entire data to json server

// synthetic event - e
// 	  it is used to access forms data
// 	  it is cross browser wrapper
//    provided by react
//    in react we handle the form submition using JS without reloading the page 
//    and here e.preventDefault() method helps
//    it makes event handlling consistent and convinient in react


// libraries
// react-tostify-it is lightweight ,customizable library for adding pop up notifications
// react grid - depends on whether you need tabular data management (tables, sorting, filtering) or page/dashboard layout (draggable widgets, responsive columns