import { API_ROUTES } from "../../api.constant"



export const salesAndOperationPlanningReportsFromSAP = async () => {

    const endpoint = API_ROUTES.DEMAND_PLANNING.GET_OPEN_SALES_ORDERS
    const options = {
        method: "GET"
    }
    // const response = await fetch(endpoint, options);
    // const data = await response.json();
    const data = [
        {
            "Plant": "Falta",
            "Order": "20005023",
            "LineItem": "30",
            "CRDD": "28-03-2025",
            "Customer": "Sterling and Wilson Renewable Energ",
            "MaterialCode": "585850",
            "Material": "PV MODULE PARADEA VSMDH.78.585.05-30M",
            "Line": "1",
            "Region": "Domestic",
            "FromDate": "01-06-2025",
            "ToDate": "02-07-2025",
            "Quantity(MW)": "101.6"
        },
        {
            "Plant": "Falta",
            "Order": "20005023",
            "LineItem": "40",
            "CRDD": "28-03-2025",
            "Customer": "Sterling and Wilson Renewable Energ",
            "MaterialCode": "585900",
            "Material": "PV MODULE PARADEA VSMDH.78.590.05-30M",
            "Line": "2",
            "Region": "Domestic",
            "FromDate": "17-06-2025",
            "ToDate": "19-07-2025",
            "Quantity(MW)": "102.41"
        },
        {
            "Plant": "Chennai",
            "Order": "20005158",
            "LineItem": "10",
            "CRDD": "31-03-2025",
            "Customer": "AB Energia Solutions Private Limite",
            "MaterialCode": "515850",
            "Material": "PV MODULE HYPERSOL VSMDH.72.585.05-30M",
            "Line": "1",
            "Region": "Domestic",
            "FromDate": "02-06-2025",
            "ToDate": "15-06-2025",
            "Quantity(MW)": "23.77"
        },
        {
            "Plant": "Falta",
            "Order": "10014559",
            "LineItem": "10",
            "CRDD": "31-03-2025",
            "Customer": "Kishan Infrastructure Industries",
            "MaterialCode": "765900",
            "Material": "PV MODULE_D_HYPERSOL VSMDH.72.590.05-30",
            "Line": "1",
            "Region": "Domestic",
            "FromDate": "03-07-2025",
            "ToDate": "17-07-2025",
            "Quantity(MW)": "3.84"
        },
        {
            "Plant": "Falta",
            "Order": "10014559",
            "LineItem": "20",
            "CRDD": "31-03-2025",
            "Customer": "Kishan Infrastructure Industries",
            "MaterialCode": "765950",
            "Material": "PV MODULE_D_HYPERSOL VSMDH.72.595.05-30",
            "Line": "2",
            "Region": "Domestic",
            "FromDate": "17-07-2025",
            "ToDate": "17-07-2025",
            "Quantity(MW)": "3.02"
        },
        {
            "Plant": "Chennai",
            "Order": "20005160",
            "LineItem": "15",
            "CRDD": "15-04-2025",
            "Customer": "Green Energy Pvt Ltd",
            "MaterialCode": "515860",
            "Material": "PV MODULE HYPERSOL VSMDH.72.586.05-30M",
            "Line": "1",
            "Region": "Domestic",
            "FromDate": "05-06-2025",
            "ToDate": "20-06-2025",
            "Quantity(MW)": "27.12"
        },
        {
            "Plant": "Falta",
            "Order": "20005200",
            "LineItem": "25",
            "CRDD": "10-04-2025",
            "Customer": "Solar Innovations Inc",
            "MaterialCode": "585860",
            "Material": "PV MODULE PARADEA VSMDH.78.586.05-30M",
            "Line": "1",
            "Region": "Domestic",
            "FromDate": "10-06-2025",
            "ToDate": "15-07-2025",
            "Quantity(MW)": "55.25"
        },
        {
            "Plant": "Falta",
            "Order": "20005201",
            "LineItem": "30",
            "CRDD": "12-04-2025",
            "Customer": "Solar Innovations Inc",
            "MaterialCode": "585870",
            "Material": "PV MODULE PARADEA VSMDH.78.587.05-30M",
            "Line": "2",
            "Region": "Domestic",
            "FromDate": "16-07-2025",
            "ToDate": "30-07-2025",
            "Quantity(MW)": "50.10"
        },
        {
            "Plant": "Delhi",
            "Order": "20005202",
            "LineItem": "5",
            "CRDD": "20-04-2025",
            "Customer": "SunPower Solutions",
            "MaterialCode": "495850",
            "Material": "PV MODULE DELTA VSMDH.78.585.05-30M",
            "Line": "1",
            "Region": "Domestic",
            "FromDate": "01-07-2025",
            "ToDate": "15-07-2025",
            "Quantity(MW)": "33.44"
        },
        {
            "Plant": "Chennai",
            "Order": "20005203",
            "LineItem": "10",
            "CRDD": "22-04-2025",
            "Customer": "SunPower Solutions",
            "MaterialCode": "515870",
            "Material": "PV MODULE HYPERSOL VSMDH.72.587.05-30M",
            "Line": "2",
            "Region": "Domestic",
            "FromDate": "15-07-2025",
            "ToDate": "25-07-2025",
            "Quantity(MW)": "18.60"
        },
        {
            "Plant": "Mumbai",
            "Order": "20005204",
            "LineItem": "15",
            "CRDD": "25-04-2025",
            "Customer": "Renewable Future Ltd",
            "MaterialCode": "625850",
            "Material": "PV MODULE FUTURA VSMDH.78.585.05-30M",
            "Line": "1",
            "Region": "Domestic",
            "FromDate": "05-07-2025",
            "ToDate": "20-07-2025",
            "Quantity(MW)": "48.90"
        },
        {
            "Plant": "Falta",
            "Order": "20005205",
            "LineItem": "20",
            "CRDD": "28-04-2025",
            "Customer": "Renewable Future Ltd",
            "MaterialCode": "585880",
            "Material": "PV MODULE PARADEA VSMDH.78.588.05-30M",
            "Line": "2",
            "Region": "Domestic",
            "FromDate": "21-07-2025",
            "ToDate": "05-08-2025",
            "Quantity(MW)": "52.35"
        },
        {
            "Plant": "Chennai",
            "Order": "20005206",
            "LineItem": "25",
            "CRDD": "30-04-2025",
            "Customer": "SolarTech Pvt Ltd",
            "MaterialCode": "515880",
            "Material": "PV MODULE HYPERSOL VSMDH.72.588.05-30M",
            "Line": "1",
            "Region": "Domestic",
            "FromDate": "10-07-2025",
            "ToDate": "30-07-2025",
            "Quantity(MW)": "35.50"
        },
        {
            "Plant": "Delhi",
            "Order": "20005207",
            "LineItem": "30",
            "CRDD": "05-05-2025",
            "Customer": "Energy Solutions Co",
            "MaterialCode": "495860",
            "Material": "PV MODULE DELTA VSMDH.78.586.05-30M",
            "Line": "2",
            "Region": "Domestic",
            "FromDate": "15-07-2025",
            "ToDate": "30-07-2025",
            "Quantity(MW)": "40.80"
        },
        {
            "Plant": "Falta",
            "Order": "20005208",
            "LineItem": "35",
            "CRDD": "08-05-2025",
            "Customer": "Energy Solutions Co",
            "MaterialCode": "585890",
            "Material": "PV MODULE PARADEA VSMDH.78.589.05-30M",
            "Line": "1",
            "Region": "Domestic",
            "FromDate": "20-07-2025",
            "ToDate": "10-08-2025",
            "Quantity(MW)": "60.00"
        },
        {
            "Plant": "Mumbai",
            "Order": "20005209",
            "LineItem": "40",
            "CRDD": "10-05-2025",
            "Customer": "SolarWave Pvt Ltd",
            "MaterialCode": "625860",
            "Material": "PV MODULE FUTURA VSMDH.78.586.05-30M",
            "Line": "2",
            "Region": "Domestic",
            "FromDate": "25-07-2025",
            "ToDate": "15-08-2025",
            "Quantity(MW)": "70.25"
        },
        {
            "Plant": "Chennai",
            "Order": "20005210",
            "LineItem": "45",
            "CRDD": "12-05-2025",
            "Customer": "SolarWave Pvt Ltd",
            "MaterialCode": "515890",
            "Material": "PV MODULE HYPERSOL VSMDH.72.589.05-30M",
            "Line": "3",
            "Region": "Domestic",
            "FromDate": "30-07-2025",
            "ToDate": "20-08-2025",
            "Quantity(MW)": "25.00"
        }
    ]


    return data
}
