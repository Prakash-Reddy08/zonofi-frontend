/* eslint-disable-next-line */
import React from 'react';
import { SearchCard } from '@zonofi/seller-design-system';
import { ThemeContext, colors } from '@zonofi/shared';
import { useContext } from 'react';
import { View, Text } from 'react-native';

export interface CustomerSearchCardProps {
  workspacename?: string;
  enableDivider?: boolean;
}

export const WorkSpaceSearchCard: React.FC<CustomerSearchCardProps> = ({
  workspacename,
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
              fontWeight: '600',
              height: 20,
              marginTop: -4,
            }}
          >
            {workspacename}
          </Text>
        </View>
      }
      enableDivider={enableDivider}
    />
  );
};

export default WorkSpaceSearchCard;
