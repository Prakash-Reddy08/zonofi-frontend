import { ScrollView, View } from 'react-native';
import { ActivityIndicator, Divider } from 'react-native-paper';
import { HeaderWithSub } from '../bottom-navigation-stack';
import { colors, globalStyles } from '../styles';
import { ACTUAL_HEIGHT } from '../constants';
import { SCREEN_WIDTH } from '@gorhom/bottom-sheet';
import moment from 'moment';
import Icon from 'react-native-easy-icon';
import { SVGS } from '../assets';
import { getFormattedAmount } from '@zonofi/common';
import { EmptyStateView } from './empty-state-view';
import { OfflinePaymentDetails } from '@zonofi/seller-rtk-store';
import { MutableRefObject } from 'react';
import { Text } from './text';
import { Strings } from '../locales';
interface props {
  paymentDetailsResponse?: OfflinePaymentDetails;
  modalRef?: MutableRefObject<any>;
}

export const LedgerPaymentDetails: React.FC<props> = (props) => {
  const { paymentDetailsResponse, modalRef } = props;

  return (
    <View>
      {paymentDetailsResponse?.isLoading ? (
        <ActivityIndicator
          size={'small'}
          style={[
            {
              ...globalStyles?.height32,
              position: 'relative',
              top: ACTUAL_HEIGHT * 0.3,
            },
          ]}
        />
      ) : (
        <>
          <View
            style={[
              globalStyles.p24,
              globalStyles.pV20,
              globalStyles.flexRowAlCenterJcSpaceBetn,
              {
                width: SCREEN_WIDTH * 0.72,
              },
            ]}
          >
            <Text
              onPress={() => modalRef?.current?.close()}
              style={[
                globalStyles.ttHovesDemiBold16,
                { color: colors['lightTheme'].textFour },
              ]}
            >
              {Strings.CLOSE}
            </Text>
            <View>
              <Text
                style={[
                  globalStyles.ttHovesDemiBold18,
                  { color: colors['lightTheme'].textPrimary },
                ]}
              >
                {Strings.LEDGER_DETAILS}
              </Text>
            </View>
          </View>
          <Divider style={[globalStyles.divider]} />
          <View style={[globalStyles.pH12, globalStyles.pV30]}>
            <View>
              <Text style={[globalStyles.pL8, globalStyles.ttHovesMedium12]}>
                {Strings.AMOUNT_PAID}
              </Text>
              <View style={[globalStyles.flexRowAlCenter]}>
                <View>
                  <Icon
                    type="feather"
                    name="arrow-down-left"
                    size={32}
                    style={{ color: colors['lightTheme'].checkGreen }}
                  />
                </View>
                <View>
                  <Text
                    style={[
                      globalStyles.ttHovesDemiBold24,
                      globalStyles.mR6,
                      {
                        color: colors['lightTheme'].checkGreen,
                      },
                    ]}
                  >
                    {getFormattedAmount(
                      paymentDetailsResponse?.data?.amountPaid
                    )}
                  </Text>
                </View>
                <View
                  style={[
                    globalStyles.pH4,
                    globalStyles.borderRd2,
                    globalStyles.flexRowAlCenterJcCenter,
                    globalStyles.p2,
                    {
                      backgroundColor: '#DDDEFF',
                    },
                  ]}
                >
                  <Text
                    style={[
                      globalStyles.ttHovesDemiBold10,
                      { color: colors['lightTheme'].black },
                    ]}
                  >
                    {Strings.PAYMENT_TXN}
                  </Text>
                </View>
              </View>
            </View>
            <View
              style={[
                globalStyles.flexRowAlCenterJcSpaceBetn,
                { width: SCREEN_WIDTH * 0.8 },
              ]}
            >
              <View
                style={[
                  globalStyles.flexColumn,
                  globalStyles.mT40,
                  globalStyles.pH12,
                  globalStyles.gap24,
                ]}
              >
                <HeaderWithSub
                  header={Strings.TXN_DATE}
                  sub={
                    paymentDetailsResponse?.data?.paymentDate
                      ? moment(
                          paymentDetailsResponse?.data?.paymentDate
                        ).format('MMMM D, YYYY')
                      : '-'
                  }
                  headerFontStyle={globalStyles.ttHovesMedium12}
                  subFontStyle={globalStyles.ttHovesMedium14}
                />
                <HeaderWithSub
                  header={Strings.REF_ID.replace(':', '')}
                  sub={'-'}
                  headerFontStyle={globalStyles.ttHovesMedium12}
                  subFontStyle={globalStyles.ttHovesMedium14}
                />
                <HeaderWithSub
                  header={Strings.CLEARING_DATE}
                  sub={
                    paymentDetailsResponse?.data?.clearingDate
                      ? moment(
                          paymentDetailsResponse?.data?.clearingDate
                        ).format('MMMM D, YYYY')
                      : '-'
                  }
                  headerFontStyle={globalStyles.ttHovesMedium12}
                  subFontStyle={globalStyles.ttHovesMedium14}
                />
              </View>
              <View
                style={[
                  globalStyles.flexColumn,
                  globalStyles.mT40,
                  globalStyles.pH12,
                  globalStyles.gap24,
                ]}
              >
                <HeaderWithSub
                  header={Strings.DOC_NUMBER}
                  sub={'-'}
                  headerFontStyle={globalStyles.ttHovesMedium12}
                  subFontStyle={globalStyles.ttHovesMedium14}
                />
                <HeaderWithSub
                  header={Strings.TRANSACTION_REF_ID.replace(':', '')}
                  sub={paymentDetailsResponse?.data?.paymentRefCode ?? '-'}
                  headerFontStyle={globalStyles.ttHovesMedium12}
                  subFontStyle={globalStyles.ttHovesMedium14}
                />
                <HeaderWithSub
                  header={Strings.NO_OF_INVOICES_CLEARED}
                  sub={'-'}
                  headerFontStyle={globalStyles.ttHovesMedium12}
                  subFontStyle={globalStyles.ttHovesMedium14}
                />
              </View>
            </View>
          </View>
          <View
            style={[
              {
                backgroundColor: colors['lightTheme'].background,
              },
            ]}
          >
            <Text
              style={[
                globalStyles.ttHovesDemiBold10,
                globalStyles.pV20,
                globalStyles.pB10,
                globalStyles.pH14,
                {
                  color: colors['lightTheme'].textPrimary,
                },
              ]}
            >
              {Strings.INVOICES_CLEARED}
            </Text>
          </View>
          <ScrollView
            contentContainerStyle={[
              { backgroundColor: colors['lightTheme'].background },
            ]}
          >
            <View>
              {paymentDetailsResponse?.data?.paymentInvoiceMap?.length > 0 ? (
                paymentDetailsResponse?.data?.paymentInvoiceMap?.map((i) => {
                  return (
                    <View
                      style={[
                        globalStyles.borderRd8,
                        globalStyles.mH12,
                        globalStyles.pV20,
                        globalStyles.pH18,
                        globalStyles.mV6,
                        { backgroundColor: colors['lightTheme'].secondary },
                      ]}
                    >
                      <View style={[globalStyles.flexRowAlCenterJcSpaceBetn]}>
                        <View
                          style={[globalStyles.flexRow, globalStyles.gap12]}
                        >
                          <View style={[globalStyles.flexColumn]}>
                            <View>
                              <SVGS.InvoiceCleared />
                            </View>
                          </View>
                          <View>
                            <Text
                              style={[
                                globalStyles.ttHovesMedium16,
                                {
                                  color: colors['lightTheme'].primaryTextBlack,
                                },
                              ]}
                            >
                              {i?.invoice?.invoiceNumber ?? '-'}
                            </Text>
                            <Text
                              style={[
                                globalStyles.ttHovesMedium12,
                                { color: colors['lightTheme'].textSecondary },
                              ]}
                            >
                              {Strings.INVOICE_NUMBER}
                            </Text>
                          </View>
                        </View>
                        <View>
                          <View>
                            <Text
                              style={[
                                globalStyles.ttHovesMedium16,
                                { color: colors['lightTheme'].checkGreen },
                              ]}
                            >
                              {`-`}
                            </Text>
                            <Text
                              style={[
                                globalStyles.ttHovesMedium12,
                                globalStyles.alignSelfFlexEnd,
                                { color: colors['lightTheme'].textSecondary },
                              ]}
                            >
                              {Strings.SETTLED}
                            </Text>
                            <View style={[globalStyles.flexRowAlCenter]}></View>
                          </View>
                        </View>
                      </View>
                      <Divider
                        style={[
                          globalStyles.divider,
                          globalStyles.mT20,
                          globalStyles.mB20,
                        ]}
                      />
                      <View style={[globalStyles.flexRowAlCenterJcSpaceBetn]}>
                        <View style={[globalStyles.flexColumnAlFlexStart]}>
                          <HeaderWithSub
                            header={Strings.INVOICE_DATE}
                            sub={
                              i?.invoice?.invoiceDate
                                ? moment(i?.invoice?.invoiceDate).format(
                                    'MMMM D, YYYY'
                                  )
                                : '-'
                            }
                            subFontStyle={globalStyles.ttHovesMedium14}
                          />
                          <HeaderWithSub
                            header={Strings.AMOUNT_CLEARED}
                            sub={
                              i?.invoice?.amountCleared
                                ? moment(i?.invoice?.amountCleared).format(
                                    'MMMM D, YYYY'
                                  )
                                : '-'
                            }
                            isAmount={true}
                            subFontStyle={globalStyles.ttHovesMedium14}
                            containerStyle={[globalStyles.mT20]}
                          />
                        </View>
                        <View style={[globalStyles.flexColumnAlFlexStart]}>
                          <HeaderWithSub
                            header={Strings.DUE_DATE}
                            sub={
                              i?.invoice?.dueDate
                                ? moment(i?.invoice?.dueDate).format(
                                    'MMMM D, YYYY'
                                  )
                                : '-'
                            }
                            subFontStyle={globalStyles.ttHovesMedium14}
                          />
                          <HeaderWithSub
                            header={Strings.PENDING}
                            sub={
                              i?.invoice?.invoiceAmount
                                ? getFormattedAmount(
                                    i?.invoice?.invoiceAmount -
                                      i?.invoice?.paidAmount
                                  )
                                : '-'
                            }
                            subFontStyle={globalStyles.ttHovesMedium14}
                            containerStyle={[globalStyles.mT20]}
                            isAmount={true}
                          />
                        </View>
                        <View style={[{ alignSelf: 'flex-start' }]}>
                          <HeaderWithSub
                            header={Strings.INVOICE_AMOUNT}
                            sub={
                              i?.invoice?.invoiceAmount
                                ? getFormattedAmount(i?.invoice?.invoiceAmount)
                                : '-'
                            }
                            subFontStyle={globalStyles.ttHovesMedium14}
                            isAmount={true}
                          />
                        </View>
                      </View>
                    </View>
                  );
                })
              ) : (
                <EmptyStateView
                  icon={<SVGS.NoProduct />}
                  headerText={Strings.NO_CLEARED_INVOICE_FOUND}
                  backGroundColor={colors['lightTheme'].white}
                />
              )}
            </View>
          </ScrollView>
        </>
      )}
    </View>
  );
};
