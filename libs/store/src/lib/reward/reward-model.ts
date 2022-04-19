export interface Reward {
  userId: string;
  workspaceId: string;
  mobile: string;
  items: Item[];
  statusCode: number;
  responseStatus: string;
}

export interface Item {
  id: number;
  name: string;
  shortDescription: string;
  description: string;
  price: number;
  offerPrice: number;
  pointValue: number;
  eligibilityPercentage: number;
  eligibilityCoins: number;
  buttonText: string;
  variant: number;
  media: Media[];
}

export interface Media {
  url: string;
  contentType: string;
  sequence: number;
  sizeW: number;
  sizeH: number;
  description: string;
  isDefault?: boolean;
}

export interface Coins {
  coins:          number;
  statusCode:     number;
  responseStatus: string;
}
