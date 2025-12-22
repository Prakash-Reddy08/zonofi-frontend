export type TurnoverSchemeDetailsDrawerStatus =
  | 'Active'
  | 'Expired'
  | 'Upcoming';

export type TurnoverSchemeDetailsDrawerProduct = {
  id: string;
  name: string;
  sku: string;
  imageUrl?: string;
};

export type TurnoverSchemeDetailsDrawerRules = {
  products: TurnoverSchemeDetailsDrawerProduct[];
  categories: string[];
  customerSegments: string[];
  operators: {
    betweenProductsAndCategories: 'OR' | 'AND';
    betweenCategoriesAndSegments: 'OR' | 'AND';
  };
};

export type TurnoverSchemeDetailsDrawerSlab = {
  slabId: 'slab-1' | 'slab-2' | 'slab-3';
  slabName: string;
  reachAmount: number;
  rewardTitle: string;
};

export type TurnoverSchemeDetailsDrawerSummary = {
  schemeName: string;
  status: TurnoverSchemeDetailsDrawerStatus;
  schemeCode: string;
  description: string;
  validityLabel: string;
};

export type TurnoverSchemeDetailsDrawerData = {
  summary: TurnoverSchemeDetailsDrawerSummary;
  rules: TurnoverSchemeDetailsDrawerRules;
  slabs: TurnoverSchemeDetailsDrawerSlab[];
};

export const useTurnoverSchemeDetailsDrawer =
  (): TurnoverSchemeDetailsDrawerData => {
    return {
      summary: {
        schemeName: 'CHRISTMAS 90',
        status: 'Active',
        schemeCode: 'Scmo1',
        description: '-',
        validityLabel: '19/08/2025 - 20/01/2026 (150 days)',
      },
      rules: {
        products: [
          {
            id: 'sku-1',
            name: 'Fiber Cement roof',
            sku: 'SKU11212',
          },
          {
            id: 'sku-2',
            name: 'BirlaNu Tough Tile Grout',
            sku: 'SKU11212',
          },
          {
            id: 'sku-3',
            name: 'Fiber Cement roof',
            sku: 'SKU11212',
          },
          {
            id: 'sku-4',
            name: 'Fiber Cement roof',
            sku: 'SKU11212',
          },
        ],
        categories: ['Roofing', 'Walls', 'Cement', 'Tiles', 'Marbles'],
        customerSegments: [
          'Roofing Customers',
          'Plumbing Customers',
          'Water Tank Customers',
        ],
        operators: {
          betweenProductsAndCategories: 'OR',
          betweenCategoriesAndSegments: 'AND',
        },
      },
      slabs: [
        {
          slabId: 'slab-1',
          slabName: 'Slab 1',
          reachAmount: 40000,
          rewardTitle: 'Apple TV',
        },
        {
          slabId: 'slab-2',
          slabName: 'Slab 2',
          reachAmount: 60000,
          rewardTitle: 'Samsung Washing Machine',
        },
        {
          slabId: 'slab-3',
          slabName: 'Slab 3',
          reachAmount: 100000,
          rewardTitle: 'Trip to Malaysia',
        },
      ],
    };
  };
