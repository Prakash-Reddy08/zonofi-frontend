import { TouchableOpacity, View, Text } from 'react-native';
import { colors, globalStyles } from '../styles';
import Icon from 'react-native-easy-icon';
import { Divider } from 'react-native-paper';
import { HeaderWithSub } from '../bottom-navigation-stack';
import { Strings, ZONOAPPROUTES } from '../constants';
import { OrderLedgerAccordion } from './order-ledger-accordion';
import {
  CreateOrderResponse,
  LedgerDetailsResponse,
} from '@zonofi/seller-rtk-store';
import moment from 'moment';
import _ from 'lodash';
import { getFormattedAmount, titleTruncate } from '../helpers';
import { ImportSourceEnum } from '../types';
import { SCREEN_WIDTH } from '@gorhom/bottom-sheet';

interface LedgerInformationDetailsCardProps {
  summary?: LedgerDetailsResponse;
  navigation?: any;
}
export const LedgerInformationDetailsCard: React.FC<
  LedgerInformationDetailsCardProps
> = ({ summary, navigation }) => {
  return (
    <>
      <View
        style={[
          globalStyles.borderRd8,
          globalStyles.mH12,
          globalStyles.pV12,
          globalStyles.pH12,
          globalStyles.mV6,
          { backgroundColor: colors['lightTheme'].secondary },
          globalStyles.shadowGrey90Effect,
        ]}
      >
        <View style={[globalStyles.flexRowAlCenterJcSpaceBetn]}>
          <View>
            <HeaderWithSub
              header={Strings.DEBIT_ON_X.replace(
                'X',
                summary?.paymentDate
                  ? moment(summary?.paymentDate).format('D MMMM')
                  : '-'
              )}
              sub={summary?.paymentRefCode ?? '-'}
              subColor={colors['lightTheme'].black}
              subFontStyle={globalStyles.ttHovesDemiBold16}
            />
          </View>
          <View>
            <HeaderWithSub
              header={Strings.DEBIT_AMOUNT}
              sub={
                summary?.amountPaid
                  ? getFormattedAmount(summary?.amountPaid)
                  : '-'
              }
              subColor={colors['lightTheme'].cashyGreen}
              subFontStyle={globalStyles.ttHovesDemiBold16}
              subContainerStyle={{ alignSelf: 'flex-end' }}
            />
          </View>
        </View>
        <Divider
          style={[globalStyles.divider, globalStyles.mT20, globalStyles.mB12]}
        />
        <View style={[globalStyles.flexRowAlCenterJcSpaceBetn]}>
          <View
            style={[
              {
                backgroundColor: colors['lightTheme'].lighterGrey,
              },
              globalStyles.p5,
              globalStyles.borderRd6,
            ]}
          >
            <Text
              style={[
                globalStyles.ttHovesMedium12,
                { color: colors['lightTheme'].textSecondary },
              ]}
            >
              {`${Strings.DOC_TYPE} : ${Strings.PAYMENT_DONE}`}
            </Text>
          </View>
          <View></View>
        </View>
      </View>
      {summary?.paymentInvoiceMap?.map((item) => {
        return (
          <View
            style={[
              globalStyles.borderRd8,
              globalStyles.mH12,
              globalStyles.pV12,
              globalStyles.pH12,
              globalStyles.mV6,
              { backgroundColor: colors['lightTheme'].secondary },
              globalStyles.shadowGrey90Effect,
            ]}
          >
            <View style={[globalStyles.flexRowAlCenterJcSpaceBetn]}>
              <View>
                <HeaderWithSub
                  header={Strings.INVOICE_CN_NUMBER}
                  sub={item?.invoice?.docNumber ?? '-'}
                  subColor={colors['lightTheme'].black}
                  subFontStyle={globalStyles.ttHovesDemiBold16}
                />
              </View>
              <View>
                <HeaderWithSub
                  header={Strings.DUE_DATE}
                  sub={
                    item?.invoice?.dueDate
                      ? moment(item?.invoice?.dueDate).format('D MMMM')
                      : '-'
                  }
                  subColor={colors['lightTheme'].black}
                  subFontStyle={globalStyles.ttHovesDemiBold16}
                  subContainerStyle={{ alignSelf: 'flex-end' }}
                />
              </View>
            </View>
            <View>
              <Text
                style={[
                  globalStyles.ttHovesMedium12,
                  {
                    color: colors['lightTheme'].textSecondary,
                  },
                  globalStyles.pT3,
                ]}
              >
                {`${Strings.INVOICE_DATE} ${
                  item?.invoice?.invoiceDate
                    ? moment(item?.invoice?.invoiceDate).format('D MMMM')
                    : '-'
                }`}
              </Text>
            </View>

            <View
              style={[
                globalStyles.flexRowAlCenterJcSpaceBetn,
                globalStyles.mT25,
              ]}
            >
              <View>
                <HeaderWithSub
                  header={Strings.INVOICE_CN_AMOUNT}
                  sub={
                    item?.invoice?.invoiceAmount
                      ? getFormattedAmount(item?.invoice?.invoiceAmount)
                      : '-'
                  }
                  subColor={colors['lightTheme'].black}
                  subFontStyle={globalStyles.ttHovesDemiBold16}
                />
              </View>
              <View>
                <HeaderWithSub
                  header={Strings.TOTAL_PENDING}
                  sub={
                    item?.invoice?.invoiceAmount
                      ? getFormattedAmount(
                          item?.invoice?.invoiceAmount -
                            item?.invoice?.paidAmount
                        )
                      : '-'
                  }
                  subColor={colors['lightTheme'].black}
                  subFontStyle={globalStyles.ttHovesDemiBold16}
                  subContainerStyle={[globalStyles.alignSelfFlexEnd]}
                />
              </View>
            </View>
            <View
              style={[
                {
                  backgroundColor: colors['lightTheme'].lightGreyOpacity50,
                },
                globalStyles.flexRowAlCenterJcCenter,
                globalStyles.mT20,
                globalStyles.p12,
                globalStyles.borderRd6,
              ]}
            >
              <View style={[globalStyles.flexRowAlCenterJcCenter]}>
                <View style={[globalStyles.flexRowAlCenterJcCenter]}>
                  <Icon
                    name="check"
                    size={20}
                    type="evilicon"
                    color={colors['lightTheme'].cashyGreen}
                  />
                  <Text style={[{ color: colors['lightTheme'].cashyGreen }]}>
                    Cleared
                  </Text>
                </View>
                <Divider
                  style={[
                    globalStyles.divider,
                    globalStyles.mH4,
                    { width: SCREEN_WIDTH * 0.3 },
                  ]}
                />
                <View style={[globalStyles.flexRowAlCenterJcCenter]}>
                  <Icon
                    name="timer-sand"
                    size={20}
                    type="material-community"
                    color={colors['lightTheme'].darkYellow}
                  />
                  <Text>Settled</Text>
                </View>
              </View>
            </View>
          </View>
        );
      })}
    </>
  );
};
