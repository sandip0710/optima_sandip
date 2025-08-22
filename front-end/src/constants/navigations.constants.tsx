import {
  FaEye,
  FaBoxes,
  FaWarehouse,
  FaBox,
  FaIndustry,
  FaCalendarAlt,
  FaShoppingCart,
  FaClipboardList,
  FaTruck,
  FaChartLine,
  FaChartBar,
  FaChartPie,
  FaMoneyBillWave,
  FaTruckLoading,
  FaCogs,
  FaDatabase,
  FaTasks,
  FaCubes,
  FaTags,
  FaMapMarkedAlt
} from 'react-icons/fa';
import React from "react";
import FiberManualRecordIcon from '@mui/icons-material/FiberManualRecord';
import ConfirgurationImg from '@assets/icons/ConfigurationImg.png'

export interface Route {
  key: string,
  path: string,
  label: any,
  disabled?: boolean,
  icon?: React.ReactNode
  children?: Route[]
}

const fontStyle = { fontFamily: 'Poppins, sans-serif' };

const userNavigator: Route[] = [
  {
    key: "1",
    path: "/",
    label: <span style={fontStyle}>Master Data</span>,
    icon: <FaDatabase style={{ fontSize: 18 }} />,
    children: [
      {
        key: "1-1",
        path: "/",
        label: <span style={fontStyle}>BOM Master</span>,
        icon: <FaBoxes style={{ fontSize: 16 }} />
      },
      // {
      //   key: "1-5",
      //   path: "/RmSafetyStock",
      //   label: <span style={fontStyle}>RM Safety Stock</span>,
      //   icon: <FaWarehouse style={{ fontSize: 16 }} />
      // },
      // {
      //   key: "1-2",
      //   path: "/FgSafetyStock",
      //   label: <span style={fontStyle}>FG Safety Stock</span>,
      //   icon: <FaBox style={{ fontSize: 16 }} />
      // },
      {
        key: "1-4",
        path: "/LineCapacity",
        label: <span style={fontStyle}>Line Capacity</span>,
        icon: <FaIndustry style={{ fontSize: 16 }} />
      },
      {
        key: "1-3",
        path: "/HolidayList",
        label: <span style={fontStyle}>Holiday List</span>,
        icon: <FaCalendarAlt style={{ fontSize: 16 }} />
      },
    ],
  },
  {
    key: "2",
    path: "/OpenSalesOrders",
    label: <span style={fontStyle}>Demand Planning</span>,
    icon: <FaEye style={{ fontSize: 18 }} />,
    children: [
      {
        key: "3-1",
        path: "/OpenSalesOrders",
        label: <span style={fontStyle}>Open Sales Order</span>,
        icon: <FaShoppingCart style={{ fontSize: 16 }} />
      },
      // {
      //   key: "3-2",
      //   path: "/ManualSalesOrder",
      //   label: <span style={fontStyle}>Manual Sales Order</span>,
      //   icon: <FaClipboardList style={{ fontSize: 16 }} />
      // },
      {
        key: "3-3",
        path: "/OpenPurchaseOrders",
        label: <span style={fontStyle}>Open Purchase Order</span>,
        icon: <FaTruck style={{ fontSize: 16 }} />
      },
      {
        key: "3-4-5",
        path: "/GitDetails",
        label: <span style={fontStyle}>GIT Details</span>,
        icon: <FaTruck style={{ fontSize: 16 }} />
      },
      {
        key: "3-4-6",
        path: "/RawMaterialRequirement",
        label: <span style={fontStyle}>Raw Material Requirement</span>,
        icon: <FaTruck style={{ fontSize: 16 }} />
      },
      {
        key: "3-4-1",
        path: "/TocFalta",
        label: <span style={fontStyle}>TOC-FAB-II</span>,
        icon: <FaChartLine style={{ fontSize: 16 }} />
      },
      {
        key: "3-4-2",
        path: "/TocChennai",
        label: <span style={fontStyle}>TOC-FAB-III</span>,
        icon: <FaChartBar style={{ fontSize: 16 }} />
      },
      {
        key: "3-4-3",
        path: "/SalesAndOperationPlanningReport",
        label: <span style={fontStyle}>S&OP Report</span>,
        icon: <FaChartPie style={{ fontSize: 16 }} />
      },
      {
        key: "3-4-7",
        path: "/SalesAndOperationPlanningReport",
        label: <span style={fontStyle}>S&OP Summary</span>,
        icon: <FaChartPie style={{ fontSize: 16 }} />
      },
      {
        key: "3-4-4",
        path: "/SalesAndOperationPlanning",
        label: <span style={fontStyle}>S&OP Update</span>,
        icon: <FaChartBar style={{ fontSize: 16 }} />
      },
    ],
  },
  // {
  //   key: "3",
  //   path: "/FinanceTeam",
  //   label: <span style={fontStyle}>Action Item</span>,
  //   icon: <FaTasks style={{ fontSize: 18 }} />,
  //   children: [
  //     {
  //       key: "4-1",
  //       path: "/FinanceTeam",
  //       label: <span style={fontStyle}>Finance Team</span>,
  //       icon: <FaMoneyBillWave style={{ fontSize: 16 }} />
  //     },
  //     {
  //       key: "4-2",
  //       path: "/ScmTeam",
  //       label: <span style={fontStyle}>SCM Team</span>,
  //       icon: <FaTruckLoading style={{ fontSize: 16 }} />
  //     },
  //     {
  //       key: "4-3",
  //       path: "/PpcTeam",
  //       label: <span style={fontStyle}>PPC Team</span>,
  //       icon: <FaCogs style={{ fontSize: 16 }} />
  //     }
  //   ],
  // },
  // {
  //   key: "4",
  //   path: "/Configurations",
  //   label: <span style={fontStyle}>Configuration</span>,
  //   icon: <img src={ConfirgurationImg} style={{ width: 20, height: 20, filter: 'brightness(0) invert(1)' }} />,
  //   children: [
  //     {
  //       key: "5-1",
  //       path: "/RawMaterials",
  //       label: <span style={fontStyle}>Raw Materials</span>,
  //       icon: <FaCubes style={{ fontSize: 16 }} />
  //     },
  //     {
  //       key: "5-2",
  //       path: "/Products",
  //       label: <span style={fontStyle}>Products</span>,
  //       icon: <FaTags style={{ fontSize: 16 }} />
  //     },
  //     {
  //       key: "5-3",
  //       path: "/Plants",
  //       label: <span style={fontStyle}>Plants</span>,
  //       icon: <FaMapMarkedAlt style={{ fontSize: 16 }} />
  //     },
  //     {
  //       key: '5-4',
  //       path: '/UnitConfiguration',
  //       label: <span style={fontStyle}>Units</span>,
  //       icon: <FaMapMarkedAlt style={{ fontSize: 16 }} />
  //     }
  //   ],
  // },

]



export const Navigator = {
  user: userNavigator
};
