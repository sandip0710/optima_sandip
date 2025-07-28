
import { renderRoutes } from "./hoc/render.routes";
import { PrivateRoute, publicRoute } from "../Config/route/index.config";
import { useUserInfo } from "../store/auth.store";
import { Routes } from "react-router-dom";
import { useState } from "react";


const AppRoutes = () => {

  const userInfo = useUserInfo()

  // let paths=userInfo.accessInfo.map((action)=>{
  //   return action.modulePageUrl
  // })
   
  let [accessAbleRoutes,setAccessFilter]=useState(PrivateRoute)
 
  // ?.filter(
  //   (route)=>paths.includes(route.path))
  
  return (
    <Routes>
      {/*private routes*/}


      {/*public routes*/}
      {renderRoutes({ routes: publicRoute, isPrivate: false, redirectUrl: "/", role: "" })}
      {renderRoutes({ routes: PrivateRoute, isPrivate: false, redirectUrl: "/", role: "" })}

      {/* {accessAbleRoutes && renderRoutes({
        routes: accessAbleRoutes, isPrivate: true, redirectUrl: "/Login", role: userInfo?.role
      })} */}

    </Routes>
  )
};

export default AppRoutes;