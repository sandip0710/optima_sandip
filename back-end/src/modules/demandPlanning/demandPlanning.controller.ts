import { Body, Controller, Get, Post } from "@nestjs/common";
import { DemandPlanningService } from "./demandPlanning.service";
import { Public } from "metadata.decorator";
import { CreateSalesOrderDto } from "./dto/createSalesOrder.dto";

@Public()
@Controller('/demand-planning')
export class DemandPlanningController {

  constructor(private readonly demandPlanningService: DemandPlanningService) { }


  @Get('/open-sales-orders')
  async getOpenSalesOrders() {
    return await this.demandPlanningService.getOpenSalesOrders();
  }

  @Get('/manual-sales-orders')
  async getManualSalesOrders() {
    return await this.demandPlanningService.getManualSalesOrders();
  }
  @Get('/open-purchase-orders')
  async getOpenPurchaseOrders() {
    return await this.demandPlanningService.getOpenPurchaseOrders()
  }
  @Get('/sales-and-operation-planning-reports')
  async getSalesAndOperationPlanningReports() {
    return await this.demandPlanningService.getSalesAndOperationPlanningReports()
  }

  @Post('/create-sales-order')
  async createSalesOrder(@Body() data: CreateSalesOrderDto) {
    return await this.demandPlanningService.createSalesOrder(data)
  }
  @Get('/toc-falta-data')
  async getTocFaltaData(){
    return await this.demandPlanningService.getTocFaltaData()
  }
    @Get('/toc-chennai-data')
  async getTocChennaiData(){
    return await this.demandPlanningService.getTocChennaiData()
  }

}
