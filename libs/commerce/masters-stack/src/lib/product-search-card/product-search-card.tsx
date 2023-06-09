import React, { useState } from 'react';
import { CustomPopUp, SearchCard, SVGS } from '@zonofi/commerce-design-system';
import { ThemeContext, colors } from '@zonofi/shared';
import { useContext } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import Icon from 'react-native-easy-icon';
import {
  getPrincipalWorkspaceDetails,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import Parser from 'html-react-parser';
import _ from 'lodash';

/* eslint-disable-next-line */
export interface ProductSearchCardProps {
  name?: string;
  sku?: string;
  pts?: number;
  currentStock?: number;
  moq?: number;
  enableDivider?: boolean;
  collections?: any[];
  setSelectedId?: (id: number) => void;
  selectedId?: number;
  setIsOpen?: (state: boolean) => void;
}

export const ProductSearchCard: React.FC<ProductSearchCardProps> = ({
  name,
  sku,
  pts,
  currentStock,
  moq,
  enableDivider,
  collections,
  setSelectedId,
  selectedId,
  setIsOpen,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const cartIcon = selectedPrincipal?.type === 'S';
  console.log(collections, 'in search card');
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
    <SearchCard
      left={
        <View>
          <Text
            style={{
              fontSize: 16,
              paddingBottom: 8,
              fontWeight: '600',
              color: theme.text.primary,
            }}
          >
            {Parser(name ?? '')}
          </Text>
          <View style={{ flexDirection: 'row', marginVertical: 5 }}>
            {collections?.map((x, index) =>
              index <= 1 ? (
                _.isString(x) ? (
                  x.toLowerCase() === 'new' ? (
                    getTag(x, SVGS.New)
                  ) : (
                    getTag(x, SVGS.Folder)
                  )
                ) : (
                  getTag(
                    x?.promotionType === 'buy_x_get_y_free'
                      ? 'Free Product'
                      : 'Offer',
                    x?.promotionType === 'buy_x_get_y_free'
                      ? SVGS.Free
                      : SVGS.offer
                  )
                )
              ) : (
                <></>
              )
            )}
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
                    collections?.slice(2)?.map((collection: any) => {
                      return (
                        <div
                          style={{
                            flexDirection: 'row',
                            display: 'flex',
                            margin: 5,
                          }}
                        >
                          {_.isString(collection) &&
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
      }
      right={
        <TouchableOpacity
          style={{ flexDirection: 'row', height: 20, alignItems: 'center' }}
          onPress={() => {
            selectedId && setSelectedId && setSelectedId(selectedId);
            setIsOpen && setIsOpen(true);
          }}
        >
          <Text
            style={{
              color: colors.steelBlue.color,
              fontFamily: theme.fontConfig.semiBold.fontFamily,
              fontSize: 12,
            }}
          >
            {!cartIcon ? 'Add to Cart' : 'View Details'}
          </Text>
          <Icon
            type={'font-awesome'}
            name={'arrow-circle-right'}
            color={colors.steelBlue.color}
            size={12}
            style={{ marginLeft: 8, marginTop: 3 }}
          />
        </TouchableOpacity>
      }
      enableDivider={enableDivider}
    />
  );
};

export default ProductSearchCard;
