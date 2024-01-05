import React from 'react';
import {
  SHARED_SVGS,
  Tag,
  ThemeContext,
  colors,
  globalStyles,
} from '@zonofi/shared';
import { Emoji } from 'emoji-picker-react';
import Icon from 'react-native-easy-icon';

interface OrderMessageProps {}

export const OrderMessage: React.FC<OrderMessageProps> = () => {
  const { theme } = React.useContext(ThemeContext);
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
          backgroundColor: '#492999',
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
          <Emoji unified="1f4e6" size={32} />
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
            Order has been successfully placed and is awaiting for the CFA
            Acknowledgment.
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
                Order Placed on 06/12/2023
              </span>
            </div>
            <Tag
              label="Upload Order"
              style={{
                backgroundColor: '#FDF6D6',
                borderColor: '#FDF6D6',
                text: '#957F39',
                borderRadius: 50,
              }}
              iconLeft={<img src={SHARED_SVGS.UploadFile} alt="upload icon" />}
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
          <div
            style={{
              ...theme.fontConfig.medium,
              fontSize: 14,
              color: colors.steelBlue.color,
            }}
          >
            {' '}
            View PO Details
          </div>
          <div
            style={{
              ...theme.fontConfig.medium,
              fontSize: 14,
              color: colors.steelBlue.color,
            }}
          >
            {' '}
            View Order Details
          </div>
        </div>
      </section>
    </div>
  );
};
