import React, { useContext, useState } from 'react';
import { Text, View } from 'react-native';
import DetailsItem from '../details-item/details-item';
import { ThemeContext } from '../contexts/ThemeContext';
import { colors } from '../colors/colors';
import { getFormattedAmount } from '../helpers';
import { Button } from '../button/button';
import { LoadingSpinner } from '../loading-spinner/loading-spinner';
import { Scheme, SchemeTypes } from '../types';
import CustomPopUp from '../custom-pop-up/custom-pop-up';
import Tag from '../tag/tag';

/* eslint-disable-next-line */
export interface OfferTooltipProps {
  offerApplied: boolean;
  promotionId: number;
  fetchScheme: (id: number) => void;
  offer?: Scheme;
  offerAppliedImage: any;
  offerMissedImage: any;
  isLoading?: boolean;
}

export const OfferTooltip: React.FC<OfferTooltipProps> = ({
  offerApplied,
  promotionId,
  fetchScheme,
  offer,
  offerAppliedImage,
  offerMissedImage,
  isLoading = false,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const [highlight, setHighlight] = useState(false);

  const tagStyle = {
    text: offerApplied ? theme.status.success : theme.status.danger,
    borderColor: colors.transparent.color,
    backgroundColor: !highlight
      ? colors.transparent.color
      : offerApplied
      ? theme.status.background.success
      : theme.status.background.danger,
    borderRadius: 2,
  };
  const icon = offerApplied ? offerAppliedImage : offerMissedImage;
  const text = offerApplied ? 'Offer Applied' : 'Offer Missed';

  const offerAppliedView = () => (
    <>
      <Text
        style={[
          { ...theme.fontConfig.bold, color: theme.text.primary },
          { fontSize: 12, paddingVertical: 16 },
        ]}
      >
        {offer?.title}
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
            value={offer?.promotionCode ?? ''}
            headingColor={theme.text.primary}
            headingFontSize={10}
            valueFontSize={12}
          />
          <DetailsItem
            heading="PTS"
            value={getFormattedAmount(offer?.pts)}
            headingColor={theme.text.primary}
            headingFontSize={10}
            valueFontSize={12}
          />
          <DetailsItem
            heading="Min Qty"
            value={offer?.minimumQty ?? 0}
            headingColor={theme.text.primary}
            headingFontSize={10}
            valueFontSize={12}
          />
        </View>
        <View>
          <DetailsItem
            heading="SKU Code"
            value={
              offer?.promotionType === SchemeTypes.BUYXGETY
                ? offer.skusX
                : offer?.sku
            }
            headingColor={theme.text.primary}
            headingFontSize={10}
            valueFontSize={12}
          />
          <DetailsItem
            heading={
              offer?.promotionType === SchemeTypes.BUYXGETY
                ? 'Free Qty'
                : 'Discount'
            }
            value={
              offer?.promotionType === SchemeTypes.BUYXGETY
                ? offer.skusY
                : `%{offer?.discountPercentage??0}%`
            }
            headingColor={theme.text.primary}
            headingFontSize={10}
            valueFontSize={12}
          />
          <DetailsItem
            heading="Max Qty"
            value={offer?.maximumQty}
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
          shadowColor: colors.black.color,
          shadowOpacity: 0.08,
          shadowRadius: 12,
          shadowOffset: { height: 4, width: 0 },
        },
      ]}
    >
      {isLoading ? (
        <LoadingSpinner size={'small'} />
      ) : (
        <>
          <Text
            style={[
              { ...theme.fontConfig.bold, color: theme.filter.text },
              { letterSpacing: 1, fontSize: 10 },
            ]}
          >
            {offerApplied
              ? `SCHEME APPLIED - ${
                  offer?.promotionType === SchemeTypes.BUYXGETY
                    ? 'FREE PRODUCT'
                    : 'DISCOUNT'
                }`
              : 'WARNING'}
          </Text>
          {offerApplied ? offerAppliedView() : offerNotAppliedView()}
        </>
      )}
    </View>
  );

  return (
    <CustomPopUp
      icon={
        <View style={{ marginHorizontal: -4 }}>
          <Tag
            style={tagStyle}
            label={text}
            iconRight={icon}
            fontSize={14}
            variant="default"
          />
        </View>
      }
      event="click"
      arrow={true}
      color={theme.primary}
      onOpen={() => {
        fetchScheme(promotionId);
        setHighlight(true);
      }}
      onClose={() => setHighlight(false)}
      content={contents()}
    />
  );
};

export default OfferTooltip;
