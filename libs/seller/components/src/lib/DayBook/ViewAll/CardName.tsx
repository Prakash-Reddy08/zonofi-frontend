import React from 'react';
import { View, Text } from 'react-native';
import { RFPercentage } from 'react-native-responsive-fontsize';
import { Colors } from '../colors';
import EStyleSheet from 'react-native-extended-stylesheet';
import { currencyFormat } from '@zonofi/seller-helpers';

const CardName = (props) => {
  const { title, color = Colors.zonoNeonGreen, subTitle } = props;
  return (
    <View style={styles.summaryCardContainer}>
      <Text style={styles.summaryTitle}>{title}</Text>
      <Text style={styles.summarySubTitle}>{subTitle}</Text>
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
    backgroundColor: Colors.zonoPrimaryDark,
    borderColor: Colors.zonoMidnightGrety,
    borderRadius: 6,
    paddingLeft: 15,
    borderStyle: 'solid',
    borderWidth: 1,
    paddingVertical: 15,
    marginRight: 20,
  },
  summaryTitle: {
    color: Colors.zonoWhite,
    fontFamily: 'Fira Sans',
    fontSize: RFPercentage(1.5),
  },
  summarySubTitle: {
    color: Colors.zonoWhite,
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
