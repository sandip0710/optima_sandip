import { getRmSafetyStockTableData } from "Service/api/masterData.service";
import { handleRequest } from "util/helper/store.helper";
import { create } from "zustand";


interface RmSafetyStockStore {
    rmSafetyStockData: any,
    actions: {
        getRmSafetyStockData : () => Promise<any>
    };
};



const useRmSafetyStockStore = create<RmSafetyStockStore>((set) => ({

    rmSafetyStockData: null, // for storing the bomMaster table data after fetching from api from backend

    actions: {

        getRmSafetyStockData : async () => {
            return await handleRequest(set, async () => {
                const response = await getRmSafetyStockTableData()
                set({ rmSafetyStockData: response })
            }, '')
        }
    }
}));

export const useRmSafetyStockActions = () => useRmSafetyStockStore((state) => state.actions);
export const useRmSafetyStockData = () => useRmSafetyStockStore((state) => state.rmSafetyStockData);