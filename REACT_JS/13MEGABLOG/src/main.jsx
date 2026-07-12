import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import { Provider } from 'react-redux'
import { configureStore } from '@reduxjs/toolkit'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Home from '../Pages/Home.jsx'
import AddPost from '../Pages/AddPost.jsx'
import AllPosts from '../Pages/AllPosts.jsx'
import EditPost from '../Pages/EditPost.jsx'
import Post from '../Pages/Post.jsx'
import Login from '../Pages/Login.jsx'
import Signup from '../Pages/Signup.jsx'
import AuthLayout from './AuthLayout.jsx'
let router = createBrowserRouter([
  {
    path: "/",
    element: <Home/> ,
    children:[
      {
        path: "/add-post",
        element:(
        <AuthLayout authentication={true}>
          <AddPost/>
        </AuthLayout>)
      },
      {
        path: "/all-posts",
        element: (
        <AuthLayout authentication={false}>
          <AllPosts/>
        </AuthLayout>)
      },
      {
        path: "/edit-post/:slug",
        element: (
          <AuthLayout authentication={true}>
            <EditPost/>
          </AuthLayout>
        )
      },
      {
        path: "/",
        element: (
          <AuthLayout authentication={false}>
            <Home/>
          </AuthLayout>
        )
      },
      {
        path: "/post/:slug",
        element: (
        <AuthLayout authentication={false}>
          <Post/>
        </AuthLayout>
        )
      },
      {
        path: "/login",
        element: (
        <AuthLayout authentication={false}>
          <Login/>
        </AuthLayout>
        )
      },
      {
        path: "/signup",
        element: (
        <AuthLayout authentication={false}>
          <Signup/>
        </AuthLayout>
        )
      }
    ]
  }
])
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={configureStore}>
      <RouterProvider router={router}>
        <App />
      </RouterProvider>
      
    </Provider>
  </StrictMode>,
)
