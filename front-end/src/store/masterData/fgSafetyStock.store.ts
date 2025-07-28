import { getFgSafetyStockTableData } from "Service/api/masterData.service";
import { handleRequest } from "util/helper/store.helper";
import { create } from "zustand";


interface FgSafetyStockStore {
    fgSafetyStockData: any,
    actions: {
        getFgSafetyStockData : () => Promise<any>
    };
};



const useFgSafetyStockStore = create<FgSafetyStockStore>((set) => ({

    fgSafetyStockData: null, // for storing the bomMaster table data after fetching from api from backend

    actions: {

        getFgSafetyStockData : async () => {
            return await handleRequest(set, async () => {
                const response = await getFgSafetyStockTableData()
                set({ fgSafetyStockData: response })
                
            }, '')
        }
    }
}));

export const useFgSafetyStockActions = () => useFgSafetyStockStore((state) => state.actions);
export const useFgSafetyStockData = () => useFgSafetyStockStore((state) => state.fgSafetyStockData);