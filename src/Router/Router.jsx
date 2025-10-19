import { createBrowserRouter } from "react-router";
import Errorpage from "../components/Errorpage";
import Home from "../Pages/Home";
import HomeLayout from "../layout/HomeLayout/HomeLayout";
import CategoryNews from "../Pages/CategoryNews";
import AuthLayout from "../layout/AuthLayout/AuthLayout";
import Login from "../Firebase/Login/Regis/Login";
import Register from "../Firebase/Login/Regis/Register";
import Readmore from "../Readmore/Readmore";

export const router = createBrowserRouter([
    {
        path:'/',
        errorElement:<Errorpage></Errorpage>,
        element:<HomeLayout></HomeLayout>,
        children: [
           {
            path:'/',
            element:<Home></Home>
           },
           {
            path:'/category/:id',
            element:<CategoryNews></CategoryNews>,
            loader:()=> fetch('/news.json')
           }
        ]
    },
    {
        path:'/auth',
        element:<AuthLayout></AuthLayout>,
        children:[
            {
                path:'/auth/login',
                element:<Login></Login>
            },
            {
                path:'/auth/register',
                element:<Register></Register>
            }
        ]
    },
    {
        path:'/news-details/:id',
        element:<Readmore></Readmore>,
        loader:()=> fetch('/news.json')
    }
])