import { getOpenSalesOrdersTableData } from "Service/api/demandPlanning.service";
import { getBomMasterTableData } from "Service/api/masterData.service";
import { handleRequest } from "util/helper/store.helper";
import { create } from "zustand";


interface IOpenSalesOrderStore {
    openSalesOrders: any,
    actions: {
        getOpenSalesOrders: () => Promise<any>
    };
};



const useOpenSalesOrderStore = create<IOpenSalesOrderStore>((set) => ({

    openSalesOrders: null, // for storing the bomMaster table data after fetching from api from backend

    actions: {

        getOpenSalesOrders: async () => {
            return await handleRequest(set, async () => {
                const response = await getOpenSalesOrdersTableData()
                set({openSalesOrders:response})
                return response
            }, '')
        }
    }
}));

export const useOpenSalesOrderStoreActions = () => useOpenSalesOrderStore((state) => state.actions);
export const useOpenSalesOrderData = () => useOpenSalesOrderStore((state) => state.openSalesOrders);

