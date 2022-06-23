import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { PaymentStackNavProps } from '../../../navigation';
import {
  Button,
  colors,
  GradientView,
  IconInfoCard,
} from '@zonofi/field-collection-design-system';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import { InputKeyboardType, Strings } from '@zonofi/helpers';
import { FloatingLabelInput, fontConfig } from '@zonofi/design-system';

export const PaymentInputScreen: React.FC<
  PaymentStackNavProps<'PaymentInputScreen'>
> = ({ route, navigation }) => {
  return (
    <GradientView style={styles.container}>
      <View>
        <View style={styles.infoCardContainer}>
          <IconInfoCard
            header={'₹12,400'}
            subheader={Strings.TOTAL_OUTSTANDING}
            iconName="document-text-outline"
            iconType="ionicon"
            containerStyle={[styles.infoCard, styles.marginR10]}
          />
          <IconInfoCard
            header={'₹3,200'}
            headerColor={colors.frenchRaspberry.color}
            subheader={Strings.OVER_DUE}
            iconName="document-text-outline"
            iconType="ionicon"
            containerStyle={styles.infoCard}
          />
        </View>
        <View style={styles.inputContianer}>
          <Text style={styles.enterAmount}>{Strings.ENTER_THE_AMOUNT}</Text>

          <FloatingLabelInput
            mode="flat"
            label={Strings.AMOUNT}
            prefixText={Strings.RUPEE_SIGN}
            initialValue={''}
            outlineColor={colors.chineseBlack.color}
            validationRules={[]}
            keyboardType={InputKeyboardType.PHONE}
          />
        </View>
      </View>

      <Button text={Strings.CONTINUE} variant="gradient" />
    </GradientView>
  );
};

const styles = StyleSheet.create({
  container: { justifyContent: 'space-between' },
  infoCardContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  infoCard: {
    backgroundColor: colors.charlestonGrey.color,
    paddingVertical: hp(2),
    paddingHorizontal: wp(3),
    borderRadius: 10,
    flex: 1,
    justifyContent: 'space-between',
  },
  marginR10: { marginRight: wp(2) },
  inputContianer: { marginTop: hp(7) },
  enterAmount: {
    ...fontConfig.default.circularStdRegular,
    fontSize: 16,
    color: colors.white.color,
    marginBottom: hp(3),
    marginLeft: wp(1),
  },
});
