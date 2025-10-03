import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { createBrowserRouter, RouterProvider } from 'react-router'
import Root from './Componants/Root'
import Home from './Componants/Home'
import FAQ from './Componants/FAQ'

const router=createBrowserRouter([
  {
    path:'/',
    Component: Root,
    children:[

      {
      index:true,
      loader:()=>fetch('cs.json'),
      Component:Home
      },
      {
        path:'/home',
        Component: Home
      },
      {
        path: '/faq',
        Component: FAQ
      },
     {
      
     }
    ]
  }

])


createRoot(document.getElementById('root')).render(


  <StrictMode>
    <RouterProvider router={router}></RouterProvider>
    
  </StrictMode>,
)
