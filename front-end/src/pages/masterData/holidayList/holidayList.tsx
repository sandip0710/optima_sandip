import { VikiTable } from "@components/Table/Table"; 
import { holidayListColumns } from "Config/column/masterdata.column.config";


const HolidayList = () => {
  const holidayListData = [
    { plant: 'Chennai', holidayname: 'Pongal', date: '1/14/2025 12:00:00 AM', day: 'Tuesday' },
    { plant: 'Chennai', holidayname: 'Thiruvalluvar Day', date: '1/15/2025 12:00:00 AM', day: 'Friday' },
    { plant: 'Chennai', holidayname: 'Uzhavar Thirunal', date: '1/16/2025 12:00:00 AM', day: 'Thursday' },
    { plant: 'Chennai', holidayname: 'Republic Day', date: '1/26/2025 12:00:00 AM', day: 'Sunday' },
    { plant: 'Chennai', holidayname: "Tami New Year's Day", date: '4/14/2025 12:00:00 AM', day: 'Friday' },
    { plant: 'Chennai', holidayname: 'May Day', date: '5/1/2025 12:00:00 AM', day: 'Monday' },
    { plant: 'Chennai', holidayname: 'Independence Day', date: '8/15/2025 12:00:00 AM', day: 'Tuesday' },
    { plant: 'Chennai', holidayname: 'Vinayaka Chaturthi', date: '8/27/2025 12:00:00 AM', day: 'Wednesday' },
    { plant: 'Chennai', holidayname: 'Ayutha Puja', date: '10/1/2025 12:00:00 AM', day: 'Thursday' },
    { plant: 'Chennai', holidayname: 'Dussehra', date: '10/2/2025 12:00:00 AM', day: 'Monday' },
    { plant: 'Chennai', holidayname: 'Deppavali', date: '10/20/2025 12:00:00 AM', day: 'Monday' },
    { plant: 'Chennai', holidayname: 'Deppavali', date: '10/21/2025 12:00:00 AM', day: 'Thursday' },
    { plant: 'Falta', holidayname: "New Year's Day", date: '1/1/2025 12:00:00 AM', day: 'Wednesday' },
    { plant: 'Falta', holidayname: 'Republic Day', date: '1/26/2025 12:00:00 AM', day: 'Sunday' },
    { plant: 'Falta', holidayname: 'Doljatra', date: '3/14/2025 12:00:00 AM', day: 'Friday' },
    { plant: 'Falta', holidayname: 'May Day', date: '5/1/2025 12:00:00 AM', day: 'Thursday' },
    { plant: 'Falta', holidayname: 'Independence Day', date: '8/15/2025 12:00:00 AM', day: 'Friday' },
    { plant: 'Falta', holidayname: 'Durga Puja Saptami', date: '9/29/2025 12:00:00 AM', day: 'Monday' },
    { plant: 'Falta', holidayname: 'Durga Puja Ashthami', date: '9/30/2025 12:00:00 AM', day: 'Tuesday' },
    { plant: 'Falta', holidayname: 'Durga Puja Nabami', date: '10/1/2025 12:00:00 AM', day: 'Wednesday' },
    { plant: 'Falta', holidayname: 'Gandhi Jayanti/Dussera', date: '10/2/2025 12:00:00 AM', day: 'Thursday' },
    { plant: 'Falta', holidayname: 'Lakshmi Puja', date: '10/6/2025 12:00:00 AM', day: 'Monday' },
    { plant: 'Falta', holidayname: 'Kali Puja/Diwali', date: '10/20/2025 12:00:00 AM', day: 'Monday' },
    { plant: 'Falta', holidayname: 'Bhatridwitiya', date: '10/23/2025 12:00:00 AM', day: 'Thursday' },
  ];

  return (
    <div className="p-6">
      <VikiTable
        title="Plant Holiday List"
        columns={holidayListColumns}
        data={holidayListData}
        pageSize={holidayListData.length}
      />
    </div>
  );
};

export default HolidayList;