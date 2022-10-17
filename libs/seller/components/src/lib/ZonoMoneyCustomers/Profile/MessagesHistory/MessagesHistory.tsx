import React from 'react';
import { View, Text } from 'react-native';
import { Colors } from '../../colors';
//todo
import EStyleSheet from 'react-native-extended-stylesheet';
import { NoMessagesView } from './NoMessagesView';

const MessagesHistory = ({}) => {
  const data = false;
  const displayDetails = (title, value, color = '#FFFFFF') => {
    return (
      <View style={styles.dataContainer}>
        <Text style={styles.titleStyle}>{title}</Text>
        <Text style={[styles.valueStyle, { color: color }]}>{value}</Text>
      </View>
    );
  };
  return (
    <View style={styles.companyDetails}>
      <View style={styles.cardTitle}>
        <Text style={styles.title}>Messages History</Text>
        <View style={styles.highLight} />
      </View>
      {!data ? (
        <NoMessagesView />
      ) : (
        <View style={styles.detailsContainer}>
          <View style={styles.section}>
            {displayDetails('Last Message Date & Time', '24th Jun at 10:30am')}
            {displayDetails('Total Messages Sent', '50 Messages')}
          </View>
          <View style={styles.section}>
            {displayDetails('No Of Successfull Messages', '45 Messages')}
            {displayDetails('No Of Bound Messages', '5 Messages', '#EB7554')}
          </View>
        </View>
      )}
    </View>
  );
};

const styles = EStyleSheet.create({
  companyDetails: {
    height: '45%',
    width: '100%',
    display: 'flex',
    flexDirection: 'column',
  },
  title: {
    fontSize: '16rem',
    lineHeight: '19rem',
    color: Colors.zonoWhite,
    fontFamily: 'Fira Sans',
    fontWeight: 'bold',
  },
  detailsContainer: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    width: '80%',
    paddingTop: '10rem',
    paddingBottom: '10rem',
  },
  section: {
    display: 'flex',
    flexDirection: 'row',
    width: '80%',
  },
  dataContainer: {
    display: 'flex',
    flexDirection: 'column',
    width: '100%',
    marginBottom: '30rem',
  },
  titleStyle: {
    fontSize: '12rem',
    color: '#909195',
    fontFamily: 'Fira Sans',
    marginBottom: '3rem',
  },
  valueStyle: {
    fontSize: '14rem',
    fontFamily: 'Fira Sans',
  },
  highLight: {
    height: 2,
    backgroundColor: '#00C17F',
    width: '125rem',
  },
  cardTitle: {
    display: 'flex',
    flexDirection: 'column',
  },
});

export default MessagesHistory;
