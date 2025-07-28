

import { getFinanceTeamDataTableData } from "Service/api/actionItem.service";
import { getManualSalesOrdersTableData, getOpenSalesOrdersTableData } from "Service/api/demandPlanning.service";
import { getBomMasterTableData } from "Service/api/masterData.service";
import { handleRequest } from "util/helper/store.helper";
import { create } from "zustand";


interface FinanceTeamDataStore {
    financeTeamData: any,
    actions: {
        getFinanceTeamData: () => Promise<any>
    };
};



const useFinanceTeamDataStore = create<FinanceTeamDataStore>((set) => ({

    financeTeamData: null, // for storing the bomMaster table data after fetching from api from backend
    actions: {
        getFinanceTeamData: async () => {
            return await handleRequest(set, async () => {
                const response = await getFinanceTeamDataTableData()
                set({ financeTeamData: response })
                return response
            }, '')
        }
    }
}));

export const useFinanceTeamDataStoreActions = () => useFinanceTeamDataStore((state) => state.actions);
export const useFinanceTeamDataData = () => useFinanceTeamDataStore((state) => state.financeTeamData);

