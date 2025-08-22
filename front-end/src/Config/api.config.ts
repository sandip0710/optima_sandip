
const AUTH_BASE_URL = '/auth'
const MASTER_DATA_BASE_URL = '/master-data'
const DEMAND_PLANNING_BASE_URL = '/demand-planning'
const ACTION_ITEM_BASE_URL = '/action-item'
const CONFIGURATION_BASE_URL = '/configuration'


export const AUTH_API_ENDPOINTS = {

    GET_OTP: `${AUTH_BASE_URL}/otp`,
    VERIFY_OTP: `${AUTH_BASE_URL}/login/otp`

}

export const MASTER_DATA_API_ENDPOINTS = {
    GET_BOM_MASTER_DATA : `${MASTER_DATA_BASE_URL}/bom-master-data`,
    GET_RM_SAFETY_STOCK_DATA : `${MASTER_DATA_BASE_URL}/rm-safety-stock-data`,
    GET_FG_SAFETY_STOCK_DATA : `${MASTER_DATA_BASE_URL}/fg-safety-stock-data`,
    GET_LINE_CAPACITY_DATA : `${MASTER_DATA_BASE_URL}/line-capacity-data`,
    GET_HOLIDAY_LIST_DATA : `${MASTER_DATA_BASE_URL}/holiday-list-data`,
    
}

export const DEMAND_PLANNING_API_ENDPOINTS = {
    GET_OPEN_SALES_ORDERS: `${DEMAND_PLANNING_BASE_URL}/open-sales-orders`,
    GET_MANUAL_SALES_ORDERS: `${DEMAND_PLANNING_BASE_URL}/manual-sales-orders`,
    GET_OPEN_PURCHASE_ORDERS: `${DEMAND_PLANNING_BASE_URL}/open-purchase-orders`,
    GET_SALES_AND_OPERATION_PLANNING_REPORTS: `${DEMAND_PLANNING_BASE_URL}/sales-and-operation-planning-reports`,
    CREATE_SALES_ORDER: `${DEMAND_PLANNING_BASE_URL}/create-sales-order`,
    GET_TOC_FALTA_DATA: `${DEMAND_PLANNING_BASE_URL}/toc-falta-data`,
    GET_TOC_CHENNAI_DATA: `${DEMAND_PLANNING_BASE_URL}/toc-chennai-data`,
    GET_GIT_DETAILS: `${DEMAND_PLANNING_BASE_URL}/git-details`,
    GET_RAW_MATERIAL_REQUIREMENTS: `${DEMAND_PLANNING_BASE_URL}/raw-material-requirements`

}

export const ACTION_ITEM_API_ENDPOINTS = {
    GET_FINANCE_TEAM_DATA: `${ACTION_ITEM_BASE_URL}/finance-team-data`,
    GET_SCM_TEAM_DATA: `${ACTION_ITEM_BASE_URL}/scm-team-data`,
    GET_PPC_TEAM_DATA: `${ACTION_ITEM_BASE_URL}/ppc-team-data`
}
export const CONFIGURATION_API_ENDPOINTS = {
    CREATE_NEW_RAW_MATERIAL: `${CONFIGURATION_BASE_URL}/create-new-raw-material`,
    GET_RAW_MATERIALS: `${CONFIGURATION_BASE_URL}/get-raw-materials`,
    UPDATE_RAW_MATERIAL:`${CONFIGURATION_BASE_URL}/update-raw-material`,
    CREATE_NEW_PRODUCT: `${CONFIGURATION_BASE_URL}/create-new-product`,
    GET_PRODUCTS: `${CONFIGURATION_BASE_URL}/get-products`,
    UPDATE_PRODUCT:`${CONFIGURATION_BASE_URL}/update-product`,
    CREATE_NEW_PLANT: `${CONFIGURATION_BASE_URL}/create-new-plant`,
    GET_PLANTS: `${CONFIGURATION_BASE_URL}/get-plants`,
    CREATE_NEW_LINE:`${CONFIGURATION_BASE_URL}/create-line`,
    UPDATE_PLANT:`${CONFIGURATION_BASE_URL}/update-plant`,
    CREATE_NEW_PARAMETER:`${CONFIGURATION_BASE_URL}/create-parameter`,
    CREATE_NEW_UNIT:`${CONFIGURATION_BASE_URL}/create-parameter-unit`,
    GET_ALL_PARAMETERS:`${CONFIGURATION_BASE_URL}/get-parameters`,
    UPDATE_LINE:`${CONFIGURATION_BASE_URL}/update-line`,
    UPDATE_LINE_STATUS:`${CONFIGURATION_BASE_URL}/update-line-status`,
    CHANGE_ACTIVE_UNIT:`${CONFIGURATION_BASE_URL}/change-active-unit`
}   