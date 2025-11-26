import {
  CustomPopUp,
  CustomSvg,
  LoadingSpinner,
  SHARED_LOTTIES,
  Tag,
  ThemeContext,
  colors,
} from '@zonofi/shared';
import React, { useContext, useEffect, useMemo, useState } from 'react';
import { Player } from '@lottiefiles/react-lottie-player';
import { View, Text } from 'react-native';
import { Z_SVGS } from '../assets';
import {
  getPrincipalWorkspaceDetails,
  useLazyGetSchemeQuery,
  useAppSelector,
  Slab,
} from '@zonofi/seller-rtk-store';
import { Button } from '../button/button';
import _ from 'lodash';
import moment from 'moment';
import './offer-tooltip.scss';
import { getToolTip } from '../tool-tip/tool-tip';
import { BorderDotStyle } from '../border-dot-styles';
import { borderRadius } from '@mui/system';
import { getFormattedAmount } from '@zonofi/common';

/* eslint-disable-next-line */
export interface OfferTooltipProps {
  variant: 'Offer Applied' | 'Offer Missed' | 'Free Product' | 'Discount';
  promotionId: number;
  text?: string;
}

export const OfferTooltip: React.FC<OfferTooltipProps> = ({
  variant,
  promotionId,
  text,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const [highlight, setHighlight] = useState(false);

  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const sellerWorkspaceId = selectedPrincipal?.sellerId;
  const [fetchScheme, schemeResponse] = useLazyGetSchemeQuery();
  const [schemeData, setSchemeData] = useState<{
    id: any;
    promotionType: any;
    promotionCode: any;
    ptr: any;
    startsAt: any;
    endsAt: any;
    slabs: Slab[];
  }>({
    id: 0,
    promotionType: '',
    promotionCode: '',
    ptr: 0,
    startsAt: '',
    endsAt: '',
    slabs: [],
  });

  const extractValuesFromSlabs = (slabs: Slab[]) =>
    slabs
      ?.map((slab) => {
        const args: Record<string, string> = slab.args.reduce(
          (acc, { name, value }) => ({ ...acc, [name]: value }),
          {}
        );

        if (slab.code === 'buy_x_get_y_free') {
          return [
            args?.['qtyXFrom'],
            args?.['qtyXTo'],
            args?.['qtyY'],
            slab.code,
          ];
        } else if (slab.code === 'contains_products') {
          return [
            args?.['minimumQty'],
            args?.['maximumQty'],
            args?.['discount'],
            slab.code,
          ];
        }

        return null;
      })
      .filter(Boolean);

  const offerApplied = variant === 'Offer Applied';
  const offerMissed = variant === 'Offer Missed';

  React.useEffect(() => {
    if (schemeResponse?.isSuccess) {
      const schemeResponseData = schemeResponse?.data;
      setSchemeData({
        id: schemeResponseData?.id,

        promotionType: schemeResponseData?.promotionType ?? '-',
        promotionCode: schemeResponseData?.promotionCode ?? '-',
        ptr: schemeResponseData?.ptr,
        startsAt: schemeResponseData?.startsAt,
        endsAt: schemeResponseData?.endsAt,
        slabs: schemeResponseData?.slabs ?? [],
      });
    }
  }, [schemeResponse]);

  const updatedSlabs = useMemo(() => {
    return extractValuesFromSlabs(schemeData?.slabs);
  }, [schemeData]);

  const schemeDetailsListArr: any[] = [
    {
      label: 'Scheme Type',
      value:
        schemeData?.promotionType === 'buy_x_get_y_free'
          ? 'Free Product'
          : schemeData?.promotionType
            ? 'Discount'
            : '-',
      color:
        schemeData?.promotionType === 'buy_x_get_y_free'
          ? '#28a745'
          : schemeData?.promotionType
            ? '#f08943'
            : '',
      icon: (
        <div
          style={{
            display: 'flex',
            height: 24,
            width: 24,
          }}
        >
          {schemeData?.promotionType === 'buy_x_get_y_free' ? (
            <Player src={SHARED_LOTTIES.FreeBadgeLottie} loop autoplay />
          ) : (
            <Player src={SHARED_LOTTIES.OfferDiscountLottie} loop autoplay />
          )}
        </div>
      ),
    },
    {
      label: 'Scheme Code',
      value: schemeData?.promotionCode ? schemeData?.promotionCode : '-',
    },
    {
      label: 'Buying Price',
      value: schemeData?.ptr
        ? getFormattedAmount(Number(schemeData?.ptr))
        : '-',
    },
  ];

  const tagStyle = {
    text: offerApplied
      ? theme.status.success
      : offerMissed
        ? theme.status.danger
        : theme.text.primary,
    borderColor:
      offerApplied || offerMissed
        ? colors.transparent.color
        : theme.disabledButton.background,
    backgroundColor:
      !highlight && (offerApplied || offerMissed)
        ? colors.transparent.color
        : offerApplied
          ? theme.status.background.success
          : offerMissed
            ? theme.status.background.danger
            : theme.primary,
    borderRadius: 4,
  };

  const icon = offerApplied
    ? Z_SVGS.DoubleTickComp
    : offerMissed
      ? Z_SVGS.DangerComp
      : // : variant === 'Free Product'
        //   ? Z_SVGS.FreeProduct
        Z_SVGS.DiscountOffer;

  useEffect(() => {
    if (highlight && promotionId !== 0) {
      fetchScheme({
        principalWorkspaceId: sellerWorkspaceId,
        id: promotionId,
      });
    }
  }, [promotionId, sellerWorkspaceId, highlight]);

  const offerAppliedView = () => (
    <div className="scheme-details-popup-container">
      {schemeData?.promotionCode && (
        <span className="scheme-details-popup-container-title">
          <span>{schemeData?.promotionCode}</span>
          <span> {schemeData && getToolTip(schemeData)}</span>
        </span>
      )}

      <div className="scheme-details-popup-container-list">
        {schemeDetailsListArr.map(({ label, value, color, icon }) => (
          <div className="scheme-details-popup-container-row" key={label}>
            <span className="scheme-details-popup-container-label">
              {label}
            </span>
            <span
              className="scheme-details-popup-container-value"
              style={{ color: color || '#262626' }}
            >
              <span>{value ?? '-'}</span>

              {icon && (
                <span className="scheme-details-popup-container-icon">
                  {icon}
                </span>
              )}
            </span>
          </div>
        ))}
      </div>
      <div>
        <span className="scheme-details-popup-container-label">Validity</span>
        <span
          className="scheme-details-popup-container-value"
          style={{ color: '#262626' }}
        >
          {moment(schemeData?.startsAt).format('DD/MM/YYYY h:mm A')} -
          {moment(schemeData?.endsAt).format('DD/MM/YYYY h:mm A')}
        </span>
      </div>
      {<BorderDotStyle />}
      <div className="slabs-container">
        <span className="scheme-details-popup-container-label">Slabs</span>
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
                <span className="each-container-ele-qty-heading">
                  {each?.[3] === 'buy_x_get_y_free' ? 'Free Qty' : 'Discount'}
                </span>
                <span className="each-container-ele-qty-details">
                  {each?.[2] ?? ''}
                  {each?.[3] === 'buy_x_get_y_free' ? '' : '%'}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );

  const offerNotAppliedView = () => (
    <>
      <Text
        style={{
          ...theme.fontConfig.regular,
          fontSize: 16,
          color: theme.text.primary,
          paddingTop: 12,
          paddingBottom: 22,
        }}
      >
        You are missing the 10% Scheme Offer,<strong> add 5 more qty </strong>
        to avail the scheme.
      </Text>
      <Button
        variant="gradient"
        gradientColors={Object.values(theme.gradientFilter)}
        text="Add 5 Qty"
        textStyle={{
          ...theme.fontConfig.bold,
          color: colors.white.color,
          fontSize: 14,
          textAlign: 'center',
        }}
        outerStyle={{ width: '50%' }}
      />
    </>
  );

  return (
    <CustomPopUp
      icon={
        <View style={{ marginLeft: -4 }}>
          <Tag
            style={{
              ...tagStyle,
              ...(['Free Product', 'Offer', 'Discount'].includes(variant) && {
                backgroundColor: 'transparent',
                border: 'none',
                text: variant === 'Free Product' ? '#249F6C' : '#B57900',
                fontSize: '12px',
                lineHeight: '16px',
              }),
            }}
            label={text ? text : variant}
            iconLeft={
              offerApplied || offerMissed ? (
                <CustomSvg
                  svg={icon}
                  width={12}
                  height={12}
                  colors={{ fill: '' }}
                />
              ) : undefined
            }
            iconRight={
              offerApplied || offerMissed ? undefined : // <CustomSvg
              //   svg={icon}
              //   width={12}
              //   height={12}
              //   colors={{ fill: variant === 'Free Product' ? '#249F6C' : '' }}
              // />
              variant === 'Free Product' ? (
                <Player
                  src={SHARED_LOTTIES.FreeBadgeLottie}
                  loop
                  autoplay
                  style={{ width: 18, height: 18 }}
                />
              ) : (
                <CustomSvg
                  svg={icon}
                  width={12}
                  height={12}
                  colors={{ fill: '' }}
                />
              )
            }
            fontSize={
              ['Free Product', 'Offer', 'Discount'].includes(variant) ? 12 : 10
            }
            variant="small"
          />
        </View>
      }
      event="hover"
      arrow={false}
      arrowStyles={{
        backgroundColor: '#fff',
      }}
      color={
        ['Free Product', 'Offer', 'Discount'].includes(variant)
          ? variant === 'Free Product'
            ? '#249F6C'
            : '#B57900'
          : theme.primary
      }
      contentStyles={{
        borderRadius: 12,
      }}
      containerStyles={{ borderRadius: 12 }}
      onOpen={() => setHighlight(true)}
      onClose={() => setHighlight(false)}
      content={
        <div className="offer-tooltip-container">
          {schemeResponse.isFetching ? (
            <div className="offer-tooltip-loading">
              <LoadingSpinner size={'small'} />
            </div>
          ) : (
            <>{offerMissed ? offerNotAppliedView() : offerAppliedView()}</>
          )}
        </div>
      }
    />
  );
};

export default OfferTooltip;
