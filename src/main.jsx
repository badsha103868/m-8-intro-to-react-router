import { StrictMode, Suspense } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import Root from './components/Root/Root.jsx';
import Home from './components/Home/Home.jsx';
import Mobiles from './components/Mobiles/Mobiles.jsx';
import Laptops from './components/Laptops/Laptops.jsx';
import Users from './components/Users/Users.jsx';
import Users2 from './components/Users2/Users2.jsx';
import UsersDetails from './components/UsersDetails/UsersDetails.jsx';
import Posts from './components/Posts/Posts.jsx';
import PostDetails from './components/PostDetails/PostDetails.jsx';
  


const  usersPromise = fetch('https://jsonplaceholder.typicode.com/users').then(res => res.json());

const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children:[
      {index: true , Component: Home},
      {path:'mobiles', Component: Mobiles},
      {path:'laptops' , Component: Laptops},

      {path: 'users' , 
        loader: () => fetch('https://jsonplaceholder.typicode.com/users'),
        Component:Users
       },

       {path: "users2",
        element: <Suspense fallback= {<span>Loading.....</span>}>
          <Users2 usersPromise={usersPromise}></Users2>
        </Suspense>
       },
      //  dynamic route ottat akta card ar modde theke jodi shei card ar kono details dekhate cai then (:) dita hobe
       {
        path: 'users/:userId',
        loader: ({params}) =>  fetch(`https://jsonplaceholder.typicode.com/users/${params.userId}`),
          // console.log('params inside the loader', params.userId)
         
        Component: UsersDetails
       },

       {
        path: 'posts',
        // url theka data load korte loader use korte hobe
        loader: () => fetch('https://jsonplaceholder.typicode.com/posts'),
        Component: Posts

       },

       {
        path: 'posts/:postId',
        loader: ({params}) => fetch(`https://jsonplaceholder.typicode.com/posts/${params.postId}`),
        Component:PostDetails
       }
    ]

  },
  // akadik object dila akadik path akare dekhabe
  {
    path:'about',
    element: <div>About me here</div>
  },

  {
    path:'blogs',
    element: <div>All my blogs are here</div>
  },

  // component k path korte shudu name ta k likte hobe
  {
    path:'app',
    Component:App
  },

  {
    path: '/app2',
    element: <App></App>
  },
   

  // 404 status dekha no jodi path khuje na pai then
  {
    path: '*',
    element: <h3>Not Found: 404 Status</h3>
  }



]);



createRoot(document.getElementById('root')).render(
  <StrictMode>
   <RouterProvider router={router}></RouterProvider>
  </StrictMode>,
)
