import { GetScheme } from '@zonofi/seller-rtk-store';
import { SHARED_LOTTIES } from '@zonofi/shared';
import { Player } from '@lottiefiles/react-lottie-player';
import React from 'react';
import moment from 'moment';

import { BorderDotStyle } from '@zonofi/seller-design-system';
import { getFormattedAmount } from '@zonofi/common';

interface SchemeDetailsListProps {
  schemeDetails: GetScheme | undefined;
}

interface SchemeDetail {
  label: string;
  value: string | number;
  color?: string;
  icon?: React.ReactNode;
}

export const SchemeDetailsList: React.FC<SchemeDetailsListProps> = ({
  schemeDetails,
}) => {
  const schemeDetailsListArr: SchemeDetail[] = [
    {
      label: 'Scheme Type',
      value:
        schemeDetails?.promotionType === 'buy_x_get_y_free'
          ? 'Free Product'
          : 'Discount',
      color:
        schemeDetails?.promotionType === 'buy_x_get_y_free'
          ? '#28a745'
          : '#f08943',
      icon: (
        <div
          style={{
            height: 25,
            width: 25,
          }}
        >
          {schemeDetails?.promotionType === 'buy_x_get_y_free' ? (
            <Player src={SHARED_LOTTIES.FreeBadgeLottie} loop autoplay />
          ) : (
            <Player src={SHARED_LOTTIES.OfferDiscountLottie} loop autoplay />
          )}
        </div>
      ),
    },
    {
      label: 'Scheme Code',
      value: schemeDetails?.promotionCode ?? '-',
    },
    {
      label: 'Buying Price',
      value: schemeDetails?.pts
        ? getFormattedAmount(Number(schemeDetails?.pts ?? 0))
        : '-',
    },
  ];

  const extractValuesFromSlabs = (slabs) =>
    slabs
      ?.map((slab) => {
        const args = slab.args.reduce(
          (acc, { name, value }) => ({ ...acc, [name]: value }),
          {}
        );

        if (slab.code === 'buy_x_get_y_free') {
          return [args.qtyXFrom, args.qtyXTo, args.qtyY];
        } else if (slab.code === 'contains_products') {
          return [args.minimumQty, args.maximumQty, args.discount];
        }

        return null;
      })
      .filter(Boolean);

  const updatedSlabs = extractValuesFromSlabs(schemeDetails?.slabs);

  return (
    <div className="scheme-details-container">
      <span className="scheme-details-container-title">Scheme Details</span>
      <div className="scheme-details-container-list">
        {schemeDetailsListArr.map(({ label, value, color, icon }) => (
          <div className="scheme-details-container-row" key={label}>
            <span className="scheme-details-container-label">{label}</span>
            <span
              className="scheme-details-container-value"
              style={{ color: color || '#262626' }}
            >
              <span>{value}</span>

              {icon && (
                <span className="scheme-details-container-icon">{icon}</span>
              )}
            </span>
          </div>
        ))}
      </div>
      <div>
        <span className="scheme-details-container-label">Validity</span>
        <span
          className="scheme-details-container-value"
          style={{ color: '#262626' }}
        >
          {moment(schemeDetails?.startsAt).format('DD/MM/YYYY, h:mm A')} -
          {moment(schemeDetails?.endsAt).format('DD/MM/YYYY, h:mm A')}
        </span>
      </div>
      <BorderDotStyle />
      <div className="slabs-container">
        <span className="scheme-details-container-label">Slab(s)</span>
        {updatedSlabs?.map((each) => {
          return (
            <div className="each-container-ele">
              <div className="each-container-ele-qty">
                <span className="each-container-ele-qty-heading">Min Qty</span>
                <span className="each-container-ele-qty-details">
                  {each?.[0] ?? ''}
                </span>
              </div>
              <div className="each-container-ele-qty">
                <span className="each-container-ele-qty-heading">Max Qty</span>
                <span className="each-container-ele-qty-details">
                  {each?.[1] ?? ''}
                </span>
              </div>
              <div className="each-container-ele-qty">
                <span className="each-container-ele-qty-heading">Free Qty</span>
                <span className="each-container-ele-qty-details">
                  {each?.[2] ?? ''}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
