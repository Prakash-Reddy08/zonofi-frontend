import React, { useState } from 'react';
import { SearchCard } from '@zonofi/commerce-design-system';
import { ThemeContext } from '@zonofi/shared';
import { useContext } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import Icon from 'react-native-easy-icon';
import {
  getPrincipalWorkspaceDetails,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import Parser from 'html-react-parser';

/* eslint-disable-next-line */
export interface ProductSearchCardProps {
  name?: string;
  sku?: string;
  pts?: number;
  currentStock?: number;
  moq?: number;
  enableDivider?: boolean;
  collections?: string[];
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

  const getTag = (text: any, Icon?: JSX.Element, type?: boolean) => {
    return (
      <View
        style={{
          borderColor: type ? 'transparent' : '#DFE0E0',
          borderWidth: 1,
          padding: 4,
          alignItems: 'center',
          justifyContent: 'center',
          borderRadius: 4,
          maxWidth: '30%',
          marginRight: 15,
          backgroundColor: theme.enableEdit
            ? theme.input.placeHolder
            : type
            ? '#EFFBDA'
            : 'transparent',
        }}
      >
        <Text
          style={{
            fontSize: 10,
            color: type ? '#7AA049' : theme.text.primary,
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
            {collections?.map((x) => getTag(x))}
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
              color: '#4481B4',
              fontFamily: theme.fontConfig.semiBold.fontFamily,
              fontSize: 12,
            }}
          >
            {!cartIcon ? 'Add to Cart' : 'View Details'}
          </Text>
          <Icon
            type={'font-awesome'}
            name={'arrow-circle-right'}
            color={'#4481B4'}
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
