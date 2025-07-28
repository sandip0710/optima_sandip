import { getLineCapacityTableData } from "Service/api/masterData.service";
import { handleRequest } from "util/helper/store.helper";
import { create } from "zustand";


interface LineCapacityStore {
    lineCapacityData: any,
    actions: {
        getLineCapacityData : () => Promise<any>
    };
};



const useLineCapacityStore = create<LineCapacityStore>((set) => ({

    lineCapacityData: null, // for storing the bomMaster table data after fetching from api from backend

    actions: {

        getLineCapacityData : async () => {
            return await handleRequest(set, async () => {
                const response = await getLineCapacityTableData()
                set({ lineCapacityData: response })
                
            }, '')
        }
    }
}));

export const useLineCapacityActions = () => useLineCapacityStore((state) => state.actions);
export const useLineCapacityData = () => useLineCapacityStore((state) => state.lineCapacityData);