import React, { useState } from 'react';
import { CustomPopUp, SearchCard, SVGS } from '@zonofi/commerce-design-system';
import { ThemeContext, colors, titleTruncate } from '@zonofi/shared';
import { useContext } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import Icon from 'react-native-easy-icon';
import {
  getPrincipalWorkspaceDetails,
  useAppSelector,
  useLazyGetSchemeQuery,
} from '@zonofi/seller-rtk-store';
import Parser from 'html-react-parser';
import _ from 'lodash';

/* eslint-disable-next-line */
export interface SchemesSearchCardProps {
  name?: string;
  sku?: string;
  pts?: number;
  item?: any;
  currentStock?: number;
  moq?: number;
  enableDivider?: boolean;
  collections?: any[];
  setSelectedId?: (id: number) => void;
  selectedId?: number;
  setIsOpen?: (state: boolean) => void;
}

export const SchemesSearchCard: React.FC<SchemesSearchCardProps> = ({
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
  item,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const sellerWorkspaceId = selectedPrincipal?.sellerId;
  const [fetchScheme, schemeResponse] = useLazyGetSchemeQuery();
  const cartIcon = selectedPrincipal?.type === 'S';
  let additionalOffers: any = [];
  additionalOffers = collections?.slice(2);

  return (
    <SearchCard
      left={
        <View>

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

export default SchemesSearchCard;
