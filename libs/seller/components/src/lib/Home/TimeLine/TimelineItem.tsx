import React, { useContext } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Colors } from '../colors';
import { SVGS } from '../../Assets';
import {
  channelsOperations,
  ClaimAddInfo,
  CustomerAddInfo,
  EntityType,
  EventModel,
  InvoiceAddInfo,
  LedgerAddInfo,
  OrderAddInfo,
  PaymentAddInfo,
  SettlementAddInfo,
} from '@zonofi/seller-store';
import moment from 'moment';
import { useLinkTo } from '@react-navigation/native';
import { getClaimType, getPaymentMode, toTitleCase } from '../helpers';
import { titleTruncate, currencyFormat } from '@zonofi/seller-helpers';
import { AlertMessage } from '../../AlertMessage';
import { OrderStatus, OrderVariants } from '../types/enum';
import { ThemeContext } from '@zonofi/shared';
import Icon from 'react-native-easy-icon';
import { Divider } from 'react-native-paper';

interface PaymentTimelineItemProps {
  item: EventModel;
  selectedPrincipal?: string;
}

export const TimelineItem: React.FC<PaymentTimelineItemProps> = ({
  item,
  selectedPrincipal,
}) => {
  const currentTheme = useContext(ThemeContext);

  const { theme } = currentTheme;
  const linkTo = useLinkTo();
  switch (item.entity) {
    case EntityType.Payment:
      return getPaymentFeed(item, item.addInfo as PaymentAddInfo, linkTo);
    case EntityType.Order:
      return getOrderFeed(item, item.addInfo as OrderAddInfo, linkTo);
    case EntityType.Customer:
      return getCustomerFeed(item, item.addInfo as CustomerAddInfo);
    case EntityType.Invoice:
      return getInvoiceFeed(item, item.addInfo as InvoiceAddInfo);
    case EntityType.Settlement:
      return getSettlementFeed(item, item.addInfo as SettlementAddInfo, linkTo);
    case EntityType.Claim:
      return getClaimFeed(item, item.addInfo as ClaimAddInfo, linkTo);
    case EntityType.Ledger:
      return getLedgerFeed(
        item,
        item.addInfo as LedgerAddInfo,
        selectedPrincipal,
        linkTo
      );
    default:
      return null;
  }
};
const getPaymentFeed = (
  item: EventModel,
  addInfo: PaymentAddInfo,
  linkTo: any
) => {
  const currentTheme = useContext(ThemeContext);

  const { theme } = currentTheme;
  return addInfo?.clientInfo?.buyer?.name ? (
    <>
      <TouchableOpacity
        style={[styles.container]}
        onPress={() => {
          linkTo(
            `/admin/payments/details?id=${addInfo.id}&inviteId=${addInfo?.clientInfo?.inviteId}`
          );
        }}
      >
        <View
          style={[
            styles.checkContainer,
            { backgroundColor: theme.background.teritiary },
            item?.isRead && styles.selectedHighlight,
          ]}
        >
          <Icon
            name="check-circle"
            type={'feather'}
            color={item?.isRead ? theme.icon.primary : theme.icon.secondary}
            size={20}
          />
        </View>
        <View style={styles.infoContainer}>
          <View style={{ width: '70%' }}>
            <Text
              style={[styles.datetimeText, { color: theme.text.secondary }]}
            >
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
                    { color: theme.text.secondary },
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
      <Divider
        style={[styles.divider, { borderColor: theme.background.quaternary }]}
      />
    </>
  ) : null;
};
const getOrderFeed = (item: EventModel, addInfo: OrderAddInfo, linkTo: any) => {
  const currentTheme = useContext(ThemeContext);

  const { theme } = currentTheme;
  return (
    <>
      <TouchableOpacity
        style={[styles.container]}
        onPress={() => {
          const channelObj = channelsOperations.getChannelById(
            addInfo?.channelId
          );

          if (channelObj) {
            linkTo(
              `/admin/principal/order?id=${addInfo?.channelId}&orderId=${addInfo?.orderId}&appId=ORDAPP01&mode=new`
            );
          } else {
            AlertMessage('Error', 'You are not authorized to view the order');
          }
        }}
      >
        <View
          style={[
            styles.checkContainer,
            { backgroundColor: theme.background.teritiary },
            item?.isRead && styles.selectedHighlight,
          ]}
        >
          <Icon
            name="check-circle"
            type={'feather'}
            color={item?.isRead ? theme.icon.primary : theme.icon.secondary}
            size={20}
          />
        </View>
        <View style={styles.infoContainer}>
          <View style={{ width: '80%' }}>
            <Text
              style={[styles.datetimeText, { color: theme.text.secondary }]}
            >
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
      <Divider
        style={[styles.divider, { borderColor: theme.background.quaternary }]}
      />
    </>
  );
};
const getInvoiceFeed = (item: EventModel, addInfo: InvoiceAddInfo) => {
  const currentTheme = useContext(ThemeContext);

  const { theme } = currentTheme;
  return (
    <>
      <View style={[styles.container]}>
        <View
          style={[
            styles.checkContainer,
            { backgroundColor: theme.background.teritiary },
            item?.isRead && styles.selectedHighlight,
          ]}
        >
          <Icon
            name="check-circle"
            type={'feather'}
            color={item?.isRead ? theme.icon.primary : theme.icon.secondary}
            size={20}
          />
        </View>
        <View style={styles.infoContainer}>
          <View style={{ width: '80%' }}>
            <Text
              style={[styles.datetimeText, { color: theme.text.secondary }]}
            >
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
      <Divider
        style={[styles.divider, { borderColor: theme.background.quaternary }]}
      />
    </>
  );
};
const getLedgerFeed = (
  item: EventModel,
  addInfo: LedgerAddInfo,
  selectedPrincipal: string,
  linkTo: any
) => {
  const currentTheme = useContext(ThemeContext);

  const { theme } = currentTheme;
  return (
    <>
      <TouchableOpacity
        style={[styles.container]}
        onPress={() => {
          linkTo(
            `/admin/ledger/ledgerDetails?id=${addInfo?.partyWorkspaceId}&partyType=${addInfo?.partyType}&date=${item.date}`
          );
        }}
      >
        <View
          style={[
            styles.checkContainer,
            { backgroundColor: theme.background.teritiary },
            item?.isRead && styles.selectedHighlight,
          ]}
        >
          <Icon
            name="check-circle"
            type={'feather'}
            color={item?.isRead ? theme.icon.primary : theme.icon.secondary}
            size={20}
          />
        </View>
        <View style={styles.infoContainer}>
          <View style={{ width: '80%' }}>
            <Text
              style={[styles.datetimeText, { color: theme.text.secondary }]}
            >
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
      <Divider
        style={[styles.divider, { borderColor: theme.background.quaternary }]}
      />
    </>
  );
};
const getSettlementFeed = (
  item: EventModel,
  addInfo: SettlementAddInfo,
  linkTo: any
) => {
  const currentTheme = useContext(ThemeContext);

  const { theme } = currentTheme;
  return (
    <>
      <TouchableOpacity
        style={[styles.container]}
        onPress={() => {
          linkTo(`/admin/payments/settlements`);
        }}
      >
        <View
          style={[
            styles.checkContainer,
            { backgroundColor: theme.background.teritiary },
            item?.isRead && styles.selectedHighlight,
          ]}
        >
          <Icon
            name="check-circle"
            type={'feather'}
            color={item?.isRead ? theme.icon.primary : theme.icon.secondary}
            size={20}
          />
        </View>
        <View style={styles.infoContainer}>
          <View>
            <Text
              style={[styles.datetimeText, { color: theme.text.secondary }]}
            >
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
              <>
                <Text
                  style={[styles.amountText, { color: theme.text.primary }]}
                >
                  <Text style={styles.rupeeSymStyle}>₹</Text>
                  {addInfo?.settlementAmount}
                </Text>
              </>
            )}
          </View>
        </View>
      </TouchableOpacity>
      <Divider
        style={[styles.divider, { borderColor: theme.background.quaternary }]}
      />
    </>
  );
};
const getCustomerFeed = (item: EventModel, addInfo: CustomerAddInfo) => {
  const currentTheme = useContext(ThemeContext);

  const { theme } = currentTheme;
  return (
    <>
      <View style={[styles.container]}>
        <View
          style={[
            styles.checkContainer,
            { backgroundColor: theme.background.teritiary },
            item?.isRead && styles.selectedHighlight,
          ]}
        >
          <Icon
            name="check-circle"
            type={'feather'}
            color={item?.isRead ? theme.icon.primary : theme.icon.secondary}
            size={20}
          />
        </View>
        <View style={styles.infoContainer}>
          <View style={{ width: '80%' }}>
            <Text
              style={[styles.datetimeText, { color: theme.text.secondary }]}
            >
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
      <Divider
        style={[styles.divider, { borderColor: theme.background.quaternary }]}
      />
    </>
  );
};
const getClaimFeed = (item: EventModel, addInfo: ClaimAddInfo, linkTo: any) => {
  const currentTheme = useContext(ThemeContext);

  const { theme } = currentTheme;
  return (
    <>
      <TouchableOpacity
        style={[styles.container]}
        onPress={() => {
          linkTo(
            `/admin/principal/claims?claimId=${addInfo?.claimId}&inviteId=${addInfo?.inviteId}&workspaceId=${addInfo?.principalWorkspaceId}&appId=CLMAPP01&mode=new`
          );
        }}
      >
        <View
          style={[
            styles.checkContainer,
            { backgroundColor: theme.background.teritiary },
            item?.isRead && styles.selectedHighlight,
          ]}
        >
          <Icon
            name="check-circle"
            type={'feather'}
            color={item?.isRead ? theme.icon.primary : theme.icon.secondary}
            size={20}
          />
        </View>
        <View style={styles.infoContainer}>
          <View>
            <Text
              style={[styles.datetimeText, { color: theme.text.secondary }]}
            >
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
      <Divider
        style={[styles.divider, { borderColor: theme.background.quaternary }]}
      />
    </>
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
    default:
      return null;
  }
};

const getTag = (text: string) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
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
    borderRadius: 8,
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
    borderRightColor: Colors.maximumBlue,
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
  divider: {
    borderWidth: 1,
    marginVertical: '1%',
  },
});
