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
import { ImportSourceEnum } from '../types';
import SkeletonPlaceholder from '../common/skeleton-placeholder';
import { ViewPlaceholderShimmer } from '../common';

interface OrderInformationDetailsCardProps {
  summary?: CreateOrderResponse;
  navigation?: any;
  isLoading?: boolean;
}
export const OrderInformationDetailsCard: React.FC<
  OrderInformationDetailsCardProps
> = ({ summary, navigation, isLoading }) => {
  const orderedUserTypeLookup: { [key: string]: string } = {
    C: Strings.CUSTOMER,
    CFA: Strings.CFA,
    Sales: Strings.SALES,
  };

  const poFile = summary?.poFile;

  console.log(summary, 'SUMMARY1', isLoading);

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
            sub={summary?.refOrderNumber}
            subColor={colors['lightTheme'].crayolaBlue}
            subFontStyle={globalStyles.poppinSemiBold16}
            isLoading={isLoading}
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
              <Icon
                name="right"
                type="antdesign"
                size={10}
                style={[globalStyles.mL2]}
                color={colors['lightTheme'].brandiesBlue}
              />
            </Text>
          </View>
        </View>

        <View style={[globalStyles.flex1, globalStyles.alignSelfFlexStart]}>
          <HeaderWithSub
            header={Strings.PO_NUMBER}
            sub={!_.isEmpty(poFile) && poFile?.poNumber ? poFile.poNumber : '-'}
            subFontStyle={globalStyles.poppinMedium16}
            isLoading={isLoading}
          />
          {poFile?.importSource !== ImportSourceEnum.MANUAL && (
            <TouchableOpacity
              style={[globalStyles.flexRowAlCenter, globalStyles.mT4]}
              onPress={() => {
                navigation.navigate(ZONOAPPROUTES.TRACKPO_DETAILS_SCREEN, {
                  id: poFile?.id,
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
                <Icon
                  name="right"
                  type="antdesign"
                  size={10}
                  style={[globalStyles.mL2]}
                  color={colors['lightTheme'].brandiesBlue}
                />
              </Text>
            </TouchableOpacity>
          )}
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
            subFontStyle={globalStyles.poppinMedium16}
            isLoading={isLoading}
          />
          <HeaderWithSub
            header={Strings.INVOICE_NUMBER}
            sub={
              !_.isEmpty(summary?.invoiceSummary?.invoices)
                ? summary?.invoiceSummary?.invoices[0]?.invoiceNumber || '-'
                : '-'
            }
            subFontStyle={globalStyles.poppinMedium16}
            containerStyle={[globalStyles.mT20]}
            isLoading={isLoading}
          />
        </View>
        <View style={[globalStyles.flexColumnAlFlexStart]}>
          <HeaderWithSub
            header={Strings.SKU_COUNT}
            sub={summary?.skucount?.toString() || '-'}
            subFontStyle={globalStyles.poppinMedium16}
            isLoading={isLoading}
          />
          <HeaderWithSub
            header={Strings.INVD_SKUS}
            sub={summary?.invoiceSummary?.invoicedItem.toString() || '0'}
            subFontStyle={globalStyles.poppinMedium16}
            containerStyle={[globalStyles.mT20]}
            isLoading={isLoading}
          />
        </View>
        <View style={[globalStyles.flexColumnAlFlexStart]}>
          <HeaderWithSub
            header={Strings.NET_ORDER_AMT}
            sub={getFormattedAmount(Number(summary?.subTotalWithTax))}
            subFontStyle={globalStyles.poppinMedium16}
            isAmount={true}
            isLoading={isLoading}
          />
          <HeaderWithSub
            header={Strings.INV_AMT_LABEL}
            sub={getFormattedAmount(
              Number(summary?.invoiceSummary?.totalAmount)
            )}
            subFontStyle={globalStyles.poppinMedium16}
            containerStyle={[globalStyles.mT20]}
            isAmount={true}
            isLoading={isLoading}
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
        source={poFile?.importSource}
        status={summary?.status}
      />
    </View>
  );
};
