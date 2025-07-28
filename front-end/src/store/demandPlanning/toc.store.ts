



import { getOpenSalesOrdersTableData, getSalesAndOperationPlanningTableData, getTocChennaiData, getTocFaltaData } from "Service/api/demandPlanning.service";
import { getBomMasterTableData } from "Service/api/masterData.service";
import { handleRequest } from "util/helper/store.helper";
import { create } from "zustand";


interface ITocStore {
    tocFalta: any,
    tocChennai: any,
    actions: {
        getTocDataForFalta: () => Promise<any>,
        getTocDataForChennai: () => Promise<any>
    };
};



const useTocStore = create<ITocStore>((set) => ({

    tocFalta: null, 
    tocChennai: null,
    actions: {

        getTocDataForFalta: async () => {
            return await handleRequest(set, async () => {
                const response = await getTocFaltaData()
                set({ tocFalta: response })
                return response
            }, '')
        },

        getTocDataForChennai: async () => {
            return await handleRequest(set, async () => {
                const response = await getTocChennaiData()
                set({ tocChennai: response })
                return response
            }, '')
        }
    }
}));

export const useTocStoreActions = () => useTocStore((state) => state.actions);
export const useTocFaltaData = () => useTocStore((state) => state.tocFalta);
export const useTocChennaiData = () => useTocStore((state) => state.tocChennai);


