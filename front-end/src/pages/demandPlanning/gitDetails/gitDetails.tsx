import { useEffect } from "react";
import { useGitDetailsData, useGitDetailsStoreActions } from "store/demandPlanning/gitDetails.store";
import { VikiTable } from "@components/Table/Table";

const GitDetails = () => {

    const gitDetails = useGitDetailsData();
    const { getGitDetails } = useGitDetailsStoreActions();

    const columns = [
        { key: 'Category', label: 'Category', sortable: true },
        { key: 'Plant', label: 'Plant', sortable: true },
        { key: 'CommodityName', label: 'Commodity Name', sortable: true },
        { key: 'MaterialCode', label: 'Material Code', sortable: true },
        { key: 'MaterialDescription', label: 'Material Description', sortable: true },
        { key: 'GITQty', label: 'GIT Qty', sortable: true },
        { key: 'UOM', label: 'UOM', sortable: true },
        { key: 'PO_Number', label: 'PO Number', sortable: true },
        { key: 'PO_Item', label: 'PO Item', sortable: true },
        { key: 'IBD_Number', label: 'IBD Number', sortable: true },
        { key: 'DispatchDate', label: 'Dispatch Date', sortable: true },
    ];

    useEffect(() => {
        getGitDetails();
        console.log(gitDetails);
    }, []);

    return (
        <div className="p-6">
            <VikiTable 
                title="GIT Details" 
                columns={columns} 
                data={gitDetails || []} 
                pageSize={10} 
            />
        </div>
    );
}

export default GitDetails;

