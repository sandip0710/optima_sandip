import { getOpenSalesOrdersTableData, getSalesAndOperationPlanningTableData } from "Service/api/demandPlanning.service";
import { getBomMasterTableData } from "Service/api/masterData.service";
import { handleRequest } from "util/helper/store.helper";
import { create } from "zustand";


interface ISalesAndOperationPlanningStore {
    SalesAndOperationPlanningData: any,
    actions: {
        getSalesAndOperationPlanningData: () => Promise<any>
    };
};



const useSalesAndOperationPlanningStore = create<ISalesAndOperationPlanningStore>((set) => ({

    SalesAndOperationPlanningData: null, // for storing the bomMaster table data after fetching from api from backend

    actions: {

        getSalesAndOperationPlanningData: async () => {
            return await handleRequest(set, async () => {
                const response = await getSalesAndOperationPlanningTableData()
                set({SalesAndOperationPlanningData:response})
                return response
            }, '')
        }
    }
}));

export const useSalesAndOperationPlanningStoreActions = () => useSalesAndOperationPlanningStore((state) => state.actions);
export const useSalesAndOperationPlanningData = () => useSalesAndOperationPlanningStore((state) => state.SalesAndOperationPlanningData);

