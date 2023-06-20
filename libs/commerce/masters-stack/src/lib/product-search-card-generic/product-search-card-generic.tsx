import React, { useContext, useState } from 'react';
import {
  Pressable,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import Parser from 'html-react-parser';
import { CustomPopUp, ThemeContext } from '@zonofi/shared';
import { SVGS } from '@zonofi/commerce-design-system';
import _ from 'lodash';

export interface ProductSearchCardGenericProps {
  id?: number;
  name?: string;
  sku?: string;
  pts?: any;
  currentStock?: number;
  moq?: number;
  collections?: any[];
  buttonText?: string;
  buttonTextStyle?: object;
  buttonOnClick?: (id: number) => void;
  buttonLogo?: JSX.Element;
  buttonStyle?: object | [];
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
      <View>
        <Text
          style={{
            fontSize: 16,
            fontWeight: '600',
            color: theme.text.primary,
          }}
        >
          {name}
        </Text>
        <View style={{ flexDirection: 'row', marginVertical: 5 }}>
          {/* {item?.isSpecial && getTag('Special Product', SVGS.Special)} */}
          {collections &&
            collections?.map((collection: any, index: any) => {
              return (
                <div style={{ flexDirection: 'row', display: 'flex' }}>
                  {index <= 1 ? (
                    collection?.promotionType === 'buy_x_get_y_free' ||
                    collection?.promotionType === 'product_discount' ? (
                      <CustomPopUp
                        icon={
                          <>
                            {getTag(
                              collection?.promotionType === 'buy_x_get_y_free'
                                ? 'Free Product'
                                : 'Offer',
                              collection?.promotionType === 'buy_x_get_y_free'
                                ? SVGS.Free
                                : SVGS.offer
                            )}
                          </>
                        }
                        arrow={true}
                        event={'click'}
                        // handlePopupClick={() => {
                        //   handlePopupClick(collection?.id);
                        // }}
                        color={theme.tag}
                        // arrowColor={'#00000029'}
                        border={{
                          borderRadius: 4,
                        }}
                        padding={'15px'}
                        content={
                          <>
                            {/* {getContent(
                              schemeResponse?.data?.promotionType ?? '-',
                              schemeResponse?.data?.name ?? '-',
                              schemeResponse?.data?.promotionCode ?? '-',
                              schemeResponse?.data?.skusX ?? '-',
                              schemeResponse?.data?.pts ?? '-',
                              schemeResponse?.data?.promotionType ===
                                'buy_x_get_y_free'
                                ? schemeResponse?.data?.qtyY ?? '-'
                                : schemeResponse?.data?.discountPercentage ??
                                    '-',
                              schemeResponse?.data?.minimumQty ?? '-',
                              '-'
                            )} */}
                          </>
                        }
                      />
                    ) : (
                      <>
                        {_.isString(collection) &&
                          (collection === 'New'
                            ? getTag(collection, SVGS.New)
                            : getTag(collection, SVGS.Folder))}
                      </>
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
            fontSize: 12,
            fontFamily: theme.fontConfig.regular.fontFamily,
            color: theme.text.primary,
          }}
        >
          {Parser(
            `SKU Code: ${sku} | PTS: ₹${pts} | Current Stock: ${currentStock} | MOQ: ${moq}`
          )}
        </Text>
      </View>
      <TouchableOpacity onPress={() => buttonOnClick(id)} style={buttonStyle}>
        <Text style={buttonTextStyle}>{buttonText}</Text>
        {buttonLogo}
      </TouchableOpacity>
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
