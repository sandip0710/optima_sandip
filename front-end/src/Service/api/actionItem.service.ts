import { ACTION_ITEM_API_ENDPOINTS } from "Config/api.config"
import { api } from "Service/api.service"



export const getFinanceTeamDataTableData =async()=>{
    return await api.get(ACTION_ITEM_API_ENDPOINTS.GET_FINANCE_TEAM_DATA)
}

export const getScmTeamDataTableData =async()=>{
    return await api.get(ACTION_ITEM_API_ENDPOINTS.GET_SCM_TEAM_DATA)
}
export const getPpcTeamTableData = async()=>{
    return await api.get(ACTION_ITEM_API_ENDPOINTS.GET_PPC_TEAM_DATA)
}