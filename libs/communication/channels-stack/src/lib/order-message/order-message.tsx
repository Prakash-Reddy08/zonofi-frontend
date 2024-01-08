import React from 'react';
import {
  AppId,
  OrderImportSourceEnum,
  SHARED_SVGS,
  Tag,
  TagStyle,
  ThemeContext,
  colors,
  globalStyles,
} from '@zonofi/shared';
import { Emoji } from 'emoji-picker-react';
import Icon from 'react-native-easy-icon';

interface OrderMessage {
  cfa: string;
  importSource: string;
  orderDate: string;
  orderId: string;
  orderedBy: string;
  skuCount: number;
  status: string;
}

interface OrderMessageProps {
  data?: OrderMessage;
  appId: AppId;
}

interface OrderTypeConfig {
  [key: string]: {
    label: string;
    svg: any;
    theme: TagStyle;
  };
}

export const OrderMessage: React.FC<OrderMessageProps> = ({ data, appId }) => {
  const category = appId === AppId.order ? 'Order' : 'Returns';
  const message =
    appId === AppId.order
      ? `Order has been successfully placed and is awaiting for the CFA Acknowledgment.`
      : `Return Order has been successfully submitted and is awaiting for CFA Acknowledgment.`;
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

  const config =
    orderTypeConfig[data?.importSource ?? OrderImportSourceEnum.MANUAL];
  const orderDetailSection = [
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
      name: 'CFA',
      icon: '',
      value: '7401-SPDL DEPOT-SILIGURI',
    },
  ];
  return (
    <div
      style={{
        ...globalStyles.flexColAlCenterJcCenter,
        display: 'flex',
        border: '1px solid #D5DAE3',
        borderRadius: '12px',
        width: 'fit-content',
      }}
    >
      <header
        style={{
          display: 'flex',
          ...globalStyles.flexRow,
          backgroundColor: appId === AppId.order ? '#00C17F' : '#293462',
          padding: 12,
          borderRadius: '12px 12px 0px 0px',
        }}
      >
        <div
          style={{
            display: 'inline-flex',
            ...globalStyles.flexRowAlCenter,
            ...globalStyles.borderRd100,
            backgroundColor: '#FDF7D6',
            padding: 14,
            marginRight: 10,
          }}
        >
          {appId == AppId.order ? (
            <Emoji unified="1f4e6" size={32} />
          ) : (
            <span role="img">↩️</span>
          )}
        </div>
        <div
          style={{
            display: 'flex',
            ...globalStyles.flexColAlCenterJcSpaceBetn,
          }}
        >
          <div
            style={{
              ...theme.fontConfig.regular,
              fontWeight: '600',
              fontSize: 16,
              color: colors.zonoWhite.color,
            }}
          >
            {message}
          </div>
          <div
            style={{
              ...globalStyles.flexRowAlCenter,
              display: 'flex',
            }}
          >
            <div
              style={{
                display: 'flex',
                ...globalStyles.flexRowAlCenter,
                backgroundColor: colors.zonoWhite.color,
                paddingBlock: 2,
                paddingInline: 12,
                gap: 4,
                ...globalStyles.borderRd20,
              }}
            >
              <Icon
                type="antdesign"
                name="calendar"
                size={12}
                color={colors.gray.primary}
              />
              <span
                style={{
                  ...theme.fontConfig.regular,
                  fontSize: 12,
                  color: colors.gray.primary,
                }}
              >
                {`${
                  appId === AppId.order ? 'Order' : 'Return'
                } Placed on 06/12/2023`}
              </span>
            </div>
            <Tag
              label={config.label}
              // style={{
              //   backgroundColor: '#FDF6D6',
              //   borderColor: '#FDF6D6',
              //   text: '#957F39',
              //   borderRadius: 50,
              // }}
              style={config.theme}
              iconLeft={<img src={config.svg} alt="order icon" />}
            />
          </div>
        </div>
      </header>
      <section
        style={{
          display: 'flex',
          paddingBlock: 16,
          backgroundColor: colors.zonoWhite.color,
          width: '100%',
          justifyContent: 'space-evenly',
        }}
      >
        {orderDetailSection.map((item) => (
          <div
            style={{
              display: 'flex',
              ...globalStyles.flexColAlCenterJcCenter,
              gap: 8,
            }}
          >
            <div
              style={{
                ...theme.fontConfig.regular,
                color: colors.gray.primary,
                fontSize: 14,
              }}
            >
              {item.name}
            </div>
            <div
              style={{
                ...theme.fontConfig.medium,
                fontSize: 14,
                textDecoration: item.isLink ? 'underline' : undefined,
                color: item.isLink
                  ? colors.steelBlue.color
                  : colors.raisinBlack.secondary,
                cursor: item.isLink ? 'cursor-pointer' : undefined,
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
          width: '90%',
          height: '1px',
          backgroundColor: colors.gray.opacity20,
        }}
      />
      <section
        style={{
          display: 'flex',
          ...globalStyles.flexRowAlCenterJcSpaceBetn,
          width: '100%',
          paddingBlock: 16,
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
            label="Submitted"
            style={{
              backgroundColor: colors.munsellGreen.opacity10,
              borderColor: colors.munsellGreen.opacity10,
              text: colors.munsellGreen.primary,
              borderRadius: 50,
            }}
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
          {appId === AppId.order && (
            <div
              style={{
                ...theme.fontConfig.medium,
                fontSize: 14,
                color: colors.steelBlue.color,
                cursor: 'pointer',
              }}
            >
              {' '}
              View PO Details
            </div>
          )}
          <div
            style={{
              ...theme.fontConfig.medium,
              fontSize: 14,
              color: colors.steelBlue.color,
              cursor: 'pointer',
            }}
          >
            {' '}
            {`View ${appId === AppId.order ? 'Order' : 'Return Order'} Details`}
          </div>
        </div>
      </section>
    </div>
  );
};
