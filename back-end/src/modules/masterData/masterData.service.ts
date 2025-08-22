import { bomMasterDataFromSAP } from "src/util/extended/sap/masterData/sap.bomMaster";
import { fgSafetyStockDataFromSAP } from "src/util/extended/sap/masterData/sap.fgSafetyStock";
import { holidayListDataFromSAP } from "src/util/extended/sap/masterData/sap.holidayList";
import { lineCapacityDataFromSAP } from "src/util/extended/sap/masterData/sap.lineCapacity";
import { rmSafetyStockDataFromSAP } from "src/util/extended/sap/masterData/sap.rmSafetyStock";




export class MasterDataService {
    constructor() { }

    async getBomMasterData(materialkey?: string) {
        const bomData = await bomMasterDataFromSAP(materialkey)
        return bomData
    }

    async getRmSafetyStockData() {
        const rmData = await rmSafetyStockDataFromSAP()
        return rmData
    }

    async getFgSafetyStockData() {
        const fgData = await fgSafetyStockDataFromSAP()
        return fgData
    }

    async getLineCapacityData() {
        const lcData = await lineCapacityDataFromSAP()
        return lcData
    }

    async getHolidayListData() {
        const hlData = await holidayListDataFromSAP()
        return hlData
    }

}
