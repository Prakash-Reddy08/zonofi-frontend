import React, { useContext, useState } from 'react';
import {
  StyleProp,
  StyleSheet,
  Text,
  TextStyle,
  TouchableOpacity,
  View,
  ViewStyle,
} from 'react-native';
import Parser from 'html-react-parser';
import { CustomPopUp, LoadingSpinner, ThemeContext } from '@zonofi/shared';
import { SVGS } from '@zonofi/commerce-design-system';
import _ from 'lodash';
import './product-search-card-generic.css';

export interface ProductSearchCardGenericProps {
  id?: number;
  name?: string;
  sku?: string;
  pts?: any;
  currentStock?: number;
  moq?: number;
  collections?: any[];
  buttonText?: string;
  buttonTextStyle?: StyleProp<TextStyle>;
  buttonOnClick?: (id: number) => void;
  buttonLogo?: JSX.Element;
  buttonStyle?: StyleProp<ViewStyle>;
  isLoading?: boolean;
  selectedId?: number;
  buttonTextId?: string;
}

export const ProductSearchCardGeneric: React.FC<
  ProductSearchCardGenericProps
> = ({
  id,
  name,
  sku,
  pts,
  currentStock,
  moq,
  collections,
  buttonText,
  buttonTextStyle,
  buttonOnClick,
  buttonLogo,
  buttonStyle,
  isLoading,
  selectedId,
  buttonTextId,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const [onMouseHover, setOnMouseHover] = useState(false);
  const getTag = (text: any, icon?: string, type?: boolean) => {
    return (
      <View
        style={{
          borderColor: type ? 'transparent' : '#DFE0E0',
          borderWidth: 1,
          paddingHorizontal: 4,
          alignItems: 'center',
          justifyContent: 'center',
          borderRadius: 4,
          marginRight: 6,
          backgroundColor: type ? 'rgba(100, 230, 186, 0.1)' : 'transparent',
          flexDirection: 'row',
        }}
      >
        {icon && <img src={icon} style={{ padding: 3 }} />}

        <Text
          style={{
            fontSize: 10,
            color: type ? '#00C17F' : theme.text.primary,
            padding: 4,
          }}
          numberOfLines={2}
          ellipsizeMode="tail"
        >
          {text}
        </Text>
      </View>
    );
  };
  return (
    <div
      onMouseEnter={() => setOnMouseHover(true)}
      onMouseLeave={() => setOnMouseHover(false)}
      style={{
        textAlign: 'left',
        paddingLeft: 12,
        paddingRight: 12,
        paddingTop: 18,
        paddingBottom: 18,
        flexDirection: 'row',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        cursor: 'default',
        backgroundColor: onMouseHover ? '#53799f0d' : 'inherit',
      }}
    >
      <View style={{ flex: 0.7 }}>
        <Text
          style={{
            fontSize: 16,
            fontWeight: '600',
            color: theme.text.primary,
          }}
          nativeID={'product-search-card-sku-text'}
        >
          {Parser(name ?? '')}
        </Text>
        <View style={{ flexDirection: 'row', marginVertical: 5 }}>
          {collections &&
            collections?.map((collection: any, index: any) => {
              return (
                <div style={{ flexDirection: 'row', display: 'flex' }}>
                  {index <= 1 ? (
                    collection?.promotionType === 'buy_x_get_y_free' ||
                    collection?.promotionType === 'product_discount' ? (
                      getTag(
                        collection?.promotionType === 'buy_x_get_y_free'
                          ? 'Free Product'
                          : 'Offer',
                        collection?.promotionType === 'buy_x_get_y_free'
                          ? SVGS.Free
                          : SVGS.offer
                      )
                    ) : (
                      _.isString(collection) &&
                      (collection === 'New'
                        ? getTag(collection, SVGS.New)
                        : getTag(collection, SVGS.Folder))
                    )
                  ) : (
                    <></>
                  )}
                </div>
              );
            })}

          <CustomPopUp
            icon={
              <span
                style={{
                  color: theme.text.primary,
                  fontSize: 16,
                  fontFamily: theme.fontConfig.regular.fontFamily,
                  textAlign: 'center',
                }}
              >
                {collections && collections?.length - 2 > 0
                  ? `+${collections.length - 2}`
                  : ''}
              </span>
            }
            border={{
              borderRadius: 4,
              borderColor: '#C9CCD6',
              borderWidth: 1,
              borderStyle: 'solid',
            }}
            event={'click'}
            arrow={false}
            color={theme.tag}
            padding={'15px'}
            content={
              <View style={{ flexDirection: 'row' }}>
                {collections &&
                  collections?.slice(2)?.map((collection: any, index) => {
                    return (
                      <div
                        style={{
                          flexDirection: 'row',
                          display: 'flex',
                          margin: 5,
                        }}
                        key={index}
                      >
                        {collection?.promotionType === 'buy_x_get_y_free' ||
                        collection?.promotionType === 'product_discount'
                          ? getTag(
                              collection?.promotionType === 'buy_x_get_y_free'
                                ? 'Free Product'
                                : 'Offer',
                              collection?.promotionType === 'buy_x_get_y_free'
                                ? SVGS.Free
                                : SVGS.offer
                            )
                          : _.isString(collection) &&
                            (collection === 'New'
                              ? getTag(collection, SVGS.New)
                              : getTag(collection, SVGS.Folder))}
                      </div>
                    );
                  })}
              </View>
            }
          />
        </View>
        <Text
          style={{
            fontFamily: theme.fontConfig.regular.fontFamily,
            color: theme.text.primary,
          }}
          nativeID={'product-search-card-sku-detail-text'}
        >
          {Parser(
            `SKU Code: ${sku} | PTS: ₹${pts} | Current Stock: ${currentStock} | MOQ: ${moq}`
          )}
        </Text>
      </View>
      <View style={{ flex: 0.3 }}>
        {isLoading && selectedId === id ? (
          <View style={{ width: 100, alignItems: 'center' }}>
            <LoadingSpinner size={'small'} />
          </View>
        ) : (
          <TouchableOpacity
            onPress={() => buttonOnClick && buttonOnClick(id ?? 0)}
            style={buttonStyle}
          >
            <Text style={buttonTextStyle} nativeID={buttonTextId}>
              {buttonText}
            </Text>
            {buttonLogo}
          </TouchableOpacity>
        )}
      </View>
    </div>
  );
};

const styles = StyleSheet.create({
  card: {
    textAlign: 'left',
    paddingHorizontal: 12,
    paddingVertical: 18,
    flexDirection: 'row',
    width: '100%',
    justifyContent: 'space-between',
    alignItems: 'center',
    cursor: 'default',
  },
});

export default ProductSearchCardGeneric;
