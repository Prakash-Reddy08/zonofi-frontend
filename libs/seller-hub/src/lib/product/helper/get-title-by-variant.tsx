import { ProductCardVariant } from '@zonofi/zono-money-store';

export function getTitleByVariant(
  variant: ProductCardVariant,
  customerName: string
): string {
  switch (variant) {
    case 'order-add':
      return `Add Products to ${customerName}`;
    case 'order-map':
      return `Map Products for ${customerName}`;
    case 'stock':
      return `View Stock for ${customerName}`;
    case 'edit-price':
      return `Edit Prices for ${customerName}`;
    case 'order-replace':
      return `Replace Products for ${customerName}`;
    default:
      return `Order for ${customerName}`;
  }
}
