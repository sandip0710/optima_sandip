// import { API_ROUTES } from "../../api.constant";


export const rmSafetyStockDataFromSAP= async () => {
    // const endpoint = API_ROUTES.MASTERDATA.GET_RM_SAFETY_STOCK_DATA
    // const options = {
    //     method: "GET"
    // }
    // const response = await fetch(endpoint, options);
    // const data = await response.json();
    // return data.data

    const data = [
  {
    "plant": "Chennai",
    "material_category": "Cat A",
    "material_code": 100000000000,
    "material_description": "SOLARCEL",
    "safety_stock": "11,40,110",
    "uom": "EA"
  },
  {
    "plant": "Chennai",
    "material_category": "Cat A",
    "material_code": 100000000000,
    "material_description": "SOLARCEL",
    "safety_stock": "11,40,110",
    "uom": "EA"
  }
]
return data
}
