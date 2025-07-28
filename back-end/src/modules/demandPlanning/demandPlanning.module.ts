

import { Module } from '@nestjs/common';
import { DemandPlanningController } from './demandPlanning.controller';
import { DemandPlanningService } from './demandPlanning.service';

@Module({
  controllers: [DemandPlanningController],
  providers: [DemandPlanningService],
})
export class DemandPlanningModule {}