import { DEMAND_PLANNING_API_ENDPOINTS } from "Config/api.config"
import { api } from "Service/api.service"


export const getOpenSalesOrdersTableData = async () => {
    return await api.get(DEMAND_PLANNING_API_ENDPOINTS.GET_OPEN_SALES_ORDERS)
}

export const getManualSalesOrdersTableData = async () => {
    return await api.get(DEMAND_PLANNING_API_ENDPOINTS.GET_MANUAL_SALES_ORDERS)
}

export const getOpenPurchaseOrdersTableData = async () => {
    return await api.get(DEMAND_PLANNING_API_ENDPOINTS.GET_OPEN_PURCHASE_ORDERS)
}
export const getSalesAndOperationPlanningTableData = async () => {
    return await api.get(DEMAND_PLANNING_API_ENDPOINTS.GET_SALES_AND_OPERATION_PLANNING_REPORTS)
}
export const createNewSalesOrder = async (data) => {
    return await api.post(DEMAND_PLANNING_API_ENDPOINTS.CREATE_SALES_ORDER,data)
}

export const getTocFaltaData= async()=>{
    return await api.get(DEMAND_PLANNING_API_ENDPOINTS.GET_TOC_FALTA_DATA)
}
export const getTocChennaiData=async()=>{
    return await api.get(DEMAND_PLANNING_API_ENDPOINTS.GET_TOC_CHENNAI_DATA)
}