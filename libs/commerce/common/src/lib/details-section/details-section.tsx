/* eslint-disable-next-line */
import { View, Text, StyleSheet } from 'react-native';
import React, { useContext } from 'react';
import { ThemeContext } from '@zonofi/shared';
import { Divider } from 'react-native-paper';
import EStyleSheet from 'react-native-extended-stylesheet';

export interface DetailsSectionProps {
  heading: string | JSX.Element;
  divider?: boolean;
  value?: JSX.Element | JSX.Element[];
  style?: object;
}

export const DetailsSection: React.FC<DetailsSectionProps> = ({
  heading,
  divider,
  value,
  style,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  return (
    <View style={[{ marginBottom: 8, padding: '16px', paddingBottom: '12px' }, style]}>
      {typeof heading === 'string' ? (
        <Text
          style={[
            styles.heading,
            {
              fontFamily: theme.fontConfig.semiBold.fontFamily,
              color: '#000',
              paddingBottom: '8px'
            },
          ]}
        >
          {heading}
        </Text>
      ) : (
        heading
      )}

      {value}
      {divider && (
        <Divider
          style={{
            // backgroundColor: theme.highlight.divider.primary,
            backgroundColor: '#DFE0E0',
            height: 1,
            marginVertical: 16,
          }}
        />
      )}
    </View>
  );
};

const styles = EStyleSheet.create({
  heading: {
    fontSize: 14,
    paddingLeft: 0,
  },
});

export default DetailsSection;
