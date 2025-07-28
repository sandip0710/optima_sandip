import { VikiTable } from "@components/Table/Table";
import { salesAndPlanningReportColumns } from "Config/columns.config";
import { useEffect } from "react";
import { useSalesAndOperationPlanningData, useSalesAndOperationPlanningStoreActions } from "store/demandPlanning/salesAndPlanning.store";



const SalesAndPlanningReport = () => {
    const sAndOReportsData = useSalesAndOperationPlanningData()
    const { getSalesAndOperationPlanningData } = useSalesAndOperationPlanningStoreActions()


    
    useEffect(() => {
        getSalesAndOperationPlanningData()
    }, [])

    return (
        <div className="p-4">
            <VikiTable title="Sales and Operation Planning" columns={salesAndPlanningReportColumns} data={sAndOReportsData} pageSize={10} />
        </div>
    )
}

export default SalesAndPlanningReport;