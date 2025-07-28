

import { Module } from '@nestjs/common';
import { ActionItemController } from './actionItem.controller';
import { ActionItemService } from './actionItem.servcie';


@Module({
  controllers: [ActionItemController],
  providers: [ActionItemService],
})
export class ActionItemModule {}