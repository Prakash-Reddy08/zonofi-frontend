/* eslint-disable-next-line */
import React from 'react';
import { SearchCard } from '@zonofi/seller-design-system';
import { ThemeContext } from '@zonofi/shared';
import { useContext } from 'react';
import { View, Text } from 'react-native';
import { GetStatus } from '@zonofi/zo-components';

export interface TemplateSearchCardProps {
  templateName: string;
  templateCategory: string;
  templateStatus: string;
  enableDivider: boolean;
  bgColor: string;
  fontColor: string;
}

export const TemplateSearchCard: React.FC<TemplateSearchCardProps> = ({
  templateName,
  templateCategory,
  templateStatus,
  enableDivider,
  bgColor,
  fontColor,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  return (
    <SearchCard
      left={
        <View
          style={{
            display: 'flex',
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            flex: 1,
          }}
        >
          <View style={{ display: 'flex', flexDirection: 'column' }}>
            <Text
              style={{
                fontSize: 16,
                paddingBottom: 8,
                color: theme.text.primary,
                fontWeight: '600',
                lineHeight: 22,
                marginTop: -4,
              }}
            >
              {templateName}
            </Text>
            <Text
              style={{
                fontSize: 12,
                lineHeight: 16,
                fontFamily: theme.fontConfig.regular.fontFamily,
                color: theme.text.primary,
              }}
            >
              {templateCategory}
            </Text>
          </View>
        </View>
      }
      right={
        <View
          style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          <GetStatus
            text={templateStatus}
            bgColor={bgColor}
            fontColor={fontColor}
          />
        </View>
      }
      enableDivider={enableDivider}
    />
  );
};

export default TemplateSearchCard;
