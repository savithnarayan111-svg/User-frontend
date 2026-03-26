import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Home from './Pages/Homepage'
import MainLayout from './Layout/MainLayout'
import Login from './Pages/Login'
import Place_order from './Pages/Place_order'
import Works from './Pages/Works'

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
          path: "login",
          element: <Login />,
        },
        {
          path: "place_order",  
          element: <Place_order />,
        },
        {
          path:"works",
          element:<Works/>
        },
      ],
    },
  ])

  return <RouterProvider router={router} />
}

export default App