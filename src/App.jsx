import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Home from './Pages/Homepage'
import MainLayout from './Layout/MainLayout'
import Login from './Pages/Login'
import Place_order from './Pages/Place_order'
// import Works from './Pages/Works'
// import Contact from './Pages/Contact'
import Signup from './Pages/Signup'

const App = () => {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <MainLayout />,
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
        // {
        //   path:"contact",
        //   element:<Contact/>
        // }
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