import {
  colors,
  ZCard,
  GradientText,
  fontConfig,
  ButtonVariants,
  Button,
} from '@zonofi/design-system';

import React from 'react';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import { View, Text, StyleSheet } from 'react-native';
import { useGetWorkSpaceDetailsByIdQuery } from '@zonofi/store';

/* eslint-disable-next-line */
export interface DistributorInfoCardProps {}

export const DistributorInfoCard: React.FC<DistributorInfoCardProps> = ({}) => {
  const { data, isLoading } = useGetWorkSpaceDetailsByIdQuery(
    'abc7a258-8f11-4d21-9e04-029bb985145e'
  );

  console.log(data, 'distrhhhhhhhhhhhhhhhhhhhhhhh');

  return (
    <ZCard style={styles.cardStyle}>
      <GradientText
        colors={[
          colors.textLinearGradientColor.firstColor,
          colors.textLinearGradientColor.secondColor,
          colors.textLinearGradientColor.thirdColor,
        ]}
        size={20}
      >
        {data?.spaceName}
      </GradientText>
      <View style={styles.HDivider} />
      <View style={{ flexDirection: 'row', paddingTop: hp('3%') }}>
        <View style={{ flex: 2 }}>
          <Text style={[styles.fontStyle, { color: 'green' }]}>
            {data?.businessDetails.mobile}
          </Text>
          <Text style={[styles.fontStyle, { color: colors.zonoWhite.color }]}>
            {data?.businessDetails?.id}
          </Text>
        </View>
        <View style={{ flex: 1 }} />
      </View>
      <View style={{ flex: 1 }}>
        <Button
          variant={ButtonVariants.color_filled_action}
          text="edit"
          onPress={() => console.log('edit')}
          style={styles.editButtonStyle}
          textStyle={styles.editButtonTextStyle}
        />
      </View>
    </ZCard>
  );
};

const styles = StyleSheet.create({
  cardStyle: {
    backgroundColor: 'black',
    justifyContent: 'center',
    flexDirection: 'row',
    marginVertical: hp('3%'),
    width: wp('30%'),
  },
  HDivider: {
    backgroundColor: 'opacity50',
    width: '100%',
    marginVertical: hp('2%'),
    height: 1,
  },
  fontStyle: {
    fontFamily: fontConfig.default.circularStdRegular.fontFamily,
    fontWeight: fontConfig.default.circularStdRegular.fontWeight,
    fontSize: 14,
  },
  editButtonStyle: {
    color: colors.zonoWhite.color,
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 'auto',
    borderRadius: 4,
    paddingVertical: hp('5%'),
    paddingHorizontal: wp('5%'),
    backgroundColor: colors.buttoncolor.green,
  },
  editButtonTextStyle: {
    fontFamily: fontConfig.default.circularStdBold.fontFamily,
    fontWeight: fontConfig.default.circularStdBold.fontWeight,
    fontSize: 10,
    textTransform: 'uppercase',
  },
});

export default DistributorInfoCard;
