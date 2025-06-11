/* eslint-disable-next-line */
import { View, Text, StyleSheet } from 'react-native';
import React, { useContext } from 'react';
import { ThemeContext } from '@zonofi/shared';
import { Divider } from 'react-native-paper';
export interface SchemeDetailsSectionProps {
  heading: string;
  divider?: boolean;
  value: JSX.Element | JSX.Element[];
}

export const SchemeDetailsSection: React.FC<SchemeDetailsSectionProps> = ({
  heading,
  divider,
  value,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  return (
    <View>
      <View>
        <Text
          style={[
            styles.heading,
            {
              fontFamily: theme.fontConfig.bold.fontFamily,
              color: theme.text.primary,
            },
          ]}
        >
          {heading}
        </Text>
      </View>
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
import EStyleSheet from 'react-native-extended-stylesheet';

const styles = EStyleSheet.create({
  heading: {
    fontSize: 16,
    paddingLeft: 10,
  },
});

export default SchemeDetailsSection;
