import { lazy } from "react";
import MainLayout from "../../pages/mainLayout/mainLayout";
import { RouteConfig } from "./index.config";

export const CommonPrivateRoutes: RouteConfig[] = [
  {
    path: "/",
    component:lazy(() => import("../../pages/index")) ,
    layout: MainLayout,
    exact: true,
  },
   {
    path: "/Logout",
    component:lazy(() => import("../../pages/logout")) ,
    layout: MainLayout,
    exact: true,
  },
];  


export const CommonPublicRoutes: RouteConfig[] = [
   {
    path: "/Login",
    component:lazy(() => import("../../pages/login/index")) ,
    layout: null,
    exact: true,
  },
];
