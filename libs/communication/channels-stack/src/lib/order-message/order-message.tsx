import React from 'react';
import {
  AppId,
  CFA_COMMERCE_ROUTES_VARIABLES,
  CUSTOMER_COMMERCE_APP_ROUTES,
  OrderImportSourceEnum,
  OrderStatusEnum,
  SHARED_SVGS,
  Tag,
  TagStyle,
  ThemeContext,
  colors,
  getFormattedAmount,
  getOrderStatusTagStyle,
  getOrderStatusText,
  globalStyles,
} from '@zonofi/shared';
import { Emoji } from 'emoji-picker-react';
import Icon from 'react-native-easy-icon';
import {
  OrderMessageAddInfo,
  getPrincipalWorkspaceDetails,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { useNavigate } from 'react-router-dom';
import { useGetLoggedInUserType } from '@zonofi/seller-utilities';
import moment from 'moment';

interface OrderMessageCardProps {
  appId: AppId;
  messageData: OrderMessageAddInfo;
}

interface OrderTypeConfig {
  [key: string]: {
    label: string;
    svg: any;
    theme: TagStyle;
  };
}

interface OrderMessageHeaderTextType {
  [key: string]: {
    text: string;
  };
}

export const OrderMessageCard: React.FC<OrderMessageCardProps> = ({
  appId,
  messageData,
}) => {
  const category = appId === AppId.order ? 'Order' : 'Returns';

  const navigate = useNavigate();
  const loggedInUserType = useGetLoggedInUserType();
  const { theme } = React.useContext(ThemeContext);

  const orderTypeConfig: OrderTypeConfig = {
    [OrderImportSourceEnum.MANUAL]: {
      label: `Manual ${category}`,
      svg: SHARED_SVGS.SearchProperty,
      theme: theme.orderTypeTags.manual,
    },
    [OrderImportSourceEnum.UPLOAD]: {
      label: `Upload ${category}`,
      svg: SHARED_SVGS.UploadFile,
      theme: theme.orderTypeTags.upload,
    },
    [OrderImportSourceEnum.EMAIL]: {
      label: `Email ${category}`,
      svg: SHARED_SVGS.Bot,
      theme: theme.orderTypeTags.email,
    },
    [OrderImportSourceEnum.DTERP]: {
      label: `DT-ERP`,
      svg: SHARED_SVGS.DTERP,
      theme: theme.orderTypeTags.dterp,
    },
  };

  const orderMessageHeaderText: OrderMessageHeaderTextType = {
    [OrderStatusEnum.SUBMITTED_BY_CUSTOMER]: {
      text: `${
        appId === AppId.order ? 'Order' : 'Return Order'
      } has been successfully submitted and is awaiting for the approval.`,
    },
    [OrderStatusEnum.APPROVED]: {
      text: 'Your latest order has been acknowledged by your CFA',
    },
    [OrderStatusEnum.CONFIRMED]: {
      text: 'Your order is confirmed. Preparing for billing and dispatch',
    },
    [OrderStatusEnum.BILLED]: {
      text: 'Invoice generated against your billed order.',
    },
  };

  const orderType = messageData?.orderType || 'manual';
  const config = orderTypeConfig[orderType];

  const orderStatusStyles = getOrderStatusTagStyle(messageData?.status, theme);
  const orderStatusText = getOrderStatusText(messageData?.status, theme);
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const selectedPrincipalName = selectedPrincipal.spaceName;

  const manualOrderSubmittedSection = [
    {
      name: 'Order Number',
      icon: '',
      value: 'sunpc-2369',
      onClick: () => {},
      isLink: true,
    },
    {
      name: 'SKU Count',
      icon: '',
      value: '40',
    },
    {
      name: 'Ordered by',
      icon: '',
      value: 'Aditya Tahasildar',
    },
    {
      name: 'Net Order value',
      icon: '',
      value: getFormattedAmount(3240),
    },
    {
      name: 'Order Savings',
      icon: '',
      value: getFormattedAmount(1234),
    },
  ];
  console.log(messageData);

  // email & dterp order same
  const uploadSubmittedSection = [
    {
      name: 'Order Number',
      icon: '',
      value: messageData?.refOrderNumber || '-',
      onClick: () => {},
      isLink: true,
    },
    {
      name: 'PO Number',
      icon: '',
      value: '-',
    },
    {
      name: 'SKU Count',
      icon: '',
      value: messageData?.itemCount || '-',
    },
    {
      name: 'Ordered by',
      icon: '',
      value: '-',
    },
    {
      name: 'Net Order value',
      icon: '',
      value: getFormattedAmount(messageData?.totalWithTax),
    },
    {
      name: 'Order Savings',
      icon: '',
      value: getFormattedAmount(messageData?.orderSaving),
    },
  ];

  const manualWaitingForCNF = [
    {
      name: 'Order Number',
      icon: '',
      value: 'sunpc-2369',
      onClick: () => {},
      isLink: true,
    },

    {
      name: 'SKU Count',
      icon: '',
      value: '40',
    },
    {
      name: 'Ordered by',
      icon: '',
      value: 'Aditya Tahasildar',
    },
    {
      name: 'Net Order value',
      icon: '',
      value: getFormattedAmount(3240),
    },
    {
      name: 'Order Savings',
      icon: '',
      value: getFormattedAmount(1234),
    },
  ];

  const uploadConfirmed = [
    {
      name: 'Order Number',
      icon: '',
      value: 'sunpc-2369',
      onClick: () => {},
      isLink: true,
    },
    {
      name: 'PO Number',
      icon: '',
      value: '4321',
    },
    {
      name: 'CO Number',
      icon: '',
      value: '3495',
    },
    {
      name: 'SKU Count',
      icon: '',
      value: '40',
    },
    {
      name: 'Net Order value',
      icon: '',
      value: getFormattedAmount(3240),
    },
    {
      name: 'Order Savings',
      icon: '',
      value: getFormattedAmount(1234),
    },
  ];
  const manualConfirmed = [
    {
      name: 'Order Number',
      icon: '',
      //@ts-ignore
      value: messageData?.addInfo?.refOrderNumber,
      onClick: () => {},
      isLink: true,
    },
    {
      name: 'CO Number',
      icon: '',
      value: '3495',
    },
    {
      name: 'SKU Count',
      icon: '',
      value: '40',
    },
    {
      name: 'Ordered by',
      icon: '',
      value: 'Aditya Tahasildar',
    },
    {
      name: 'Net Order value',
      icon: '',
      value: getFormattedAmount(3240),
    },
    {
      name: 'Order Savings',
      icon: '',
      value: getFormattedAmount(1234),
    },
  ];
  const manualBilled = [
    {
      name: 'Order Number',
      icon: '',
      value: 'sunpc-2369',
      onClick: () => {},
      isLink: true,
    },
    {
      name: 'CO Number',
      icon: '',
      value: '3495',
    },
    {
      name: 'Invoice Number',
      icon: '',
      value: '1234556689',
    },
    {
      name: 'Invoiced Quantity',
      icon: '',
      value: '23456',
    },
    {
      name: 'Invoiced Amount',
      icon: '',
      value: getFormattedAmount(23456),
    },
    {
      name: 'Order Savings',
      icon: '',
      value: getFormattedAmount(1234),
    },
  ];
  const uploadBilled = [
    {
      name: 'Order Number',
      icon: '',
      value: 'sunpc-2369',
      onClick: () => {},
      isLink: true,
    },
    {
      name: 'PO Number',
      icon: '',
      value: '4321',
    },
    {
      name: 'CO Number',
      icon: '',
      value: '3495',
    },
    {
      name: 'Invoice Number',
      icon: '',
      value: '1234556689',
    },
    {
      name: 'Invoiced Quantity',
      icon: '',
      value: '23456',
    },
    {
      name: 'Invoiced Amount',
      icon: '',
      value: getFormattedAmount(23456),
    },
    {
      name: 'Order Savings',
      icon: '',
      value: getFormattedAmount(1234),
    },
    {
      name: 'Ordered by',
      icon: '',
      value: 'Aditya Tahasildar',
    },
  ];

  const Button = ({ isInvoice = false, text = 'View Details', onClick }) => {
    const [isHover, setIsHover] = React.useState(false);

    return (
      <div
        style={{
          cursor: 'pointer',
          padding: '6px',
          display: 'flex',
          alignItems: 'center',
          borderRadius: '6px',
          gap: 6,
          backgroundColor: isHover
            ? isInvoice
              ? '#985a20'
              : colors.steelBlue.color
            : colors.zonoWhite.color,
          border: `1px solid ${
            isHover
              ? colors.zonoWhite.color
              : isInvoice
              ? '#985a20'
              : colors.steelBlue.color
          }`,
        }}
        onMouseEnter={() => setIsHover(true)}
        onMouseLeave={() => setIsHover(false)}
        onClick={onClick}
      >
        <div
          style={{
            ...theme.fontConfig.medium,
            fontSize: 14,
            color: isHover
              ? colors.zonoWhite.color
              : isInvoice
              ? '#985a20'
              : colors.steelBlue.color,
            cursor: 'pointer',
          }}
        >
          {text}
        </div>
        {isInvoice && (
          <Icon
            type="feather"
            name="download"
            size={14}
            color={isHover ? colors.zonoWhite.color : '#985a20'}
          />
        )}
      </div>
    );
  };

  return (
    <div
      style={{
        ...globalStyles.flexColAlCenterJcCenter,
        display: 'flex',
        border: '1px solid #D5DAE3',
        borderRadius: '12px',
        width: '100%',
      }}
    >
      <header
        style={{
          display: 'flex',
          ...globalStyles.flexRow,
          backgroundColor:
            appId === AppId.order ? orderStatusStyles.text : '#293462',
          padding: 12,
          borderRadius: '12px 12px 0px 0px',
          boxSizing: 'border-box',
          width: '100%',
        }}
      >
        <div
          style={{
            display: 'inline-flex',
            ...globalStyles.flexRowAlCenter,
            ...globalStyles.borderRd100,
            backgroundColor: '#FDF7D6',
            padding: 10,
            marginRight: 10,
          }}
        >
          <Emoji unified={'1f4e6'} size={50} />
        </div>
        <div
          style={{
            display: 'flex',
            ...globalStyles.flexColAlFlexStartJcCenter,
            gap: '6px',
          }}
        >
          <div
            style={{
              ...theme.fontConfig.regular,
              fontWeight: '600',
              fontSize: 18,
              color: colors.zonoWhite.color,
            }}
          >
            {orderMessageHeaderText[messageData?.status]?.text}
          </div>
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'flex-start',
              gap: '6px',
            }}
          >
            <div
              style={{
                display: 'flex',
                ...globalStyles.flexRowAlCenter,
                paddingBlock: 2,
                gap: 4,
              }}
            >
              <Icon
                type="antdesign"
                name="calendar"
                size={14}
                color={colors.zonoWhite.color}
              />
              <span
                style={{
                  ...theme.fontConfig.medium,
                  fontSize: 14,
                  color: colors.zonoWhite.color,
                }}
              >
                {`${
                  appId === AppId.order ? 'Order' : 'Return'
                } Placed on ${moment(messageData.orderDate).format(
                  'DD/MM/YYYY'
                )}`}
              </span>
            </div>
            <Tag
              label={config?.label}
              style={config?.theme}
              iconLeft={<img src={config?.svg} alt="order icon" />}
            />
          </div>
        </div>
      </header>
      <div
        style={{
          display: 'flext',
          flexDirection: 'column',
          borderRadius: '0px 0px 12px 12px',
          width: '100%',
        }}
      >
        <section
          style={{
            display: 'flex',
            paddingBlock: 16,
            backgroundColor: colors.zonoWhite.color,
            width: '100%',
            justifyContent: 'flex-start',
            flexWrap: 'wrap',
          }}
        >
          {uploadSubmittedSection.map((item) => (
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'flex-start',
                gap: 4,
                columnGap: '24px',
                margin: 10,
                flex: uploadSubmittedSection.length === 6 ? 1 : undefined,
                marginInline: '16px',
              }}
            >
              <div
                style={{
                  ...theme.fontConfig.regular,
                  color: colors.gray.primary,
                  fontSize: 14,
                  // @ts-ignore
                  textWrap: 'nowrap',
                }}
              >
                {item.name}
              </div>
              <div
                style={{
                  ...theme.fontConfig.regular,
                  fontSize: 14,
                  textDecoration: item.isLink ? 'underline' : undefined,
                  color: item.isLink
                    ? colors.steelBlue.color
                    : colors.raisinBlack.secondary,
                  cursor: item.isLink ? 'cursor-pointer' : undefined,
                  // @ts-ignore
                  textWrap: 'nowrap',
                }}
              >
                {item.value}
              </div>
            </div>
          ))}{' '}
        </section>
        {/* divider */}
        <div
          style={{
            width: '100%',
            display: 'flex',
            flexDirection: 'row',
            justifyContent: 'center',
            backgroundColor: colors.zonoWhite.color,
          }}
        >
          <div
            style={{
              // width: '100%',
              height: '1px',
              marginInline: '16px',
              backgroundColor: colors.gray.opacity20,
              flexDirection: 'row',
              justifyContent: 'center',
            }}
          />
        </div>
        <section
          style={{
            display: 'flex',
            ...globalStyles.flexRowAlCenterJcSpaceBetn,
            width: '100%',
            paddingBlock: 16,
            backgroundColor: colors.zonoWhite.color,
            borderRadius: '0px 0px 12px 12px',
          }}
        >
          <div
            style={{
              display: 'flex',
              ...globalStyles.flexRowAlCenter,
              gap: 4,
              paddingLeft: 16,
            }}
          >
            <span
              style={{
                ...theme.fontConfig.regular,
                color: colors.gray.primary,
                fontSize: 14,
              }}
            >
              Track Status:{' '}
            </span>
            <Tag
              label={orderStatusText}
              style={{ ...orderStatusStyles, borderRadius: 50 }}
            />
          </div>
          <div
            style={{
              display: 'flex',
              ...globalStyles.flexRow,
              gap: 16,
              paddingRight: 16,
            }}
          >
            <Button
              onClick={() => {
                loggedInUserType === 'distributor' &&
                  navigate(
                    CUSTOMER_COMMERCE_APP_ROUTES.ORDERS_VIEW_DETAILS.method(
                      messageData.orderId,
                      selectedPrincipalName
                    )
                  );
                loggedInUserType !== 'distributor' &&
                  navigate(
                    `${CFA_COMMERCE_ROUTES_VARIABLES.ORDERS_VIEW_DETAILS(
                      messageData.orderId
                    )}` + `?customerId=${messageData.inviteId}`
                  );
              }}
              text={`View ${
                appId === AppId.order ? 'Order' : 'Return Order'
              } Details`}
            />
            {appId === AppId.order &&
              loggedInUserType === 'distributor' &&
              orderType === OrderImportSourceEnum.UPLOAD && (
                <Button
                  onClick={() => {
                    loggedInUserType === 'distributor' &&
                      navigate(
                        CUSTOMER_COMMERCE_APP_ROUTES.TRACK_PO_VIEW_DETAILS.method(
                          messageData.poNumber,
                          selectedPrincipalName
                        )
                      );
                  }}
                  text="View PO Details"
                />
              )}
            {orderStatusText === 'BILLED' && (
              <Button
                onClick={() => {}}
                isInvoice={true}
                text="View Invoice Details"
              />
            )}
          </div>
        </section>
      </div>
    </div>
  );
};
