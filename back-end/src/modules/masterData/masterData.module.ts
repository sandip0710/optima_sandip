import { Module } from '@nestjs/common';
import { MasterDataService } from './masterData.service';
import { MasterDataController } from './masterData.controller';



@Module({
  controllers: [MasterDataController],
  providers: [MasterDataService],
})


export class MasterDataModule {}