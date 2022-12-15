import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { fontConfig, colors, Strings } from '@zonofi/shared';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import { Z_SVGS } from '@zonofi/seller-design-system';
/* eslint-disable-next-line */
export interface GetStartedInfoProps {}

export const GetStartedInfo: React.FC<GetStartedInfoProps> = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>{Strings.DIGITIZING}</Text>
      <View style={styles.featuresContainer}>
        <View style={styles.row}>
          <Z_SVGS.PrincipalChannels />
          <View style={styles.marginL}>
            <Text style={styles.feature}>{Strings.PRINCIPAL_CHANNELS}</Text>
            <Text style={styles.description}>
              {Strings.PRINCIPAL_CHANNELS_DESC}
            </Text>
          </View>
        </View>
        <View style={styles.row}>
          <Z_SVGS.OmniCollect />
          <View style={styles.marginL}>
            <Text style={styles.feature}>{Strings.OMNI_COLLECT}</Text>
            <Text style={styles.description}>{Strings.OMNICOLLECT_DESC}</Text>
          </View>
        </View>
        <View style={styles.row}>
          <Z_SVGS.Reconcile />
          <View style={styles.marginL}>
            <Text style={styles.feature}>
              {Strings.EMPOWER_FIELD_COLLECTION}
            </Text>
            <Text style={styles.description}>
              {Strings.EMPOWER_FIELD_COLLECTION_DESC}
            </Text>
          </View>
        </View>
        <View style={styles.row}>
          <Z_SVGS.Collaborate />
          <View style={styles.marginL}>
            <Text style={styles.feature}>{Strings.COLLABORATE}</Text>
            <Text style={styles.description}>{Strings.COLLABORATE_DESC}</Text>
          </View>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    alignItems: 'center',
    flex: 1,
    paddingHorizontal: wp(2),
  },
  heading: {
    ...fontConfig.default.bold,
    color: colors.white.color,
    fontSize: 20,
    textAlign: 'center',
  },
  description: {
    ...fontConfig.default.regular,
    fontSize: 14,
    color: colors.manatee.color,
    width: wp(65),
  },
  featuresContainer: {
    marginVertical: hp(5),
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: hp(1),
    alignItems: 'center',
  },
  feature: {
    ...fontConfig.default.semiBold,
    color: colors.white.color,
    fontSize: 14,
    width: wp(50),
  },
  marginL: { marginLeft: wp(5) },
});

export default GetStartedInfo;
