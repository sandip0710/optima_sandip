





import { VikiTable } from "@components/Table/Table";
import { ppcTeamColumns } from "Config/columns.config";
import { useEffect } from "react";
import { usePpcTeamData, useScmTeamData, useScmTeamDataActions } from "store/actionItem/scmTeam.store";




const PpcTeam = () => {

    const { getPpcTeamData } = useScmTeamDataActions()
    const ppcTeamData = usePpcTeamData()
    useEffect(() => {
        getPpcTeamData()
    })

    return (
        <div className="p-4">
            <VikiTable title="Pending for PR" columns={ppcTeamColumns} data={ppcTeamData} pageSize={6} />
        </div>
    )
}

export default PpcTeam;