import { Text, View } from 'react-native';
import { Divider } from 'react-native-paper';
import { SVGS } from '../../assets';
import { Tag } from '../../common';
import { getOrderSvg } from '../../common/orderSvg';
import { Strings } from '../../constants';
import {
  FileTypeEnum,
  getImportSource,
  getOrderStatus,
  getOrderStyle,
} from '../../helpers';
import { OrderLedgerDetails } from '../../order-stack';
import { colors, globalStyles } from '../../styles';
import { ComOrderData } from '@zonofi/seller-rtk-store';
import moment from 'moment';
import { titleTruncate } from '@zonofi/common';

interface OrderDetailSummaryCardProps {
  data: ComOrderData;
}

const ICON_SIZE = 18;

export const OrderDetailSummaryCard: React.FC<OrderDetailSummaryCardProps> = ({
  data,
}) => {
  const importSource = getImportSource(data?.importSource, FileTypeEnum.ORDER);

  return (
    <View
      style={[
        globalStyles.borderRd10,
        globalStyles.mH16,
        globalStyles.pV12,
        globalStyles.pH12,
        globalStyles.mV6,
        {
          backgroundColor: colors['lightTheme'].secondary,
          borderWidth: 1,
          borderColor: colors['lightTheme'].cloudedPearl,
        },
      ]}
    >
      <View style={[globalStyles.flexRowAlCenterJcSpaceBetn]}>
        <View style={[globalStyles.flexRow, globalStyles.gap12]}>
          <View style={[globalStyles.alignSelfFlexStart]}>
            <SVGS.LatestOrder />
            <View
              style={[
                globalStyles.posAbsolute,
                {
                  bottom: 0,
                  right: 0,
                  backgroundColor: colors['lightTheme'].white,
                  width: ICON_SIZE,
                  height: ICON_SIZE,
                },
                globalStyles.flexRowAlCenterJcCenter,
                globalStyles.borderRd4,
              ]}
            >
              {getOrderSvg(importSource?.text)}
            </View>
          </View>
          <View style={globalStyles.gap2}>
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
                { color: colors['lightTheme'].textSecondary },
              ]}
            >
              {importSource.text}
            </Text>
            {data?.customerName && (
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
            )}
            <View style={[globalStyles.flexRowAlCenter]}>
              <Text
                style={[
                  globalStyles.ttHovesMedium12,
                  { color: colors['lightTheme'].grey },
                ]}
              >
                {Strings.ORDERED_DATE} :
              </Text>
              <Text
                style={[
                  globalStyles.ttHovesMedium12,
                  { color: colors['lightTheme'].primaryTextBlack },
                ]}
              >
                {' '}
                {moment(data?.createdDate).format('MMMM DD, YYYY')}
              </Text>
            </View>
          </View>
        </View>
        {data?.status && (
          <Tag
            backgroundColor={getOrderStyle(data?.status).backgroundColor}
            textColor={getOrderStyle(data?.status).text}
            text={getOrderStatus(data?.status)}
            font={globalStyles.ttHovesMedium14}
            containerStyle={[
              globalStyles.borderRd3,
              globalStyles.mT2,
              globalStyles.alignSelfFlexStart,
            ]}
          />
        )}
      </View>
      <Divider style={[globalStyles.divider, globalStyles.mV16]} />
      <OrderLedgerDetails
        legderData={{
          skuCount: Number(data?.skuCount),
          totalOrderValue: Number(data?.total) + Number(data?.discount),
          schemeSavings: Number(data?.discount),
          grossOrderValue: Number(data?.total),
          netOrderValue: Number(data?.totalWithTax),
          tax: Number(data?.tax),
        }}
        isShowDivider={false}
      />
    </View>
  );
};
