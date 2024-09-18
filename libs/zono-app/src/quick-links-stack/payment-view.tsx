import { FlashList } from '@shopify/flash-list/src';
import { PaymentStatusCode, getCalculatedAmount } from '@zonofi/common';
import { PaymentCodes, PaymentList } from '@zonofi/seller-rtk-store';
import moment from 'moment';
import { RefreshControl, View } from 'react-native';
import { Divider } from 'react-native-paper';
import { SVGS } from '../assets';
import {
  HeaderWithSub,
  ThreeVerticalSectionsCard,
} from '../bottom-navigation-stack';
import { Text } from '../common';
import { Strings } from '../constants';
import { useGetPayment } from '../hooks';
import { colors, globalStyles } from '../styles';
import { DateRange } from '../types';

interface Props {
  dateRange: DateRange;
  setDatesChanged?: (val: boolean) => void;
  datesChanged?: boolean;
}

export const PaymentView: React.FC<Props> = ({
  dateRange,
  setDatesChanged,
  datesChanged,
}) => {
  const { data, handleEndReached, refreshing, onRefresh } = useGetPayment({
    dateRange,
    setDatesChanged,
    datesChanged,
  });

  const getPaymentSvg = (status: PaymentStatusCode) => {
    if (status === PaymentStatusCode.CONFIRMED) {
      return <SVGS.PaymentConfirm />;
    }
    return <SVGS.PaymentPaid />;
  };

  const getStatusName = (status: string) => {
    switch (status) {
      case PaymentStatusCode.PAID:
        return Strings.PAID;
      case PaymentStatusCode.Settled:
        return Strings.SETTLED;
      case PaymentStatusCode.CONFIRMED:
        return Strings.CONFIRMED;
      case PaymentStatusCode.CREATED:
        return Strings.CREATED;
      case PaymentStatusCode.SENT:
        return Strings.SENT;
      default:
        return '';
    }
  };

  const getPaymentStatus = (status: string) => {
    switch (status) {
      case PaymentStatusCode.PAID:
      case PaymentStatusCode.Settled:
      case PaymentStatusCode.CONFIRMED:
      case PaymentStatusCode.SENT:
      case PaymentStatusCode.CREATED:
        return {
          color: colors['lightTheme'].limeGreen,
          text: getStatusName(status),
          background: colors['lightTheme'].roseQuartz,
        };
      case PaymentStatusCode.Cancelled:
        return {
          color: colors['lightTheme'].cherryRed,
          text: Strings.CANCELLED,
          background: colors['lightTheme'].cherryRedOpacity10,
        };
      case PaymentStatusCode.Settlment_Initiated:
        return {
          color: colors['lightTheme'].goldenBrown,
          text: Strings.SETTLEMENT_INITIATED,
          background: colors['lightTheme'].buttercream,
        };
      case PaymentStatusCode.FAILED:
        return {
          color: colors['lightTheme'].cherryRed,
          text: Strings.FAILED,
          background: colors['lightTheme'].cherryRedOpacity10,
        };
      default:
        return {
          color: colors['lightTheme'].cherryRed,
          text: Strings.NOT_AVAILABLE,
          background: colors['lightTheme'].cherryRedOpacity10,
        };
    }
  };

  const renderItem = ({ item }: { item: PaymentList }) => {
    const paymentStatusObj = getPaymentStatus(item.status);
    return (
      <ThreeVerticalSectionsCard
        containerStyles={[globalStyles.gap20, globalStyles.mH16]}
        firstSection={
          <View style={globalStyles.flexRowAlCenterJcSpaceBetn}>
            <View style={[globalStyles.flexRow, globalStyles.gap12]}>
              {getPaymentSvg((item?.status || 'P') as PaymentCodes)}
              <View style={[globalStyles.gap4]}>
                <Text
                  style={[
                    globalStyles.ttHovesMedium16,
                    { color: colors['lightTheme'].primaryTextBlack },
                  ]}
                >
                  {item.paymentRefCode}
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
            <View style={[globalStyles.flexRowAlCenterJcSpaceBetn]}>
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
                sub={item?.paymentType || 'N/A'}
              />
              <HeaderWithSub
                header={Strings.AMOUNT_PAID}
                sub={
                  item?.amountPaid
                    ? getCalculatedAmount(item?.amountPaid?.toString())
                    : 'N/A'
                }
              />
            </View>
          </>
        }
      />
    );
  };

  return (
    <FlashList
      data={data}
      renderItem={renderItem}
      onEndReached={handleEndReached}
      onEndReachedThreshold={0.2}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
      }
    />
  );
};
