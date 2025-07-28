import { API_ROUTES } from "../../api.constant"

export const manualSalesOrdersFromSAP = async () => {

    const endpoint = API_ROUTES.DEMAND_PLANNING.GET_OPEN_SALES_ORDERS
    const options = {
        method: "GET"
    }
    // const response = await fetch(endpoint, options);
    // const data = await response.json();

}