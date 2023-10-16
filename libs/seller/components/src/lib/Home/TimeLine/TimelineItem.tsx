import React, { useContext } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SVGS } from '../../Assets';
import moment from 'moment';
import { getClaimType, getPaymentMode, toTitleCase } from '../helpers';
import { AlertMessage } from '../../AlertMessage';
import { OrderStatus, OrderVariants } from '../types/enum';
import {
  ClaimAddInfo,
  CustomerAddInfo,
  EntityType,
  InvoiceAddInfo,
  LedgerAddInfo,
  OrderAddInfo,
  PaymentAddInfo,
  SettlementAddInfo,
  Event,
  getChannelById,
  getSelectedPrincipal,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import {
  ThemeContext,
  titleTruncate,
  currencyFormat,
  ALL_ROUTES,
  COMMUNICATION_WEB_APP_ROUTES,
} from '@zonofi/shared';
import { useNavigate } from 'react-router-dom';

interface PaymentTimelineItemProps {
  item: Event;
  selectedPrincipal?: string;
}

export const TimelineItem: React.FC<PaymentTimelineItemProps> = ({
  item,
  selectedPrincipal,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const navigate = useNavigate();

  const getPaymentFeed = (item: Event, addInfo: PaymentAddInfo) => {
    return addInfo?.clientInfo?.buyer?.name ? (
      <TouchableOpacity
        style={[
          styles.container,
          { backgroundColor: theme.feed.itemBackground },
        ]}
        onPress={() => {
          navigate(
            `/admin/payments/details?id=${addInfo.id}&inviteId=${addInfo?.clientInfo?.inviteId}`
          );
        }}
      >
        <View
          style={[
            styles.checkContainer,
            { backgroundColor: theme.feed.iconBackground },
            item?.isRead && [
              styles.selectedHighlight,
              { borderRightColor: theme.feed.highlight },
            ],
          ]}
        >
          {item?.isRead ? (
            <img alt="" src={SVGS.CircleColor} />
          ) : (
            <img alt="" src={SVGS.CircleIconSVG} />
          )}
        </View>
        <View style={styles.infoContainer}>
          <View style={{ width: '70%' }}>
            <Text style={[styles.datetimeText, { color: theme.feed.heading }]}>
              {`${moment(item?.date).format('DD MMM YYYY | hh:mm a')}`}{' '}
              {addInfo?.memberInfo?.name && `| ${addInfo?.memberInfo?.name}`}
            </Text>
            <View style={{ flexDirection: 'row' }}>
              <View>
                <Text style={[styles.nameText, { color: theme.text.primary }]}>
                  {titleTruncate(
                    toTitleCase(addInfo?.clientInfo?.buyer?.name.trim()),
                    30
                  )}
                </Text>
              </View>
              {getTag('PAYMENT')}
            </View>
          </View>
          <View>
            {addInfo?.amountPaid && (
              <>
                <Text
                  style={[
                    styles.paymentModeText,
                    { color: theme.feed.heading },
                  ]}
                >
                  {getPaymentMode(addInfo?.paymentMode?.toLocaleUpperCase()) ??
                    ''}
                </Text>
                <Text
                  style={[styles.amountText, { color: theme.text.primary }]}
                >
                  {currencyFormat.format(addInfo?.amountPaid)}
                </Text>
              </>
            )}
          </View>
        </View>
      </TouchableOpacity>
    ) : null;
  };
  const getOrderFeed = (item: Event, addInfo: OrderAddInfo) => {
    const { theme } = currentTheme;
    return (
      <TouchableOpacity
        style={[
          styles.container,
          { backgroundColor: theme.feed.itemBackground },
        ]}
        onPress={() => {
          const channelObj = getChannelById(addInfo?.channelId);
          if (channelObj) {
            navigate(
              `${ALL_ROUTES.ORDER_LIST.method(selectedPrincipal)}?id=${addInfo?.channelId}&orderId=${addInfo?.orderId}&appId=ORDAPP01&mode=new`
            );
          } else {
            AlertMessage('Error', 'You are not authorized to view the order');
          }
        }}
      >
        <View
          style={[
            styles.checkContainer,
            { backgroundColor: theme.feed.iconBackground },
            item?.isRead && [
              styles.selectedHighlight,
              { borderRightColor: theme.feed.highlight },
            ],
          ]}
        >
          {item?.isRead ? (
            <img alt="" src={SVGS.CircleColor} />
          ) : (
            <img alt="" src={SVGS.CircleIconSVG} />
          )}
        </View>
        <View style={styles.infoContainer}>
          <View style={{ width: '80%' }}>
            <Text style={[styles.datetimeText, { color: theme.feed.heading }]}>
              {`${moment(item?.date).format('DD MMM YYYY | hh:mm a')}`}{' '}
              {item?.userName && `| ${item?.userName}`}
            </Text>
            <View style={{ flexDirection: 'row' }}>
              <View>
                <Text style={[styles.nameText, { color: theme.text.primary }]}>
                  {titleTruncate(
                    `Order #${
                      addInfo?.erpOrderNumber ||
                      addInfo?.refOrderNumber ||
                      addInfo?.billingRefNumber
                    } - ${toTitleCase(
                      getOrderVariant(addInfo?.status || 'Billed')
                    )}`.trim(),
                    45
                  )}
                </Text>
              </View>
              {getTag(item?.entity.toLocaleUpperCase())}
            </View>
          </View>
        </View>
      </TouchableOpacity>
    );
  };
  const getInvoiceFeed = (item: Event, addInfo: InvoiceAddInfo) => {
    return (
      <View
        style={[
          styles.container,
          { backgroundColor: theme.feed.itemBackground },
        ]}
      >
        <View
          style={[
            styles.checkContainer,
            { backgroundColor: theme.feed.iconBackground },
            item?.isRead && [
              styles.selectedHighlight,
              { borderRightColor: theme.feed.highlight },
            ],
          ]}
        >
          {item?.isRead ? (
            // <Icon name="check-circle" type={'feather'} color={'#4CA6D0'} />
            <img alt="" src={SVGS.CircleColor} />
          ) : (
            <img alt="" src={SVGS.CircleIconSVG} />
          )}
        </View>
        <View style={styles.infoContainer}>
          <View style={{ width: '80%' }}>
            <Text style={[styles.datetimeText, { color: theme.feed.heading }]}>
              {`${moment(item?.date).format('DD MMM YYYY | hh:mm a')}`}{' '}
              {item?.userName && `| ${item?.userName}`}
            </Text>
            <View style={{ flexDirection: 'row' }}>
              <View>
                <Text style={[styles.nameText, { color: theme.text.primary }]}>
                  {addInfo?.total
                    ? `New ${addInfo?.total} Invoice Records Uploaded`.trim()
                    : `New Invoice Records Uploaded`}
                </Text>
              </View>
              {getTag(item?.entity?.toLocaleUpperCase())}
            </View>
          </View>
        </View>
      </View>
    );
  };
  const getLedgerFeed = (
    item: Event,
    addInfo: LedgerAddInfo,
    selectedPrincipal: string
    // linkTo: any
  ) => {
    return (
      <TouchableOpacity
        style={[
          styles.container,
          { backgroundColor: theme.feed.itemBackground },
        ]}
        onPress={() => {
          navigate(
            `/admin/ledger/ledgerDetails?id=${addInfo?.partyWorkspaceId}&partyType=${addInfo?.partyType}&date=${item.date}`
          );
        }}
      >
        <View
          style={[
            styles.checkContainer,
            { backgroundColor: theme.feed.iconBackground },
            item?.isRead && [
              styles.selectedHighlight,
              { borderRightColor: theme.feed.highlight },
            ],
          ]}
        >
          {item?.isRead ? (
            <img alt="" src={SVGS.CircleColor} />
          ) : (
            <img alt="" src={SVGS.CircleIconSVG} />
          )}
        </View>
        <View style={styles.infoContainer}>
          <View style={{ width: '80%' }}>
            <Text style={[styles.datetimeText, { color: theme.feed.heading }]}>
              {`${moment(item?.date).format('DD MMM YYYY | hh:mm a')}`}{' '}
              {item?.userName && `| ${item?.userName}`}
            </Text>
            <View style={{ flexDirection: 'row' }}>
              <View>
                <Text style={[styles.nameText, { color: theme.text.primary }]}>
                  {titleTruncate(
                    `${
                      selectedPrincipal ?? ''
                    } New Ledger Transactions - Uploaded`.trim(),
                    40
                  )}
                </Text>
              </View>
              {getTag(item?.entity?.toLocaleUpperCase())}
            </View>
          </View>
        </View>
      </TouchableOpacity>
    );
  };
  const getSettlementFeed = (item: Event, addInfo: SettlementAddInfo) => {
    return (
      <TouchableOpacity
        style={[
          styles.container,
          { backgroundColor: theme.feed.itemBackground },
        ]}
        onPress={() => {
          navigate(`/admin/payments/settlements`);
        }}
      >
        <View
          style={[
            styles.checkContainer,
            { backgroundColor: theme.feed.iconBackground },
            item?.isRead && [
              styles.selectedHighlight,
              { borderRightColor: theme.feed.highlight },
            ],
          ]}
        >
          {item?.isRead ? (
            <img alt="" src={SVGS.CircleColor} />
          ) : (
            <img alt="" src={SVGS.CircleIconSVG} />
          )}
        </View>
        <View style={styles.infoContainer}>
          <View>
            <Text style={[styles.datetimeText, { color: theme.feed.heading }]}>
              {`${moment(item?.date).format('DD MMM YYYY | hh:mm a')}`}{' '}
              {item?.userName && `| ${item?.userName}`}
            </Text>
            <View style={{ flexDirection: 'row' }}>
              <View>
                <Text
                  style={[styles.nameText, { color: theme.text.primary }]}
                >{`Settlement Initiated`}</Text>
              </View>
              {getTag(addInfo?.settlementUtr?.toString())}
            </View>
          </View>
          <View>
            {addInfo?.settlementAmount && (
              <Text style={[styles.amountText, { color: theme.text.primary }]}>
                <Text style={styles.rupeeSymStyle}>₹</Text>
                {addInfo?.settlementAmount}
              </Text>
            )}
          </View>
        </View>
      </TouchableOpacity>
    );
  };
  const getCustomerFeed = (item: Event, addInfo: CustomerAddInfo) => {
    return (
      <View
        style={[
          styles.container,
          { backgroundColor: theme.feed.itemBackground },
        ]}
      >
        <View
          style={[
            styles.checkContainer,
            { backgroundColor: theme.feed.iconBackground },
            item?.isRead && [
              styles.selectedHighlight,
              { borderRightColor: theme.feed.highlight },
            ],
          ]}
        >
          {item?.isRead ? (
            <img alt="" src={SVGS.CircleColor} />
          ) : (
            <img alt="" src={SVGS.CircleIconSVG} />
          )}
        </View>
        <View style={styles.infoContainer}>
          <View style={{ width: '80%' }}>
            <Text style={[styles.datetimeText, { color: theme.feed.heading }]}>
              {`${moment(item?.date).format('DD MMM YYYY | hh:mm a')}`}{' '}
              {item?.userName && `| ${item?.userName}`}
            </Text>
            <View style={{ flexDirection: 'row' }}>
              <View>
                <Text style={[styles.nameText, { color: theme.text.primary }]}>
                  {addInfo?.total
                    ? `New ${addInfo?.total} Customer Records Uploaded`.trim()
                    : `New Customer Records Uploaded`}
                </Text>
              </View>
              {getTag(item?.entity?.toLocaleUpperCase())}
            </View>
          </View>
        </View>
      </View>
    );
  };
  const getClaimFeed = (item: Event, addInfo: ClaimAddInfo) => {
    return (
      <TouchableOpacity
        style={[
          styles.container,
          { backgroundColor: theme.feed.itemBackground },
        ]}
        onPress={() => {
          navigate(
            `${ALL_ROUTES.CLAIM_DETAILS_SCREEN?.path}?appId=CLMAPP01&mode=new&claimId=${addInfo?.claimId}&inviteId=${
              addInfo?.inviteId
            }&workspaceId=${addInfo?.principalWorkspaceId}`
          );
        }}
      >
        <View
          style={[
            styles.checkContainer,
            { backgroundColor: theme.feed.iconBackground },
            item?.isRead && [
              styles.selectedHighlight,
              { borderRightColor: theme.feed.highlight },
            ],
          ]}
        >
          {item?.isRead ? (
            <img alt="" src={SVGS.CircleColor} />
          ) : (
            <img alt="" src={SVGS.CircleIconSVG} />
          )}
        </View>
        <View style={styles.infoContainer}>
          <View>
            <Text style={[styles.datetimeText, { color: theme.feed.heading }]}>
              {`${moment(item?.date).format('DD MMM YYYY | hh:mm a')}`}{' '}
              {item?.userName && `| ${item?.userName}`}
            </Text>
            <View style={{ flexDirection: 'row' }}>
              <View>
                <Text style={[styles.nameText, { color: theme.text.primary }]}>
                  {titleTruncate(
                    `Claim # ${addInfo?.claimCode ?? ''} - ${toTitleCase(
                      getClaimType(addInfo?.status, null)
                    )}`,
                    45
                  )}
                </Text>
              </View>
              {getTag(item?.entity.toLocaleUpperCase())}
            </View>
          </View>
        </View>
      </TouchableOpacity>
    );
  };

  const getOrderVariant = (type: string) => {
    switch (type) {
      case OrderStatus.CREATED:
      case OrderStatus.ADDING_ITEMS:
      case OrderStatus.ARRANGING_PAYMENT:
      case OrderStatus.PAYMENT_AUTHORIZED:
        return OrderVariants.ACTIVE;
      case OrderStatus.MODIFYING:
        return OrderVariants.MODIFIED;
      case OrderStatus.WAITING_FOR_CONFIRMATION:
        return OrderVariants.WAITING;
      case OrderStatus.CANCELLED:
        return OrderVariants.CANCEL;
      case OrderStatus.CONFIRMED:
        return OrderVariants.CONFIRMED;
      case OrderStatus.BILLED:
        return OrderVariants.BILLED;
      case OrderStatus.SUBMITTED_BY_CUSTOMER:
        return OrderVariants.SUBMITTED;
      case OrderStatus.APPROVED:
        return OrderVariants.APPROVED;
      default:
        return null;
    }
  };

  const getTag = (text: string) => {
    let color = '#3b86bf';
    switch (text?.toLocaleLowerCase()) {
      case EntityType.Payment:
        color = '#00A66D';
        break;
      case EntityType.Order:
        color = '#3bbfa0';
        break;
      case EntityType.Invoice:
        color = '#E85B49';
        break;
      case EntityType.Customer:
        color = '#6C46A8';
        break;
      case EntityType.Ledger:
        color = '#bfad3b';
        break;
      case EntityType.Claim:
        color = '#3b72bf';
        break;
    }

    return (
      <View style={[styles.tagContainer, { borderColor: color }]}>
        <Text
          style={[styles.tagText, { color: theme.text.primary }]}
        >{` ${text} `}</Text>
      </View>
    );
  };

  switch (item.entity) {
    case EntityType.Payment:
      return getPaymentFeed(item, item.addInfo as PaymentAddInfo);
    case EntityType.Order:
      return getOrderFeed(item, item.addInfo as OrderAddInfo);
    case EntityType.Customer:
      return getCustomerFeed(item, item.addInfo as CustomerAddInfo);
    case EntityType.Invoice:
      return getInvoiceFeed(item, item.addInfo as InvoiceAddInfo);
    case EntityType.Settlement:
      return getSettlementFeed(item, item.addInfo as SettlementAddInfo);
    case EntityType.Claim:
      return getClaimFeed(item, item.addInfo as ClaimAddInfo);
    case EntityType.Ledger:
      return getLedgerFeed(
        item,
        item.addInfo as LedgerAddInfo,
        selectedPrincipal
      );
    default:
      return null;
  }
};

const styles = StyleSheet.create({
  container: {
    marginHorizontal: '1%',
    marginVertical: '1.2%',
    flexDirection: 'row',
    borderRadius: 6,
  },
  checkContainer: {
    width: '12%',
    justifyContent: 'center',
    alignItems: 'center',
    padding: '3%',
    borderBottomLeftRadius: 6,
    borderTopLeftRadius: 6,
  },
  infoContainer: {
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: '2%',
    paddingBottom: '2%',
    paddingTop: '2.5%',
    flexDirection: 'row',
    width: '88%',
  },
  datetimeText: {
    fontSize: 10,
    fontFamily: 'Fira Sans',
    lineHeight: 14,
  },
  nameText: {
    fontSize: 14,
    fontFamily: 'Fira Sans',
    fontWeight: 'bold',
    lineHeight: 19,
  },
  paymentModeText: {
    fontSize: 10,
    fontFamily: 'Fira Sans',
    textAlign: 'right',
    lineHeight: 12,
  },
  rupeeSymStyle: {
    fontSize: 15,
    lineHeight: 17,
    textAlignVertical: 'top',
  },
  amountText: {
    fontSize: 18,
    fontFamily: 'Fira Sans',
    textAlign: 'right',
    lineHeight: 21,
  },
  selectedHighlight: {
    borderRightWidth: 2,
  },
  tagContainer: {
    borderRadius: 1,
    paddingHorizontal: '2%',
    marginLeft: '2%',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
  },
  tagText: {
    fontFamily: 'Fira Sans',
    fontSize: 9,
    fontWeight: '600',
    letterSpacing: 1.2,
  },
});
