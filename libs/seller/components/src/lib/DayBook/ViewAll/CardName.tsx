import React, { useContext } from 'react';
import { View, Text } from 'react-native';
import { RFPercentage } from 'react-native-responsive-fontsize';
import EStyleSheet from 'react-native-extended-stylesheet';
import { ThemeContext } from '@zonofi/shared';

const CardName = (props) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const { title, color, subTitle } = props;
  return (
    <View
      style={[
        styles.summaryCardContainer,
        {
          backgroundColor: theme.table.card,
          borderColor: theme.table.highlight,
        },
      ]}
    >
      <Text style={[styles.summaryTitle, { color: theme.text.primary }]}>
        {title}
      </Text>
      <Text style={[styles.summarySubTitle, { color: theme.text.primary }]}>
        {subTitle}
      </Text>
      {/* <Text style={[styles.summaryAmount, { color: color }]}>
        {props.address}
      </Text> */}
    </View>
  );
};

const styles = EStyleSheet.create({
  summaryCardContainer: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-start',
    justifyContent: 'center',
    width: '15.78vw',
    height: '100%',
    minHeight: 60,
    borderRadius: 6,
    paddingLeft: 15,
    borderStyle: 'solid',
    borderWidth: 1,
    paddingVertical: 15,
    marginRight: 20,
  },
  summaryTitle: {
    fontFamily: 'Fira Sans',
    fontSize: RFPercentage(1.5),
  },
  summarySubTitle: {
    fontFamily: 'Fira Sans',
    fontSize: RFPercentage(0.8),
  },
  summaryAmount: {
    fontFamily: 'Fira Sans',
    fontSize: RFPercentage(1),
    paddingTop: 3,
  },
});
export default CardName;
