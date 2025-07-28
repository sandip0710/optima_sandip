//import { API_ROUTES } from "../../api.constant";


export const lineCapacityDataFromSAP= async () => {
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
    "line": "Line-1",
    "year": 2025,
    "month": "June",
    "capacity": 57
  },
  {
    "plant": "Chennai",
    "line": "Line-2",
    "year": 2025,
    "month": "June",
    "capacity": 10
  }
]
return data
}