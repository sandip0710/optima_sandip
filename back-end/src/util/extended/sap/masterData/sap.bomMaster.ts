


export const bomMasterDataFromSAP= async () => {
    // const endpoint = API_ROUTES.MASTERDATA.GET_BOM_MASTER_DATA
    // const options = {
    //     method: "GET"
    // }

    // const response = await fetch(endpoint, options);
    // const data = await response.json();
    const data = [
  {
    "materialcode": "200400995350",
    "materialdescription": "PV MODULE SOMERA VSMH.72.535.053SM",
    "bom_description": "MASTER BOM",
    "version": 1,
    "component_material": "100112120301",
    "category": "Cat A",
    "component_material_text": "SOLARCELL-MPPDB10B182X182 7.50-7.54",
    "quantity": 72,
    "uom": "EA"
  },
  {
    "materialcode": "200400995350",
    "materialdescription": "PV MODULE SOMERA VSMH.72.535.053SM",
    "bom_description": "MASTER BOM",
    "version": 1,
    "component_material": "100300010124",
    "category": "Cat B",
    "component_material_text": "TEMPERED 3.2TX2268X1128MM GLASS(ARC)",
    "quantity": 1,
    "uom": "EA"
  }
]
return data
}
