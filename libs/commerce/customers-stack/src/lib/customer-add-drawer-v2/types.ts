interface CFA {
    id: string;
    supplierName: string;
    minOrderQty: number;
    cfaCode: string;
  }
  
  export interface CompleteCustomerFormData {
    // Basic details
    firmName: string;
    name: string;
    mobile: string;
    mobile2: string;
    email: string;
    code: string;

    // Segments/Routes
    segments: '',
    routes: '',

    // Team Member
    teamMember: '',

    // Address
    address1: '',
    address2: '',
    pin: '',
    city: '',
    state: '',
    country: '',


    // // OLD CODE

    // title: string;
    // description: string;
    // price: string;
    // sku: string;
    // categories: string[];
  
    // // Organize customer
    // hsn: string;
    // upc: string;
    // headDivision: { value: string; label: string };
    division: string;
  
    // // Pricing and tax
    // mrp: string;
    // tax: { value: string; label: string };
    // taxCategory: string;
  
    // // Base unit and pack size
    // uom: { value: string; label: string };
    // packSize: string;
    // boxQty: string;
  
    // // Customer attributes
    // sortOrder: string;
    // shelfLife: string;
    // maxOrderQty: string;
    // qtyMultiplier: string;
    // expiryDate: string;
    // expiryBeforeAfter: { value: string; label: string };
    // period: { value: string; label: string };
    // conditions: string;
  
    // // Shipping and size
    // grossWeight: string;
    // netWeight: string;
    // volume: string;
  
    // // Base unit
    // baseUom?: string;
  
    // CFA multiselect dropdown
    cfas?: CFA[];
    cfaMap?: Record<string, string>;
  }
  