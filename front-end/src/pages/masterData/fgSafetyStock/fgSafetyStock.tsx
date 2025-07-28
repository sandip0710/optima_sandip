import { useEffect } from "react";
import { useFgSafetyStockData, useFgSafetyStockActions } from "store/masterData/fgSafetyStock.store";
import { VikiTable } from "@components/Table/Table";
import { fgSafetyStockColumns } from "Config/column/masterdata.column.config";


const FgSafetyStock = () => {
  const fgSafetyStockData = useFgSafetyStockData();
  const { getFgSafetyStockData } = useFgSafetyStockActions();

  useEffect(() => {
    getFgSafetyStockData();
  }, []);

  return (
    <div className="p-6">
        <VikiTable
          title="FG Safety Stock"
          columns={fgSafetyStockColumns}
          data={fgSafetyStockData}
          
        />

    </div>
  );
};

export default FgSafetyStock;
