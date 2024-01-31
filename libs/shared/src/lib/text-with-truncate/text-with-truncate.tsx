import { TouchableOpacity, View, Text } from 'react-native';
import React, { useContext } from 'react';
import { ThemeContext } from '../contexts/ThemeContext';
import CustomPopUp from '../custom-pop-up/custom-pop-up';
import { colors } from '../colors/colors';
import { titleTruncate } from '../helpers';

interface TexWithTruncateProps {
  title: string;
  promotionId?: number;
}

export const TexWithTruncate: React.FC<TexWithTruncateProps> = ({ title }) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  return (
      title?.length > 20 ? (
        <CustomPopUp
          icon={
            <Text
              style={{
                color: theme.text.primary,
                fontFamily: theme.fontConfig.regular.fontFamily,
                fontSize: 16,
                padding: 0,
                margin: 0,
                marginBottom: 3,
              }}
            >
              {titleTruncate(title ?? '-', 20)}
            </Text>
          }
          arrow={true}
          color={'#9399B0'}
          event={'hover'}
          content={
            <span
              style={{
                color: colors.white.color,
                ...theme.fontConfig.regular,
              }}
            >
              {title}
            </span>
          }
          padding={'10px'}
          border={{
            borderRadius: 3,
          }}
        />
      ) : (
        <Text
          style={{
            color: theme.text.primary,
            fontFamily: theme.fontConfig.regular.fontFamily,
            fontSize: 16,
            padding: 0,
            margin: 0,
            marginBottom: 3,
          }}
        >
          {title}
        </Text>
      )
  );
};
