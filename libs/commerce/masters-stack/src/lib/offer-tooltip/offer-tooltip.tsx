import { SVGS, Tag } from '@zonofi/commerce-design-system';
import { Button, CustomPopUp, ThemeContext, colors } from '@zonofi/shared';
import React, { useContext, useState } from 'react';
import { Text, View } from 'react-native';
import DetailsItem from '../details-item/details-item';

/* eslint-disable-next-line */
export interface OfferTooltipProps {
  offerApplied: boolean;
}

export const OfferTooltip: React.FC<OfferTooltipProps> = ({ offerApplied }) => {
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
  const icon = offerApplied ? SVGS.DoubleTick : SVGS.Danger;
  const text = offerApplied ? 'Offer Applied' : 'Offer Missed';

  const offerAppliedView = () => (
    <>
      <Text
        style={[
          { ...theme.fontConfig.bold, color: theme.text.primary },
          { fontSize: 12, paddingVertical: 16 },
        ]}
      >
        CoVaxin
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
            value="VHW860"
            headingColor={theme.text.primary}
            headingFontSize={10}
            valueFontSize={12}
          />
          <DetailsItem
            heading="PTS"
            value="₹132.34"
            headingColor={theme.text.primary}
            headingFontSize={10}
            valueFontSize={12}
          />
          <DetailsItem
            heading="Min Qty"
            value="48"
            headingColor={theme.text.primary}
            headingFontSize={10}
            valueFontSize={12}
          />
        </View>
        <View>
          <DetailsItem
            heading="SKU Code"
            value="ADL3HC7FO9"
            headingColor={theme.text.primary}
            headingFontSize={10}
            valueFontSize={12}
          />
          <DetailsItem
            heading="Free Qty"
            value="10"
            headingColor={theme.text.primary}
            headingFontSize={10}
            valueFontSize={12}
          />
          <DetailsItem
            heading="Max Qty"
            value="200"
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
      <Text
        style={[
          { ...theme.fontConfig.bold, color: theme.filter.text },
          { letterSpacing: 1, fontSize: 10 },
        ]}
      >
        {offerApplied ? 'SCHEME APPLIED - FREE PRODUCT' : 'WARNING'}
      </Text>
      {offerApplied ? offerAppliedView() : offerNotAppliedView()}
    </View>
  );

  return (
    <CustomPopUp
      icon={
        <View style={{ marginHorizontal: -4 }}>
          <Tag
            style={tagStyle}
            label={text}
            iconRight={<img src={icon} />}
            fontSize={10}
            variant="small"
          />
        </View>
      }
      event="click"
      arrow={true}
      color={theme.primary}
      onOpen={() => setHighlight(true)}
      onClose={() => setHighlight(false)}
      content={contents()}
    />
  );
};

export default OfferTooltip;
