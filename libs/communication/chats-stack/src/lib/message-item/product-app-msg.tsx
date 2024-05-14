import { getFormattedAmount } from '@zonofi/common';
import {
  Environment,
  Tag,
  ThemeContext,
  colors,
  getConfigValue,
  globalStyles,
} from '@zonofi/shared';
import { Emoji } from 'emoji-picker-react';
import React from 'react';

interface ProductAppMsg {}

export const ProductAppMsg: React.FC<ProductAppMsg> = () => {
  const { theme } = React.useContext(ThemeContext);
  const [isExpand, setIsExpand] = React.useState(false);
  const isPharmConnect = getConfigValue('ENV') === Environment.PHARM_CONNECT;
  const productInfo = [
    {
      header: 'SKU: T6VUZGUV86',
      value: 'SBL Calendula Cream',
      isOffer: true,
    },
    {
      header: isPharmConnect ? 'PTS' : 'Buying Price',
      value: getFormattedAmount(70),
    },
    {
      header: isPharmConnect ? 'PTR' : 'Selling Price',
      value: getFormattedAmount(75),
    },
    {
      header: 'Margin',
      value: getFormattedAmount(5),
    },
    {
      header: 'Pack Size',
      value: 1,
    },
    {
      header: 'Tax Category',
      value: '12%',
    },
  ];
  const products = [productInfo, productInfo, productInfo, productInfo];
  const headerTextStyle: React.CSSProperties = {
    ...theme.fontConfig.regular,
    color: colors.gray.primary,
    fontSize: '12px',
    textAlign: 'left',
    whiteSpace: 'nowrap',
  };

  const valueTextStyle: React.CSSProperties = {
    ...theme.fontConfig.regular,
    color: colors.raisinBlack.secondary,
    fontSize: '14px',
    textAlign: 'left',
    whiteSpace: 'nowrap',
  };

  const buttonStyle: React.CSSProperties = {
    ...theme.fontConfig.medium,
    color: colors.steelBlue.color,
    fontSize: 14,
    cursor: 'pointer',
  };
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
          <Emoji unified="1f389" size={32} />
        </div>
        <div
          style={{
            display: 'flex',
            ...globalStyles.flexColAlCenterJcCenter,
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
            <div>New Product Alert!</div>
            <div>
              Explore the latest addition to our catalogue.Dive in now and
              discover more.
            </div>
          </div>
        </div>
      </header>
      {products
        .slice(0, isExpand ? products.length : 3)
        .map((_, productIndex) => (
          <section
            style={{
              display: 'flex',
              ...globalStyles.flexColumnAlFlexStart,
              width: '100%',
            }}
          >
            <div
              style={{
                display: 'flex',
                ...globalStyles.flexRow,
                justifyContent: 'space-between',
                width: '100%',
              }}
            >
              {productInfo.map((product, index) => (
                <div
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    padding: '20px 10px 10px 10px',
                    flex: index ? 1 : 4,
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      ...globalStyles.flexRowAlCenter,
                      gap: product.isOffer ? 4 : 0,
                    }}
                  >
                    <span style={headerTextStyle}>{product.header}</span>

                    {product.isOffer && (
                      <Tag
                        label="Offer"
                        style={{
                          backgroundColor: colors.munsellGreen.opacity10,
                          borderColor: colors.munsellGreen.opacity10,
                          text: colors.munsellGreen.primary,
                          borderRadius: 50,
                        }}
                        fontSize={10}
                      />
                    )}
                  </div>
                  <span style={valueTextStyle}>{product.value}</span>
                </div>
              ))}
            </div>
            <div
              style={{
                display: 'flex',
                ...globalStyles.flexRow,
                padding: '0px 10px 10px 10px',
                gap: '16px',
              }}
            >
              <div style={buttonStyle}>View Details</div>
              <div style={buttonStyle}>Add to Cart</div>
            </div>
            {/* divider */}
            {(isExpand ? true : productIndex !== 2) &&
              productIndex !== products.length - 1 && (
                <div
                  style={{
                    width: '90%',
                    height: '1px',
                    backgroundColor: colors.gray.opacity20,
                    alignSelf: 'center',
                  }}
                />
              )}
          </section>
        ))}
      {products.length > 3 && (
        <div
          style={{
            display: 'flex',
            ...globalStyles.flexRowAlFlexStart,
            width: '100%',
          }}
        >
          <div
            style={{
              marginLeft: 20,
              marginBottom: 4,
              ...buttonStyle,
            }}
            onClick={() => {
              setIsExpand(!isExpand);
            }}
          >
            {isExpand ? '...shrink' : '...expand'}
          </div>
        </div>
      )}
      <footer></footer>
    </div>
  );
};
