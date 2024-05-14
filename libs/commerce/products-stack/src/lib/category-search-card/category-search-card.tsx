/* eslint-disable-next-line */
import React from 'react';
import { SearchCard } from '@zonofi/seller-design-system';
import { ThemeContext } from '@zonofi/shared';
import { useContext } from 'react';
import { View, Text } from 'react-native';
import Parser from 'html-react-parser';

export interface CategorySearchCardProps {
  name?: string;
  code?: string;
  parent?: string;
  products?: number;
  enableDivider?: boolean;
}

export const CategorySearchCard: React.FC<CategorySearchCardProps> = ({
  name,
  code,
  parent,
  products,
  enableDivider,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  return (
    <SearchCard
      left={
        <View>
          <Text
            style={{
              fontSize: 16,
              paddingBottom: 8,
              color: theme.text.primary,
            }}
          >
            {Parser(name ?? '')}
          </Text>
          <Text
            style={{
              fontSize: 12,
              fontFamily: theme.fontConfig.regular.fontFamily,
              color: theme.text.primary,
            }}
          >
            {Parser(
              `Category Code: ${
                code ?? ''
              } | Parent Category: ${parent} | No. Of Products: ${products}`
            )}
          </Text>
        </View>
      }
      right={<></>}
      enableDivider={enableDivider}
    />
  );
};

export default CategorySearchCard;
