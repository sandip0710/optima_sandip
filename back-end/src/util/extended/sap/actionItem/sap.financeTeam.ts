import { API_ROUTES } from "../../api.constant"



export const financeTeamDataFromSAP = async () => {

    const endpoint = API_ROUTES.DEMAND_PLANNING.GET_OPEN_SALES_ORDERS
    const options = {
        method: "GET"
    }
    // const response = await fetch(endpoint, options);
    // const data = await response.json();
    const data =
        [
            {
                "PONo": "4200012610",
                "MaterialCategory": "",
                "MaterialGroup": "",
                "MaterialCode": "1.00123E+11",
                "Material": "",
                "Quantity": "12,43,200",
                "Plant": "1015"
            },
            {
                "PONo": "4200012609",
                "MaterialCategory": "",
                "MaterialGroup": "",
                "MaterialCode": "1.01E+11",
                "Material": "",
                "Quantity": "17,280",
                "Plant": "1015"
            },
            {
                "PONo": "6000004115",
                "MaterialCategory": "",
                "MaterialGroup": "",
                "MaterialCode": "1.00123E+11",
                "Material": "",
                "Quantity": "12,159",
                "Plant": "1015"
            },
            {
                "PONo": "6000004283",
                "MaterialCategory": "",
                "MaterialGroup": "",
                "MaterialCode": "1.00123E+11",
                "Material": "",
                "Quantity": "47,30,880",
                "Plant": "1001"
            },
            {
                "PONo": "6000004283",
                "MaterialCategory": "Cat A",
                "MaterialGroup": "Cell",
                "MaterialCode": "1.00123E+11",
                "Material": "SOLARCELL-MNTDB16B183.75X182.2 8.43-8.47",
                "Quantity": "11,82,720",
                "Plant": "1001"
            },
            {
                "PONo": "6000004274",
                "MaterialCategory": "Cat A",
                "MaterialGroup": "Cell",
                "MaterialCode": "1.00131E+11",
                "Material": "SOLARCELL-MPPDB10B182X182 7.66-7.70",
                "Quantity": "22,17,600",
                "Plant": "1015"
            },
            {
                "PONo": "4200012835",
                "MaterialCategory": "Cat A",
                "MaterialGroup": "Cell",
                "MaterialCode": "1.00123E+11",
                "Material": "SOLARCELL-MNTDB16B183.75X182.2 8.43-8.47",
                "Quantity": "25,13,280",
                "Plant": "1015"
            },
            {
                "PONo": "4200012835",
                "MaterialCategory": "Cat A",
                "MaterialGroup": "Cell",
                "MaterialCode": "1.00123E+11",
                "Material": "SOLARCELL-MNTDB16B183.75X182.2 8.33-8.37",
                "Quantity": "25,13,280",
                "Plant": "1015"
            },
            {
                "PONo": "4200012835",
                "MaterialCategory": "Cat A",
                "MaterialGroup": "Cell",
                "MaterialCode": "1.00123E+11",
                "Material": "SOLARCELL-MNTDB16B183.75X182.2 8.43-8.47",
                "Quantity": "5,14,080",
                "Plant": "1015"
            },
            {
                "PONo": "4200012835",
                "MaterialCategory": "Cat A",
                "MaterialGroup": "Cell",
                "MaterialCode": "1.00123E+11",
                "Material": "SOLARCELL-MNTDB16B183.75X182.2 8.38-8.42",
                "Quantity": "39,98,400",
                "Plant": "1015"
            },
            {
                "PONo": "4200012835",
                "MaterialCategory": "Cat A",
                "MaterialGroup": "Cell",
                "MaterialCode": "1.00123E+11",
                "Material": "SOLARCELL-MNTDB16B183.75X182.2 8.33-8.37",
                "Quantity": "5,14,080",
                "Plant": "1015"
            },
            {
                "PONo": "6000004244",
                "MaterialCategory": "Cat A",
                "MaterialGroup": "Cell",
                "MaterialCode": "1.00123E+11",
                "Material": "SOLARCELL-MNTDB16B183.75X182.2 8.38-8.42",
                "Quantity": "50,26,560",
                "Plant": "1001"
            },
            {
                "PONo": "6000004245",
                "MaterialCategory": "Cat A",
                "MaterialGroup": "Cell",
                "MaterialCode": "1.00123E+11",
                "Material": "SOLARCELL-MNTDB16B183.75X182.2 8.43-8.47",
                "Quantity": "13,86,000",
                "Plant": "1001"
            },
            {
                "PONo": "6000004214",
                "MaterialCategory": "Cat A",
                "MaterialGroup": "Cell",
                "MaterialCode": "1.00123E+11",
                "Material": "SOLARCELL-MNTDB16B183.75X182.2 8.33-8.37",
                "Quantity": "57,120",
                "Plant": "1015"
            },
            {
                "PONo": "6000004214",
                "MaterialCategory": "Cat A",
                "MaterialGroup": "Cell",
                "MaterialCode": "1.00123E+11",
                "Material": "SOLARCELL-MNTDB16B183.75X182.2 8.43-8.47",
                "Quantity": "11,99,520",
                "Plant": "1015"
            },
            {
                "PONo": "6000004214",
                "MaterialCategory": "Cat A",
                "MaterialGroup": "Cell",
                "MaterialCode": "1.00123E+11",
                "Material": "SOLARCELL-MNTDB16B183.75X182.2 8.38-8.42",
                "Quantity": "19,83,356",
                "Plant": "1015"
            },
            {
                "PONo": "6000004214",
                "MaterialCategory": "Cat A",
                "MaterialGroup": "Cell",
                "MaterialCode": "1.00123E+11",
                "Material": "SOLARCELL-MNTDB16B183.75X182.2 8.43-8.47",
                "Quantity": "17,70,720",
                "Plant": "1015"
            },
            {
                "PONo": "6000004148",
                "MaterialCategory": "Cat A",
                "MaterialGroup": "Cell",
                "MaterialCode": "1.00123E+11",
                "Material": "SOLARCELL-MNTDB16B183.75X182.2 8.43-8.47",
                "Quantity": "14,019",
                "Plant": "1001"
            },
            {
                "PONo": "6000004160",
                "MaterialCategory": "Cat A",
                "MaterialGroup": "Cell",
                "MaterialCode": "1.00123E+11",
                "Material": "SOLARCELL-MNTDB16B183.75X182.2 8.33-8.37",
                "Quantity": "23,65,440",
                "Plant": "1015"
            },
            {
                "PONo": "6000004160",
                "MaterialCategory": "Cat A",
                "MaterialGroup": "Cell",
                "MaterialCode": "1.00123E+11",
                "Material": "SOLARCELL-MNTDB16B183.75X182.2 8.33-8.37",
                "Quantity": "23,65,440",
                "Plant": "1015"
            },
            {
                "PONo": "6000004160",
                "MaterialCategory": "Cat A",
                "MaterialGroup": "Cell",
                "MaterialCode": "1.00123E+11",
                "Material": "SOLARCELL-MNTDB16B183.75X182.2 8.33-8.37",
                "Quantity": "35,48,160",
                "Plant": "1015"
            },
            {
                "PONo": "6000004078",
                "MaterialCategory": "Cat A",
                "MaterialGroup": "Cell",
                "MaterialCode": "1.00123E+11",
                "Material": "SOLARCELL-MNTDB16B183.75X182.2 8.43-8.47",
                "Quantity": "8,940",
                "Plant": "1015"
            },
            {
                "PONo": "6000004124",
                "MaterialCategory": "Cat A",
                "MaterialGroup": "Cell",
                "MaterialCode": "1.00123E+11",
                "Material": "SOLARCELL-MNTDB16B183.75X182.2 8.43-8.47",
                "Quantity": "35,48,160",
                "Plant": "1001"
            },
            {
                "PONo": "6000004152",
                "MaterialCategory": "Cat A",
                "MaterialGroup": "Cell",
                "MaterialCode": "1.00123E+11",
                "Material": "SOLARCELL-MNTDB16B183.75X182.2 8.43-8.47",
                "Quantity": "50,26,560",
                "Plant": "1001"
            },
            {
                "PONo": "6000004160",
                "MaterialCategory": "Cat A",
                "MaterialGroup": "Cell",
                "MaterialCode": "1.00123E+11",
                "Material": "SOLARCELL-MNTDB16B183.75X182.2 8.33-8.37",
                "Quantity": "35,48,160",
                "Plant": "1015"
            },
            {
                "PONo": "6000004160",
                "MaterialCategory": "Cat A",
                "MaterialGroup": "Cell",
                "MaterialCode": "1.00123E+11",
                "Material": "SOLARCELL-MNTDB16B183.75X182.2 8.33-8.37",
                "Quantity": "23,65,440",
                "Plant": "1015"
            },
            {
                "PONo": "6000004160",
                "MaterialCategory": "Cat A",
                "MaterialGroup": "Cell",
                "MaterialCode": "1.00123E+11",
                "Material": "SOLARCELL-MNTDB16B183.75X182.2 8.33-8.37",
                "Quantity": "23,65,440",
                "Plant": "1015"
            },
            {
                "PONo": "6000004193",
                "MaterialCategory": "Cat B",
                "MaterialGroup": "Sealant",
                "MaterialCode": "1.011E+11",
                "Material": "Potting Sealant PtB White 0.97kg/l 2kg",
                "Quantity": "259",
                "Plant": "1001"
            },
            {
                "PONo": "6000004193",
                "MaterialCategory": "Cat B",
                "MaterialGroup": "Sealant",
                "MaterialCode": "1.011E+11",
                "Material": "Potting Sealant PtA White 1.26kg/l 10kg",
                "Quantity": "3,600",
                "Plant": "1001"
            },
            {
                "PONo": "6000004193",
                "MaterialCategory": "Cat B",
                "MaterialGroup": "Sealant",
                "MaterialCode": "1.011E+11",
                "Material": "Potting Sealant PtA White 1.26kg/l 10kg",
                "Quantity": "1,900",
                "Plant": "1001"
            },
            {
                "PONo": "6000004193",
                "MaterialCategory": "Cat B",
                "MaterialGroup": "Sealant",
                "MaterialCode": "1.011E+11",
                "Material": "Potting Sealant PtB White 0.97kg/l 2kg",
                "Quantity": "841",
                "Plant": "1001"
            },
            {
                "PONo": "6000004193",
                "MaterialCategory": "Cat B",
                "MaterialGroup": "Sealant",
                "MaterialCode": "1.008E+11",
                "Material": "Sealant White 270kg",
                "Quantity": "84,737",
                "Plant": "1001"
            },
            {
                "PONo": "6000004193",
                "MaterialCategory": "Cat B",
                "MaterialGroup": "Sealant",
                "MaterialCode": "1.008E+11",
                "Material": "Sealant White 270kg",
                "Quantity": "6,523",
                "Plant": "1001"
            },
            {
                "PONo": "6000004225",
                "MaterialCategory": "Cat B",
                "MaterialGroup": "Junction Box",
                "MaterialCode": "1.01E+11",
                "Material": "JB SPLIT 1500V(IEC/UL) CENTRE_30A",
                "Quantity": "1,40,000",
                "Plant": "1001"
            },
            {
                "PONo": "4200012609",
                "MaterialCategory": "Cat B",
                "MaterialGroup": "Junction Box",
                "MaterialCode": "1.01E+11",
                "Material": "JB SPLIT 1500V(IEC/UL) CENTRE_30A",
                "Quantity": "17,280",
                "Plant": "1015"
            },
            {
                "PONo": "6000004230",
                "MaterialCategory": "Cat B",
                "MaterialGroup": "Junction Box",
                "MaterialCode": "1.01E+11",
                "Material": "JB SPLIT 1500V (IEC)-0.4M_+VE_30A",
                "Quantity": "21,568",
                "Plant": "1015"
            },
            {
                "PONo": "6000004230",
                "MaterialCategory": "Cat B",
                "MaterialGroup": "Junction Box",
                "MaterialCode": "1.01E+11",
                "Material": "JB SPLIT 1500V (IEC)-0.4M_+VE_30A",
                "Quantity": "68,966",
                "Plant": "1015"
            },
            {
                "PONo": "6000004230",
                "MaterialCategory": "Cat B",
                "MaterialGroup": "Junction Box",
                "MaterialCode": "1.01E+11",
                "Material": "JB SPLIT 1500V (IEC)-0.4M_+VE_30A",
                "Quantity": "68,966",
                "Plant": "1015"
            },
            {
                "PONo": "6000004230",
                "MaterialCategory": "Cat B",
                "MaterialGroup": "Junction Box",
                "MaterialCode": "1.01E+11",
                "Material": "JB SPLIT 1500V (IEC)-0.4M_-VE_30A",
                "Quantity": "68,966",
                "Plant": "1015"
            },
            {
                "PONo": "6000004230",
                "MaterialCategory": "Cat B",
                "MaterialGroup": "Junction Box",
                "MaterialCode": "1.01E+11",
                "Material": "JB SPLIT 1500V (IEC)-0.4M_-VE_30A",
                "Quantity": "21,568",
                "Plant": "1015"
            },
            {
                "PONo": "6000004230",
                "MaterialCategory": "Cat B",
                "MaterialGroup": "Junction Box",
                "MaterialCode": "1.01E+11",
                "Material": "JB SPLIT 1500V (IEC)-0.4M_-VE_30A",
                "Quantity": "68,966",
                "Plant": "1015"
            },
            {
                "PONo": "6000004239",
                "MaterialCategory": "Cat B",
                "MaterialGroup": "Sealant",
                "MaterialCode": "1.011E+11",
                "Material": "Potting Sealant PtB White 0.97kg/l 2kg",
                "Quantity": "184",
                "Plant": "1015"
            },
            {
                "PONo": "6000004239",
                "MaterialCategory": "Cat B",
                "MaterialGroup": "Sealant",
                "MaterialCode": "1.008E+11",
                "Material": "Sealant White 270kg",
                "Quantity": "8,952",
                "Plant": "1015"
            },
            {
                "PONo": "6000004239",
                "MaterialCategory": "Cat B",
                "MaterialGroup": "Sealant",
                "MaterialCode": "1.008E+11",
                "Material": "Sealant White 270kg",
                "Quantity": "23,448",
                "Plant": "1015"
            },
            {
                "PONo": "6000004239",
                "MaterialCategory": "Cat B",
                "MaterialGroup": "Sealant",
                "MaterialCode": "1.011E+11",
                "Material": "Potting Sealant PtB White 0.97kg/l 2kg",
                "Quantity": "276",
                "Plant": "1015"
            },
            {
                "PONo": "6000004190",
                "MaterialCategory": "Cat B",
                "MaterialGroup": "Glass",
                "MaterialCode": "1.003E+11",
                "Material": "TEMPERED 2TX2272X1128MM GLASS(HTARC)",
                "Quantity": "3,922",
                "Plant": "1001"
            },
            {
                "PONo": "6000004190",
                "MaterialCategory": "Cat B",
                "MaterialGroup": "Glass",
                "MaterialCode": "1.003E+11",
                "Material": "TEMPERED 2TX2272X1128MM SLOTTED(N-ARC)_W",
                "Quantity": "3,922",
                "Plant": "1001"
            },
            {
                "PONo": "6000004190",
                "MaterialCategory": "Cat B",
                "MaterialGroup": "Glass",
                "MaterialCode": "1.003E+11",
                "Material": "TEMPERED 2TX2272X1128MM GLASS(HTARC)",
                "Quantity": "11,558",
                "Plant": "1001"
            },
            {
                "PONo": "6000004190",
                "MaterialCategory": "Cat B",
                "MaterialGroup": "Glass",
                "MaterialCode": "1.003E+11",
                "Material": "TEMPERED 2TX2272X1128MM GLASS(HTARC)",
                "Quantity": "1,09,326",
                "Plant": "1001"
            },
            {
                "PONo": "6000004239",
                "MaterialCategory": "Cat B",
                "MaterialGroup": "Sealant",
                "MaterialCode": "1.011E+11",
                "Material": "Potting Sealant PtA White 1.26kg/l 11kg",
                "Quantity": "1,241",
                "Plant": "1015"
            },
            {
                "PONo": "6000004239",
                "MaterialCategory": "Cat B",
                "MaterialGroup": "Sealant",
                "MaterialCode": "1.011E+11",
                "Material": "Potting Sealant PtA White 1.26kg/l 11kg",
                "Quantity": "1,330",
                "Plant": "1015"
            },
            {
                "PONo": "6000004239",
                "MaterialCategory": "Cat B",
                "MaterialGroup": "Sealant",
                "MaterialCode": "1.011E+11",
                "Material": "Potting Sealant PtA White 1.26kg/l 11kg",
                "Quantity": "225",
                "Plant": "1015"
            },
            {
                "PONo": "6000004239",
                "MaterialCategory": "Cat B",
                "MaterialGroup": "Sealant",
                "MaterialCode": "1.011E+11",
                "Material": "Potting Sealant PtA White 1.26kg/l 11kg",
                "Quantity": "1,241",
                "Plant": "1015"
            },
            {
                "PONo": "6000004230",
                "MaterialCategory": "Cat B",
                "MaterialGroup": "Junction Box",
                "MaterialCode": "1.01E+11",
                "Material": "JB SPLIT 1500V(IEC/UL) CENTRE_30A",
                "Quantity": "68,966",
                "Plant": "1015"
            },
            {
                "PONo": "6000004230",
                "MaterialCategory": "Cat B",
                "MaterialGroup": "Junction Box",
                "MaterialCode": "1.01E+11",
                "Material": "JB SPLIT 1500V(IEC/UL) CENTRE_30A",
                "Quantity": "68,966",
                "Plant": "1015"
            },
            {
                "PONo": "6000004230",
                "MaterialCategory": "Cat B",
                "MaterialGroup": "Junction Box",
                "MaterialCode": "1.01E+11",
                "Material": "JB SPLIT 1500V(IEC/UL) CENTRE_30A",
                "Quantity": "21,568",
                "Plant": "1015"
            },
            {
                "PONo": "6000004190",
                "MaterialCategory": "Cat B",
                "MaterialGroup": "Glass",
                "MaterialCode": "1.003E+11",
                "Material": "TEMPERED 2TX2272X1128MM GLASS(HTARC)",
                "Quantity": "63,422",
                "Plant": "1001"
            },
            {
                "PONo": "6000004190",
                "MaterialCategory": "Cat B",
                "MaterialGroup": "Glass",
                "MaterialCode": "1.003E+11",
                "Material": "TEMPERED 2TX2272X1128MM GLASS(HTARC)",
                "Quantity": "49,272",
                "Plant": "1001"
            },
            {
                "PONo": "6000004190",
                "MaterialCategory": "Cat B",
                "MaterialGroup": "Glass",
                "MaterialCode": "1.003E+11",
                "Material": "TEMPERED 2TX2272X1128MM SLOTTED(N-ARC)_W",
                "Quantity": "63,422",
                "Plant": "1001"
            },
            {
                "PONo": "6000004190",
                "MaterialCategory": "Cat B",
                "MaterialGroup": "Glass",
                "MaterialCode": "1.003E+11",
                "Material": "TEMPERED 2TX2272X1128MM SLOTTED(N-ARC)_W",
                "Quantity": "49,272",
                "Plant": "1001"
            },
            {
                "PONo": "6000003873",
                "MaterialCategory": "Cat B",
                "MaterialGroup": "Junction Box",
                "MaterialCode": "1.01E+11",
                "Material": "JB SPLIT 1500V(IEC/UL)-1.6M_+VE_MC4_30A",
                "Quantity": "2,00,000",
                "Plant": "1001"
            },
            {
                "PONo": "6000003873",
                "MaterialCategory": "Cat B",
                "MaterialGroup": "Junction Box",
                "MaterialCode": "1.01E+11",
                "Material": "JB SPLIT 1500V(IEC/UL) CENTRE_30A",
                "Quantity": "2,00,000",
                "Plant": "1001"
            },
            {
                "PONo": "6000003873",
                "MaterialCategory": "Cat B",
                "MaterialGroup": "Junction Box",
                "MaterialCode": "1.01E+11",
                "Material": "JB SPLIT 1500V(IEC/UL)-1.6M_-VE_MC4_30A",
                "Quantity": "2,00,000",
                "Plant": "1001"
            },
            {
                "PONo": "6000004131",
                "MaterialCategory": "Cat B",
                "MaterialGroup": "Junction Box",
                "MaterialCode": "1.01E+11",
                "Material": "JB SPLIT 1500V(IEC/UL) CENTRE_30A",
                "Quantity": "85,000",
                "Plant": "1015"
            },
            {
                "PONo": "6000004131",
                "MaterialCategory": "Cat B",
                "MaterialGroup": "Junction Box",
                "MaterialCode": "1.01E+11",
                "Material": "JB SPLIT 1500V(IEC/UL)-0.30METER -VE_30A",
                "Quantity": "85,000",
                "Plant": "1015"
            },
            {
                "PONo": "6000004131",
                "MaterialCategory": "Cat B",
                "MaterialGroup": "Junction Box",
                "MaterialCode": "1.01E+11",
                "Material": "JB SPLIT 1500V(IEC/UL)-0.20METER +VE_30A",
                "Quantity": "85,000",
                "Plant": "1015"
            },
            {
                "PONo": "6000004131",
                "MaterialCategory": "Cat B",
                "MaterialGroup": "Junction Box",
                "MaterialCode": "1.01E+11",
                "Material": "JB SPLIT 1500V(IEC/UL)-0.20METER +VE_30A",
                "Quantity": "15,000",
                "Plant": "1015"
            },
            {
                "PONo": "6000004131",
                "MaterialCategory": "Cat B",
                "MaterialGroup": "Junction Box",
                "MaterialCode": "1.01E+11",
                "Material": "JB SPLIT 1500V(IEC/UL)-0.30METER -VE_30A",
                "Quantity": "15,000",
                "Plant": "1015"
            },
            {
                "PONo": "6000004131",
                "MaterialCategory": "Cat B",
                "MaterialGroup": "Junction Box",
                "MaterialCode": "1.01E+11",
                "Material": "JB SPLIT 1500V(IEC/UL) CENTRE_30A",
                "Quantity": "15,000",
                "Plant": "1015"
            },
            {
                "PONo": "6000004228",
                "MaterialCategory": "Cat B",
                "MaterialGroup": "Ribbon",
                "MaterialCode": "1.006E+11",
                "Material": "BUS RIBBON 5MMX400 MN",
                "Quantity": "5,609",
                "Plant": "1001"
            },
            {
                "PONo": "6000004228",
                "MaterialCategory": "Cat B",
                "MaterialGroup": "Ribbon",
                "MaterialCode": "1.002E+11",
                "Material": "INTC RIBBON DIA 0.24MM FOR MBB",
                "Quantity": "45,991",
                "Plant": "1001"
            },
            {
                "PONo": "6000004228",
                "MaterialCategory": "Cat B",
                "MaterialGroup": "Ribbon",
                "MaterialCode": "1.006E+11",
                "Material": "BUS RIBBON 4MMX350 MN",
                "Quantity": "8,525",
                "Plant": "1001"
            },
            {
                "PONo": "6000004229",
                "MaterialCategory": "Cat B",
                "MaterialGroup": "Ribbon",
                "MaterialCode": "1.006E+11",
                "Material": "BUS RIBBON 5MMX400 MN",
                "Quantity": "3,739",
                "Plant": "1001"
            },
            {
                "PONo": "6000004229",
                "MaterialCategory": "Cat B",
                "MaterialGroup": "Ribbon",
                "MaterialCode": "1.006E+11",
                "Material": "BUS RIBBON 4MMX350 MN",
                "Quantity": "5,683",
                "Plant": "1001"
            },
            {
                "PONo": "6000004229",
                "MaterialCategory": "Cat B",
                "MaterialGroup": "Ribbon",
                "MaterialCode": "1.002E+11",
                "Material": "INTC RIBBON DIA 0.24MM FOR MBB",
                "Quantity": "30,661",
                "Plant": "1001"
            },
            {
                "PONo": "6000004162",
                "MaterialCategory": "Cat B",
                "MaterialGroup": "Glass",
                "MaterialCode": "1.003E+11",
                "Material": "TEMPERED 2TX2272X1128MM SLOTTED(N-ARC)_W",
                "Quantity": "72,000",
                "Plant": "1001"
            },
            {
                "PONo": "6000004162",
                "MaterialCategory": "Cat B",
                "MaterialGroup": "Glass",
                "MaterialCode": "1.003E+11",
                "Material": "TEMPERED 2TX2272X1128MM GLASS(HTARC)",
                "Quantity": "72,000",
                "Plant": "1001"
            },
            {
                "PONo": "6000004169",
                "MaterialCategory": "Cat B",
                "MaterialGroup": "Glass",
                "MaterialCode": "1.003E+11",
                "Material": "TEMPERED 2TX2272X1128MM GLASS(HTARC)",
                "Quantity": "63,000",
                "Plant": "1015"
            },
            {
                "PONo": "6000004169",
                "MaterialCategory": "Cat B",
                "MaterialGroup": "Glass",
                "MaterialCode": "1.003E+11",
                "Material": "TEMPERED 2TX2272X1128MM SLOTTED(N-ARC)_W",
                "Quantity": "63,000",
                "Plant": "1015"
            },
            {
                "PONo": "6000004048",
                "MaterialCategory": "Cat B",
                "MaterialGroup": "Junction Box",
                "MaterialCode": "1.01E+11",
                "Material": "JB SPLIT 1500V (IEC)-0.4M_+VE_30A",
                "Quantity": "1,50,000",
                "Plant": "1001"
            },
            {
                "PONo": "6000004048",
                "MaterialCategory": "Cat B",
                "MaterialGroup": "Junction Box",
                "MaterialCode": "1.01E+11",
                "Material": "JB SPLIT 1500V (IEC)-0.4M_-VE_30A",
                "Quantity": "1,50,000",
                "Plant": "1001"
            },
            {
                "PONo": "6000004048",
                "MaterialCategory": "Cat B",
                "MaterialGroup": "Junction Box",
                "MaterialCode": "1.01E+11",
                "Material": "JB SPLIT 1500V(IEC/UL) CENTRE_30A",
                "Quantity": "1,50,000",
                "Plant": "1001"
            },
            {
                "PONo": "6000004217",
                "MaterialCategory": "Cat B",
                "MaterialGroup": "Junction Box",
                "MaterialCode": "1.01E+11",
                "Material": "JB SPLIT 1500V (IEC)-0.4M_-VE_30A",
                "Quantity": "3,60,000",
                "Plant": "1001"
            },
            {
                "PONo": "6000004217",
                "MaterialCategory": "Cat B",
                "MaterialGroup": "Junction Box",
                "MaterialCode": "1.01E+11",
                "Material": "JB SPLIT 1500V(IEC/UL) CENTRE_30A",
                "Quantity": "3,60,000",
                "Plant": "1001"
            },
            {
                "PONo": "6000004217",
                "MaterialCategory": "Cat B",
                "MaterialGroup": "Junction Box",
                "MaterialCode": "1.01E+11",
                "Material": "JB SPLIT 1500V (IEC)-0.4M_+VE_30A",
                "Quantity": "3,60,000",
                "Plant": "1001"
            },
            {
                "PONo": "6000004225",
                "MaterialCategory": "Cat B",
                "MaterialGroup": "Junction Box",
                "MaterialCode": "1.01E+11",
                "Material": "JB SPLIT 1500V(IEC )-1.4M_+VE_30A",
                "Quantity": "1,40,000",
                "Plant": "1001"
            },
            {
                "PONo": "6000004225",
                "MaterialCategory": "Cat B",
                "MaterialGroup": "Junction Box",
                "MaterialCode": "1.01E+11",
                "Material": "JB SPLIT 1500V(IEC)-1.4M_-VE_30A",
                "Quantity": "1,40,000",
                "Plant": "1001"
            },
            {
                "PONo": "6000004227",
                "MaterialCategory": "Cat B",
                "MaterialGroup": "Ribbon",
                "MaterialCode": "1.002E+11",
                "Material": "INTC RIBBON DIA 0.24MM FOR MBB",
                "Quantity": "2,385",
                "Plant": "1015"
            },
            {
                "PONo": "6000004227",
                "MaterialCategory": "Cat B",
                "MaterialGroup": "Ribbon",
                "MaterialCode": "1.006E+11",
                "Material": "BUS RIBBON 5MMX400 MN",
                "Quantity": "4,345",
                "Plant": "1015"
            },
            {
                "PONo": "6000004227",
                "MaterialCategory": "Cat B",
                "MaterialGroup": "Ribbon",
                "MaterialCode": "1.006E+11",
                "Material": "BUS RIBBON 5MMX400 MN",
                "Quantity": "733",
                "Plant": "1015"
            },
            {
                "PONo": "6000004227",
                "MaterialCategory": "Cat B",
                "MaterialGroup": "Ribbon",
                "MaterialCode": "1.002E+11",
                "Material": "INTC RIBBON DIA 0.24MM FOR MBB",
                "Quantity": "14,138",
                "Plant": "1015"
            },
            {
                "PONo": "6000004227",
                "MaterialCategory": "Cat B",
                "MaterialGroup": "Ribbon",
                "MaterialCode": "1.002E+11",
                "Material": "INTC RIBBON DIA 0.24MM FOR MBB",
                "Quantity": "14,138",
                "Plant": "1015"
            },
        ]
    return data

}
const ppcAndScmData =   [
  {
    "Plant": "1001",
    "MaterialCategory": "Cat A",
    "MaterialCode": "1.00112E+11",
    "Material": "SOLARCELL-MPPDB10B182X182 7.71-7.75",
    "Quantity": "6781622",
    "UOM": "EA"
  },
  {
    "Plant": "1001",
    "MaterialCategory": "Cat A",
    "MaterialCode": "1.00123E+11",
    "Material": "SOLARCELL-MNTDB16B183.75X182.2 8.33-8.37",
    "Quantity": "3611718",
    "UOM": "EA"
  },
  {
    "Plant": "1015",
    "MaterialCategory": "Cat A",
    "MaterialCode": "1.00123E+11",
    "Material": "SOLARCELL-MNTDB16B183.75X182.2 8.38-8.42",
    "Quantity": "3365460",
    "UOM": "EA"
  },
  {
    "Plant": "1001",
    "MaterialCategory": "Cat A",
    "MaterialCode": "1.00131E+11",
    "Material": "SOLARCELL-MPPDB10B182X182 7.61-7.65",
    "Quantity": "198360",
    "UOM": "EA"
  },
  {
    "Plant": "1001",
    "MaterialCategory": "Cat A",
    "MaterialCode": "1.00131E+11",
    "Material": "SOLARCELL-MPPDB10B182X182 7.66-7.70",
    "Quantity": "12983154",
    "UOM": "EA"
  },
  {
    "Plant": "1015",
    "MaterialCategory": "Cat B",
    "MaterialCode": "1.003E+11",
    "Material": "TEMPERED 2TX2272X1128MM GLASS(ARC)",
    "Quantity": "96193",
    "UOM": "EA"
  },
  {
    "Plant": "1015",
    "MaterialCategory": "Cat B",
    "MaterialCode": "1.003E+11",
    "Material": "TEMPERED 2TX2272X1128MM SLOTTED(N-ARC)_W",
    "Quantity": "92192",
    "UOM": "EA"
  },
  {
    "Plant": "1015",
    "MaterialCategory": "Cat B",
    "MaterialCode": "1.004E+11",
    "Material": "FRONT EVA 1120MMX0.55MM",
    "Quantity": "13238",
    "UOM": "M2"
  },
  {
    "Plant": "1015",
    "MaterialCategory": "Cat B",
    "MaterialCode": "1.004E+11",
    "Material": "FRONT EVA 1120MMX0.65MM",
    "Quantity": "1024605",
    "UOM": "M2"
  },
  {
    "Plant": "1001",
    "MaterialCategory": "Cat B",
    "MaterialCode": "1.005E+11",
    "Material": "BACK EVA TRANSPT FCURE 0.50MM 1125MM",
    "Quantity": "364213",
    "UOM": "M2"
  },
  {
    "Plant": "1001",
    "MaterialCategory": "Cat B",
    "MaterialCode": "1.008E+11",
    "Material": "Sealant White 270kg",
    "Quantity": "74956",
    "UOM": "KG"
  },
  {
    "Plant": "1001",
    "MaterialCategory": "Cat B",
    "MaterialCode": "1.009E+11",
    "Material": "AL.FRAME(S)-1134X30X4MM-GLUE",
    "Quantity": "505081",
    "UOM": "EA"
  },
  {
    "Plant": "1015",
    "MaterialCategory": "Cat B",
    "MaterialCode": "1.009E+11",
    "Material": "AL.FRAME(L)-2278X30X30X4MM-GLUE",
    "Quantity": "129959",
    "UOM": "EA"
  },
  {
    "Plant": "1015",
    "MaterialCategory": "Cat B",
    "MaterialCode": "1.01E+11",
    "Material": "JB SPLIT 1500V(IEC/UL)-0.20METER +VE_30A",
    "Quantity": "37703",
    "UOM": "EA"
  },
  {
    "Plant": "1015",
    "MaterialCategory": "Cat B",
    "MaterialCode": "1.01E+11",
    "Material": "JB SPLIT 1500V(IEC/UL)-0.30METER -VE_30A",
    "Quantity": "37703",
    "UOM": "EA"
  },
  {
    "Plant": "1015",
    "MaterialCategory": "Cat B",
    "MaterialCode": "1.01E+11",
    "Material": "JB SPLIT 1500V(IEC/UL) CENTRE_30A",
    "Quantity": "92174",
    "UOM": "EA"
  },
  {
    "Plant": "1001",
    "MaterialCategory": "Cat B",
    "MaterialCode": "1.011E+11",
    "Material": "Potting Sealant PtA White 1.26kg/l 10kg",
    "Quantity": "5411",
    "UOM": "KG"
  },
  {
    "Plant": "1001",
    "MaterialCategory": "Cat B",
    "MaterialCode": "1.011E+11",
    "Material": "Potting Sealant PtB White 0.97kg/l 2kg",
    "Quantity": "454",
    "UOM": "KG"
  },
  {
    "Plant": "1001",
    "MaterialCategory": "Cat B",
    "MaterialCode": "1.016E+11",
    "Material": "FRONT EPE 1120MMX0.6MM",
    "Quantity": "411517",
    "UOM": "M2"
  },
  {
    "Plant": "1001",
    "MaterialCategory": "Cat B",
    "MaterialCode": "1.016E+11",
    "Material": "Back EPE 1125MMX0.60MM",
    "Quantity": "408216",
    "UOM": "M2"
  },
  {
    "Plant": "1015",
    "MaterialCategory": "Cat B",
    "MaterialCode": "1.016E+11",
    "Material": "FRONT EPE 1120MMX0.55MM",
    "Quantity": "201716",
    "UOM": "M2"
  }
]

export const scmTeamDataFromSAP = () => {
    const endpoint = API_ROUTES.DEMAND_PLANNING.GET_OPEN_SALES_ORDERS
    const options = {
        method: "GET"
    }
 
return ppcAndScmData

}

export const ppcTeamDataFromSAP = () => {
       const endpoint = API_ROUTES.DEMAND_PLANNING.GET_OPEN_SALES_ORDERS
    const options = {
        method: "GET"
    }
    return ppcAndScmData
}
