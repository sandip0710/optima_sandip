import { VikiTable } from "@components/Table/Table";
import { financeTeamColumns } from "Config/columns.config";
import { useEffect } from "react";
import { useFinanceTeamDataData, useFinanceTeamDataStoreActions } from "store/actionItem/financeTeam.store";



const FinanaceTeam = () => {

    const { getFinanceTeamData } = useFinanceTeamDataStoreActions()
    const financeTeamData = useFinanceTeamDataData()
 
    useEffect(() => {

        getFinanceTeamData()

    }, [])


    return (
        <div className="p-4">
             <VikiTable title="Pending for LC Opening" columns={financeTeamColumns} data={financeTeamData} pageSize={6}/>
        </div>
    )
}

export default FinanaceTeam;