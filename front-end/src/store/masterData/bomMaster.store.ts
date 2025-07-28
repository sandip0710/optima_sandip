import { getBomMasterTableData } from "Service/api/masterData.service";
import { handleRequest } from "util/helper/store.helper";
import { create } from "zustand";


interface IBomMasterStore {
    bomMasterData: any,
    actions: {
        getBomMasterData: () => Promise<any>
    };
};



const useBomMasterStore = create<IBomMasterStore>((set) => ({

    bomMasterData: null, // for storing the bomMaster table data after fetching from api from backend

    actions: {

        getBomMasterData: async () => {
            return await handleRequest(set, async () => {
                const response = await getBomMasterTableData()
                set({ bomMasterData: response })
                
            }, '')
        }
    }
}));

export const useBomMasterActions = () => useBomMasterStore((state) => state.actions);
export const useBomMasterData = () => useBomMasterStore((state) => state.bomMasterData);

