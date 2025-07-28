import { API_ROUTES } from "../../api.constant"


export const openPurchaseOrdersFromSAP = async () => {

    const endpoint = API_ROUTES.DEMAND_PLANNING.GET_OPEN_SALES_ORDERS
    const options = {
        method: "GET"
    }
    // const response = await fetch(endpoint, options);
    // const data = await response.json();
    const data = [
  {
    "PONo": "6000004185",
    "Category": "Cat B",
    "MaterialGroup": "Encapsulant",
    "MaterialCode": "1.005E+11",
    "Material": "BACK EVA TRANSPT FCURE 0.50MM 1125MM",
    "ScheduleQty": 19440,
    "DeliveredQty": 0,
    "OpenQty": 19440,
    "UOM": "M2",
    "ExpectedDeliveryDate": "11-04-2025",
    "Plant": "1001"
  },
  {
    "PONo": "6000004191",
    "Category": "Cat B",
    "MaterialGroup": "Encapsulant",
    "MaterialCode": "1.005E+11",
    "Material": "BACK EVA TRANSPT FCURE 0.50MM 1125MM",
    "ScheduleQty": 233280,
    "DeliveredQty": 0,
    "OpenQty": 233280,
    "UOM": "M2",
    "ExpectedDeliveryDate": "11-04-2025",
    "Plant": "1001"
  },
  {
    "PONo": "6000004210",
    "Category": "Cat B",
    "MaterialGroup": "Encapsulant",
    "MaterialCode": "1.005E+11",
    "Material": "BACK EVA TRANSPT FCURE 0.50MM 1125MM",
    "ScheduleQty": 538483,
    "DeliveredQty": 0,
    "OpenQty": 538483,
    "UOM": "M2",
    "ExpectedDeliveryDate": "30-04-2025",
    "Plant": "1001"
  },
  {
    "PONo": "6000004210",
    "Category": "Cat B",
    "MaterialGroup": "Encapsulant",
    "MaterialCode": "1.005E+11",
    "Material": "BACK EVA TRANSPT FCURE 0.50MM 1125MM",
    "ScheduleQty": 232323,
    "DeliveredQty": 0,
    "OpenQty": 232323,
    "UOM": "M2",
    "ExpectedDeliveryDate": "30-04-2025",
    "Plant": "1001"
  },
  {
    "PONo": "6000004210",
    "Category": "Cat B",
    "MaterialGroup": "Encapsulant",
    "MaterialCode": "1.005E+11",
    "Material": "BACK EVA TRANSPT FCURE 0.50MM 1125MM",
    "ScheduleQty": 6794,
    "DeliveredQty": 0,
    "OpenQty": 6794,
    "UOM": "M2",
    "ExpectedDeliveryDate": "30-04-2025",
    "Plant": "1001"
  },
  {
    "PONo": "6000004211",
    "Category": "Cat B",
    "MaterialGroup": "Encapsulant",
    "MaterialCode": "1.005E+11",
    "Material": "BACK EVA TRANSPT FCURE 0.50MM 1125MM",
    "ScheduleQty": 176552,
    "DeliveredQty": 0,
    "OpenQty": 176552,
    "UOM": "M2",
    "ExpectedDeliveryDate": "30-04-2025",
    "Plant": "1015"
  },
  {
    "PONo": "6000004211",
    "Category": "Cat B",
    "MaterialGroup": "Encapsulant",
    "MaterialCode": "1.005E+11",
    "Material": "BACK EVA TRANSPT FCURE 0.50MM 1125MM",
    "ScheduleQty": 152336,
    "DeliveredQty": 0,
    "OpenQty": 152336,
    "UOM": "M2",
    "ExpectedDeliveryDate": "30-04-2025",
    "Plant": "1015"
  },
  {
    "PONo": "6000004211",
    "Category": "Cat B",
    "MaterialGroup": "Encapsulant",
    "MaterialCode": "1.005E+11",
    "Material": "BACK EVA TRANSPT FCURE 0.50MM 1125MM",
    "ScheduleQty": 176552,
    "DeliveredQty": 0,
    "OpenQty": 176552,
    "UOM": "M2",
    "ExpectedDeliveryDate": "30-04-2025",
    "Plant": "1015"
  },
  {
    "PONo": "6000004254",
    "Category": "Cat B",
    "MaterialGroup": "Encapsulant",
    "MaterialCode": "1.005E+11",
    "Material": "BACK EVA TRANSPT FCURE 0.50MM 1125MM",
    "ScheduleQty": 777600,
    "DeliveredQty": 0,
    "OpenQty": 777600,
    "UOM": "M2",
    "ExpectedDeliveryDate": "30-04-2025",
    "Plant": "1001"
  },
  {
    "PONo": "6000004285",
    "Category": "Cat B",
    "MaterialGroup": "Encapsulant",
    "MaterialCode": "1.005E+11",
    "Material": "BACK EVA TRANSPT FCURE 0.50MM 1125MM",
    "ScheduleQty": 505440,
    "DeliveredQty": 0,
    "OpenQty": 505440,
    "UOM": "M2",
    "ExpectedDeliveryDate": "10-05-2025",
    "Plant": "1015"
  },
  {
    "PONo": "6000003812",
    "Category": "Cat B",
    "MaterialGroup": "Ribbon",
    "MaterialCode": "1.002E+11",
    "Material": "INTC RIBBON DIA 0.26MM FOR MBB",
    "ScheduleQty": 15650,
    "DeliveredQty": 15640,
    "OpenQty": 10,
    "UOM": "KG",
    "ExpectedDeliveryDate": "25-10-2024",
    "Plant": "1001"
  },
  {
    "PONo": "4200012609",
    "Category": "Cat B",
    "MaterialGroup": "Ribbon",
    "MaterialCode": "1.002E+11",
    "Material": "INTC RIBBON DIA 0.26MM FOR MBB",
    "ScheduleQty": 3544,
    "DeliveredQty": 2904,
    "OpenQty": 641,
    "UOM": "KG",
    "ExpectedDeliveryDate": "06-04-2025",
    "Plant": "1015"
  }
]
return data

}