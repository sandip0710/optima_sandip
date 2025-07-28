import React, { useState } from "react";
import SiderMain from "../../Components/Sider/Sider.tsx";
import HeaderMain from "../../Components/Header/Header.tsx";
import styles from "./main_layout.module.css";

import { useUserInfo } from "../../store/auth.store.ts";
import styled from "styled-components";
import { Box } from "@mui/material";
import { Navigator } from "../../constants/navigations.constants.tsx";

interface MainLayoutProps {
  children: React.ReactNode; // Accepts children as a React element or nodes
}

const MainLayout: React.FC<MainLayoutProps> = ({ children }) => {
  const [collapsed, setCollapsed] = useState(false);
  const userInfo = useUserInfo();
  const role = userInfo.role;
  // const routes = Navigator[role];

  // let paths=userInfo.accessInfo.map((action)=>{
  //   return action.modulePageUrl
  // })

  // const accessAbleRoutes=routes

  const accessAbleRoutes = Navigator.user

  // ?.filter(
  //   (route)=>paths.includes(route.path))

  return (
    <div className="h-screen w-screen  overflow-x-hidden flex flex-col">
      <div className="flex flex-1 overflow-hidden  bg-[#EBEBEB] ">
        <SiderMain collapsed={collapsed} setCollapsed={setCollapsed} routes={accessAbleRoutes} />
        <main className="flex-1 relative overflow-y-auto ml-[-35px] rounded-tl-4xl rounded-bl-4xl">
          <div className="sticky top-0 z-20 bg-white rounded-tl-4xl ">
            <HeaderMain />
          </div>
          <div className="absolute top-0 left-0 right-0 bottom-0  overflow-x-auto bg-white rounded-tl-4xl rounded-bl-4xl">
            <div className="mt-12 p-4">
              {children}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};




export default MainLayout;
