import { VikiTable } from "@components/Table/Table";
import { scmTeamColumns } from "Config/columns.config";
import { useEffect } from "react";
import { useScmTeamData, useScmTeamDataActions } from "store/actionItem/scmTeam.store";




const ScmTeam = () => {
    const { getScmTeamData } = useScmTeamDataActions()
    const scmTeamData = useScmTeamData()
    useEffect(() => {
        getScmTeamData()
    })
    return (
        <div className="p-4">
            <VikiTable title="Pending for Procurement" columns={scmTeamColumns} data={scmTeamData} pageSize={6} />
        </div>
    )
}

export default ScmTeam;