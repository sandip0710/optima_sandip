import { useEffect } from "react";
import { VikiTable } from "@components/Table/Table";
import { useRawMaterialRequirementData, useRawMaterialRequirementStoreActions } from "store/demandPlanning/rawMaterialRequirement.store";

const RawMaterialRequirement = () => {

    const rawMaterialRequirements = useRawMaterialRequirementData();
    const { getRawMaterialRequirements } = useRawMaterialRequirementStoreActions();

    const columns = [
        { key: 'Plant', label: 'Plant', sortable: true },
        { key: 'Category', label: 'Category', sortable: true },
        { key: 'MaterialCode', label: 'Material Code', sortable: true },
        { key: 'Material', label: 'Material', sortable: true },
        { key: 'Required_Qty', label: 'Required Qty', sortable: true },
        { key: 'UOM', label: 'UOM', sortable: true },
    ];

    useEffect(() => {
        getRawMaterialRequirements();
        console.log(rawMaterialRequirements);
    }, []);

    return (
        <div className="p-6">
            <VikiTable
                title="Raw Material Requirement"
                columns={columns}
                data={rawMaterialRequirements || []}
                pageSize={10}
            />
        </div>
    );
};

export default RawMaterialRequirement;
