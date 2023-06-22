import React, { useState } from 'react';
import { CustomPopUp, SearchCard, SVGS } from '@zonofi/commerce-design-system';
import { ThemeContext, Tooltip, colors, titleTruncate } from '@zonofi/shared';
import { useContext } from 'react';
import { View, Text, TouchableOpacity, Image } from 'react-native';
import Icon from 'react-native-easy-icon';
import {
  getPrincipalWorkspaceDetails,
  Scheme,
  useAppSelector,
  useLazyGetSchemeQuery,
} from '@zonofi/seller-rtk-store';
import Parser from 'html-react-parser';
import _ from 'lodash';
import moment from 'moment';
import { SVGS as sellerSVGS } from 'libs/seller/components/src/lib/Assets'
import { getToolTipMap } from '../scheme-list/scheme-list';

/* eslint-disable-next-line */
export interface SchemesSearchCardProps {
  name?: string;
  sku?: string;
  pts?: number;
  item?: any;
  minQty?: string;
  maxQty?: string;
  enableDivider?: boolean;
}

export const SchemesSearchCard: React.FC<SchemesSearchCardProps> = ({
  name,
  sku,
  pts,
  minQty,
  maxQty,
  enableDivider,
  item,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const sellerWorkspaceId = selectedPrincipal?.sellerId;
  const cartIcon = selectedPrincipal?.type === 'S';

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
          <View>
            <Text
              style={{
                fontSize: 12,
                fontFamily: theme.fontConfig.bold.fontFamily,
                display: 'flex',
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'flex-start',
                marginVertical: 5
              }}
            >
              {getToolTip(item)}
            </Text>
            <Text
              style={{
                fontSize: 12,
                fontFamily: theme.fontConfig.regular.fontFamily,
                color: theme.text.primary,
              }}
            >
              {Parser(
                `SKU Code: ${sku} | Product Title: ${item?.title} | PTS: ₹${(item?.pts / 100 ?? 0).toFixed(2)} | Minimum Qty: ${minQty} | Maximum Qty: ${maxQty} | Scheme Type: ${item?.promotionType}`
              )}
            </Text>
          </View>
        </View>
      }
      right={
        <View>

        </View>
      }
      enableDivider={enableDivider}
    />
  );
}
const getToolTip = (scheme: Scheme) => {
  const value = getToolTipMap(scheme);
  return <Tooltip title={value.title} bgColor={value.bgColor} image={value.image} textColor={value.color} text={value.text} />
}

export default SchemesSearchCard;
