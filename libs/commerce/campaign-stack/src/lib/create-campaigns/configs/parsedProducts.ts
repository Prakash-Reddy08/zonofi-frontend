import { ColumnConfig } from '@zonofi/seller-rtk-store';

export const parsedProductsList: Record<any, ColumnConfig> = {
    productTitle: {
        name: 'Product Title',
        isCheckboxField: true,
        field: 'checkboxText',
      },
      scheme: {
        name: 'Scheme',
        isComponent: true
      },
      price: {name: 'Price'},
      packSize: {name: 'Pack Size'},
      action: {
        name: '',
        alignment: 'flex-end',
        isComponent: true
      }
};
