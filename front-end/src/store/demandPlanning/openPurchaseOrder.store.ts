import { getOpenPurchaseOrdersTableData, getOpenSalesOrdersTableData } from "Service/api/demandPlanning.service";
import { getBomMasterTableData } from "Service/api/masterData.service";
import { handleRequest } from "util/helper/store.helper";
import { create } from "zustand";


interface IOpenPurchaseOrderStore {
    openPurchaseOrders: any,
    actions: {
        getOpenPurchaseOrders: () => Promise<any>
    };
};



const useOpenPurchaseOrderStore = create<IOpenPurchaseOrderStore>((set) => ({

    openPurchaseOrders: null, // for storing the bomMaster table data after fetching from api from backend

    actions: {

        getOpenPurchaseOrders: async () => {
            return await handleRequest(set, async () => {
                const response = await getOpenPurchaseOrdersTableData()
                set({openPurchaseOrders:response})
                return response
            }, '')
        }
    }
}));

export const useOpenPurchaseOrderStoreActions = () => useOpenPurchaseOrderStore((state) => state.actions);
export const useOpenPurchaseOrderData = () => useOpenPurchaseOrderStore((state) => state.openPurchaseOrders);

