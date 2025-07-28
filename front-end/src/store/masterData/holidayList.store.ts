import { getHolidayListTableData } from "Service/api/masterData.service";
import { handleRequest } from "util/helper/store.helper";
import { create } from "zustand";


interface HolidayListStore {
    holidayListData: any,
    actions: {
        getHolidayListData : () => Promise<any>
    };
};



const useHolidayListStore = create<HolidayListStore>((set) => ({

    holidayListData: null, // for storing the bomMaster table data after fetching from api from backend

    actions: {

        getHolidayListData : async () => {
            return await handleRequest(set, async () => {
                const response = await getHolidayListTableData()
                set({ holidayListData: response })
                
            }, '')
        }
    }
}));

export const useHolidayListActions = () => useHolidayListStore((state) => state.actions);
export const useHolidayListData = () => useHolidayListStore((state) => state.holidayListData);