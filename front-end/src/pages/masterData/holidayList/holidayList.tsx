import { useEffect } from "react";
import { useHolidayListData, useHolidayListActions } from "store/masterData/holidayList.store";
import { VikiTable } from "@components/Table/Table"; 
import { holidayListColumns } from "Config/column/masterdata.column.config";


const HolidayList = () => {
  
  const holidayListData = useHolidayListData();
  const { getHolidayListData } = useHolidayListActions();
  
  useEffect(() => {
    getHolidayListData();
  }, []);

  return (
    <div className="p-6">
      <VikiTable
        title="Plant Holiday List"
        columns={holidayListColumns}
        data={holidayListData}
      />
    </div>
  );
};

export default HolidayList;