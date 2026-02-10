import React from 'react';
import ProductHeader from './ProductHeader';
import { SHARED_LOTTIES, SHARED_SVGS } from '@zonofi/shared';
import './DetailsTab.scss';
import {
  CategoryFilterItem,
  Facet,
  Promotion,
  ProductSegment,
} from '@zonofi/seller-rtk-store';
import { Player } from '@lottiefiles/react-lottie-player';
import { ProductInfoTooltip } from '../product-info-tooltip/product-info-tooltip';
import moment from 'moment';

export interface Product {
  sku: string;
  name: string;
  packSize: string;
  taxCategory: string;
  price: string;
  tags: string[];
  description: string;
  hsnCode?: string;
  upcCode?: string;
  baseUom: string;
  packSizeValue: string;
  boxQuantity: string;
  stockOnHand?: string;
  isFreeProduct?: boolean;
  segments: ProductSegment[];
  qtyMultiplier?: any;
  maxOrderQty?: any;
  expiryDate?: string;
  minRemShelfLife?: any;
  condition?: string;
  sortOrder?: any;
  grossWeight?: any;
  netWeight?: any;
  volume?: any;
  redirectUrl?: string;
  MRP?: string;
  promotions?: Promotion[];
  collections?: any;
  categories?: CategoryFilterItem[];
  facets?: Facet[];
  // headerDivsion?: {
  //   id: string;
  //   code: string;
  //   name: string;
  // };
  headerDivsion?: { value: string; label: string } | null;
  divisions?: string;
}
interface DetailsTabProps {
  product: Product;
  onOpenEditDrawer?: () => void;
}

const DetailsTab: React.FC<DetailsTabProps> = ({
  product,
  onOpenEditDrawer,
}) => {
  const [expandedIndex, setExpandedIndex] = React.useState<number | null>(null);

  const togglePromotion = (index: number) => {
    setExpandedIndex((prevIndex) => (prevIndex === index ? null : index));
  };

  return (
    <div className="details-tab primary-font-regular">
      <div className="details-tab-item details-tab-item-product">
        <ProductHeader product={product} imgSize="600" />
        <div className="details-tab-item-product-details">
          <span className="details-tab-item-product-details-heading primary-font-regular">
            Description
          </span>
          <span className="details-tab-item-product-details-text primary-font-regular">
            {product?.description ? product?.description : '-'}
          </span>
        </div>
        {/* <div className="details-tab-item-product-details">
          <span className="details-tab-item-product-details-heading primary-font-regular">
            HSN Code
          </span>
          <span className="details-tab-item-product-details-text primary-font-regular">
            {product?.hsnCode ? product?.hsnCode : '-'}
          </span>
        </div> */}
      </div>
      {product?.promotions &&
        product?.promotions?.length > 0 &&
        (() => {
          if (product?.promotions?.length === 1) {
            const promotion = product?.promotions[0];
            let type: 'free' | 'discount' | null = null;
            if (promotion?.promotionType === 'buy_x_get_y_free') {
              type = 'free';
            } else if (promotion?.promotionType === 'product_discount') {
              type = 'discount';
            }
            return (
              <div className="details-tab-item seller-font-size-regular">
                <div className="details-tab-item-header">
                  <span className="details-tab-item-header-heading primary-font-semibold">
                    {`Active Schemes`}
                  </span>
                </div>
                <div className="details-tab-item-scheme-container scheme-open">
                  <div className="details-tab-item-scheme-container-header">
                    <div className="details-tab-item-scheme-container-header-body">
                      <div
                        className={`details-tab-item-scheme-container-header-body-left ${
                          type === 'free' ? 'scheme-free' : 'scheme-discount'
                        }`}
                      >
                        <Player
                          src={
                            type === 'free'
                              ? SHARED_LOTTIES.FreeBadgeLottie
                              : SHARED_LOTTIES.OfferDiscountLottie
                          }
                          loop
                          autoplay
                        />
                      </div>
                      <div className="details-tab-item-scheme-container-header-body-right">
                        <span className="details-tab-item-scheme-container-header-body-right-heading">
                          {promotion?.name}
                        </span>
                        <div className="details-tab-item-scheme-container-header-body-right-details">
                          <span className="details-tab-item-scheme-container-header-body-right-subheading">
                            {`${promotion?.slab?.length} Slab(s) • Code: ${promotion?.promotionCode} • `}
                            {type && (
                              <span
                                className={`scheme-type-${
                                  type === 'free' ? 'free' : 'discount'
                                }`}
                              >
                                {type === 'free'
                                  ? 'Free Product'
                                  : 'Offer Discount'}
                                <Player
                                  src={
                                    type === 'free'
                                      ? SHARED_LOTTIES.FreeBadgeLottie
                                      : SHARED_LOTTIES.OfferDiscountLottie
                                  }
                                  loop
                                  autoplay
                                  className="scheme-icon"
                                />
                              </span>
                            )}
                          </span>
                          <div className="details-tab-item-scheme-container-header-body-right-dates">
                            <div className="details-tab-item-scheme-container-header-body-right-dates-start">
                              <img src={SHARED_SVGS.Calender} alt="start" />
                              <span className="primary-font-regular">
                                {promotion?.startsAt
                                  ? moment(promotion?.startsAt).format(
                                      'DD MMM YYYY'
                                    )
                                  : '-'}
                              </span>
                            </div>
                            •
                            <div className="details-tab-item-scheme-container-header-body-right-dates-end">
                              <img src={SHARED_SVGS.Calender} alt="start" />
                              <span className="primary-font-regular">
                                {promotion?.endsAt
                                  ? moment(promotion?.endsAt).format(
                                      'DD MMM YYYY'
                                    )
                                  : '-'}
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="details-tab-item-scheme-container-seperator" />
                  <div className="details-tab-item-scheme-container-body">
                    {promotion?.slab?.map((sl) => {
                      return (
                        <div className="details-tab-item-scheme-container-body-slab">
                          <div className="details-tab-item-scheme-container-body-slab-item">
                            <span className="primary-font-regular details-tab-item-scheme-container-body-slab-item-heading">
                              Min Qty
                            </span>
                            <span>{sl?.from}</span>
                          </div>
                          <div className="details-tab-item-scheme-container-body-slab-item">
                            <span className="primary-font-regular details-tab-item-scheme-container-body-slab-item-heading">
                              Max Qty
                            </span>
                            <span>{sl?.to || '-'}</span>
                          </div>
                          {promotion?.promotionType === 'product_discount' ? (
                            <div className="details-tab-item-scheme-container-body-slab-item">
                              <span className="primary-font-regular details-tab-item-scheme-container-body-slab-item-heading">
                                Discount(%)
                              </span>
                              <span>{sl?.discount || '-'}</span>
                            </div>
                          ) : (
                            <div className="details-tab-item-scheme-container-body-slab-item">
                              <span className="primary-font-regular details-tab-item-scheme-container-body-slab-item-heading">
                                Free Qty
                              </span>
                              <span>{sl?.freeQuantity || '-'}</span>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            );
          } else {
            return (
              <div className="details-tab-item seller-font-size-regular">
                <div className="details-tab-item-header">
                  <span className="details-tab-item-header primary-font-semibold">{`Schemes`}</span>
                </div>

                {product.promotions?.map((item, index) => {
                  let type: 'free' | 'discount' | null = null;
                  if (item?.promotionType === 'buy_x_get_y_free') {
                    type = 'free';
                  } else if (item?.promotionType === 'product_discount') {
                    type = 'discount';
                  }
                  return (
                    <div>
                      <div
                        key={index}
                        className={`details-tab-item-scheme-container ${
                          expandedIndex === index && 'scheme-open'
                        }`}
                      >
                        <div
                          className="details-tab-item-scheme-container-header"
                          onClick={() => togglePromotion(index)}
                        >
                          <div className="details-tab-item-scheme-container-header-body">
                            <div
                              className={`details-tab-item-scheme-container-header-body-left ${
                                type === 'free'
                                  ? 'scheme-free'
                                  : 'scheme-discount'
                              }`}
                            >
                              <Player
                                src={
                                  type === 'free'
                                    ? SHARED_LOTTIES.FreeBadgeLottie
                                    : SHARED_LOTTIES.OfferDiscountLottie
                                }
                                loop
                                autoplay
                              />
                            </div>
                            <div className="details-tab-item-scheme-container-header-body-right">
                              <span className="details-tab-item-scheme-container-header-body-right-heading">
                                {item?.name}
                              </span>
                              <div className="details-tab-item-scheme-container-header-body-right-details">
                                <span className="details-tab-item-scheme-container-header-body-right-subheading">
                                  {`${item?.slab?.length} Slab(s) • Code: ${item?.promotionCode} • `}
                                  {type && (
                                    <span
                                      className={`scheme-type-${
                                        type === 'free' ? 'free' : 'discount'
                                      }`}
                                    >
                                      {type === 'free'
                                        ? 'Free Product'
                                        : 'Offer Discount'}
                                      <Player
                                        src={
                                          type === 'free'
                                            ? SHARED_LOTTIES.FreeBadgeLottie
                                            : SHARED_LOTTIES.OfferDiscountLottie
                                        }
                                        loop
                                        autoplay
                                        className="scheme-icon"
                                      />
                                    </span>
                                  )}
                                </span>
                                <div className="details-tab-item-scheme-container-header-body-right-dates">
                                  <div className="details-tab-item-scheme-container-header-body-right-dates-start">
                                    <img
                                      src={SHARED_SVGS.Calender}
                                      alt="start"
                                    />
                                    <span className="primary-font-regular">
                                      {item?.startsAt
                                        ? moment(item?.startsAt).format(
                                            'DD MMM YYYY'
                                          )
                                        : '-'}
                                    </span>
                                  </div>
                                  •
                                  <div className="details-tab-item-scheme-container-header-body-right-dates-end">
                                    <img
                                      src={SHARED_SVGS.Calender}
                                      alt="start"
                                    />
                                    <span className="primary-font-regular">
                                      {item?.endsAt
                                        ? moment(item?.endsAt).format(
                                            'DD MMM YYYY'
                                          )
                                        : '-'}
                                    </span>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                          <div className="details-tab-item-scheme-container-header-icon">
                            <img
                              src={
                                expandedIndex === index
                                  ? SHARED_SVGS.ArrowUpNew
                                  : SHARED_SVGS.ArrowDownDark
                              }
                              alt=""
                            />
                          </div>
                        </div>
                        {expandedIndex === index && (
                          <div className="details-tab-item-scheme-container-seperator" />
                        )}
                        {expandedIndex === index && (
                          <div className="details-tab-item-scheme-container-body">
                            {item?.slab?.map((sl) => {
                              return (
                                <div className="details-tab-item-scheme-container-body-slab">
                                  <div className="details-tab-item-scheme-container-body-slab-item">
                                    <span className="primary-font-regular details-tab-item-scheme-container-body-slab-item-heading">
                                      Min Qty
                                    </span>
                                    <span>{sl?.from}</span>
                                  </div>
                                  <div className="details-tab-item-scheme-container-body-slab-item">
                                    <span className="primary-font-regular details-tab-item-scheme-container-body-slab-item-heading">
                                      Max Qty
                                    </span>
                                    <span>{sl?.from || '-'}</span>
                                  </div>
                                  {item?.promotionType ===
                                  'product_discount' ? (
                                    <div className="details-tab-item-scheme-container-body-slab-item">
                                      <span className="primary-font-regular details-tab-item-scheme-container-body-slab-item-heading">
                                        Discount(%)
                                      </span>
                                      <span>{sl?.discount || '-'}</span>
                                    </div>
                                  ) : (
                                    <div className="details-tab-item-scheme-container-body-slab-item">
                                      <span className="primary-font-regular details-tab-item-scheme-container-body-slab-item-heading">
                                        Free Qty
                                      </span>
                                      <span>{sl?.freeQuantity || '-'}</span>
                                    </div>
                                  )}
                                </div>
                              );
                            })}
                          </div>
                        )}
                      </div>
                      {product?.promotions &&
                        index !== product?.promotions?.length - 1 &&
                        expandedIndex !== index && (
                          <div className="details-tab-item-scheme-container-seperator" />
                        )}
                    </div>
                  );
                })}
              </div>
            );
          }
        })()}

      <div className="details-tab-item">
        <div className="details-tab-item-product-header">
          <span className="detaills-tab-item product-header-heading primary-font-semibold">
            Organize product
          </span>
        </div>
        <div className="details-tab-item-product-container">
          <div
            className="details-tab-item-product-details"
            style={{ minWidth: '190px' }}
          >
            <span className="details-tab-item-product-details-heading primary-font-regular">
              HSN Code
            </span>
            <span className="details-tab-item-product-details-text primary-font-regular">
              {product?.hsnCode ? product?.hsnCode : '-'}
            </span>
          </div>
          <div className="details-tab-item-product-details">
            <span className="details-tab-item-product-details-heading primary-font-regular">
              UPC Code
            </span>
            <span className="details-tab-item-product-details-text primary-font-regular">
              {product?.upcCode ? product?.upcCode : '-'}
            </span>
          </div>
        </div>
        <div className="details-tab-item-product-container">
          <div
            className="details-tab-item-product-details"
            style={{ minWidth: '190px' }}
          >
            <span className="details-tab-item-product-details-heading">
              Head Division
            </span>
            <span className="details-tab-item-product-details-text">
              {product?.headerDivsion?.label || '-'}
            </span>
          </div>

          <div className="details-tab-item-product-details">
            <span className="details-tab-item-product-details-heading">
              Division
            </span>
            <span className="details-tab-item-product-details-text">
              {product?.divisions || '-'}
            </span>
          </div>
        </div>
      </div>

      <div className="details-tab-item">
        <div className="details-tab-item-product-header">
          <span className="detaills-tab-item product-header-heading primary-font-semibold">
            Product Attributes
          </span>
        </div>
        <div className="details-tab-item-product-container">
          <div className="details-tab-item-product-container-item">
            <div className="details-tab-item-product-container-item-tooltip">
              <span className="details-tab-item-product-container-item-heading">
                Max Order Qty
              </span>
              <ProductInfoTooltip tooltipKey="maxOrderQty" />
            </div>
            <span className="details-tab-item-product-container-item-value seller-font-size-regular">
              {product?.maxOrderQty ? product?.maxOrderQty : '-'}
            </span>
          </div>
          <div className="details-tab-item-product-container-item">
            <div className="details-tab-item-product-container-item-tooltip">
              <span className="details-tab-item-product-container-item-heading">
                Qty Multiplier
              </span>
              <ProductInfoTooltip tooltipKey="qtyMultiplier" />
            </div>
            <span className="details-tab-item-product-container-item-value seller-font-size-regular">
              {product?.qtyMultiplier ? product?.qtyMultiplier : '1'}
            </span>
          </div>
          <div className="details-tab-item-product-container-item">
            <span className="details-tab-item-product-container-item-heading">
              Sort Order
            </span>
            <span className="details-tab-item-product-container-item-value seller-font-size-regular">
              {product?.sortOrder ? product?.sortOrder : '-'}
            </span>
          </div>
          <div className="details-tab-item-product-container-item">
            <span className="details-tab-item-product-container-item-heading">
              Shelf-life in days
            </span>
            <span className="details-tab-item-product-container-item-value seller-font-size-regular">
              {product?.minRemShelfLife ? product?.minRemShelfLife : '-'}
            </span>
          </div>
          <div className="details-tab-item-product-container-item">
            <div className="details-tab-item-product-container-item-tooltip">
              <span className="details-tab-item-product-container-item-heading">
                Stock on Hand
              </span>
            </div>
            <span className="details-tab-item-product-container-item-value seller-font-size-regular">
              {product?.stockOnHand ?? '-'}
            </span>
          </div>
        </div>
      </div>
      <div className="details-tab-item">
        <div className="details-tab-item-product-header">
          <span className="detaills-tab-item product-header-heading primary-font-semibold">
            Facets
          </span>
        </div>
        <div className="details-tab-item-product-container">
          {product?.facets?.length === 0 ? <span>NA</span> : null}
          {product?.facets?.map((facet, index: number) => (
            <div
              className="details-tab-item-product-container-item"
              key={index}
            >
              <span className="details-tab-item-product-container-item-heading">
                {facet?.name}
              </span>
              <span className="details-tab-item-product-container-item-value seller-font-size-regular">
                {facet?.values?.[0]?.facetValue || '-'}
              </span>
            </div>
          ))}
        </div>
      </div>
      <div className="details-tab-item">
        <div className="details-tab-item-product-header">
          <span className="detaills-tab-item product-header-heading primary-font-semibold">
            Pricing & Tax
          </span>
        </div>
        <div className="details-tab-item-product-container">
          <div className="details-tab-item-product-container-item">
            <span className="details-tab-item-product-container-item-heading">
              Selling Price
            </span>
            <span className="details-tab-item-product-container-item-value seller-font-size-regular">
              {product?.price ? product?.price : `-`}
            </span>
          </div>
          <div className="details-tab-item-product-container-item">
            <span className="details-tab-item-product-container-item-heading">
              MRP
            </span>
            <span className="details-tab-item-product-container-item-value seller-font-size-regular">
              {product?.MRP ? product?.MRP : '-'}
            </span>
          </div>
          <div className="details-tab-item-product-container-item">
            <span className="details-tab-item-product-container-item-heading">
              Tax Category
            </span>
            <span className="details-tab-item-product-container-item-value seller-font-size-regular">
              {product?.taxCategory ? product?.taxCategory : '-'}
            </span>
          </div>
        </div>
      </div>
      <div className="details-tab-item">
        <div className="details-tab-item-product-header">
          <span className="detaills-tab-item product-header-heading primary-font-semibold">
            Base Unit & Pack Size
          </span>
        </div>
        <div className="details-tab-item-product-container">
          <div className="details-tab-item-product-container-item">
            <div className="details-tab-item-product-container-item-tooltip">
              <span className="details-tab-item-product-container-item-heading">
                Base UoM
              </span>
              <ProductInfoTooltip tooltipKey="baseUom" />
            </div>
            <span className="details-tab-item-product-container-item-value seller-font-size-regular">
              {product?.baseUom ? product?.baseUom : `-`}
            </span>
          </div>
          <div className="details-tab-item-product-container-item">
            <div className="details-tab-item-product-container-item-tooltip">
              <span className="details-tab-item-product-container-item-heading">
                Pack Size
              </span>
              <ProductInfoTooltip tooltipKey="packSize" />
            </div>
            <span className="details-tab-item-product-container-item-value seller-font-size-regular">
              {product?.packSize ? product?.packSize : '-'}
            </span>
          </div>
          <div className="details-tab-item-product-container-item">
            <div className="details-tab-item-product-container-item-tooltip">
              <span className="details-tab-item-product-container-item-heading">
                Case Size
              </span>
              <ProductInfoTooltip tooltipKey="boxQuantity" />
            </div>
            <span className="details-tab-item-product-container-item-value seller-font-size-regular">
              {product?.boxQuantity ? product?.boxQuantity : '-'}
            </span>
          </div>
        </div>
      </div>
      <div className="details-tab-item">
        <div className="details-tab-item-product-header">
          <span className="detaills-tab-item product-header-heading primary-font-semibold">
            Shipping and size
          </span>
        </div>
        <div className="details-tab-item-product-container">
          <div className="details-tab-item-product-container-item">
            <div className="details-tab-item-product-container-item-tooltip">
              <span className="details-tab-item-product-container-item-heading">
                Gross Weight
              </span>
              <ProductInfoTooltip tooltipKey="grossWeight" />
            </div>
            <span className="details-tab-item-product-container-item-value seller-font-size-regular">
              {product?.grossWeight ? product?.grossWeight : `-`}
            </span>
          </div>
          <div className="details-tab-item-product-container-item">
            <div className="details-tab-item-product-container-item-tooltip">
              <span className="details-tab-item-product-container-item-heading">
                Net Weight
              </span>
              <ProductInfoTooltip tooltipKey="netWeight" />
            </div>
            <span className="details-tab-item-product-container-item-value seller-font-size-regular">
              {product?.netWeight ? product?.netWeight : '-'}
            </span>
          </div>
          <div className="details-tab-item-product-container-item">
            <div className="details-tab-item-product-container-item-tooltip">
              <span className="details-tab-item-product-container-item-heading">
                Volume
              </span>
              <ProductInfoTooltip tooltipKey="volume" />
            </div>
            <span className="details-tab-item-product-container-item-value seller-font-size-regular">
              {product?.volume ? product?.volume : '-'}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DetailsTab;
