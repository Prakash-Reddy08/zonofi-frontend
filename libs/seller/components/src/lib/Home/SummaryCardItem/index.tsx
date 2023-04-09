import { ThemeContext } from '@zonofi/shared';
import React, { useContext } from 'react';
import { View, Text } from 'react-native';
import EStyleSheet from 'react-native-extended-stylesheet';

interface SummaryCardItemProps {
  heading: string;
  amount: string;
  icon: JSX.Element;
  color: string;
  backgroundColor: string;
}

const SummaryCardItem: React.FC<SummaryCardItemProps> = ({
  heading,
  amount,
  icon,
  color,
  backgroundColor,
}) => {
  const currentTheme = useContext(ThemeContext);

  const { theme } = currentTheme;
  return (
    <View style={[styles.container, { backgroundColor: backgroundColor }]}>
      <View style={[styles.icon, { backgroundColor: color }]}>{icon}</View>
      <Text
        style={[
          styles.heading,
          {
            //   color: theme.text.primary
            color: '#1D1D22',
          },
        ]}
      >
        {heading}
      </Text>
      <Text
        style={[
          styles.amount,
          {
            //   color: theme.text.primary
            color: '#1D1D22',
          },
        ]}
      >
        {amount}
      </Text>
    </View>
  );
};

const styles = EStyleSheet.create({
  container: {
    width: '100%',
    height: '100%',
    borderRadius: 10,
    justifyContent: 'center',
    paddingLeft: 15,
    paddingBottom: 15,
    paddingRight: 10,
    paddingTop: 10,
  },
  icon: {
    width: 44,
    height: 44,
    alignSelf: 'flex-end',
    marginBottom: 10,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  heading: {
    fontSize: 12,
  },
  amount: {
    fontSize: 24,
  },
});

export default SummaryCardItem;
