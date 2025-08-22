export const bomMasterDataFromSAP = async (materialkey?: string) => {
    const baseUrl = process.env.BOM_API_BASE_URL || "https://vslddmrpbommaster-5rknzqggma-el.a.run.app";
    const url = new URL("/", baseUrl);
    if (materialkey) {
        url.searchParams.set("materialkey", materialkey);
    }

    const response = await fetch(url.toString(), { method: "GET" });
    const raw = await response.json();

    // Unwrap common envelope shapes
    const maybeArray = Array.isArray(raw)
        ? raw
        : Array.isArray((raw as any)?.data)
        ? (raw as any).data
        : Array.isArray((raw as any)?.result)
        ? (raw as any).result
        : Array.isArray((raw as any)?.records)
        ? (raw as any).records
        : Array.isArray((raw as any)?.items)
        ? (raw as any).items
        : Array.isArray((raw as any)?.Items)
        ? (raw as any).Items
        : Array.isArray((raw as any)?.rows)
        ? (raw as any).rows
        : [raw];

    const normalizeKey = (key: string) => key.replace(/\s+/g, "").replace(/[_-]/g, "").toLowerCase();
    const pickValue = (obj: any, candidates: string[]) => {
        for (const c of candidates) {
            if (c in obj && obj[c] != null && obj[c] !== "") return obj[c];
        }
        // try normalized key lookup
        const normalized = Object.fromEntries(
            Object.entries(obj).map(([k, v]) => [normalizeKey(k), v])
        );
        for (const c of candidates) {
            const nk = normalizeKey(c);
            if (nk in normalized && normalized[nk] != null && normalized[nk] !== "") return normalized[nk];
        }
        return "";
    };

    const mapped = maybeArray.map((r: any) => {
        const materialcode = pickValue(r, [
            "Material_code",
            "MaterialCode",
            "Material code",
            "material_code",
            "materialcode",
        ]);
        const materialdescription = pickValue(r, [
            "Material_Text",
            "MaterialText",
            "Material text",
            "material_description",
            "materialdescription",
        ]);
        const bom_description = pickValue(r, [
            "BOM_Description",
            "BOMDescription",
            "BOM Description",
            "bom_description",
        ]);
        let version = pickValue(r, [
            "Version",
            "version",
            "BOM_Version",
            "Bom_Version",
            "BOMVersion",
            "BomVersion",
            "bom_version",
            "Version_No",
            "VersionNo",
            "Revision",
            "revision",
            "Rev",
            "rev",
        ]);
        if (!version && bom_description) {
            const rdMatch = /\bRD\d+\b/i.exec(bom_description);
            const vMatch = /\bV\d+\b/i.exec(bom_description);
            const revMatch = /\brev(?:ision)?[:\s-]*([A-Za-z0-9._-]+)\b/i.exec(bom_description);
            if (rdMatch) version = rdMatch[0].toUpperCase();
            else if (vMatch) version = vMatch[0].toUpperCase();
            else if (revMatch) version = revMatch[1].toUpperCase();
        }
        const raw_component_material = pickValue(r, [
            "Component_Material",
            "ComponentMaterial",
            "Component Material",
            "component_material",
        ]);
        let component_material = raw_component_material;
        if (component_material !== undefined && component_material !== null) {
            const strVal = String(component_material);
            component_material = strVal.replace(/^0{6}(?=\d)/, "");
        }
        const category = pickValue(r, [
            "MaterialCategory",
            "Material_Category",
            "Material Category",
            "category",
        ]);
        const component_material_text = pickValue(r, [
            "Component_Material_Text",
            "ComponentMaterialText",
            "Component Material Text",
            "component_material_text",
        ]);
        const quantity = pickValue(r, ["Quantity", "quantity"]);
        const uom = pickValue(r, [
            "Component_UOM",
            "UOM",
            "uom",
        ]);
        const material_key = pickValue(r, [
            "Material_key",
            "MaterialKey",
            "Material key",
            "material_key",
            "materialkey",
        ]);

        return {
            materialcode,
            materialdescription,
            bom_description,
            version,
            material_key,
            component_material,
            category,
            component_material_text,
            quantity,
            uom,
        };
    });

    return mapped;
}
