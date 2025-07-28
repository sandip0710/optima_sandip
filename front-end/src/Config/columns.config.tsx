import { getStockColor } from "util/helper/color.helper";


export const manualSalesOrderColumns = [
  { key: "MaterialCode", label: "Material Code", sortable: true }, 
  { key: "Material", label: "Material", sortable: true },
  { key: "CRDD", label: "CRDD", sortable: true },
  { key: "Plant", label: "Plant", sortable: true },
  { key: "Customer", label: "Customer", sortable: true },
  { key: "Geography", label: "Geography", sortable: true },
  { key: "OrderQty", label: "Order Quantity (MW)", sortable: true },
];

export const openPurchaseOrderColumns = [
  { key: 'PONo', label: 'PO No', sortable: true },
  { key: 'MaterialCategory', label: 'Material Category', sortable: true },
  { key: 'MaterialGroup', label: 'Material Group', sortable: true },
  { key: 'MaterialCode', label: 'Material Code', sortable: true },
  { key: 'Material', label: 'Material', sortable: true },
  { key: 'ScheduleQty', label: 'Schedule Qty', sortable: true },
  { key: 'DeliveredQty', label: 'Delivered Qty', sortable: true },
  { key: 'OpenQty', label: 'Open Qty', sortable: true },
  { key: 'UOM', label: 'Unit of Measure', sortable: true },
  { key: 'ExpectedDeliveryDate', label: 'Expected Delivery Date', sortable: true },
  { key: 'Plant', label: 'Plant', sortable: true }
];

export const salesAndPlanningReportColumns = [
  { key: 'Plant', label: 'Plant', sortable: true },
  { key: 'Order', label: 'Order Number', sortable: true },
  { key: 'LineItem', label: 'Line Item', sortable: true },
  { key: 'CRDD', label: 'CRDD', sortable: true },
  { key: 'Customer', label: 'Customer', sortable: true },
  { key: 'MaterialCode', label: 'Material Code', sortable: true },
  { key: 'Material', label: 'Material Description', sortable: true },
  { key: 'Line', label: 'Line', sortable: true },
  { key: 'Region', label: 'Region', sortable: true },
  { key: 'FromDate', label: 'From Date', sortable: true },
  { key: 'ToDate', label: 'To Date', sortable: true },
  { key: 'Quantity(MW)', label: 'Quantity (MW)', sortable: true }
];

export const chennaiSalesReportColumns = [
  { key: 'Category', label: 'Category' },
  { key: 'Material', label: 'Material' },
  { key: 'UOM', label: 'UOM' },
  { key: 'Norm', label: 'Norm' },
  {
    key: 'TechnicalStock', label: 'Technical Stock',
    render: (value: number) => (
      <span className={`w-20 h-6 flex items-center justify-center rounded text-xs font-semibold ${getStockColor(value)}`}>
        {value}
      </span>
    )
  },
  { key: 'GIT', label: 'GIT' },
  { key: 'LC', label: 'LC' },
  {
    key: 'EconomicStock', label: 'Economic Stock',
    render: (value: number) => (
      <span className={`w-20 h-6 flex items-center justify-center rounded text-xs font-semibold ${getStockColor(value)}`}>
        {value}
      </span>
    )
  },
  { key: 'Plant', label: 'Plant' },
  { key: 'MaterialCode', label: 'Material Code' }
];

export const faltaSalesReportColumns = [
  { key: 'Category', label: 'Category', sortable: true },
  { key: 'Material', label: 'Material', sortable: true },
  { key: 'UOM', label: 'UOM', sortable: true },
  { key: 'Norm', label: 'Norm', sortable: true },
  {
    key: 'TechnicalStock', label: 'Technical Stock', sortable: true,
    render: (value: number) => (
      <span className={`w-20 h-6 flex items-center justify-center rounded text-xs font-semibold ${getStockColor(value)}`}>
        {value}
      </span>
    ),
  },
  { key: 'GIT', label: 'GIT', sortable: true },
  { key: 'LC', label: 'LC', sortable: true },
  {
    key: 'EconomicStock', label: 'Economic Stock', sortable: true,
    render: (value: number) => (
      <span className={`w-20 h-6 flex items-center justify-center rounded text-xs font-semibold ${getStockColor(value)}`}>
        {value}
      </span>
    ),
  },
  { key: 'Plant', label: 'Plant', sortable: true },
  { key: 'MaterialCode', label: 'Material Code', sortable: true }
];

export const financeTeamColumns = [
  { key: 'PONo', label: 'PO No', sortable: true },
  { key: 'MaterialCategory', label: 'Material Category', sortable: true },
  { key: 'MaterialGroup', label: 'Material Group', sortable: true },
  { key: 'MaterialCode', label: 'Material Code', sortable: true },
  { key: 'Material', label: 'Material', sortable: true },
  { key: 'Quantity', label: 'Quantity', sortable: true },
  { key: 'Plant', label: 'Plant', sortable: true }
];

export const ppcTeamColumns = [
  { key: 'Plant', label: 'Plant', sortable: true },
  { key: 'MaterialCategory', label: 'Material Category', sortable: true },
  { key: 'MaterialCode', label: 'Material Code', sortable: true },
  { key: 'Material', label: 'Material', sortable: true },
  { key: 'Quantity', label: 'Quantity', sortable: true },
  { key: 'UOM', label: 'UOM', sortable: true }
];
export const scmTeamColumns = [
  { key: 'Plant', label: 'Plant', sortable: true },
  { key: 'MaterialCategory', label: 'Material Category', sortable: true },
  { key: 'MaterialCode', label: 'Material Code', sortable: true },
  { key: 'Material', label: 'Material', sortable: true },
  { key: 'Quantity', label: 'Quantity', sortable: true },
  { key: 'UOM', label: 'UOM', sortable: true }
];