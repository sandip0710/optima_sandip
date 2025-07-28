



import { getFinanceTeamDataTableData, getPpcTeamTableData, getScmTeamDataTableData } from "Service/api/actionItem.service";
import { getManualSalesOrdersTableData, getOpenSalesOrdersTableData } from "Service/api/demandPlanning.service";
import { getBomMasterTableData } from "Service/api/masterData.service";
import { handleRequest } from "util/helper/store.helper";
import { create } from "zustand";


interface SCMTeamDataStore {
    scmTeamData: any,
    ppcTeamData: any,
    actions: {
        getScmTeamData: () => Promise<any>,
        getPpcTeamData: () => Promise<any>
    };
};



const useScmTeamDataStore = create<SCMTeamDataStore>((set) => ({
    ppcTeamData:null,
    scmTeamData: null, // for storing the bomMaster table data after fetching from api from backend
    actions: {
        getScmTeamData: async () => {
            return await handleRequest(set, async () => {
                const response = await getScmTeamDataTableData()
                set({ scmTeamData: response })
                return response
            }, '')
        },
        getPpcTeamData: async () => {
            return await handleRequest(set, async () => {
                const response = await getPpcTeamTableData()
                set({ ppcTeamData: response })
                return response
            }, '')
        }
    }
}));

export const useScmTeamDataActions = () => useScmTeamDataStore((state) => state.actions);
export const useScmTeamData = () => useScmTeamDataStore((state) => state.scmTeamData);
export const usePpcTeamData = () => useScmTeamDataStore((state) => state.ppcTeamData);



