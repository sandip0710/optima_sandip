import React, { ComponentType, LazyExoticComponent, Suspense } from "react";
import { Route } from "react-router-dom";
import ProtectedRoute from "./protected.route";


export interface RouteConfig {
  path: string; // The route path
  component: LazyExoticComponent<ComponentType<any>>; // Lazy-loaded component
  layout?: ComponentType<any> | null;
  access?:Array<string> // Optional layout component
}

interface RenderRoutesProps {
  routes: RouteConfig[]; // Array of route configuration
  isPrivate: boolean; // Whether the route is protected
  redirectUrl: string; // URL to redirect to if not authenticated
  role: string; // Role of the user for role-based access
}

export const renderRoutes = ({ routes, isPrivate, redirectUrl = "/", role }: RenderRoutesProps) => {
  return routes.map(({ path, component: Component, layout: Layout,access:access}, index) => {
    
    if (isPrivate) {
      return (
        <Route
          key={index}
          path={path}
          element={
            <ProtectedRoute
              redirectUrl={redirectUrl}
              Component={Component}
              Layout={Layout}
              role={role}
              
            />
          }
        />
      );
    }

    // Handle non-protected routes (Public routes)
    return (
      <Route
        key={index}
        path={path}
        element={Layout ? <Layout><Component /></Layout> : <Component />}
      />
    );
  });
};
