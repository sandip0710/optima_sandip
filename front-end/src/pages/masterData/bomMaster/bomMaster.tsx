import { useEffect } from "react";
import { useBomMasterData, useBomMasterActions } from "store/masterData/bomMaster.store";
import { VikiTable } from "@components/Table/Table";
import { bomMasterColumns } from "Config/column/masterdata.column.config";


const BomMaster = () => {

    const bomMasterData = useBomMasterData();
    const { getBomMasterData } = useBomMasterActions();

    useEffect(() => {
        getBomMasterData();
    }, []);

    return (
        <div className="p-6">
                <VikiTable
                    title=" BOM Material Master"
                    columns={bomMasterColumns}
                    data={bomMasterData}
                />
        </div>
    );
};

export default BomMaster;


