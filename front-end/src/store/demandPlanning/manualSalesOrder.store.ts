import { SalesOrderFormType } from "pages/demandPlanning/manualSalesOrder/manualSalesOrder";
import { createNewSalesOrder, getManualSalesOrdersTableData, getOpenSalesOrdersTableData } from "Service/api/demandPlanning.service";
import { getBomMasterTableData } from "Service/api/masterData.service";
import { handleRequest } from "util/helper/store.helper";
import { create } from "zustand";


interface ManualSalesOrderStore {
    manualSalesOrders: any,
    actions: {
        getManualSalesOrders: () => Promise<any>,
        createSalesOrder: (data:SalesOrderFormType) => Promise<any>
    };
};



const useManualSalesOrderStore = create<ManualSalesOrderStore>((set) => ({

    manualSalesOrders: null, // for storing the bomMaster table data after fetching from api from backend

    actions: {

        getManualSalesOrders: async () => {
            return await handleRequest(set, async () => {
                const response = await getManualSalesOrdersTableData()
                set({ manualSalesOrders: response })
                return response
            }, '')
        },
        createSalesOrder: async (data:SalesOrderFormType) => {
            return await handleRequest(set, async () => {
                const response = await createNewSalesOrder(data)
                return response
            }, '')
        }
    }
}));

export const useManualSalesOrderStoreActions = () => useManualSalesOrderStore((state) => state.actions);
export const useManualSalesOrderData = () => useManualSalesOrderStore((state) => state.manualSalesOrders);

