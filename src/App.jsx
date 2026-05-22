import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Home from './Pages/Homepage'
import MainLayout from './Layout/MainLayout'
import Login from './Pages/Login'
import Place_order from './Pages/Place_order'
import Contact from './Pages/Contact'
import Signup from './Pages/Signup'
import Services from './Pages/Services'
import Error from "./Pages/Error"
import About from './Pages/About'
import Profile from './Pages/Profile/Profile'
import Address from './Pages/Profile/Address'
import Edit_Profile from './Pages/Profile/Edit_Profile'
import Change_password from './Pages/Profile/Change_password'
import Order_History from './Pages/Profile/Order_History'
import Track_Order from './Pages/Track_Order'
import Works from './Pages/Works'
import Pricing from './Pages/Pricing'
import ProtectedRoute from './Pages/ProtectedRoute'
import Checkout from './Pages/Checkout'
// import Logout from './Pages/Logout'
import { Elements } from "@stripe/react-stripe-js";
// import { loadStripe } from "@stripe/stripe-js";
import { stripePromise } from "./utils/Stripe";
import PaymentSuccess from './Pages/PaymentSuccess'


  // const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLIC_KEY);
  const App = () => {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <MainLayout />,
      errorElement: <Error />,
      children: [

        {
          index: true,
          element: <Home />,
        },
{
  path: "place_order",
  element: (
    <ProtectedRoute>
      <Place_order />
    </ProtectedRoute>
  ),
      },
        {
          path:"how_it_works",
          element:<Works/>
        },
        {
          path:"pricing",
          element:<Pricing/>
        },
        {
          path: "about",
          element: <About />
        },

        {
          path: "contact",
          element: <Contact />
        },

        {
          path: "view_services",
          element:<Services/>
        },
{
  path:"/track_order",
  element:(
    <ProtectedRoute>
      <Track_Order/>
    </ProtectedRoute>
  )
},
{
  path: "checkout",
  element: (
    <ProtectedRoute>
<Elements 
  stripe={stripePromise}
  options={{
    wallets: {
      applePay: "never",
      googlePay: "never",
    },
  }}
>
  <Checkout />
</Elements>
    </ProtectedRoute>
  )
},
{
  path: "/payment-success",
  element: <PaymentSuccess />,
},
// {
//   path:"checkout",
//   element:(
//     <ProtectedRoute>
//       <Checkout/>
//     </ProtectedRoute>
//   )
// },


        // ✅ Profile Parent Route
        {
          path: "profile",
          element: <Profile />,
          children: [

            {
              path: "saved_address",
              element: <Address />
            },

            {
              path: "edit_profile",
              element: <Edit_Profile />
            },
            {
              path:"Change_password",
              element:<Change_password/>
            },
            {
              path:"Order_History",
              element:<Order_History/>
            },
            // {
            // path:"logout",
            // element:<Logout/>
            // },

          ]
        }

      ]
    },


    {
      path: "login",
      element: <Login />,
    },

    {
      path: "/signup",
      element: <Signup />,
    },
    

  ])

  return <RouterProvider router={router} />
}

export default App