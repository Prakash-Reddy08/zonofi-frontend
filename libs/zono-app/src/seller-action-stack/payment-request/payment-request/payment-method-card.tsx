import { useMemo } from 'react';
import { TouchableOpacity, View } from 'react-native';
import { PaymentMethodType } from '@zonofi/seller-rtk-store';
import { SVGS } from '../../../assets';
import { colors, globalStyles } from '../../../styles';
import { Divider, Text } from '../../../common';
import { Image } from 'react-native';
import { ACTUAL_WIDTH, Strings } from '../../../constants';
import { upperCase } from 'lodash';

export interface PaymentMethodCardInterface {
  item: PaymentMethodType;
  isLast?: boolean;
  onPress: (item: PaymentMethodType) => void;
  isSelected: boolean;
}

export const PaymentMethodCard: React.FC<PaymentMethodCardInterface> = (
  props
) => {
  const { item, isLast = false, onPress, isSelected } = props;
  const isUPI = useMemo(() => item?.type === 'upi', [item?.type]);

  const paymentConfig = useMemo(
    () => ({
      upi: {
        icon: (
          <Image
            source={{ uri: item?.qrCodeUrl }}
            style={{ width: 42, height: 42 }}
            resizeMode="cover"
          />
        ),
        title: 'UPI',
        name: item?.upiAccountHolderName,
        subText: item?.upiId,
      },
      bank: {
        icon: <SVGS.BankIcon />,
        title: upperCase(item?.bankName),
        name: item?.accountHolderName,
        subText: `**********${item?.accountNumber?.slice(-4)} ${
          Strings.DOT_SEPERATOR_M
        } ${item?.ifscCode}`,
      },
    }),
    [item]
  );

  const { icon, title, name, subText } = paymentConfig[isUPI ? 'upi' : 'bank'];

  return (
    <View>
      <TouchableOpacity
        style={[
          globalStyles.flexRowAlCenter,
          globalStyles.mV12,
          globalStyles.pH16,
        ]}
        activeOpacity={0.7}
        onPress={() => onPress(item)}
      >
        {isSelected ? <SVGS.SelectedCheck /> : <SVGS.UnselectedCheck />}
        <View
          style={[
            globalStyles.pV7,
            isUPI ? globalStyles.pH7 : globalStyles.pH8,
            globalStyles.borderRd6,
            globalStyles.mL8,
            globalStyles.mR12,
            { backgroundColor: colors['lightTheme'].snowColor },
          ]}
        >
          {icon}
        </View>
        <View>
          <Text
            style={[
              globalStyles.ttHovesRegular12,
              { color: colors['lightTheme'].davysGrey },
            ]}
          >
            {title}
          </Text>
          <Text
            style={[
              globalStyles.ttHovesMedium16,
              { color: colors['lightTheme'].black },
            ]}
          >
            {name}
          </Text>
          <Text
            style={[
              globalStyles.ttHovesRegular12,
              { color: colors['lightTheme'].davysGrey },
            ]}
          >
            {subText}
          </Text>
        </View>
      </TouchableOpacity>

      {!isLast && (
        <Divider
          style={[
            globalStyles.alignSelfFlexEnd,
            {
              width: ACTUAL_WIDTH * 0.8,
              backgroundColor: colors['lightTheme'].mistGray,
            },
          ]}
        />
      )}
    </View>
  );
};
