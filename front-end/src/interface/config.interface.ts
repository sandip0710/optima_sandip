export interface DocumentName {
    id: string;
    name: string;
  }
  
  export interface Material {
    id: string;
    name: string;
  }
  
  export interface DocumentRequirement {
    id: string;
    required: boolean;
    documentName: DocumentName;
    material: Material;
  }
  
  export interface ProductWithDocuments {
    id: string;
    name: string;
    documentRequirements: DocumentRequirement[];
  }
  