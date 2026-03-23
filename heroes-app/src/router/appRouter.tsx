import { AdminPage } from "@/admin/pages/AdminPage";
import { AdminLayout } from "@/heroes/layouts/AdminLayout";
import { HeroesLayout } from "@/heroes/layouts/HeroesLayout";
import { HeroPage } from "@/heroes/pages/hero/HeroPage";
import { HomePage } from "@/heroes/pages/home/HomePage";
import { lazy } from "react";
import {  createHashRouter, Navigate } from "react-router";


const SearchPage = lazy(()=>import("@/heroes/pages/search/SearchPage"));

export const appRouter = createHashRouter([

    {
        path:"/",
        element:<HeroesLayout></HeroesLayout>,
        children:[
            {
                index:true,
                element: <HomePage></HomePage>
            },
            {
                path:"/heroes/:idSlug",
                element: <HeroPage></HeroPage>
            },
            
            {
                path:"/search",
                element:<SearchPage></SearchPage>
            },
            {
                path:"*",
                element:<Navigate to="/"></Navigate>
            }
        ]

    },
    {
        path:"/admin",
        element:<AdminLayout></AdminLayout>,
        children:[
            {
                index:true,
                element:<AdminPage></AdminPage>
            }
        ]
    },
    
])