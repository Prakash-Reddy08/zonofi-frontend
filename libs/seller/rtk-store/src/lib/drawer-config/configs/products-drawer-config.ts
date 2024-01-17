import { DrawerConfigValues, ProductDrawerKey } from '@zonofi/shared';

export const ProductsDrawerConfig: Record<ProductDrawerKey, DrawerConfigValues> =
  {
    details: {
      tabName: 'Details',
      sections: [
        {
          sectionName: 'Product Details',
          blocks: [
            {
              width: 'half',
              inputs: [
                {
                  inputType: 'textInput',
                  name: 'title',
                  label: 'Product Title',
                  required: true,
                },
                {
                  inputType: 'textInput',
                  name: 'sku',
                  label: 'SKU',
                  required: false,
                },
              ],
            },
            {
              width: 'full',
              inputs: [
                {
                  inputType: 'textInput',
                  name: 'description',
                  label: 'Description',
                  required: false,
                },
              ],
            },
            {
              width: 'half',
              inputs: [
                {
                  inputType: 'textInput',
                  name: 'upc',
                  label: 'UPC',
                  required: false,
                },
                {
                  inputType: 'textInput',
                  name: 'hsn',
                  label: 'HSN Code',
                  required: false,
                },
              ],
            },
          ],
        },
        {
          sectionName: 'Pricing & Tax',
          blocks: [
            {
              width: 'half',
              inputs: [
                {
                  inputType: 'textInput',
                  name: 'pts',
                  label: 'PTS',
                  required: false,
                },
                {
                  inputType: 'textInput',
                  name: 'ptr',
                  label: 'PTR',
                  required: false,
                },
              ],
            },
            {
              width: 'full',
              inputs: [
                {
                  inputType: 'textInput',
                  name: 'mrp',
                  label: 'MRP',
                  required: false,
                },
                {
                  inputType: 'textInput',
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
              width: 'half',
              inputs: [
                {
                  inputType: 'textInput',
                  name: 'uom',
                  label: 'Base UoM',
                  required: false,
                },
                {
                  inputType: 'textInput',
                  name: 'packSize',
                  label: 'Pack Size',
                  required: false,
                },
              ],
            },
            {
              width: 'full',
              inputs: [
                {
                  inputType: 'textInput',
                  name: 'boxQty',
                  label: 'Box Qty',
                  required: false,
                },
              ],
            },
          ],
        },
      ],
    },
    other: {
      tabName: 'Other Info',
      sections: [
        {
          sectionName: 'Stock and Sales',
          blocks: [
            {
              width: 'full',
              inputs: [
                {
                  inputType: 'textInput',
                  name: 'currentStock',
                  label: 'Current Stock',
                  required: false,
                },
                {
                  inputType: 'textInput',
                  name: 'cfaInventory',
                  label: 'CFA Inventory',
                  required: false,
                },
              ],
            },
            {
              width: 'full',
              inputs: [
                {
                  inputType: 'textInput',
                  name: 'sales',
                  label: 'Sales',
                  required: false,
                },
                {
                  inputType: 'textInput',
                  name: 'inventoryDays',
                  label: 'Inventory Days',
                  required: false,
                },
              ],
            },
          ],
        },
        {
          sectionName: 'Product Attributes',
          blocks: [
            {
              width: 'full',
              inputs: [
                {
                  inputType: 'textInput',
                  name: 'sortOrder',
                  label: 'Sort Order',
                  required: false,
                },
                {
                  inputType: 'textInput',
                  name: 'minOrderQty',
                  label: 'Min Order Qty',
                  required: false,
                },
              ],
            },
            {
              width: 'full',
              inputs: [
                {
                  inputType: 'textInput',
                  name: 'maxOrderQty',
                  label: 'Max Order Qty',
                  required: false,
                },
                {
                  inputType: 'textInput',
                  name: 'qtyMultiplier',
                  label: 'Qty Multiplier',
                  required: false,
                },
              ],
            },
            {
              width: 'full',
              inputs: [
                {
                  inputType: 'textInput',
                  name: 'expiry',
                  label: 'Product Expiry',
                  required: false,
                },
                {
                  inputType: 'textInput',
                  name: 'conditions',
                  label: 'Conditions',
                  required: false,
                },
              ],
            },
            {
              width: 'full',
              inputs: [
                {
                  inputType: 'textInput',
                  name: 'shelfLife',
                  label: 'Shelf Life',
                  required: false,
                },
              ],
            },
          ],
        },

        {
          sectionName: 'Shipping & Size',
          blocks: [
            {
              width: 'full',
              inputs: [
                {
                  inputType: 'textInput',
                  name: 'grossWeight',
                  label: 'Gross Weight',
                  required: false,
                },
                {
                  inputType: 'textInput',
                  name: 'netWeight',
                  label: 'Net Weight',
                  required: false,
                },
              ],
            },
            {
              width: 'full',
              inputs: [
                {
                  inputType: 'textInput',
                  name: 'volume',
                  label: 'Volume',
                  required: false,
                },
              ],
            },
          ],
        },
      ],
    },
  };
