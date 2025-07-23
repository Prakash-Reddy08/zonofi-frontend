export enum SortDirection {
  ASCENDING = 'ASC',
  DESCENDING = 'DESC',
}

export enum OrderStatusEnum {
  ADDING_ITEMS = 'AddingItems',
  SUBMITTED_BY_CUSTOMER = 'SubmittedByCustomer',
  APPROVED = 'Approved',
  CANCELLED = 'Cancelled',
}

export enum DividerColorVariant {
  DEFAULT = 'default',
  PRIMARY = 'primary',
  SECONDARY = 'secondary',
}

export enum CatalogueView {
  ListWithImagesView = 'ListWithImagesView',
  ThumbnailView = 'ThumbnailView',
  ListView = 'ListView',
}

export enum OrderProductUpdateType {
  PRICE = 'price',
  QUANTITY = 'quantity',
}

export enum OrderProductActionType {
  EDIT = 'Edit',
  DELETE = 'Delete',
  REMOVE = 'Remove',
}

export enum PromotionTypes {
  PRODUCT_DISCOUNT = 'product_discount',
  BUYXGETY = 'buy_x_get_y_free',
}

export enum PricingType {
  CUSTOMER = 'customer',
  CFA = 'cfa',
}

export enum InvoiceStatusEnum {
  PENDING = 'pending',
  PARTIAL = 'partial',
  PAID = 'paid',
  CANCELLED = 'cancelled',
}

export enum IssueStatusEnum {
  OPEN = 'open',
  CLOSED = 'closed',
}

export enum InvoiceInteractionStatus {
  SEEN = 'seen',
  ENGAGED = 'engaged',
  SENT = 'sent',
}

export type DiscountType = 'percent' | 'direct';
export type OrderDiscountLevel = 'item' | 'order';
export type SelectionModeType = 'single' | 'multiple';
