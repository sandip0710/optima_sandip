import { API_ROUTES } from "../../api.constant"




export const tocFaltaDataFromSAP = async () => {

    const endpoint = API_ROUTES.DEMAND_PLANNING.GET_OPEN_SALES_ORDERS
    const options = {
        method: "GET"
    }
    // const response = await fetch(endpoint, options);
    // const data = await response.json();
    const data = [
        {
            "Category": "Cat A",
            "Material": "SOLARCELL-MNTDB16B183.75X182.2 8.28-8.32",
            "UOM": "EA",
            "Norm": 5074434,
            "TechnicalStock": 0,
            "GIT": 0,
            "LC": 0,
            "EconomicStock": 0,
            "Plant": "Falta",
            "MaterialCode": "1.00123E+11"
        },
        {
            "Category": "Cat A",
            "Material": "SOLARCELL-MNTDB16B183.75X182.2 8.33-8.37",
            "UOM": "EA",
            "Norm": 5074434,
            "TechnicalStock": 2273,
            "GIT": 0,
            "LC": 33600,
            "EconomicStock": 35873,
            "Plant": "Falta",
            "MaterialCode": "1.00123E+11"
        },
        {
            "Category": "Cat A",
            "Material": "SOLARCELL-MNTDB16B183.75X182.2 8.38-8.42",
            "UOM": "EA",
            "Norm": 5074434,
            "TechnicalStock": 1695,
            "GIT": 0,
            "LC": 576000,
            "EconomicStock": 577695,
            "Plant": "Falta",
            "MaterialCode": "1.00123E+11"
        },
        {
            "Category": "Cat A",
            "Material": "SOLARCELL-MNTDB16B183.75X182.2 8.43-8.47",
            "UOM": "EA",
            "Norm": 5074434,
            "TechnicalStock": 2983100,
            "GIT": 0,
            "LC": 2365440,
            "EconomicStock": 5348540,
            "Plant": "Falta",
            "MaterialCode": "1.00123E+11"
        },
        {
            "Category": "Cat B",
            "Material": "TEMPERED 2TX2272X1128MM GLASS(ARC)",
            "UOM": "EA",
            "Norm": 281913,
            "TechnicalStock": 65050,
            "GIT": 5700,
            "LC": 47500,
            "EconomicStock": 118250,
            "Plant": "Falta",
            "MaterialCode": "1.003E+11"
        },
        {
            "Category": "Cat B",
            "Material": "TEMPERED 2TX2272X1128MM SLOTTED(N-ARC)_W",
            "UOM": "EA",
            "Norm": 281913.04,
            "TechnicalStock": 59800,
            "GIT": 5700,
            "LC": 47500,
            "EconomicStock": 113000,
            "Plant": "Falta",
            "MaterialCode": "1.003E+11"
        },
        {
            "Category": "Cat B",
            "Material": "BACK EVA TRANSPT FCURE 0.50MM 1125MM",
            "UOM": "M2",
            "Norm": 718878.26,
            "TechnicalStock": 387585,
            "GIT": 0,
            "LC": 678240,
            "EconomicStock": 1065825,
            "Plant": "Falta",
            "MaterialCode": "1.005E+11"
        },
        {
            "Category": "Cat B",
            "Material": "BUS RIBBON 4MMX350 MN",
            "UOM": "KG",
            "Norm": 10712.7,
            "TechnicalStock": 240.19,
            "GIT": 0,
            "LC": 4000,
            "EconomicStock": 4240.19,
            "Plant": "Falta",
            "MaterialCode": "1.006E+11"
        },
        {
            "Category": "Cat B",
            "Material": "Sealant White 270kg",
            "UOM": "KG",
            "Norm": 94440.87,
            "TechnicalStock": 71820,
            "GIT": 0,
            "LC": 270,
            "EconomicStock": 72090,
            "Plant": "Falta",
            "MaterialCode": "1.008E+11"
        },
        {
            "Category": "Cat B",
            "Material": "AL.FRAME(S)-1134X30X4MM-GLUE",
            "UOM": "EA",
            "Norm": 563826,
            "TechnicalStock": 282004,
            "GIT": 0,
            "LC": 180000,
            "EconomicStock": 462004,
            "Plant": "Falta",
            "MaterialCode": "1.009E+11"
        },
        {
            "Category": "Cat B",
            "Material": "AL.FRAME(L)-2278X30X30X4MM-GLUE",
            "UOM": "EA",
            "Norm": 563826,
            "TechnicalStock": 45600,
            "GIT": 0,
            "LC": 99482,
            "EconomicStock": 145082,
            "Plant": "Falta",
            "MaterialCode": "1.009E+11"
        },
        {
            "Category": "Cat B",
            "Material": "JB SPLIT 1500V(IEC/UL) CENTRE_30A",
            "UOM": "EA",
            "Norm": 281913.04,
            "TechnicalStock": 348754,
            "GIT": 0,
            "LC": 150000,
            "EconomicStock": 498754,
            "Plant": "Falta",
            "MaterialCode": "1.01E+11"
        },
        {
            "Category": "Cat B",
            "Material": "JB SPLIT 1500V(IEC)-1.4M_-VE_30A",
            "UOM": "EA",
            "Norm": 281913.04,
            "TechnicalStock": 0,
            "GIT": 0,
            "LC": 60000,
            "EconomicStock": 60000,
            "Plant": "Falta",
            "MaterialCode": "1.01E+11"
        },
        {
            "Category": "Cat B",
            "Material": "JB SPLIT 1500V(IEC )-1.4M_+VE_30A",
            "UOM": "EA",
            "Norm": 281913.04,
            "TechnicalStock": 0,
            "GIT": 0,
            "LC": 60000,
            "EconomicStock": 60000,
            "Plant": "Falta",
            "MaterialCode": "1.01E+11"
        },
        {
            "Category": "Cat B",
            "Material": "Potting Sealant PtA White 1.26kg/l 10kg",
            "UOM": "KG",
            "Norm": 5638.26,
            "TechnicalStock": 590,
            "GIT": 0,
            "LC": 1900,
            "EconomicStock": 2490,
            "Plant": "Falta",
            "MaterialCode": "1.011E+11"
        },
        {
            "Category": "Cat B",
            "Material": "Potting Sealant PtB White 0.97kg/l 2kg",
            "UOM": "KG",
            "Norm": 1409.57,
            "TechnicalStock": 550,
            "GIT": 0,
            "LC": 841,
            "EconomicStock": 1391,
            "Plant": "Falta",
            "MaterialCode": "1.011E+11"
        },
        {
            "Category": "Cat B",
            "Material": "FRONT EPE 1120MMX0.55MM",
            "UOM": "M2",
            "Norm": 732973.91,
            "TechnicalStock": 310397,
            "GIT": 0,
            "LC": 19353.6,
            "EconomicStock": 329750.6,
            "Plant": "Falta",
            "MaterialCode": "1.016E+11"
        }
    ]
    return data

}

export const tocChennaiDataFromSAP = async () => {

    const endpoint = API_ROUTES.DEMAND_PLANNING.GET_OPEN_SALES_ORDERS
    const options = {
        method: "GET"
    }
    // const response = await fetch(endpoint, options);
    // const data = await response.json();
    const data = [
        {
            "Category": "Cat A",
            "Material": "SOLARCELL-MNTDB16B183.75X182.2 8.28-8.32",
            "UOM": "EA",
            "Norm": 5074434,
            "TechnicalStock": 0,
            "GIT": 0,
            "LC": 0,
            "EconomicStock": 0,
            "Plant": "Chennai",
            "MaterialCode": "1.00123E+11"
        },
        {
            "Category": "Cat A",
            "Material": "SOLARCELL-MNTDB16B183.75X182.2 8.33-8.37",
            "UOM": "EA",
            "Norm": 5074434,
            "TechnicalStock": 2273,
            "GIT": 0,
            "LC": 33600,
            "EconomicStock": 35873,
            "Plant": "Chennai",
            "MaterialCode": "1.00123E+11"
        },
        {
            "Category": "Cat A",
            "Material": "SOLARCELL-MNTDB16B183.75X182.2 8.38-8.42",
            "UOM": "EA",
            "Norm": 5074434,
            "TechnicalStock": 1695,
            "GIT": 0,
            "LC": 576000,
            "EconomicStock": 577695,
            "Plant": "Chennai",
            "MaterialCode": "1.00123E+11"
        },
        {
            "Category": "Cat A",
            "Material": "SOLARCELL-MNTDB16B183.75X182.2 8.43-8.47",
            "UOM": "EA",
            "Norm": 5074434,
            "TechnicalStock": 2983100,
            "GIT": 0,
            "LC": 2365440,
            "EconomicStock": 5348540,
            "Plant": "Chennai",
            "MaterialCode": "1.00123E+11"
        },
        {
            "Category": "Cat B",
            "Material": "TEMPERED 2TX2272X1128MM GLASS(ARC)",
            "UOM": "EA",
            "Norm": 281913,
            "TechnicalStock": 65050,
            "GIT": 5700,
            "LC": 47500,
            "EconomicStock": 118250,
            "Plant": "Chennai",
            "MaterialCode": "1.003E+11"
        },
        {
            "Category": "Cat B",
            "Material": "TEMPERED 2TX2272X1128MM SLOTTED(N-ARC)_W",
            "UOM": "EA",
            "Norm": 281913.04,
            "TechnicalStock": 59800,
            "GIT": 5700,
            "LC": 47500,
            "EconomicStock": 113000,
            "Plant": "Chennai",
            "MaterialCode": "1.003E+11"
        },
        {
            "Category": "Cat B",
            "Material": "BACK EVA TRANSPT FCURE 0.50MM 1125MM",
            "UOM": "M2",
            "Norm": 718878.26,
            "TechnicalStock": 387585,
            "GIT": 0,
            "LC": 678240,
            "EconomicStock": 1065825,
            "Plant": "Chennai",
            "MaterialCode": "1.005E+11"
        },
        {
            "Category": "Cat B",
            "Material": "BUS RIBBON 4MMX350 MN",
            "UOM": "KG",
            "Norm": 10712.7,
            "TechnicalStock": 240.19,
            "GIT": 0,
            "LC": 4000,
            "EconomicStock": 4240.19,
            "Plant": "Chennai",
            "MaterialCode": "1.006E+11"
        },
        {
            "Category": "Cat B",
            "Material": "Sealant White 270kg",
            "UOM": "KG",
            "Norm": 94440.87,
            "TechnicalStock": 71820,
            "GIT": 0,
            "LC": 270,
            "EconomicStock": 72090,
            "Plant": "Chennai",
            "MaterialCode": "1.008E+11"
        },
        {
            "Category": "Cat B",
            "Material": "AL.FRAME(S)-1134X30X4MM-GLUE",
            "UOM": "EA",
            "Norm": 563826,
            "TechnicalStock": 282004,
            "GIT": 0,
            "LC": 180000,
            "EconomicStock": 462004,
            "Plant": "Chennai",
            "MaterialCode": "1.009E+11"
        },
        {
            "Category": "Cat B",
            "Material": "AL.FRAME(L)-2278X30X30X4MM-GLUE",
            "UOM": "EA",
            "Norm": 563826,
            "TechnicalStock": 45600,
            "GIT": 0,
            "LC": 99482,
            "EconomicStock": 145082,
            "Plant": "Chennai",
            "MaterialCode": "1.009E+11"
        },
        {
            "Category": "Cat B",
            "Material": "JB SPLIT 1500V(IEC/UL) CENTRE_30A",
            "UOM": "EA",
            "Norm": 281913.04,
            "TechnicalStock": 348754,
            "GIT": 0,
            "LC": 150000,
            "EconomicStock": 498754,
            "Plant": "Chennai",
            "MaterialCode": "1.01E+11"
        },
        {
            "Category": "Cat B",
            "Material": "JB SPLIT 1500V(IEC)-1.4M_-VE_30A",
            "UOM": "EA",
            "Norm": 281913.04,
            "TechnicalStock": 0,
            "GIT": 0,
            "LC": 60000,
            "EconomicStock": 60000,
            "Plant": "Chennai",
            "MaterialCode": "1.01E+11"
        },
        {
            "Category": "Cat B",
            "Material": "JB SPLIT 1500V(IEC )-1.4M_+VE_30A",
            "UOM": "EA",
            "Norm": 281913.04,
            "TechnicalStock": 0,
            "GIT": 0,
            "LC": 60000,
            "EconomicStock": 60000,
            "Plant": "Chennai",
            "MaterialCode": "1.01E+11"
        },
        {
            "Category": "Cat B",
            "Material": "Potting Sealant PtA White 1.26kg/l 10kg",
            "UOM": "KG",
            "Norm": 5638.26,
            "TechnicalStock": 590,
            "GIT": 0,
            "LC": 1900,
            "EconomicStock": 2490,
            "Plant": "Chennai",
            "MaterialCode": "1.011E+11"
        },
        {
            "Category": "Cat B",
            "Material": "Potting Sealant PtB White 0.97kg/l 2kg",
            "UOM": "KG",
            "Norm": 1409.57,
            "TechnicalStock": 550,
            "GIT": 0,
            "LC": 841,
            "EconomicStock": 1391,
            "Plant": "Chennai",
            "MaterialCode": "1.011E+11"
        },
        {
            "Category": "Cat B",
            "Material": "FRONT EPE 1120MMX0.55MM",
            "UOM": "M2",
            "Norm": 732973.91,
            "TechnicalStock": 310397,
            "GIT": 0,
            "LC": 19353.6,
            "EconomicStock": 329750.6,
            "Plant": "Chennai",
            "MaterialCode": "1.016E+11"
        }
    ]
    return data

}