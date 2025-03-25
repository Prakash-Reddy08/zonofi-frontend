import { PaymentMethodType } from '@zonofi/seller-rtk-store';
import { SVGS } from '../../../assets';
import { TouchableOpacity, View } from 'react-native';
import { colors, globalStyles } from '../../../styles';
import { Divider, Text } from '../../../common';
import { Image } from 'react-native';
import { ACTUAL_WIDTH, Strings } from '../../../constants';
import { upperCase } from 'lodash';

export interface PaymentMethodCardInterface {
  item: PaymentMethodType;
  isLast?: boolean;
}

export const PaymentMethodCard: React.FC<PaymentMethodCardInterface> = (
  props
) => {
  const { item, isLast = false } = props;
  return (
    <View>
      {item?.type === 'upi' ? (
        <TouchableOpacity
          style={[
            globalStyles.flexRowAlCenter,
            globalStyles.mV12,
            globalStyles.pH16,
          ]}
          activeOpacity={0.7}
        >
          <SVGS.UnselectedCheck />
          <View
            style={[
              globalStyles.p6,
              globalStyles.borderRd6,
              globalStyles.mL8,
              globalStyles.mR12,
              { backgroundColor: colors['lightTheme'].snowColor },
            ]}
          >
            <Image
              source={{ uri: item?.qrCodeUrl }}
              style={{ width: 42, height: 42 }}
              resizeMode={'cover'}
            />
          </View>
          <View>
            <Text
              style={[
                globalStyles.ttHovesRegular12,
                { color: colors['lightTheme'].davysGrey },
              ]}
            >
              {'UPI'}
            </Text>
            <Text
              style={[
                globalStyles.ttHovesMedium16,
                { color: colors['lightTheme'].black },
              ]}
            >
              {item?.upiAccountHolderName}
            </Text>
            <Text
              style={[
                globalStyles.ttHovesRegular12,
                { color: colors['lightTheme'].davysGrey },
              ]}
            >
              {item?.upiId}
            </Text>
          </View>
        </TouchableOpacity>
      ) : (
        <TouchableOpacity
          style={[
            globalStyles.flexRowAlCenter,
            globalStyles.mV12,
            globalStyles.pH16,
          ]}
          activeOpacity={0.7}
        >
          <SVGS.UnselectedCheck />
          <View
            style={[
              globalStyles.p7,
              globalStyles.borderRd6,
              globalStyles.mL8,
              globalStyles.mR12,
              { backgroundColor: colors['lightTheme'].snowColor },
            ]}
          >
            <SVGS.BankIcon />
          </View>

          <View>
            <Text
              style={[
                globalStyles.ttHovesRegular12,
                { color: colors['lightTheme'].davysGrey },
              ]}
            >
              {upperCase(item?.bankName)}
            </Text>
            <Text
              style={[
                globalStyles.ttHovesMedium16,
                { color: colors['lightTheme'].black },
              ]}
            >
              {item?.accountHolderName}
            </Text>
            <View style={[globalStyles.flexRowAlCenterJcCenter]}>
              <Text
                style={[
                  globalStyles.ttHovesRegular12,
                  { color: colors['lightTheme'].davysGrey },
                ]}
              >
                {`**********${item.accountNumber.slice(-4)}`}
              </Text>
              <Text
                style={[
                  globalStyles.ttHovesRegular12,
                  globalStyles.mH2,
                  { color: colors['lightTheme'].davysGrey },
                ]}
              >
                {Strings.DOT_SEPERATOR_M}
              </Text>
              <Text
                style={[
                  globalStyles.ttHovesRegular12,
                  { color: colors['lightTheme'].davysGrey },
                ]}
              >
                {item?.ifscCode}
              </Text>
            </View>
          </View>
        </TouchableOpacity>
      )}
      {!isLast && (
        <Divider
          style={{
            width: ACTUAL_WIDTH * 0.8,
            alignSelf: 'flex-end',
            backgroundColor: colors['lightTheme'].mistGray,
          }}
        />
      )}
    </View>
  );
};
