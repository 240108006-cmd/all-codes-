import React,{ StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import {RouterProvider,createBrowserRouter} from "react-router-dom" 
import Layout from '../components/Layout.jsx'
import Home from '../components/Home.jsx'
import About from '../components/About.jsx'
import Contact from '../components/Contact.jsx'
import Github from '../components/Github.jsx'
import Login from '../components/Login.jsx'
import Discord from '../components/Discord.jsx'
import Privacy_Policy from '../components/Privacy_policy.jsx'
import Terms_condition from '../components/Terms_conditions.jsx'


let router = createBrowserRouter([
  {
    path: "/",
    element : <Layout/>,
    children :[
      {
        path: "",
        element: <Home />
      },
      {
        path: "About",
        element: <About />
      },
      {
        path: "Contact",
        element: <Contact />
      },
      {
        path: "Github/:userid",
        element: <Github />
      },
      {
        path: "Login",
        element: <Login />
      },
      
      {
        path: "Discord",
        element: <Discord />
      },
      {
        path: "PrivacyPolicy",
        element: <Privacy_Policy />
      },
      {
        path: "Terms&Conditions",
        element: <Terms_condition />
      },
    ]
  }
])


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router ={router} />
    <App />
  </StrictMode>,
)
