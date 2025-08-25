import { StyleProp, View, ViewStyle } from 'react-native';
import {
  PaymentList,
  getAllSelectedItems,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { getPaymentStatus, getPaymentStatusSvg } from '../../helpers';
import {
  HeaderWithSub,
  ThreeVerticalSectionsCard,
} from '../../bottom-navigation-stack';
import { colors, globalStyles } from '../../styles';
import { PaymentStatusCode, getCalculatedAmount } from '@zonofi/common';
import { Divider, Text } from '../../common';
import { ACTUAL_WIDTH } from '../../constants';
import moment from 'moment';
import { Strings } from '../../locales';
import { SVGS } from '../../assets';

interface Props {
  item: PaymentList;
  onPress: (id: PaymentList) => void;
  isDetail?: boolean;
  containerStyle?: StyleProp<ViewStyle>;
  requireSelection?: boolean;
}

export const PaymentCard: React.FC<Props> = ({
  item,
  onPress,
  isDetail = false,
  containerStyle,
  requireSelection = false,
}) => {
  const paymentStatusObj = getPaymentStatus(item?.status);
  const allSelectedItems = useAppSelector(getAllSelectedItems);
  const isSelected = allSelectedItems?.some(
    (selectedItem) => selectedItem.id === item.id,
  );

  return (
    <ThreeVerticalSectionsCard
      containerStyles={[globalStyles.gap20, containerStyle]}
      onPress={() => onPress(item)}
      firstSection={
        <View style={globalStyles.flexRowAlCenterJcSpaceBetn}>
          <View
            style={[globalStyles.flexRowAlCenterJcCenter, globalStyles.gap12]}
          >
            {requireSelection ? (
              isSelected ? (
                <SVGS.SquareSelected />
              ) : (
                <SVGS.SquareUnselected />
              )
            ) : (
              <></>
            )}
            {getPaymentStatusSvg((item?.status || 'P') as PaymentStatusCode)}
            <View style={[globalStyles.gap4]}>
              <Text
                style={[
                  globalStyles.ttHovesMedium16,
                  {
                    color: colors['lightTheme'].primaryTextBlack,
                    maxWidth: ACTUAL_WIDTH * 0.4,
                  },
                ]}
              >
                {item?.paymentRefCode}
              </Text>
              {!!item?.customerName && (
                <Text
                  style={[
                    globalStyles.ttHovesMedium12,
                    {
                      color: colors['lightTheme'].textSecondary,
                    },
                  ]}
                >
                  {item.customerName}
                </Text>
              )}
            </View>
          </View>
          <View
            style={[
              globalStyles.pV2,
              globalStyles.pH8,
              globalStyles.borderRd2,
              { backgroundColor: paymentStatusObj.background },
            ]}
          >
            <Text
              style={[
                globalStyles.textAlignCenter,
                globalStyles.ttHovesMedium14,
                {
                  color: paymentStatusObj?.color,
                },
              ]}
            >
              {paymentStatusObj?.text}
            </Text>
          </View>
        </View>
      }
      secondSection={
        <>
          <Divider
            style={{
              height: 1,
              backgroundColor: colors['lightTheme'].background,
            }}
          />
          <View
            style={[
              globalStyles.flexRowAlCenterJcSpaceBetn,
              globalStyles.flexWrap,
            ]}
          >
            <HeaderWithSub
              header={Strings.PAYMENT_DATE}
              sub={
                item?.paymentDate
                  ? moment(item.paymentDate).format('MMMM DD, YYYY')
                  : 'N/A'
              }
            />
            <HeaderWithSub
              header={Strings.TYPE_OF_X.replace('X', 'Payment')}
              sub={item?.paymentMode || 'N/A'}
            />
            <HeaderWithSub
              header={
                item?.status === PaymentStatusCode.SENT
                  ? Strings.PAYMENT_AMOUNT
                  : Strings.AMOUNT_PAID
              }
              sub={
                item?.amountPaid
                  ? getCalculatedAmount(item?.amountPaid?.toString())
                  : 'N/A'
              }
            />
          </View>
          {isDetail && (
            <View style={globalStyles.flexRowAlCenterJcSpaceBetn}>
              <HeaderWithSub
                header={Strings.REF_NUMBER}
                sub={item?.paymentRefCode || 'N/A'}
              />
              <HeaderWithSub
                header={Strings.CLEARING_DATE}
                sub={
                  item?.instrumentDate
                    ? moment(item.instrumentDate).format('MMMM DD, YYYY')
                    : 'N/A'
                }
              />
            </View>
          )}
        </>
      }
    />
  );
};
