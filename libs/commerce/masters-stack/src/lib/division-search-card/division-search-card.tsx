/* eslint-disable-next-line */
import React from 'react';
import { SearchCard } from '@zonofi/seller-design-system';
import { ThemeContext } from '@zonofi/shared';
import { useContext } from 'react';
import { View, Text } from 'react-native';
import Parser from 'html-react-parser';

export interface DivisionSearchCardProps {
  name?: string;
  code?: string;
  customers?: number;
  state?: string;
  enableDivider?: boolean;
}

export const DivisionSearchCard: React.FC<DivisionSearchCardProps> = ({
  name,
  code,
  customers,
  state,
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
              `Division Code: ${
                code ?? ''
              } | State: ${state} | No. Of Sub-divisions: ${'-'} | No. Of customers: ${customers}`
            )}
          </Text>
        </View>
      }
      right={<></>}
      enableDivider={enableDivider}
    />
  );
};

export default DivisionSearchCard;
