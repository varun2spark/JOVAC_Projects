import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import FacialExpression from './Components/FacialExpression'
import {createBrowserRouter, RouterProvider, Navigate} from 'react-router-dom';
import Auth from './Components/Auth'

const ProtectedRoute = ({ children }) => {
  const token = localStorage.getItem('token');
  if (!token) {
    return <Navigate to="/login" />;
  }
  return children;
};

function App() {
  let routes=createBrowserRouter([
    {
      path:"/",
      element:(
        <ProtectedRoute>
          <FacialExpression/>
        </ProtectedRoute>
      )
    },
    {
      path: "/login",
      element: <Auth />
    }
  ])

  return (
    <>
      <RouterProvider router={routes}/>
    </>
  )
}

export default App
