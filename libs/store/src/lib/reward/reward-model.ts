  export interface Asset {
      id: string;
      source: string;
      preview: string;
      contentType: string;
      sequence: number;
      width: number;
      height: number;
      name: string;
      type: string;
  }

  export interface Reward {
    userId: string;
    phoneNumber: string;
    items: Items;
    statusCode: number;
    responseStatus: string;
}
  export interface Item {
      id: number;
      sku: string;
      shortDescription?: any;
      description: string;
      name: string;
      price: number;
      offerPrice: number;
      pointValue: number;
      eligibilityPercentage: number;
      eligibilityCoins: number;
      templateVariant: number;
      asset: Asset[];
      buttonText? : string
  }

  export interface Items {
      userId: string;
      mobile: string;
      coins: number;
      items: Item[];
  }





