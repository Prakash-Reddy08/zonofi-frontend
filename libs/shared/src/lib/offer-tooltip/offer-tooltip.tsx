import React, { useContext, useEffect, useState } from 'react';
import { View, Image, Text } from 'react-native';
import { SHARED_SVGS } from '../assets';
import {
  getPrincipalWorkspaceDetails,
  useLazyGetSchemeQuery,
  useAppSelector,
  SchemeTypes,
} from '@zonofi/seller-rtk-store';
import { Button } from '../button/button';
import _ from 'lodash';
import { getFormattedAmount } from '@zonofi/common';
import CustomPopUp from '../custom-pop-up/custom-pop-up';
import DetailsItem from '../details-item/details-item';
import { LoadingSpinner } from '../loading-spinner';
import Tag from '../tag/tag';
import { ThemeContext } from '../contexts/ThemeContext';
import { colors } from '../colors/colors';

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

  const offerApplied = variant === 'Offer Applied';
  const offerMissed = variant === 'Offer Missed';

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
    ? SHARED_SVGS.DoubleTick
    : offerMissed
      ? SHARED_SVGS.Danger
      : variant === 'Free Product'
        ? SHARED_SVGS.Free
        : SHARED_SVGS.Offer;

  useEffect(() => {
    if (highlight && promotionId !== 0) {
      fetchScheme({
        principalWorkspaceId: sellerWorkspaceId,
        id: promotionId,
      });
    }
  }, [promotionId, sellerWorkspaceId, highlight]);

  const offerAppliedView = () => (
    <>
      <Text
        style={[
          { ...theme.fontConfig.bold, color: theme.text.primary },
          { fontSize: 12, paddingVertical: 16 },
        ]}
      >
        {schemeResponse.data?.title}
      </Text>
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <View style={{ marginLeft: -10 }}>
          <DetailsItem
            heading="Scheme Code"
            value={schemeResponse.data?.id ?? ''}
            headingColor={theme.text.primary}
            headingFontSize={10}
            valueFontSize={12}
          />
          <DetailsItem
            heading="PTS"
            value={getFormattedAmount((schemeResponse?.data?.pts ?? 0) / 100)}
            headingColor={theme.text.primary}
            headingFontSize={10}
            valueFontSize={12}
          />
          <DetailsItem
            heading="Min Qty"
            value={
              (schemeResponse.data?.minimumQty ??
              !_.isEmpty(schemeResponse.data?.slabs))
                ? schemeResponse.data?.slabs[0]?.args[0].value
                : '-'
            }
            headingColor={theme.text.primary}
            headingFontSize={10}
            valueFontSize={12}
          />
        </View>
        <View>
          <DetailsItem
            heading="SKU Code"
            value={
              schemeResponse.data?.promotionType === SchemeTypes.BUYXGETY
                ? schemeResponse.data.skusX
                : schemeResponse.data?.sku
            }
            headingColor={theme.text.primary}
            headingFontSize={10}
            valueFontSize={12}
          />
          <DetailsItem
            heading={
              schemeResponse.data?.promotionType === SchemeTypes.BUYXGETY
                ? 'Free Qty'
                : 'Discount'
            }
            value={
              schemeResponse.data?.promotionType === SchemeTypes.BUYXGETY
                ? schemeResponse.data?.qtyY
                : `${schemeResponse.data?.discountPercentage ?? 0}%`
            }
            headingColor={theme.text.primary}
            headingFontSize={10}
            valueFontSize={12}
          />
          <DetailsItem
            heading="Max Qty"
            value={schemeResponse.data?.maximumQty}
            headingColor={theme.text.primary}
            headingFontSize={10}
            valueFontSize={12}
          />
        </View>
      </View>
    </>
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

  const contents = () => (
    <View
      style={[
        { backgroundColor: theme.primary },
        {
          padding: 16,
          maxWidth: 250,
        },
      ]}
    >
      {schemeResponse.isFetching ? (
        <View
          style={{
            width: 200,
            height: 300,
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <LoadingSpinner size={'small'} />
        </View>
      ) : (
        <>
          <Text
            style={[
              { ...theme.fontConfig.bold, color: theme.filter.text },
              { letterSpacing: 1, fontSize: 10 },
            ]}
          >
            {offerMissed
              ? 'WARNING'
              : `SCHEME APPLIED - ${
                  schemeResponse.data?.promotionType === SchemeTypes.BUYXGETY
                    ? 'FREE PRODUCT'
                    : 'DISCOUNT'
                }`}
          </Text>
          {offerMissed ? offerNotAppliedView() : offerAppliedView()}
        </>
      )}
    </View>
  );

  return (
    <CustomPopUp
      icon={
        <View style={{ marginLeft: -4 }}>
          <Tag
            style={tagStyle}
            label={text ? text : variant}
            iconRight={
              offerApplied || offerMissed ? (
                <Image
                  source={{
                    uri: icon,
                  }}
                  style={{ height: 12, width: 12 }}
                />
              ) : undefined
            }
            iconLeft={
              offerApplied || offerMissed ? undefined : (
                <Image
                  source={{
                    uri: icon,
                  }}
                  style={{ height: 15, width: 15 }}
                />
              )
            }
            fontSize={10}
            variant="small"
          />
        </View>
      }
      event="hover"
      arrow={true}
      color={theme.primary}
      onOpen={() => setHighlight(true)}
      onClose={() => setHighlight(false)}
      content={contents()}
    />
  );
};

export default OfferTooltip;
