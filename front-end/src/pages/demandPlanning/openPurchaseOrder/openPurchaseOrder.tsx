import { VikiTable } from "@components/Table/Table";
import { openPurchaseOrderColumns } from "Config/columns.config";
import { useEffect } from "react";
import { useOpenPurchaseOrderData, useOpenPurchaseOrderStoreActions } from "store/demandPlanning/openPurchaseOrder.store";
import { useOpenSalesOrderData, useOpenSalesOrderStoreActions } from "store/demandPlanning/openSalesOrder.store";




const OpenPurchaseOrder = () => {

    const openPurchaseOrders = useOpenPurchaseOrderData()
    const { getOpenPurchaseOrders } = useOpenPurchaseOrderStoreActions()



    useEffect(() => {
        getOpenPurchaseOrders()
    })

    return (

        <div className="">
            <VikiTable title="Open Purchase Orders" columns={openPurchaseOrderColumns} data={openPurchaseOrders} pageSize={10} />
        </div>
    )
}

export default OpenPurchaseOrder;