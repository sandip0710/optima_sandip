import { financeTeamDataFromSAP, ppcTeamDataFromSAP, scmTeamDataFromSAP } from "src/util/extended/sap/actionItem/sap.financeTeam"




export class ActionItemService {

    constructor() { }

    async getFinanceTeamData() {
        const financeTeamData = await financeTeamDataFromSAP()
        return financeTeamData
    }

    async getScmTeamData() {
        const scmDataFromSap = await scmTeamDataFromSAP()
        return scmDataFromSap
    }

    async getPpcTeamData() {
        const ppcTeamData = await ppcTeamDataFromSAP()
        return ppcTeamData
    }

}