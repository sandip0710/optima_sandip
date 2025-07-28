

import Dashboard from '../assets/icons/dashboard.png';
import UserManagementWhite from '../assets/icons/UserManagementWhite.png';
import UserManagementBlack from '../assets/icons/UserManagementBlack.png';
import SettingsIcon from '../assets/icons/SettingsIcon.png';
import LogOutIcon from '../assets/icons/LogOutIcon.png';
import DocImage from '../assets/icons/DocImage.png';
import Order from '../assets/icons/orders.png';
import Lead from '../assets/icons/lead.png';
import Inventory from '../assets/icons/inventory.png';
import Sales from '../assets/icons/sales.png'
import WalletHistory from '../assets/icons/walletHistory.png';
import Marketing from '../assets/icons/marketing.png';
import React from "react";
import { Route } from './navigations.constants';

const fontStyle = { fontFamily: 'Poppins, sans-serif' };

export const COMMON_NAVIGATOR: Route[] = [

  {
    key: "divider",
    path: "",
    label: (
      <div style={{
        width: '200px',
        height: '2px',
        backgroundColor: '#E0E0E0',
        margin: '16px 0',
        pointerEvents: 'none'
      }} aria-disabled />
    ),
    icon: null,
    disabled: true
  },
  {
    key: "others-label",
    path: "",
    label: (
      <div style={{
        fontFamily: 'Nunito Sans',
        fontSize: '12px',
        fontWeight: 700,
        color: '#202224',
        textTransform: 'uppercase',
        pointerEvents: 'none',
        marginTop: '-20px'
      }}>
        OTHERS
      </div>
    ),
    icon: null,
    disabled: true,
  },

  {
    key: "Settings",
    path: "/Settings",
    label: <span style={fontStyle}>Settings</span>,
    icon: <img src={SettingsIcon} />

  },
  {
    key: "Logout",
    path: "/Logout",
    label: <span style={fontStyle}>Logout</span>,
    icon: <img src={LogOutIcon} />

  },
]
