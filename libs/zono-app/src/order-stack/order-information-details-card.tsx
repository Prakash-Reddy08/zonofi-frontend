import { View, Text } from 'react-native';
import { colors, globalStyles } from '../styles';
import { Divider } from 'react-native-paper';
import { HeaderWithSub } from '../bottom-navigation-stack';
import { Strings } from '../constants';
import { OrderLedgerAccordion } from './order-ledger-accordion';
import { CreateOrderResponse } from '@zonofi/seller-rtk-store';
import moment from 'moment';
import _ from 'lodash';
import {
  FileTypeEnum,
  getImportSource,
  getOrderStatus,
  getOrderStyle,
  titleTruncate,
} from '../helpers';
import { getFormattedAmount } from '@zonofi/common';
import { Tag } from '../common';
import { SVGS } from '../assets';
import { getOrderSvg } from '../common/orderSvg';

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

  const poFile = summary?.poFile;

  const importSource = getImportSource(
    summary?.poFile?.importSource,
    FileTypeEnum.ORDER
  );

  return (
    <View
      style={[
        globalStyles.borderRd8,
        globalStyles.mH12,
        globalStyles.pV12,
        globalStyles.pH12,
        globalStyles.mV6,
        { backgroundColor: colors['lightTheme'].secondary },
      ]}
    >
      <View style={[globalStyles.flexRowAlCenterJcSpaceBetn]}>
        <View style={[globalStyles.flexRow, globalStyles.gap12]}>
          <View style={[globalStyles.flexColumn]}>
            <View>
              <SVGS.LatestOrder />
            </View>
            <View
              style={[
                {
                  position: 'absolute',
                  bottom: 23,
                  right: 0,
                  backgroundColor: colors['lightTheme'].white,
                  width: 18,
                  height: 18,
                },
                globalStyles.flexRowAlCenterJcCenter,
                globalStyles.borderRd4,
              ]}
            >
              {getOrderSvg(importSource?.text)}
            </View>
          </View>
          <View>
            <Text style={[globalStyles.ttHovesMedium16, { color: colors['lightTheme'].primaryTextBlack }]}>
              {summary?.refOrderNumber || Strings.NOT_AVAILABLE}
            </Text>
            <Text
              style={[
                globalStyles.ttHovesMedium12,
                globalStyles.lineHeight24,
                { color: colors['lightTheme'].textSecondary },
              ]}
            >
              {importSource.text}
            </Text>
            <View style={[globalStyles.flexRowAlCenter]}>
              <Text
                style={[
                  globalStyles.ttHovesMedium12,
                  { color: colors['lightTheme'].grey },
                ]}
              >
                {Strings.ORDER_BY}
              </Text>
              <Text
                style={[
                  globalStyles.ttHovesMedium12,
                  { color: colors['lightTheme'].primaryTextBlack },
                ]}
              >
                {titleTruncate(
                  summary?.createdByName ||
                    orderedUserTypeLookup[summary?.userType || ''] ||
                    '-',
                  17
                )}
              </Text>
            </View>
          </View>
        </View>

        <View>
          {/* <HeaderWithSub
            header={Strings.PO_NUMBER}
            sub={!_.isEmpty(poFile) && poFile?.poNumber ? poFile.poNumber : '-'}
            subFontStyle={globalStyles.poppinMedium16}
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
          )} */}
          <Tag
            backgroundColor={getOrderStyle(summary?.status).backgroundColor}
            textColor={getOrderStyle(summary?.status).text}
            text={getOrderStatus(summary?.status)}
            font={globalStyles.ttHovesMedium14}
            containerStyle={[globalStyles.borderRd3]}
          />
        </View>
      </View>
      <Divider
        style={[globalStyles.divider, globalStyles.mT20, globalStyles.mB20]}
      />
      <View style={[globalStyles.flexRowAlCenterJcSpaceBetn]}>
        <View style={[globalStyles.flexColumnAlFlexStart]}>
          <HeaderWithSub
            header={Strings.ORDERED_DATE}
            sub={
              summary?.documentDate
                ? moment(summary?.documentDate).format('MMMM D, YYYY')
                : '-'
            }
            subFontStyle={globalStyles.ttHovesMedium14}
          />
          <HeaderWithSub
            header={Strings.INVOICE_NUMBER}
            sub={
              !_.isEmpty(summary?.invoiceSummary?.invoices)
                ? summary?.invoiceSummary?.invoices[0]?.invoiceNumber || '-'
                : '-'
            }
            subFontStyle={globalStyles.ttHovesMedium14}
            containerStyle={[globalStyles.mT20]}
          />
        </View>
        <View style={[globalStyles.flexColumnAlFlexStart]}>
          <HeaderWithSub
            header={Strings.SKU_COUNT}
            sub={summary?.skucount?.toString() || '-'}
            subFontStyle={globalStyles.ttHovesMedium14}
          />
          <HeaderWithSub
            header={Strings.INV_AMT_LABEL}
            sub={getFormattedAmount(
              Number(summary?.invoiceSummary?.totalAmount)
            )}
            subFontStyle={globalStyles.ttHovesMedium14}
            containerStyle={[globalStyles.mT20]}
            isAmount={true}
          />
        </View>
        <View style={[{ alignSelf: 'flex-start' }]}>
          <HeaderWithSub
            header={Strings.NET_AMOUNT}
            sub={getFormattedAmount(Number(summary?.subTotalWithTax))}
            subFontStyle={globalStyles.ttHovesMedium14}
            isAmount={true}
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
