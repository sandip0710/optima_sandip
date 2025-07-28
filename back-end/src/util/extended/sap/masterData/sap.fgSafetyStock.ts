//import { API_ROUTES } from "../../api.constant";


export const fgSafetyStockDataFromSAP= async () => {
//     const endpoint = API_ROUTES.MASTERDATA.GET_FG_SAFETY_STOCK_DATA
//     const options = {
//         method: "GET"
//     }
//     const response = await fetch(endpoint, options);
//     const data = await response.json();
//     return data.data

const data = [
  {
    "material_category": "M10 Bifac",
    "material_code": 201000000000,
    "material_description": "PV MODU",
    "safety_stock": 69,
    "uom": "EA"
  },
  {
    "material_category": "M10 Bifac",
    "material_code": 201000000000,
    "material_description": "PV MODU",
    "Ssafety_stock": 70,
    "uom": "EA"
  }
]
return data
}