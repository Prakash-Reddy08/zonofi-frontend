import { ProductTitleWithImage } from '@zonofi/commerce-common';
import { getFormattedAmount } from '@zonofi/common';
import {
  CreateSchemeInitialState,
  ProductVariants,
} from '@zonofi/seller-rtk-store';
import {
  SHARED_LOTTIES,
  SHARED_SVGS,
  getTagItem,
  globalStyles,
} from '@zonofi/shared';
import { GetString } from '@zonofi/zo-components';
import _ from 'lodash';
import React from 'react';
import { Player } from '@lottiefiles/react-lottie-player';

interface CreateSchemePreviewProps {
  createSchemeData: CreateSchemeInitialState;
  selectedProduct: ProductVariants;
}
export const CreateSchemePreview: React.FC<CreateSchemePreviewProps> = ({
  createSchemeData,
  selectedProduct,
}) => {
  return (
    <div className="create-scheme-preview">
      <GetString
        text={'Offer Preview on Product'}
        fontSize="16px"
        fontStyle="semibold"
      />
      <GetString text={'List view'} fontSize="12px" />
      <div className="create-scheme-preview-title">
        {_.isUndefined(selectedProduct?.sku) ? (
          <div
            style={{
              ...globalStyles.displayFlex,
            }}
          >
            <img
              src={SHARED_SVGS.DefaultProduct}
              alt="Product"
              style={{
                filter: 'grayscale(100%)',
                height: 60,
                width: 60,
              }}
            />
            <div
              style={{
                ...globalStyles.displayFlex,
                ...globalStyles.flexColumn,
              }}
            >
              <div
                style={{
                  background:
                    'linear-gradient(90deg, #2ABB7F 0%, #FFAB00 100%)',
                  width: 100,
                  height: 16,
                  ...globalStyles.mT6,
                  ...globalStyles.mB6,
                  ...globalStyles.mL12,
                }}
              />
              <div
                style={{
                  background:
                    'linear-gradient(90deg, #2ABB7F 0%, #FFAB00 100%)',
                  width: 60,
                  height: 6,
                  ...globalStyles.mT6,
                  ...globalStyles.mB6,
                  ...globalStyles.mL12,
                }}
              />
            </div>
          </div>
        ) : (
          <ProductTitleWithImage
            product={selectedProduct}
            onClick={() => {}}
            filter={'grayscale(100%)'}
            customStyles={{ padding: '0px' }}
            titleStyles={{
              overflow: 'auto',
              whiteSpace: 'nowrap',
              scrollbarWidth: 'none',
            }}
          />
        )}
      </div>
      <div style={{ width: '100%', height: 1, backgroundColor: '#D9D9D9' }} />
      <GetString text={'Card view'} fontSize="12px" />
      <div className="create-scheme-preview-card">
        <div className="create-scheme-preview-card-image">
          <img
            src={
              selectedProduct?.assets?.[0]?.redirectUrl ??
              SHARED_SVGS.DefaultProduct
            }
            alt="Product"
            style={{
              filter: 'grayscale(100%)',
              height: 183,
              width: 183,
            }}
          />
        </div>
        <div className="create-scheme-preview-card-content">
          <GetString
            text={selectedProduct?.name ?? '-'}
            fontColor="#8C8C8C"
            fontSize="14px"
            fontStyle="semibold"
          />
          <div
            style={{
              ...globalStyles.displayFlex,
              ...globalStyles.flexRowAlCenter,
            }}
          >
            <GetString
              text={`${getFormattedAmount(
                Number(selectedProduct?.price || '0') / 100
              )} •`}
              fontColor="#8C8C8C"
              fontSize="16px"
              fontStyle="semibold"
              style={{ ...globalStyles.mR2 }}
            />
            <GetString
              text={`Margin: ${
                selectedProduct?.PTR
                  ? getFormattedAmount(Number(selectedProduct?.PTR) / 100)
                  : '-'
              }`}
              fontColor="#8C8C8C"
              fontSize="16px"
              fontStyle="semibold"
            />
          </div>
          {!_.isEmpty(createSchemeData?.schemeType) ? (
            <div
              style={{
                ...globalStyles.displayFlex,
                ...globalStyles.flexRowAlCenter,
              }}
            >
              {createSchemeData?.schemeType === 'freeProduct' ? (
                <GetString
                  text={'Free Product'}
                  fontColor="#249F6C"
                  fontSize="12px"
                />
              ) : (
                <GetString
                  text={'Discount'}
                  fontColor="#249F6C"
                  fontSize="12px"
                />
              )}
              <div
                style={{
                  height: 26,
                  width: 26,
                  ...(createSchemeData?.schemeType !== 'freeProduct'
                    ? { transform: 'scale(1.3)' }
                    : {}),
                }}
              >
                <Player
                  src={
                    createSchemeData?.schemeType === 'freeProduct'
                      ? SHARED_LOTTIES.FreeBadgeLottie
                      : SHARED_LOTTIES.OfferDiscountLottie
                  }
                  loop
                  autoplay
                />
              </div>
            </div>
          ) : (
            <div
              style={{
                background: 'linear-gradient(90deg, #2ABB7F 0%, #FFAB00 100%)',
                width: 100,
                height: 16,
                ...globalStyles.mT6,
                ...globalStyles.mB6,
              }}
            />
          )}
          <span className="product-title-with-image-categories  primary-font-regular">
            {selectedProduct?.categories?.map(
              (item: any) =>
                item &&
                getTagItem(item['categoryName'], 20, false, false, () => null)
            )}
          </span>
        </div>
      </div>
    </div>
  );
};
