import { IsString } from "class-validator";


export class GetBomMasterDataDto {

    @IsString()
    id:string;
}

export class GetRmSafetyStockDataDto {
    @IsString()
    id:string;

}

export class GetFgSafetyStockDataDto {
    @IsString()
    id:string;

}