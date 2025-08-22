import { lazy } from "react";
import { RouteConfig } from "./index.config";
import MainLayout from "pages/mainLayout/mainLayout";


export const UserPrivateRoutes: RouteConfig[] = [

  {
    path: "/",
    component: lazy(() => import("../../pages/masterData/bomMaster/bomMaster")),
    layout: MainLayout,
    exact: true,
  },
  {
    path: "/RawMaterialRequirement",
    component: lazy(() => import("../../pages/demandPlanning/rawMaterialRequirement/rawMaterialRequirement")),
    layout: MainLayout,
    exact: true
  },
  {
    path: "/GitDetails",
    component: lazy(() => import("../../pages/demandPlanning/gitDetails/gitDetails")),
    layout: MainLayout,
    exact: true
  },
  {
    path: "/LineCapacity",
    component: lazy(() => import("../../pages/masterData/lineCapacity/lineCapacity")),
    layout: MainLayout,
    exact: true,
  },
  {
    path: "/HolidayList",
    component: lazy(() => import("../../pages/masterData/holidayList/holidayList")),
    layout: MainLayout,
    exact: true,
  },
  {
    path: "/RmSafetyStock",
    component: lazy(() => import("../../pages/masterData/rmSafetyStock/rmSafetyStock")),
    layout: MainLayout,
    exact: true,
  },
  {
    path: "/FgSafetyStock",
    component: lazy(() => import("../../pages/masterData/fgSafetyStock/fgSafetyStock")),
    layout: MainLayout,
    exact: true,
  },
  {
    path: "/OpenSalesOrders",
    component: lazy(() => import("../../pages/demandPlanning/openSalesOrder/openSalesOrder")),
    layout: MainLayout,
    exact: true,
  },
  {
    path: "/ManualSalesOrder",
    component: lazy(() => import("../../pages/demandPlanning/manualSalesOrder/manualSalesOrder")),
    layout: MainLayout,
    exact: true,
  },
  {
    path: "/OpenPurchaseOrders",
    component: lazy(() => import("../../pages/demandPlanning/openPurchaseOrder/openPurchaseOrder")),
    layout: MainLayout,
    exact: true,
  },
  {
    path: "/SalesAndOperationPlanningReport",
    component: lazy(() => import("../../pages/demandPlanning/sales&operationPlanningReport/sales&operationPlanningReport")),
    layout: MainLayout,
    exact: true
  },
  {
    path: "/SalesAndOperationPlanning",
    component: lazy(() => import("../../pages/demandPlanning/sales&operationPlanning/sales&operationPlanning")),
    layout: MainLayout,
    exact: true
  },
  {
    path: "/TocFalta",
    component: lazy(() => import("../../pages/demandPlanning/tocFalta/tocFalta")),
    layout: MainLayout,
    exact: true
  },
  {
    path: "/TocChennai",
    component: lazy(() => import("../../pages/demandPlanning/tocChennai/tocChennai")),
    layout: MainLayout,
    exact: true
  },

  {
    path: "/FinanceTeam",
    component: lazy(() => import("../../pages/actionItem/financeTeam/financeTeam")),
    layout: MainLayout,
    exact: true
  },
  {
    path: "/ScmTeam",
    component: lazy(() => import("../../pages/actionItem/scmTeam/ScmTeam")),
    layout: MainLayout,
    exact: true
  },
  {
    path: "/PpcTeam",
    component: lazy(() => import("../../pages/actionItem/ppcTeam/ppcTeam")),
    layout: MainLayout,
    exact: true
  },
  {
    path: "/RawMaterials",
    component: lazy(() => import("../../pages/configuration/rawMaterials/rawMaterials")),
    layout: MainLayout,
    exact: true
  },
  {
    path: "/Products",
    component: lazy(() => import("../../pages/configuration/products/products")),
    layout: MainLayout,
    exact: true
  },
  {
    path: "/Plants",
    component: lazy(() => import("../../pages/configuration/plants/plants")),
    layout: MainLayout,
    exact: true
  },
   {
    path: "/UnitConfiguration",
    component: lazy(() => import("../../pages/configuration/unit/index")),
    layout: MainLayout,
    exact: true
  },



]