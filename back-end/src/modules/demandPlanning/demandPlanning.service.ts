import { manualSalesOrdersFromSAP } from "src/util/extended/sap/demandPlannnig/sap.manualSalesOrders";
import { openPurchaseOrdersFromSAP } from "src/util/extended/sap/demandPlannnig/sap.openPurchaseOrders";
import { openSalesOrdersFromSAP } from "src/util/extended/sap/demandPlannnig/sap.openSalesOrders";
import { salesAndOperationPlanningReportsFromSAP } from "src/util/extended/sap/demandPlannnig/sap.salesAndOPlanningReport";
import { tocChennaiDataFromSAP, tocFaltaDataFromSAP } from "src/util/extended/sap/demandPlannnig/sap.toc";



export class DemandPlanningService {

    constructor() { }


    async getOpenSalesOrders() {
        const sapData = await openSalesOrdersFromSAP()
        return sapData
    }

    async getManualSalesOrders() {
        const sapDataForManualSalesOrders = await manualSalesOrdersFromSAP()
        return sapDataForManualSalesOrders
    }

    async getOpenPurchaseOrders() {
        const sapDataForPurchaseORders = await openPurchaseOrdersFromSAP()
        return sapDataForPurchaseORders
    }
    async getSalesAndOperationPlanningReports(){
        const sapDataForSAndOPlnningReports = await salesAndOperationPlanningReportsFromSAP()
        return sapDataForSAndOPlnningReports
    }
    async createSalesOrder(data){
        console.log(data,'this is the sales order data to create')
    }
    async getTocFaltaData(){
        const sapDataforTocFalta = await tocFaltaDataFromSAP()
        return sapDataforTocFalta
    }
        async getTocChennaiData(){
        const sapDataforTocChennai = await tocChennaiDataFromSAP()
        return sapDataforTocChennai
    }
}
