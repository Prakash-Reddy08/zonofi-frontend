import React, { useEffect } from 'react';
import { View, Text } from 'react-native';
import { Colors } from '../../colors';
//todo
import {
  dispatch,
  useAppSelector,
  getCustomerState,
  getMessageHistory,
  userOperations,
} from '@zonofi/seller-store';
import EStyleSheet from 'react-native-extended-stylesheet';
import { NoMessagesView } from './NoMessagesView';
import { connect } from 'react-redux';
import moment from 'moment-timezone';

const MessagesHistory = ({ workspaceId }) => {
  const customerState = useAppSelector(getCustomerState);
  const customer = customerState?.data[customerState?.inviteId];
  const data = customer?.messageHistory;

  useEffect(() => {
    if (customerState?.inviteId) {
      const payloadObj = {
        workspaceId: workspaceId,
        inviteId: customerState?.inviteId,
      };
      dispatch(getMessageHistory(payloadObj));
    }
  }, [customerState?.inviteId]);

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
            {displayDetails(
              'Last Message Date & Time',
              moment(data?.lastSuccessMessageTime).format(
                'Do MMM, YYYY, hh:mm A'
              ) ?? '-'
            )}
            {displayDetails(
              'Total Messages Sent',
              `${data?.sentMessageCount ?? 0} Messages`
            )}
          </View>
          <View style={styles.section}>
            {displayDetails(
              'No Of Successfull Messages',
              `${data?.deleveredMessageCount ?? 0} Messages`
            )}
            {displayDetails(
              'No Of Bound Messages',
              `${data?.failedMessageCount ?? 0} Messages`,
              '#EB7554'
            )}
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

const mapStateToProps = () => {
  const user = userOperations.getUser();
  const workspaceId = user?.workspaceId ?? '';
  return {
    //getCustomers: customerOperations.getCustomerState(state),
    workspaceId,
  };
};
export default connect(mapStateToProps, null)(MessagesHistory);
