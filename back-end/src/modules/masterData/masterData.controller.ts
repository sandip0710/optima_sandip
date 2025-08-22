import { Controller, Get, Query } from "@nestjs/common";
import { MasterDataService } from "./masterData.service";
import { Public } from "metadata.decorator";


@Public()
@Controller('/master-data')
export class MasterDataController {
    constructor(private readonly masterDataService: MasterDataService) { }

    
    @Get('/bom-master-data')
    async getBomMasterData(@Query('materialkey') materialkey?: string) {
    console.log('I am getting the requste')
        return await this.masterDataService.getBomMasterData(materialkey)
        
    }

    @Get('/rm-safety-stock-data')
    async getRmSafetyStockData() {
    console.log('I am getting the requste')
        return await this.masterDataService.getRmSafetyStockData()
        
    }

    @Get('/fg-safety-stock-data')
    async getFgSafetyStockData() {
    console.log('I am getting the requste')
        return await this.masterDataService.getFgSafetyStockData()
        
    }

    @Get('/line-capacity-data')
    async getLineCapacityData() {
    console.log('I am getting the requste')
        return await this.masterDataService.getLineCapacityData()
        
    }

    @Get('/holiday-list-data')
    async getHolidayListData() {
    console.log('I am getting the requste')
        return await this.masterDataService.getHolidayListData()
        
    }

}
