import React, { useEffect, useState } from "react";
import styled from "styled-components";

import { useAuthActions, useUserInfo } from "../store/auth.store";
import { ArrowDropDown } from '@mui/icons-material';


const HeaderMain: React.FC = () => {


  // const [walletBalance, setWalletBalance] = useState<any>(0)
  // const distributor = useDistributor()
 

  const { logout } = useAuthActions()
 




  const handleLogout = () => {
    logout()
    window.location.reload();
  }
 useEffect(()=>handleLogout(),[])
  return (
   <></>
  );
};

export default HeaderMain;














const UserContainer = styled.div`
  margin-left: 5px;
  cursor: pointer;
  background: ${(props) => props.theme.colors.primary};
  line-height: 1;
  border-radius: 6px;
  margin-right: 10px;
  display: flex;
  justify-content: center; 
  align-items: center;     
  width: 36px;            
  height: 35px; 
  border-radius:50px;           
`;





