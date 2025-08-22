import { getRawMaterialRequirements } from "Service/api/demandPlanning.service";
import { handleRequest } from "util/helper/store.helper";
import { create } from "zustand";

interface IRawMaterialRequirementStore {
    rawMaterialRequirements: any,
    actions: {
        getRawMaterialRequirements: () => Promise<any>
    };
};

const useRawMaterialRequirementStore = create<IRawMaterialRequirementStore>((set) => ({

    rawMaterialRequirements: null, // for storing the raw material requirement table data after fetching from backend

    actions: {

        getRawMaterialRequirements: async () => {
            return await handleRequest(set, async () => {
                const response = await getRawMaterialRequirements();
                set({ rawMaterialRequirements: response });
                return response;
            }, '')
        }
    }
}));

export const useRawMaterialRequirementStoreActions = () => 
    useRawMaterialRequirementStore((state) => state.actions);

export const useRawMaterialRequirementData = () => 
    useRawMaterialRequirementStore((state) => state.rawMaterialRequirements);
