import { useEffect } from "react";
import { useRmSafetyStockData, useRmSafetyStockActions } from "store/masterData/rmSafetyStock.store";
import { VikiTable } from "@components/Table/Table";
import { log } from "console";
import { rmSafetyStockColumns } from "Config/column/masterdata.column.config";




const RmSafetyStock = () => {
  const rmSafetyStockData = useRmSafetyStockData();
  const { getRmSafetyStockData } = useRmSafetyStockActions();
  console.log(rmSafetyStockData);
  useEffect(() => {
    getRmSafetyStockData();
  }, []);

  return (
    <div className="p-6">
        <VikiTable
          title="RM Safety Stock"
          columns={rmSafetyStockColumns}
          data={rmSafetyStockData}
        />
    </div>
  );
};

export default RmSafetyStock;
