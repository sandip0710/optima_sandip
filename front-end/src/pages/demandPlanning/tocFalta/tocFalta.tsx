import { VikiTable } from "@components/Table/Table";
import { faltaSalesReportColumns } from "Config/columns.config";
import { useEffect } from "react";
import { useTocChennaiData, useTocFaltaData, useTocStoreActions } from "store/demandPlanning/toc.store";
import { getStockColor } from "util/helper/color.helper";





const TocFalta = () => {

    const { getTocDataForChennai, getTocDataForFalta } = useTocStoreActions()
    const tocFalta = useTocFaltaData()



    useEffect(() => {
        getTocDataForChennai()
        getTocDataForFalta()

    }, [])

    return (
        <div className="p-4">
            <VikiTable title="TOC for Falta Plant" columns={faltaSalesReportColumns} data={tocFalta} pageSize={10} />
        </div>
    )
}


export default TocFalta;
