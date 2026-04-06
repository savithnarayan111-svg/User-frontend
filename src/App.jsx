import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Home from './Pages/Homepage'
import MainLayout from './Layout/MainLayout'
import Login from './Pages/Login'
import Place_order from './Pages/Place_order'
// import Works from './Pages/Works'
import Contact from './Pages/Contact'
import Signup from './Pages/Signup'
import Services from './Pages/Services'
import Error from "./Pages/Error"
import About from './Pages/About'

const App = () => {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <MainLayout />,
      errorElement: <Error/>,  
      children: [
        {
          index: true,
          element: <Home />,
        },

        {
          path: "place_order",  
          element: <Place_order />,
        },
        // {
        //   path:"works",
        //   element:<Works/>
        // },
        {
          path:"about",
          element:<About/>
        },
        {
          path:"contact",
          element:<Contact/>
        },
        {
          path:"view_services",
          element:<Services/>
        },
      ],
      
    },
            {
          path: "login",
          element: <Login />,
        },
      {
          path: "signup",
          element:<Signup/>,
        },
  ])

  return <RouterProvider router={router} />
}

export default App