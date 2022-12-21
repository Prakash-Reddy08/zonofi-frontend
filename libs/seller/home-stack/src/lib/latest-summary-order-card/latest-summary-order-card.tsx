import { colors, fontConfig, Tag, Z_SVGS } from '@zonofi/seller-design-system';
import { useLazyGetLatestOrderQuery } from '@zonofi/seller-rtk-store';
import {
  HeaderSubheader,
  heightPercentageToDPBoundsViewPort as hvp,
  titleTruncate,
  widthPercentageToDPBoundsViewPort as wvp,
} from '@zonofi/shared';
import { areNil, Strings } from '@zonofi/shared';
import React from 'react';
import {
  getFormattedAmount,
  getFormattedDate,
  OrderStatus,
  StatusVariants,
} from '@zonofi/seller-utilities';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import Icon from 'react-native-easy-icon';
import { Divider } from 'react-native-paper';
import _ from 'lodash';
import LinearGradient from 'react-native-linear-gradient';
import { LoadingSpinner } from '@zonofi/zono-money-design-system';
import { EmptyCheckWrapper } from '@zonofi/shared';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';

/* eslint-disable-next-line */
export interface LatestSummaryOrderCardProps {
  principalWorkspaceId: string;
  principalInviteId: string;
  navigate: (orderId?: string) => void;
}

const DATE_FORMAT = 'DD MMMM,YYYY';
export const LatestSummaryOrderCard: React.FC<LatestSummaryOrderCardProps> = ({
  principalWorkspaceId,
  principalInviteId,
  navigate,
}) => {
  const [fetch, response] = useLazyGetLatestOrderQuery();

  React.useEffect(() => {
    if (!areNil([principalWorkspaceId, principalInviteId])) {
      fetch({
        sellerWorkspaceId: principalWorkspaceId,
        customerId: principalInviteId,
        requestedTotalItems: 1,
      });
    }
  }, [principalWorkspaceId, principalInviteId]);

  const getStatusTag = (type: string) => {
    switch (type) {
      case OrderStatus.CREATED:
      case OrderStatus.ADDING_ITEMS:
      case OrderStatus.ARRANGING_PAYMENT:
      case OrderStatus.PAYMENT_AUTHORIZED:
      case OrderStatus.MODIFYING:
        return <Tag variant={StatusVariants.SUCCESS} text={Strings.ACTIVE} />;
      case OrderStatus.WAITING_FOR_CONFIRMATION:
        return (
          <Tag variant={StatusVariants.WAITING} text={Strings.WAITING_FOR_CF} />
        );
      case OrderStatus.CANCELLED:
        return <Tag variant={StatusVariants.ERROR} text={Strings.CANCEL} />;
      case OrderStatus.CONFIRMED:
        return (
          <Tag variant={StatusVariants.SUCCESS} text={Strings.CONFIRMED} />
        );
      case OrderStatus.BILLED:
        return <Tag variant={StatusVariants.SUCCESS} text={Strings.BILLED} />;
      default:
        return null;
    }
  };

  const getOrderData = (type: string) => {
    return [
      {
        header: Strings.ORDER_DATE,
        subHeader: getFormattedDate(response?.data?.documentDate),
      },
      type === OrderStatus.CONFIRMED ||
      type === OrderStatus.WAITING_FOR_CONFIRMATION
        ? {
            header: Strings.CONFIRMED_ORDER_NO,
            subHeader: response?.data?.erpOrderNumber ?? '-',
          }
        : type === OrderStatus.BILLED
        ? {
            header: Strings.BILL_NO,
            subHeader: !_.isEmpty(
              response?.data?.getBilledOrderLineCountByNumber
            )
              ? response?.data?.getBilledOrderLineCountByNumber[0]
                  .billingRefNumber
              : '-',
          }
        : {
            header: Strings.OFFER_ITEMS,
            subHeader:
              response?.data?.lineCountBySkuType
                .find((x) => x.skuType === 'OF')
                ?.totalLines?.toString() ?? '0',
          },
      type === OrderStatus.CANCELLED || type === OrderStatus.MODIFYING
        ? {
            header: Strings.MODIFIED_ITEMS,
            subHeader: (
              <Text style={styles.regularText}>
                {response?.data?.lineCount.total.toString() ?? '0'}
                <Icon
                  type="antdesign"
                  name="arrowright"
                  color={'#FFFFFF'}
                  size={14}
                  style={styles.paddingH2}
                />
                {response?.data?.lineCount.edited.toString() ?? '0'}
              </Text>
            ),
          }
        : {
            header: Strings.SUGGESTED_ITEMS,
            subHeader: response?.data?.lineCount.total.toString() ?? '0',
          },
      type === OrderStatus.CANCELLED || type === OrderStatus.MODIFYING
        ? {
            header: Strings.ALLOCATION_ITEMS,
            subHeader: !_.isUndefined(
              response?.data?.lineCountBySkuType.find((x) => x.skuType === 'XM')
            )
              ? Strings.BOUGHT_FREE.replace(
                  'X',
                  (response?.data?.lineCount?.opted ?? 0) +
                    (response?.data?.lineCountBySkuType?.find(
                      (x) => x?.skuType === 'XM'
                    )?.totalLines ?? 0)
                )
                  .replace('Y', response?.data?.lineCount?.opted)
                  .replace(
                    'Z',
                    response?.data?.lineCountBySkuType?.find(
                      (x) => x?.skuType === 'XM'
                    )?.totalLines ?? 0
                  )
              : response?.data?.lineCount.opted.toString(),
          }
        : type === OrderStatus.CONFIRMED ||
          type === OrderStatus.WAITING_FOR_CONFIRMATION
        ? {
            header: Strings.CONFIRMED_ITEMS,
            subHeader: response?.data?.lineCount.edited.toString() ?? '0',
          }
        : type === OrderStatus.BILLED
        ? {
            header: Strings.BILLED_ITEMS,
            subHeader: !_.isEmpty(
              response?.data?.getBilledOrderLineCountByNumber
            )
              ? response?.data?.getBilledOrderLineCountByNumber[0].totalLines.toString() ??
                '0'
              : '-',
          }
        : {
            header: Strings.ALLOCATION_ITEMS,
            subHeader: response?.data?.lineCount.opted.toString(),
          },
    ];
  };

  const getTopCard = (type: string) => {
    switch (type) {
      case OrderStatus.CREATED:
      case OrderStatus.ADDING_ITEMS:
      case OrderStatus.ARRANGING_PAYMENT:
      case OrderStatus.PAYMENT_AUTHORIZED:
      case OrderStatus.MODIFYING:
        return !_.isEmpty(response?.data?.orderConfirmationETA) ? (
          <LinearGradient
            colors={Object.values(colors.greenLinearGradient)}
            start={{ x: 0, y: 0.5 }}
            end={{ x: 1, y: 1 }}
            style={styles.bannerStyle}
          >
            <Text style={styles.bannerText}>
              {Strings.TIME_LEFT.replace(
                'X',
                response?.data?.orderConfirmationETA
              )}
            </Text>
          </LinearGradient>
        ) : null;
      default:
        return null;
    }
  };

  const getBottomCard = (type: string) => {
    switch (type) {
      case OrderStatus.CREATED:
      case OrderStatus.ADDING_ITEMS:
      case OrderStatus.ARRANGING_PAYMENT:
      case OrderStatus.PAYMENT_AUTHORIZED:
        return (
          <View style={styles.card}>
            <HeaderSubheader
              header={Strings.SUGGESTED_VALUE}
              subHeader={getFormattedAmount(
                Number(response?.data?.totalWithTax ?? '0')
              )}
              containerStyle={styles.headerSubheaderContainer}
              // loading={response?.isLoading}
              loading={false}
              headerFontConfig={styles.headerText}
            />
          </View>
        );
      case OrderStatus.CANCELLED:
      case OrderStatus.MODIFYING:
      case OrderStatus.CONFIRMED:
      case OrderStatus.WAITING_FOR_CONFIRMATION:
        return (
          <View style={styles.card}>
            <HeaderSubheader
              header={Strings.SUGGESTED_VALUE}
              subHeader={getFormattedAmount(
                Number(
                  response?.data?.orderHistory.find(
                    (x) => x.status === OrderStatus.PAYMENT_AUTHORIZED
                  )?.totalWithTax ?? '0'
                )
              )}
              containerStyle={styles.headerSubheaderContainer}
              // loading={response?.isLoading}
              loading={false}
              headerFontConfig={styles.headerText}
            />
            <View style={styles.center}>
              <Icon
                name="arrowright"
                type="antdesign"
                color={colors.white.color}
              />
            </View>
            <HeaderSubheader
              header={
                type === OrderStatus.MODIFYING
                  ? Strings.CHANGED_ORDER_VALUE
                  : Strings.CONFIRMED_ORDER_VALUE
              }
              subHeader={getFormattedAmount(
                Number(response?.data?.totalWithTax ?? '0')
              )}
              subHeaderColor={
                type === OrderStatus.CANCELLED
                  ? colors.venetianRed.color
                  : colors.munsellGreen.color
              }
              containerStyle={styles.headerSubheaderContainer}
              // loading={response?.isLoading}
              loading={false}
              headerFontConfig={styles.headerText}
            />
          </View>
        );
      case OrderStatus.BILLED:
        return (
          <View style={styles.card}>
            <HeaderSubheader
              header={Strings.SUGGESTED_VALUE}
              subHeader={getFormattedAmount(
                Number(
                  response?.data?.orderHistory.find(
                    (x) => x.status === OrderStatus.PAYMENT_AUTHORIZED
                  )?.totalWithTax ?? '0'
                )
              )}
              containerStyle={styles.headerSubheaderContainer}
              // loading={response?.isLoading}
              loading={false}
              headerFontConfig={styles.headerText}
            />
            <View style={styles.center}>
              <Icon
                name="arrowright"
                type="antdesign"
                color={colors.white.color}
              />
            </View>
            <HeaderSubheader
              header={Strings.CONFIRMED_VALUE}
              subHeader={getFormattedAmount(
                Number(response?.data?.totalWithTax ?? '0')
              )}
              subHeaderColor={colors.munsellGreen.color}
              containerStyle={styles.headerSubheaderContainer}
              // loading={response?.isLoading}
              loading={false}
              headerFontConfig={styles.headerText}
            />
            {!_.isEmpty(response?.data?.getBilledOrderLineCountByNumber) && (
              <Tag
                variant={StatusVariants.SUCCESS}
                text={Strings.NET_VALUE.replace(
                  'X',
                  `\n${getFormattedAmount(
                    Number(
                      response?.data?.getBilledOrderLineCountByNumber[0]
                        ?.invoiceAmount ?? 0
                    )
                  )}`
                )}
              />
            )}
          </View>
        );
      default:
        return null;
    }
  };

  const orderData = getOrderData(response?.data?.status ?? '');

  return (
    <>
      {response?.isFetching ? (
        <LoadingSpinner size={'large'} containerStyle={styles.loadingSpinner} />
      ) : (
        <EmptyCheckWrapper
          Component={
            <TouchableOpacity
              onPress={() => navigate(response?.data?.id?.toString())}
              style={styles.container}
            >
              <View style={styles.headerRow}>
                <View style={{ flexDirection: 'row', marginLeft: wvp(11) }}>
                  <Text style={styles.orderNo}>{Strings.ORDER_NUMBER_X}</Text>
                  <Text style={[styles.orderNo]}>
                    {titleTruncate(response?.data?.erpOrderNumber ?? '', 15)}
                  </Text>
                </View>
                {getStatusTag(response?.data?.status ?? '')}
              </View>
              <Divider style={styles.divider} />
              {getTopCard(response?.data?.status ?? '')}
              <View style={styles.row}>
                <View style={styles.HeaderSubheaderOne}>
                  <HeaderSubheader
                    header={orderData[0].header}
                    subHeader={orderData[0].subHeader}
                    // loading={response?.isLoading}
                    loading={false}
                    headerFontConfig={styles.headerText}
                  />
                </View>
                <View style={styles.HeaderSubheaderTwo}>
                  <HeaderSubheader
                    header={orderData[2].header}
                    subHeader={orderData[2].subHeader}
                    // loading={response?.isLoading}
                    loading={false}
                    headerFontConfig={styles.headerText}
                  />
                </View>
              </View>
              <View style={styles.row}>
                <View style={styles.HeaderSubheaderOne}>
                  <HeaderSubheader
                    header={orderData[1].header}
                    subHeader={orderData[1].subHeader}
                    // loading={response?.isLoading}
                    loading={false}
                    headerFontConfig={styles.headerText}
                  />
                </View>

                <View style={styles.HeaderSubheaderTwo}>
                  <HeaderSubheader
                    header={orderData[3].header}
                    subHeader={orderData[3].subHeader}
                    // loading={response?.isLoading}
                    loading={false}
                    headerFontConfig={styles.headerText}
                  />
                </View>
              </View>
              {getBottomCard(response?.data?.status ?? '')}
            </TouchableOpacity>
          }
          check={_.isEmpty(response?.data)}
          emptyView={
            <View style={styles.emptyContainer}>
              <Z_SVGS.Warning
                //@ts-ignore
                height={40}
                width={70}
              />
              <Text style={styles.emptyText}>{Strings.NO_DATA}</Text>
            </View>
          }
        />
      )}
    </>
  );
};

const styles = StyleSheet.create({
  HeaderSubheaderOne: {
    width: '50%',
  },
  HeaderSubheaderTwo: {
    width: '50%',
    alignItems: 'flex-start',
    paddingLeft: '8%',
  },
  container: {
    borderRadius: 6,
    backgroundColor: colors.darkGunmetal.primary,
    paddingVertical: 12,
  },
  headerRow: {
    flexDirection: 'row',
    marginRight: wvp(8),
    justifyContent: 'space-between',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    paddingHorizontal: wvp(10),
    paddingBottom: hvp(13),
  },
  card: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    alignItems: 'center',
    paddingVertical: hvp(9),
    marginHorizontal: wvp(10),
    backgroundColor: colors.manatee.opacity10,
    borderRadius: 4,
  },
  orderNo: {
    ...fontConfig.default.regular,
    fontSize: 14,
    color: colors.metallicSilver.primaryShade,
    alignSelf: 'center',
  },
  underline: { borderBottomColor: 'white', borderBottomWidth: 1 },
  divider: {
    backgroundColor: colors.manatee.opacity20,
    height: 1,
    marginBottom: hvp(5),
    marginTop: hvp(5),
  },
  regularText: {
    ...fontConfig.default.regular,
    fontSize: 14,
    color: colors.white.color,
  },
  paddingH2: { paddingHorizontal: wvp(2) },
  center: { alignSelf: 'center' },
  headerSubheaderContainer: { flex: 1, alignItems: 'center' },
  bannerStyle: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: wvp(5),
    paddingVertical: hvp(1),
    marginTop: -hvp(10),
    marginBottom: hvp(10),
  },
  bannerText: {
    ...fontConfig.default.regular,
    fontSize: 10,
    color: colors.white.color,
  },
  headerText: {
    ...fontConfig.default.medium,
    fontSize: 10,
    letterSpacing: 1,
  },
  loadingSpinner: {
    paddingVertical: hvp(80),
    paddingHorizontal: wvp(60),
  },
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: wp(20),
    height: hp(20),
  },
  emptyText: {
    ...fontConfig.default.regular,
    fontSize: 18,
    color: colors.manatee.color,
    textAlign: 'center',
  },
});
