import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import {
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom";
import Root from './components/Root';
import Home from './components/Home';
import Menu from './components/Menu';
import Shop from './components/Shop';
import DashBoard from './components/DashBoard';
import Contact from './components/Contact';
import Login from './components/Login';
import Register from './components/Register';
const router = createBrowserRouter([
  {
    path: "/",
    element: <Root/>,
    children:[
      {
        path:'/',
        element:<Home />
      },
      {
        path:'/menu',
        element:<Menu />
      },
      {
        path:'/shop',
        element:<Shop/>
      },
      {
        path:'/shop/:category',
        element:<Shop/>
      },
      {
        path:'/dashboard',
        element:<DashBoard />,
        
      },
      {
        path:'/contact',
        element:<Contact />,
      },
      {
        path:'/login',
        element:<Login />
      },
      {
        path:'/register',
        element:<Register />
      }
    ]
  },
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
     <RouterProvider router={router} />
  </StrictMode>,
)
