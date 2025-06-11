export interface ProductDetails {
  sku: string;
  name: string;
  price: number;
  image: string;
  description: string;
  tags: string[];
  hsnCode: string;
  pricing: {
    sellingPrice: number;
    mrp: number;
    taxCategory: string;
  };
  packInfo: {
    baseUom: string;
    packSize: number;
    boxQuantity: number;
  };
}

export interface CFA {
  id: string;
  name: string;
  phone: string;
  moq: number;
  stock: number;
  avatarColor: 'blue' | 'green' | 'orange';
}

export interface ProductImage {
  url: string;
  alt: string;
}
