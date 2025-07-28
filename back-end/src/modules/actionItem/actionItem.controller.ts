import { Controller, Get } from "@nestjs/common";
import { ActionItemService } from "./actionItem.servcie";
import { Public } from "metadata.decorator";

@Public()
@Controller('/action-item')
export class ActionItemController {

    constructor(private readonly actionItemService: ActionItemService) { }

    @Get('/finance-team-data')
    async getFinanceTeamData() {
        return await this.actionItemService.getFinanceTeamData();
    }

    @Get('/scm-team-data')
    async getScmTeamData() {
        return await this.actionItemService.getScmTeamData();
    }
    @Get('/ppc-team-data')
    async getPpcTeamData() {
        return await this.actionItemService.getPpcTeamData();
    }


}