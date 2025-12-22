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

export type TurnoverSchemeRuleLogic = 'ALL' | 'ANY';

export type TurnoverSchemeDetailsDrawerRuleRowLabel =
  | 'Categories'
  | 'Product/SKU'
  | 'Customer Segments'
  | string;

export type TurnoverSchemeDetailsDrawerRuleRow = {
  id: string;
  label: TurnoverSchemeDetailsDrawerRuleRowLabel;
  values: string[];
};

export type TurnoverSchemeDetailsDrawerRuleGroup = {
  id: string;
  title: string;
  logic: TurnoverSchemeRuleLogic;
  rows: TurnoverSchemeDetailsDrawerRuleRow[];
  draggable?: boolean;
  subGroups?: TurnoverSchemeDetailsDrawerRuleGroup[];
};

export type TurnoverSchemeDetailsDrawerRules = {
  headerLogic: TurnoverSchemeRuleLogic;
  groups: TurnoverSchemeDetailsDrawerRuleGroup[];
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
        headerLogic: 'ALL',
        groups: [
          {
            id: 'group-1',
            title: 'Group 1',
            logic: 'ALL',
            rows: [
              {
                id: 'g1-categories',
                label: 'Categories',
                values: ['Roofing', 'Walls', 'Cement', 'Tiles', 'Marbles'],
              },
              {
                id: 'g1-products',
                label: 'Product/SKU',
                values: [
                  'Fiber Cement roof',
                  'BirlaNu Tough Tile',
                  'Fiber Cement roof',
                  'BirlaNu Tough Tile',
                  'Fiber Cement roof',
                ],
              },
              {
                id: 'g1-segments',
                label: 'Customer Segments',
                values: [
                  'Roofing Customers',
                  'Plumbing Customers',
                  'Water Tank Customers',
                ],
              },
            ],
          },
          {
            id: 'group-2',
            title: 'Group 2',
            logic: 'ANY',
            rows: [],
            subGroups: [
              {
                id: 'group-2-1',
                title: 'Group 2.1',
                logic: 'ALL',
                rows: [
                  {
                    id: 'g21-categories',
                    label: 'Categories',
                    values: ['Roofing', 'Walls', 'Cement', 'Tiles', 'Marbles'],
                  },
                  {
                    id: 'g21-products',
                    label: 'Product/SKU',
                    values: [
                      'Fiber Cement roof',
                      'BirlaNu Tough Tile',
                      'Fiber Cement roof',
                      'BirlaNu Tough Tile',
                      'Fiber Cement roof',
                    ],
                  },
                  {
                    id: 'g21-segments',
                    label: 'Customer Segments',
                    values: [
                      'Roofing Customers',
                      'Plumbing Customers',
                      'Water Tank Customers',
                    ],
                  },
                ],
              },
              {
                id: 'group-2-2',
                title: 'Group 2.2',
                logic: 'ALL',
                rows: [],
                subGroups: [
                  {
                    id: 'group-2-2-1',
                    title: 'Group 2.2.1',
                    logic: 'ALL',
                    rows: [
                      {
                        id: 'g221-categories',
                        label: 'Categories',
                        values: [
                          'Roofing',
                          'Walls',
                          'Cement',
                          'Tiles',
                          'Marbles',
                        ],
                      },
                      {
                        id: 'g221-products',
                        label: 'Product/SKU',
                        values: [
                          'Fiber Cement roof',
                          'BirlaNu Tough Tile',
                          'Fiber Cement roof',
                          'BirlaNu Tough Tile',
                          'Fiber Cement roof',
                        ],
                      },
                    ],
                  },
                  {
                    id: 'group-2-2-2',
                    title: 'Group 2.2.2',
                    logic: 'ALL',
                    draggable: true,
                    rows: [
                      {
                        id: 'g222-categories-1',
                        label: 'Categories',
                        values: [
                          'Roofing',
                          'Walls',
                          'Cement',
                          'Tiles',
                          'Marbles',
                        ],
                      },
                      {
                        id: 'g222-categories-2',
                        label: 'Categories',
                        values: [
                          'Roofing',
                          'Walls',
                          'Cement',
                          'Tiles',
                          'Marbles',
                        ],
                      },
                    ],
                  },
                ],
              },
            ],
          },
        ],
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
