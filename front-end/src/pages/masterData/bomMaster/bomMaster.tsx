import { useEffect, useMemo, useState } from "react";
import { useBomMasterData, useBomMasterActions } from "store/masterData/bomMaster.store";
import { VikiTable } from "@components/Table/Table";
import { bomMasterColumns } from "Config/column/masterdata.column.config";


const BomMaster = () => {

    const bomMasterData = useBomMasterData();
    const { getBomMasterData } = useBomMasterActions();
    const materialOptions: string[] = [
        "PV MODULE PARADEA VSMDH.78.585.05-30M (200701585850)",
        "PV MODULE PARADEA VSMDH.78.590.05-30M (200701585900)",
        "PV MODULE HYPERSOL VSMDH.72.580.05-30M (200801515800)",
        "PV MODULE HYPERSOL VSMDH.72.585.05-30M (200801515850)",
        "PV MODULE HYPERSOL VSMDH.72.590.05-30M (200801515900)",
    
        "PV MODULE HYPERSOL VSMDH.72.585.05-30M (200801805850)",
        "PV MODULE HYPERSOL VSMDH.72.590.05-30M (200801805900)",
        "PV MODULE D HYPERSOL VSMDH.72.580.05-30M (200801815800)",
        "PV MODULE D HYPERSOL VSMDH.72.585.05-30M (200801815850)",
        "PV MODULE D HYPERSOL VSMDH.72.590.05-30M (200801815900)",
        "PV MODULE D HYPERSOL VSMDH.72.595.05-30M (200801815950)",
    ];
    const [materialKey, setMaterialKey] = useState(materialOptions[0]);
    const filteredBomColumns = useMemo(() => bomMasterColumns.filter((c:any) => c.key !== 'material_key'), []);

    useEffect(() => {
        getBomMasterData(materialKey);
    }, []);

    return (
        <div className="p-6">
                <div className="flex items-center gap-2 mb-4">
                    <select
                        value={materialKey}
                        onChange={(e) => { const v = e.target.value; setMaterialKey(v); }}
                        className="block w-full max-w-xl px-3 py-2 border border-gray-300 rounded-md bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                    >
                        {materialOptions.map((opt) => (
                            <option key={opt} value={opt}>{opt}</option>
                        ))}
                    </select>
                    <button
                        onClick={() => getBomMasterData(materialKey)}
                        className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
                    >
                        Search
                    </button>
                </div>
                <VikiTable
                    title=" BOM Material Master"
                    columns={filteredBomColumns}
                    data={bomMasterData}
                />
        </div>
    );
};

export default BomMaster;


