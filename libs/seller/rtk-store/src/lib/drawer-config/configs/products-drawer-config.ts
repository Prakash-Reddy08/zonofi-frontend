import { DrawerConfigValues, ProductDrawerKey } from '@zonofi/shared';

export const ProductsDrawerConfig: Record<
  ProductDrawerKey,
  DrawerConfigValues
> = {
  details: {
    tabName: 'Details',
    sections: [
      {
        sectionName: 'Product Details',
        blocks: [
          {
            inputs: [
              {
                inputType: 'textInput',
                name: 'title',
                label: 'Product Name',
                required: false,
                placeholder: 'Enter product name',
              },
            ],
          },
          {
            inputs: [
              {
                inputType: 'textInput',
                name: 'sku',
                label: 'SKU Code',
                required: false,
                placeholder: 'Ex: 312068116462271666',
              },
            ],
          },
          {
            inputs: [
              {
                inputType: 'textInput',
                name: 'description',
                label: 'Description',
                required: false,
                placeholder: 'Enter description',
              },
            ],
          },
          {
            inputs: [
              {
                inputType: 'textInput',
                name: 'upc',
                label: 'UPC Code',
                required: false,
                placeholder: 'Ex: DR394883F',
              },
              {
                inputType: 'textInput',
                name: 'hsn',
                label: 'HSN Code',
                required: false,
                placeholder: 'Ex: DR394883F',
              },
            ],
          },
          {
            inputs: [
              {
                inputType: 'dropdownInput',
                name: 'headDivision',
                label: 'Header Division',
                required: false,
                placeholder: 'Select',
              },
            ],
          },
          {
            inputs: [
              {
                inputType: 'dropdownInput',
                name: 'division',
                label: 'Division',
                required: false,
                placeholder: 'Select Division',
              },
            ],
          },
        ],
      },
      {
        sectionName: 'Pricing & Tax',
        blocks: [
          {
            inputs: [
              {
                inputType: 'textInput',
                name: 'pts',
                label: 'Buyer Price',
                required: false,
                placeholder: '0.00',
              },
              {
                inputType: 'textInput',
                name: 'ptr',
                label: 'PTR (Price to Retailer)',
                required: false,
                placeholder: '0.00',
              },
            ],
          },
          {
            inputs: [
              {
                inputType: 'textInput',
                name: 'mrp',
                label: 'MRP (Maximum Retail Price)',
                required: false,
                placeholder: '0.00',
              },
              {
                inputType: 'dropdownInput',
                name: 'tax',
                label: 'Tax Category',
                required: false,
              },
            ],
          },
        ],
      },
      {
        sectionName: 'Base Unit & Pack Size',
        blocks: [
          {
            inputs: [
              {
                inputType: 'textInput',
                name: 'uom',
                label: 'Base Unit of Measurement',
                required: false,
                placeholder: 'Ex: Pcs',
              },
              {
                inputType: 'textInput',
                name: 'packSize',
                label: 'Pack Size',
                required: false,
                placeholder: 'Ex: 1',
              },
            ],
          },
          {
            inputs: [
              {
                inputType: 'textInput',
                name: 'boxQty',
                label: 'Box Quantity',
                required: false,
                placeholder: 'Ex: 10',
              },
            ],
          },
        ],
      },
    ],
  },
  inventory: {
    tabName: 'Inventory',
    sections: [
      {
        sectionName: 'Stock and Sales',
        blocks: [
          {
            inputs: [
              {
                inputType: 'textInput',
                name: 'currentStock',
                label: 'Current Stock',
                required: false,
                placeholder: '0',
              },
              {
                inputType: 'textInput',
                name: 'cfaInventory',
                label: 'CFA Inventory',
                required: false,
                placeholder: '0',
              },
            ],
          },
          {
            inputs: [
              {
                inputType: 'textInput',
                name: 'sales',
                label: 'Sales',
                required: false,
                placeholder: '0',
              },
              {
                inputType: 'textInput',
                name: 'inventoryDays',
                label: 'Inventory Days',
                required: false,
                placeholder: '0',
              },
            ],
          },
        ],
      },
      {
        sectionName: 'Product Attributes',
        blocks: [
          {
            inputs: [
              {
                inputType: 'textInput',
                name: 'sortOrder',
                label: 'Sort Order',
                required: false,
                placeholder: 'Ex: 1',
              },
              {
                inputType: 'textInput',
                name: 'minOrderQty',
                label: 'Minimum Order Quantity',
                required: false,
                placeholder: 'Ex: 10',
              },
            ],
          },
          {
            inputs: [
              {
                inputType: 'textInput',
                name: 'maxOrderQty',
                label: 'Maximum Order Quantity',
                required: false,
                placeholder: 'Ex: 100',
              },
              {
                inputType: 'textInput',
                name: 'qtyMultiplier',
                label: 'Quantity Multiplier',
                required: false,
                placeholder: 'Ex: 2',
              },
            ],
          },
          {
            inputs: [
              {
                inputType: 'textInput',
                name: 'expiry',
                label: 'Product Expiry',
                required: false,
                placeholder: 'MM/YYYY',
              },
              {
                inputType: 'textInput',
                name: 'shelfLife',
                label: 'Shelf Life',
                required: false,
              },
            ],
          },
          {
            inputs: [
              {
                inputType: 'textInput',
                name: 'conditions',
                label: 'Conditions',
                required: false,
                placeholder: 'Enter few conditions',
              },
            ],
          },
        ],
      },

      {
        sectionName: 'Shipping & Size',
        blocks: [
          {
            inputs: [
              {
                inputType: 'textInput',
                name: 'grossWeight',
                label: 'Gross Weight',
                required: false,
                placeholder: 'Ex: 1.2kg',
              },
              {
                inputType: 'textInput',
                name: 'netWeight',
                label: 'Net Weight',
                required: false,
                placeholder: 'Ex: 1kg',
              },
            ],
          },
          {
            inputs: [
              {
                inputType: 'textInput',
                name: 'volume',
                label: 'Volume',
                required: false,
                placeholder: 'Ex: 1',
              },
            ],
          },
        ],
      },
    ],
  },
  cfa: {
    tabName: 'CFA',
  },
};
