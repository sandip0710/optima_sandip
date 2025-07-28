import { CommonPrivateRoutes, CommonPublicRoutes } from "./commonRoutes.config";
import { UserPrivateRoutes } from "./user.routes.config";



export interface RouteConfig {
  path: string;
  component: React.LazyExoticComponent<React.ComponentType<any>>|any; // Component that is lazy-loaded
  layout: React.ComponentType<any> | null; // The layout component or null if no layout is required
  exact?: boolean; // Exact matching or not
}

export const PrivateRoute:RouteConfig[] = [
  ...UserPrivateRoutes,
  ...CommonPrivateRoutes
];


  export const publicRoute = [
    ...CommonPublicRoutes
  ];
  