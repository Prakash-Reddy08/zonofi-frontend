import {
  Button,
  ButtonVariants,
  colors,
  fontConfig,
  ZCard,
  ZCardVariant,
} from '@zonofi/zono-money-design-system';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import _ from 'lodash';
import { Strings } from '@zonofi/zono-money-helpers';

interface Offer {
  imageSrc: string;
  text: string;
  background?: string;
}

/* eslint-disable-next-line */
export interface OfferCardProps {
  offers: Offer[];
}

export const OfferCard: React.FC<OfferCardProps> = ({ offers }) => {
  return (
    <View style={{ marginBottom: hp(10) }}>
      <Text
        style={{
          fontSize: 20,
          fontFamily: fontConfig.default.circularStdRegular.fontFamily,
          fontWeight: fontConfig.default.circularStdRegular.fontWeight,
          color: colors.zonoWhite.color,
          marginVertical: hp(1),
        }}
      >
        {Strings.OFFERS}
      </Text>
      {offers.map((offer: Offer, index: number) => {
        return (
          <ZCard
            key={index}
            variant={ZCardVariant.image}
            style={styles.cardStyle}
            imgSrc={offer.imageSrc}
            imgStyle={[
              {
                opacity: 0.2,
                borderRadius: 10,
              },
              !_.isUndefined(offer.background) && {
                backgroundColor: offer.background,
              },
            ]}
            imgCardStyle={{
              paddingHorizontal: wp(4),
              paddingTop: hp(7),
              paddingBottom: hp(3),
            }}
            imgMode={!_.isUndefined(offer.background) ? 'center' : 'cover'}
          >
            <Text style={styles.textStyle}>{offer.text}</Text>
            <Button
              variant={ButtonVariants.color_filled_action}
              text={'Coming Soon'}
              onPress={() => void {}}
              style={styles.buttonStyle}
              fontSize={14}
            />
          </ZCard>
        );
      })}
    </View>
  );
};

export default OfferCard;

const styles = StyleSheet.create({
  cardStyle: {
    backgroundColor: colors.zonoBlack.opacity80,
    opacity: 0.8,
    borderRadius: 10,
    marginVertical: hp(2),
  },
  textStyle: {
    fontSize: 16,
    fontFamily: fontConfig.default.circularStdRegular.fontFamily,
    fontWeight: fontConfig.default.circularStdRegular.fontWeight,
    color: colors.zonoWhite.color,
    textAlign: 'center',
  },
  buttonStyle: { backgroundColor: '#252631', marginTop: hp(4) },
});
