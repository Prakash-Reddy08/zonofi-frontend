import { colors, IconInfoCard } from '@zonofi/field-collection-design-system';
import { Strings } from '@zonofi/zono-money-helpers';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import React from 'react';
import { View, StyleSheet } from 'react-native';
import {
  getSelectedCustomerInfo,
  store,
  useAppSelector,
} from '@zonofi/zono-money-store';

/* eslint-disable-next-line */
export interface InvoiceInfoIconCardGroupProps {
  setAmount?: (amount: string) => void;
  pressable?: boolean;
  selectedOption?: string;
  setSelectedOption?: (state: string) => void;
}

export const InvoiceInfoIconCardGroup: React.FC<
  InvoiceInfoIconCardGroupProps
> = ({ setAmount, pressable = false, selectedOption, setSelectedOption }) => {
  const customerInfo = useAppSelector(getSelectedCustomerInfo);

  return (
    <View style={styles.infoCardContainer}>
      <IconInfoCard
        header={Strings.AMOUNT_RUPPES.replace(
          'X',
          customerInfo
            ? customerInfo?.outStandingBalance?.toLocaleString()
            : '0'
        )}
        subheader={Strings.TOTAL_OUTSTANDING}
        iconName="document-text-outline"
        iconType="ionicon"
        containerStyle={styles.infoCard}
        isSelected={
          pressable ? selectedOption === Strings.TOTAL_OUTSTANDING : false
        }
        onPress={() => {
          setSelectedOption && setSelectedOption(Strings.TOTAL_OUTSTANDING);
          setAmount &&
            setAmount(
              customerInfo
                ? customerInfo.outStandingBalance
                    .toLocaleString()
                    .replace(',', '')
                : '0'
            );
        }}
        // disabled={!pressable}
      />
      <IconInfoCard
        header={Strings.AMOUNT_RUPPES.replace(
          'X',
          customerInfo ? customerInfo.overdueAmount.toLocaleString() : '0'
        )}
        headerColor={colors.frenchRaspberry.color}
        subheader={Strings.OVER_DUE}
        iconName="document-text-outline"
        iconType="ionicon"
        containerStyle={styles.infoCard}
        isSelected={pressable && selectedOption === Strings.OVER_DUE}
        onPress={() => {
          setSelectedOption && setSelectedOption(Strings.OVER_DUE);
          setAmount &&
            setAmount(
              customerInfo
                ? customerInfo.overdueAmount.toLocaleString().replace(',', '')
                : '0'
            );
        }}
        // disabled={!pressable}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  infoCardContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  infoCard: {
    backgroundColor: colors.charlestonGrey.color,
    paddingVertical: hp(2),
    paddingHorizontal: wp(3),
    width: wp(45),
    borderRadius: 10,
    justifyContent: 'space-between',
  },
});
