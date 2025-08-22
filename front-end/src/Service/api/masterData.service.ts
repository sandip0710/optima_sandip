import { MASTER_DATA_API_ENDPOINTS } from "Config/api.config"
import { api } from "Service/api.service"


export const getBomMasterTableData = async (materialkey?: string) => {
    const url = materialkey
        ? `${MASTER_DATA_API_ENDPOINTS.GET_BOM_MASTER_DATA}?materialkey=${encodeURIComponent(materialkey)}`
        : MASTER_DATA_API_ENDPOINTS.GET_BOM_MASTER_DATA
    return await api.get(url)
}

export const getRmSafetyStockTableData = async () => {
    return await api.get(MASTER_DATA_API_ENDPOINTS.GET_RM_SAFETY_STOCK_DATA)
}

export const getFgSafetyStockTableData = async () => {
    return await api.get(MASTER_DATA_API_ENDPOINTS.GET_FG_SAFETY_STOCK_DATA)
}

export const getLineCapacityTableData = async () => {
    return await api.get(MASTER_DATA_API_ENDPOINTS.GET_LINE_CAPACITY_DATA)
}

export const getHolidayListTableData = async () => {
    return await api.get(MASTER_DATA_API_ENDPOINTS.GET_HOLIDAY_LIST_DATA)
}
