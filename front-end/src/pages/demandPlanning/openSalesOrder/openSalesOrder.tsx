import { useEffect } from "react";
import { useOpenSalesOrderData, useOpenSalesOrderStoreActions } from "store/demandPlanning/openSalesOrder.store";
import { VikiTable } from "@components/Table/Table";
import { Versions } from "Config/enum/versions.enum";



const OpenSalesOrder = () => {

    const openSalesOrders = useOpenSalesOrderData()
    const { getOpenSalesOrders } = useOpenSalesOrderStoreActions()

    const columns = [
        { key: 'ID', label: 'ID', sortable: true },
        { key: 'Quotation', label: 'Quotation', sortable: true },
        { key: 'MaterialCode', label: 'Material Code', sortable: true },
        {
            key: 'BOMVersion',
            label: 'BOM Version',
            render: (value, row, rowIndex) => {
                return (
                    <select
                        value={value || ''}
                        onChange={(e) => {
                            // Call a function to update the state data for the selected row
                            // e.g. updateVersion(rowIndex, e.target.value)
                        }}
                        className="border rounded px-2 py-1"
                    >
                        <option value="">Select Version</option>
                        {Object.values(Versions).map((ver) => (
                            <option key={ver} value={ver}>
                                {ver}
                            </option>
                        ))}
                    </select>
                );
            },
            sortable: true,
        },

        { key: 'Material', label: 'Material', sortable: true },
        { key: 'RStatus', label: 'R Status', sortable: true },
        { key: 'CRDD', label: 'CRDD', sortable: true },
        { key: 'Plant', label: 'Plant', sortable: true },
        { key: 'Customer', label: 'Customer', sortable: true },
        { key: 'Geography', label: 'Geography', sortable: true },
        { key: 'Order', label: 'Order (Pallets)', sortable: true },
        { key: 'Delivered', label: 'Delivered', sortable: true },
        { key: 'Pending', label: 'Pending', sortable: true },
        { key: 'Stock', label: 'Stock', sortable: true },
        { key: 'OpenPrdOrder', label: 'Open Prd Order', sortable: true },
        { key: 'Required', label: 'Required', sortable: true }
    ];

    useEffect(() => {
        getOpenSalesOrders()
        console.log(openSalesOrders)
    }, [])

    return (
        <div className="p-6">
            <VikiTable title="Open Sales Orders" columns={columns} data={openSalesOrders} pageSize={10} />
        </div>
    )
}

export default OpenSalesOrder;