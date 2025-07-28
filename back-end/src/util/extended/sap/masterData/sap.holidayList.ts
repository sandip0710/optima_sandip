//import { API_ROUTES } from "../../api.constant";


export const holidayListDataFromSAP= async () => {
//     const endpoint = API_ROUTES.MASTERDATA.GET_LINE_CAPACITY_DATA
//     const options = {
//         method: "GET"
//     }
//     const response = await fetch(endpoint, options);
//     const data = await response.json();
//     return data.data

const data = [
  {
    "plant": "Chennai",
    "holidayname": "Pongal",
    "date": "14/1/2025",
    "day": "Tuesday"
  },
  {
    "plant": "Chennai",
    "holidayname": "Thiruvalluvar Day",
    "date": "15/1/2025",
    "day": "Wednesday"
  }
]
return data
}