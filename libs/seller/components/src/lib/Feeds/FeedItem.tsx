import React, { useContext } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SVGS } from '../Assets';
import moment from 'moment';
import { getClaimType, getPaymentMode, toTitleCase } from '../Home/helpers';
import { OrderStatus, OrderVariants } from '../Home/types/enum';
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
  useAppSelector,
  getLinkedWorkspaces,
  updateSelectedPrincipal,
  updateCartTab,
  openCartModal,
  useGetLoggedInUserType,
  OrderImportSourceEnum,
} from '@zonofi/seller-rtk-store';
import {
  ThemeContext,
  Theme,
  CFA_COMMERCE_ROUTES_VARIABLES,
  CUSTOMER_COMMERCE_APP_ROUTES,
  getReturnStatusText,
} from '@zonofi/shared';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { useGetConnectedPOD } from '@zonofi/seller-utilities';
import { getFormattedAmount, titleTruncate } from '@zonofi/common';
import { i18nService } from '@zonofi/i18n';

interface PaymentFeedItemProps {
  item: Event;
  selectedPrincipal?: string;
  onCloseDrawer?: () => void;
}

export const FeedItem: React.FC<PaymentFeedItemProps> = ({
  item,
  onCloseDrawer,
}) => {
  const navigate = useNavigate();
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const linkedWorkSpaces = useAppSelector(getLinkedWorkspaces);
  const dispatch = useDispatch();
  const connectedPOD = useGetConnectedPOD();
  const loggedInUserType = useGetLoggedInUserType();

  const isOrderReadyToCheckout =
    item?.entity === 'order' &&
    item?.eventType === 'mapped' &&
    // @ts-ignore
    item?.addInfo?.status === 'Mapped';

  const getOrderFeed = (theme: Theme, item: Event, addInfo: OrderAddInfo) => {
    const selectedPrincipal = linkedWorkSpaces?.find(
      (x) => x.principalWorkspaceId === addInfo.principalWorkspaceId
    );

    return (
      <TouchableOpacity
        style={[
          styles.container,
          { backgroundColor: theme.feed.itemBackground },
        ]}
        disabled={isOrderReadyToCheckout && loggedInUserType !== 'distributor'}
        onPress={() => {
          if (loggedInUserType === 'distributor') {
            dispatch(
              updateSelectedPrincipal({
                customerName: selectedPrincipal.spaceName,
                id: selectedPrincipal.id,
                inviteId: selectedPrincipal.inviteId,
                principalWorkspaceId: selectedPrincipal.principalWorkspaceId,
                spaceName: selectedPrincipal.spaceName,
                workspaceId: selectedPrincipal?.clientWorkspaceId,
              })
            );
            if (isOrderReadyToCheckout) {
              onCloseDrawer?.();
              dispatch(
                updateCartTab(
                  item?.importSource ?? OrderImportSourceEnum.MANUAL
                )
              );
              dispatch(openCartModal());
              return;
            }
            navigate(
              CUSTOMER_COMMERCE_APP_ROUTES.ORDERS_VIEW_DETAILS.method(
                addInfo.orderId,
                selectedPrincipal.spaceName
              )
            );
          } else {
            navigate(
              `${CFA_COMMERCE_ROUTES_VARIABLES.ORDERS_VIEW_DETAILS(
                addInfo.orderId
              )}?customerId=${addInfo.inviteId}`
            );
          }
          // const navigationData = navigateByUserType(loggedInUserType, [addInfo.orderId, selectedPrincipal?.spaceName], location, 'ORDERS_VIEW_DETAILS');

          // if (navigationData) {
          //   navigate(navigationData.route, { state: navigationData.state });
          // }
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
            <img src={SVGS.CircleColor} alt="" />
          ) : (
            <img src={SVGS.CircleIconSVG} alt="" />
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
                  {isOrderReadyToCheckout
                    ? 'Your order is ready to checkout'
                    : titleTruncate(
                        `Order #${
                          addInfo?.refOrderNumber ||
                          addInfo?.erpOrderNumber ||
                          addInfo?.billingRefNumber ||
                          ''
                        } - ${toTitleCase(
                          getOrderVariant(addInfo?.status || 'Billed')
                        )}`.trim(),
                        45
                      )}
                </Text>
              </View>
              {getTag(theme, item?.entity.toLocaleUpperCase())}
            </View>
          </View>
        </View>
      </TouchableOpacity>
    );
  };

  const getClaimFeed = (theme: Theme, item: Event, addInfo: ClaimAddInfo) => {
    const selectedPrincipal = linkedWorkSpaces?.find(
      (x) =>
        x.principalWorkspaceId ===
        (item.addInfo as ClaimAddInfo).principalWorkspaceId
    );

    return (
      <TouchableOpacity
        style={[
          styles.container,
          { backgroundColor: theme.feed.itemBackground },
        ]}
        onPress={() => {
          if (loggedInUserType === 'distributor') {
            dispatch(
              updateSelectedPrincipal({
                customerName: selectedPrincipal.spaceName,
                id: selectedPrincipal.id,
                inviteId: selectedPrincipal.inviteId,
                principalWorkspaceId: selectedPrincipal.principalWorkspaceId,
                spaceName: selectedPrincipal.spaceName,
                workspaceId: selectedPrincipal?.clientWorkspaceId,
              })
            );
            navigate(
              CUSTOMER_COMMERCE_APP_ROUTES.RETURNS_VIEW_DETAILS.method(
                addInfo.returnOrderId,
                selectedPrincipal.spaceName
              )
            );
          } else {
            navigate(
              `${CFA_COMMERCE_ROUTES_VARIABLES.RETURNS_VIEW_DETAILS(
                addInfo.returnOrderId
              )}?customerId=${addInfo.inviteId}`
            );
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
            <img src={SVGS.CircleColor} alt="" />
          ) : (
            <img src={SVGS.CircleIconSVG} alt="" />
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
                    ` ${
                      connectedPOD.pod === 'pharmConnect'
                        ? 'Return # '
                        : 'Claim #'
                    }${
                      addInfo?.returnOrderNumber ?? ''
                    } - ${getReturnStatusText(addInfo?.status ?? '')}`,
                    45
                  )}
                </Text>
              </View>
              {getTag(
                theme,
                connectedPOD.pod === 'pharmConnect' ? 'Return' : 'Claim'
              )}
            </View>
          </View>
        </View>
      </TouchableOpacity>
    );
  };

  switch (item.entity) {
    case EntityType.Payment:
      return getPaymentFeed(
        theme,
        item,
        item.addInfo as PaymentAddInfo
        // linkTo
      );
    case EntityType.Order:
      return getOrderFeed(theme, item, item.addInfo as OrderAddInfo);
    case EntityType.Customer:
      return getCustomerFeed(theme, item, item.addInfo as CustomerAddInfo);
    case EntityType.Invoice:
      return getInvoiceFeed(theme, item, item.addInfo as InvoiceAddInfo);
    case EntityType.Settlement:
      return getSettlementFeed(
        theme,
        item,
        item.addInfo as SettlementAddInfo
        // linkTo
      );
    case EntityType.Claim:
      return getClaimFeed(theme, item, item.addInfo as ClaimAddInfo);
    case EntityType.Ledger:
      return getLedgerFeed(
        theme,
        item,
        item.addInfo as LedgerAddInfo,
        ''
        // linkTo
      );
    default:
      return null;
  }
};
const getPaymentFeed = (
  theme: Theme,
  item: Event,
  addInfo: PaymentAddInfo,
  linkTo?: any
) => {
  return addInfo?.clientInfo?.buyer?.name ? (
    <TouchableOpacity
      style={[styles.container, { backgroundColor: theme.feed.itemBackground }]}
      onPress={() => {
        // linkTo(
        //   `/admin/payments/details?id=${addInfo.id}&inviteId=${addInfo?.clientInfo?.inviteId}`
        // );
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
          <img src={SVGS.CircleColor} alt="" />
        ) : (
          // <Icon name="check-circle" type={'feather'} color={'#4CA6D0'} />
          <img src={SVGS.CircleIconSVG} alt="" />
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
            {getTag(theme, 'PAYMENT')}
          </View>
        </View>
        <View>
          {addInfo?.amountPaid && (
            <>
              <Text
                style={[styles.paymentModeText, { color: theme.feed.heading }]}
              >
                {getPaymentMode(addInfo?.paymentMode?.toLocaleUpperCase()) ??
                  ''}
              </Text>
              <Text style={[styles.amountText, { color: theme.text.primary }]}>
                {getFormattedAmount(addInfo?.amountPaid)}
              </Text>
            </>
          )}
        </View>
      </View>
    </TouchableOpacity>
  ) : null;
};

const getInvoiceFeed = (theme: Theme, item: Event, addInfo: InvoiceAddInfo) => {
  return (
    <View
      style={[styles.container, { backgroundColor: theme.feed.itemBackground }]}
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
          <img src={SVGS.CircleColor} alt="" />
        ) : (
          <img src={SVGS.CircleIconSVG} alt="" />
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
            {getTag(theme, item?.entity?.toLocaleUpperCase())}
          </View>
        </View>
      </View>
    </View>
  );
};
const getLedgerFeed = (
  theme: Theme,
  item: Event,
  addInfo: LedgerAddInfo,
  selectedPrincipal: string
  // linkTo: any
) => {
  return (
    <TouchableOpacity
      style={[styles.container, { backgroundColor: theme.feed.itemBackground }]}
      // onPress={() => {
      //   linkTo(
      //     `/admin/ledger/ledgerDetails?id=${addInfo?.partyWorkspaceId}&partyType=${addInfo?.partyType}&date=${item.date}`
      //   );
      // }}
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
          <img src={SVGS.CircleColor} alt="" />
        ) : (
          <img src={SVGS.CircleIconSVG} alt="" />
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
            {getTag(theme, item?.entity?.toLocaleUpperCase())}
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
};
const getSettlementFeed = (
  theme: Theme,
  item: Event,
  addInfo: SettlementAddInfo
  // linkTo: any
) => {
  return (
    <TouchableOpacity
      style={[styles.container, { backgroundColor: theme.feed.itemBackground }]}
      // onPress={() => {
      //   linkTo(`/admin/payments/settlements`);
      // }}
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
          <img src={SVGS.CircleColor} alt="" />
        ) : (
          // <Icon name="check-circle" tyalt=''pe={'feather'} color={'#4CA6D0'} />
          <img src={SVGS.CircleIconSVG} />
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
            {getTag(theme, addInfo?.settlementUtr?.toString())}
          </View>
        </View>
        <View>
          {addInfo?.settlementAmount && (
            <Text style={[styles.amountText, { color: theme.text.primary }]}>
              <Text style={styles.rupeeSymStyle}>
                {i18nService.getCurrencySymbol()}
              </Text>
              {addInfo?.settlementAmount}
            </Text>
          )}
        </View>
      </View>
    </TouchableOpacity>
  );
};
const getCustomerFeed = (
  theme: Theme,
  item: Event,
  addInfo: CustomerAddInfo
) => {
  return (
    <View
      style={[styles.container, { backgroundColor: theme.feed.itemBackground }]}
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
          <img src={SVGS.CircleColor} alt="" />
        ) : (
          // <Icon name="check-circle" tyalt=''pe={'feather'} color={'#4CA6D0'} />
          <img src={SVGS.CircleIconSVG} />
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
            {getTag(theme, item?.entity?.toLocaleUpperCase())}
          </View>
        </View>
      </View>
    </View>
  );
};

const getOrderVariant = (type: string) => {
  switch (type) {
    case OrderStatus.CREATED:
    case OrderStatus.ARRANGING_PAYMENT:
    case OrderStatus.PAYMENT_AUTHORIZED:
      return OrderVariants.ACTIVE;
    case OrderStatus.ADDING_ITEMS:
      return OrderVariants.DRAFT;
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
      return '';
  }
};

const getTag = (theme: Theme, text: string) => {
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
    case EntityType.Return:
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
    marginBottom: 10,
    flexDirection: 'row',
    // backgroundColor: Colors.gunMetal,
    borderRadius: 6,
  },
  checkContainer: {
    width: '12%',
    // backgroundColor: Colors.arsenic,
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
    fontFamily: 'Segoe-UI-VF',
    // color: Colors.zonoDarkGrey,
    lineHeight: 14,
  },
  nameText: {
    fontSize: 14,
    fontFamily: 'Segoe-UI-VF',
    // color: Colors.zonoWhite,
    fontWeight: 'bold',
    lineHeight: 19,
  },
  paymentModeText: {
    fontSize: 10,
    fontFamily: 'Segoe-UI-VF',
    // color: Colors.zonoDarkGrey,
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
    fontFamily: 'Segoe-UI-VF',
    // color: Colors.zonoWhite,
    textAlign: 'right',
    lineHeight: 21,
  },
  selectedHighlight: {
    // borderRightColor: Colors.maximumBlue,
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
    fontFamily: 'Segoe-UI-VF',
    fontSize: 9,
    fontWeight: '600',
    // color: '#fff',
    letterSpacing: 1.2,
  },
});
