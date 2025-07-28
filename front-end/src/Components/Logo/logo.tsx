import React from "react";
import { useNavigate } from "react-router-dom";
import styles from "./logo.module.css";
import styled, { useTheme } from "styled-components";

const Logo: React.FC<{ size?: number }> = ({ size = 40 }) => {
  const navigate = useNavigate();
  const theme = useTheme();
  
  return (
    <LogoContainer  onClick={() => navigate("/")}>
    
        <img 
          src={theme.Icons.sider.siderExpandedIcon} 
          alt="Logo" 
          width={size} 
          height={size}
        />
     
    </LogoContainer>
  );
};

const LogoContainer = styled.div`
height: 50px;
  width: 100%;
  display: flex;
  justify-content: left;
  align-items: center;
  cursor: pointer;
`;

export default Logo;