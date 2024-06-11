import { View, Text } from 'react-native';
import { colors, globalStyles } from '../../styles';
import { Divider } from 'react-native-paper';
import { HeaderWithSub } from '../../bottom-navigation-stack';
import { Strings } from '../../constants';
import moment from 'moment';
import _ from 'lodash';
import {
  FileTypeEnum,
  getImportSource,
  getOrderStatus,
  getOrderStyle,
  titleTruncate,
} from '../../helpers';
import { getFormattedAmount } from '@zonofi/common';
import { Tag } from '../../common';
import { SVGS } from '../../assets';
import { getOrderSvg } from '../../common/orderSvg';
import { OrderLedgerAccordion } from '../../order-stack';
import { OrderData } from '../../types';

interface OrderDetailSummaryCardProps {
  data: OrderData;
}
export const OrderDetailSummaryCard: React.FC<OrderDetailSummaryCardProps> = ({
  data,
}) => {
  const importSource = getImportSource(data?.importSource, FileTypeEnum.ORDER);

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
            <Text
              style={[
                globalStyles.ttHovesMedium16,
                { color: colors['lightTheme'].primaryTextBlack },
              ]}
            >
              {data?.orderNumber || Strings.NOT_AVAILABLE}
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
                {titleTruncate(data?.customerName || '-', 17)}
              </Text>
            </View>
          </View>
        </View>
        <View>
          <Tag
            backgroundColor={getOrderStyle(data?.status).backgroundColor}
            textColor={getOrderStyle(data?.status).text}
            text={getOrderStatus(data?.status)}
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
              data?.createdDate
                ? moment(data?.createdDate).format('MMMM D, YYYY')
                : '-'
            }
            subFontStyle={globalStyles.ttHovesMedium14}
          />
          <HeaderWithSub
            header={Strings.INVOICE_NUMBER}
            sub={data?.invoiceNumber || '-'}
            subFontStyle={globalStyles.ttHovesMedium14}
            containerStyle={[globalStyles.mT20]}
          />
        </View>
        <View style={[globalStyles.flexColumnAlFlexStart]}>
          <HeaderWithSub
            header={Strings.SKU_COUNT}
            sub={data?.skuCount?.toString() || '-'}
            subFontStyle={globalStyles.ttHovesMedium14}
          />
          <HeaderWithSub
            header={Strings.INV_AMT_LABEL}
            sub={getFormattedAmount(Number(data?.invoiceValue))}
            subFontStyle={globalStyles.ttHovesMedium14}
            containerStyle={[globalStyles.mT20]}
            isAmount={true}
          />
        </View>
        <View style={[{ alignSelf: 'flex-start' }]}>
          <HeaderWithSub
            header={Strings.NET_AMOUNT}
            sub={getFormattedAmount(Number(data?.totalWithTax))}
            subFontStyle={globalStyles.ttHovesMedium14}
            isAmount={true}
          />
        </View>
      </View>
      <Divider style={[globalStyles.divider, globalStyles.mT20]} />
      <OrderLedgerAccordion
        legderData={{
          totalOrderValue: Number(data?.total) + Number(data?.discount),
          schemeSavings: Number(data?.discount),
          grossOrderValue: Number(data?.total),
          netOrderValue: Number(data?.totalWithTax),
          tax: Number(data?.tax),
        }}
        source={data?.importSource}
        status={data?.status}
      />
    </View>
  );
};
