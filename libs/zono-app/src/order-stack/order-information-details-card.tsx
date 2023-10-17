import { TouchableOpacity, View, Text } from 'react-native';
import { colors, globalStyles } from '../styles';
import Icon from 'react-native-easy-icon';
import { Divider } from 'react-native-paper';
import { HeaderWithSub } from '../bottom-navigation-stack';
import { Strings, ZONOAPPROUTES } from '../constants';
import { OrderLedgerAccordion } from './order-ledger-accordion';
import { CreateOrderResponse } from '@zonofi/seller-rtk-store';
import moment from 'moment';
import _ from 'lodash';
import { getFormattedAmount, titleTruncate } from '../helpers';

interface OrderInformationDetailsCardProps {
  summary?: CreateOrderResponse;
  navigation?: any;
}
export const OrderInformationDetailsCard: React.FC<
  OrderInformationDetailsCardProps
> = ({ summary, navigation }) => {
  const orderedUserTypeLookup: { [key: string]: string } = {
    C: Strings.CUSTOMER,
    CFA: Strings.CFA,
    Sales: Strings.SALES,
  };
  return (
    <View
      style={[
        globalStyles.borderRd8,
        globalStyles.mH12,
        globalStyles.pV16,
        globalStyles.pH12,
        globalStyles.mV12,
        { backgroundColor: colors['lightTheme'].secondary },
      ]}
    >
      <View style={[globalStyles.flexRowAlCenter]}>
        <View style={[globalStyles.flex1]}>
          <HeaderWithSub
            header={Strings.ORDER_DATE_X.replace(
              'X',
              summary?.documentDate
                ? moment(summary?.documentDate).format('DD/MM/YYYY')
                : '-'
            )}
            subPositionEnd={'flex-start'}
            sub={summary?.refOrderNumber}
            subColor={colors['lightTheme'].crayolaBlue}
            subFontStyle={globalStyles.poppinSemiBold16}
          />
          <View style={[globalStyles.flexRowAlCenter, globalStyles.mT4]}>
            <Text
              style={[
                globalStyles.poppinMedium10,
                { color: colors['lightTheme'].grey },
              ]}
            >
              {Strings.ORDER_BY}
            </Text>

            <TouchableOpacity
              style={[globalStyles.flexRowAlCenter, globalStyles.mL4]}
            >
              <Text
                style={[
                  globalStyles.poppinSemiBold10,
                  { color: colors['lightTheme'].brandiesBlue },
                ]}
              >
                {titleTruncate(
                  summary?.createdByName ||
                    orderedUserTypeLookup[summary?.userType || ''] ||
                    '-',
                  17
                )}
              </Text>
              <Icon
                name="right"
                type="antdesign"
                size={10}
                style={[globalStyles.mL2]}
                color={colors['lightTheme'].brandiesBlue}
              />
            </TouchableOpacity>
          </View>
        </View>

        <View style={[globalStyles.flex1]}>
          <HeaderWithSub
            header={Strings.PO_NUMBER}
            sub={
              summary?.poFile?.poNumber && !_.isEmpty(summary?.poFile)
                ? summary?.poFile.poNumber
                : '-'
            }
            subPositionEnd={'flex-start'}
            subFontStyle={globalStyles.poppinMedium16}
          />
         {summary?.poFile?.id && <TouchableOpacity
            style={[globalStyles.flexRowAlCenter, globalStyles.mT4]}
            onPress={() => {
              navigation.navigate(ZONOAPPROUTES.TRACKPO_DETAILS_SCREEN, {
                id: summary?.poFile?.id,
              });
            }}
          >
            <Text
              style={[
                globalStyles.poppinSemiBold10,
                { color: colors['lightTheme'].brandiesBlue },
              ]}
            >
              {Strings.VIEW_PO_DETAILS}
            </Text>
            <Icon
              name="right"
              type="antdesign"
              size={10}
              style={[globalStyles.mL2]}
              color={colors['lightTheme'].brandiesBlue}
            />
          </TouchableOpacity>}
        </View>
      </View>
      <Divider
        style={[globalStyles.divider, globalStyles.mT20, globalStyles.mB20]}
      />
      <View style={[globalStyles.flexRowAlCenterJcSpaceBetn]}>
        <View style={[globalStyles.flexColumnAlFlexStart]}>
          <HeaderWithSub
            header={Strings.CO_NUM}
            sub="-"
            subPositionEnd={'flex-start'}
            subFontStyle={globalStyles.poppinMedium16}
          />
          <HeaderWithSub
            header={Strings.INVOICE_NUMBER}
            sub={
              !_.isEmpty(summary?.invoiceSummary?.invoices)
                ? summary?.invoiceSummary?.invoices[0]?.invoiceNumber || '-'
                : '-'
            }
            subPositionEnd={'flex-start'}
            subFontStyle={globalStyles.poppinMedium16}
            containerStyle={[globalStyles.mT20]}
          />
        </View>
        <View style={[globalStyles.flexColumnAlFlexStart]}>
          <HeaderWithSub
            header={Strings.SKU_COUNT}
            subPositionEnd={'flex-start'}
            sub={summary?.skucount?.toString() || '-'}
            subFontStyle={globalStyles.poppinMedium16}
          />
          <HeaderWithSub
            header={Strings.INVD_SKUS}
            subPositionEnd={'flex-start'}
            sub={summary?.invoiceSummary?.invoicedItem.toString() || '0'}
            subFontStyle={globalStyles.poppinMedium16}
            containerStyle={[globalStyles.mT20]}
          />
        </View>
        <View style={[globalStyles.flexColumnAlFlexStart]}>
          <HeaderWithSub
            subPositionEnd={'flex-start'}
            header={Strings.NET_ORDER_AMT}
            sub={getFormattedAmount(Number(summary?.subTotalWithTax))}
            subFontStyle={globalStyles.poppinMedium16}
          />
          <HeaderWithSub
            subPositionEnd={'flex-start'}
            header={Strings.INV_AMT_LABEL}
            sub={getFormattedAmount(
              Number(summary?.invoiceSummary?.totalAmount)
            )}
            subFontStyle={globalStyles.poppinMedium16}
            containerStyle={[globalStyles.mT20]}
          />
        </View>
      </View>
      <Divider style={[globalStyles.divider, globalStyles.mT20]} />
      <OrderLedgerAccordion
        legderData={{
          totalOrderValue:
            Number(summary?.subTotal) + Number(summary?.discount),
          schemeSavings: Number(summary?.discount),
          grossOrderValue: Number(summary?.subTotal),
          netOrderValue: Number(summary?.subTotalWithTax),
          tax: Number(summary?.taxAmount),
        }}
        source={summary?.poFile?.importSource}
        status={summary?.status}
      />
    </View>
  );
};
