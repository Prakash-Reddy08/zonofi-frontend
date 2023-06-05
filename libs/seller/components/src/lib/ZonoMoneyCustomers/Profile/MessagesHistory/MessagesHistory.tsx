import React, { useContext, useEffect } from 'react';
import { View, Text } from 'react-native';
import { Colors } from '../../colors';
import {
  useAppSelector,
  getCustomerState,
  getWorkspaceId,
  useLazyGetMessageHistoryQuery,
  getInviteId,
} from '@zonofi/seller-rtk-store';
import EStyleSheet from 'react-native-extended-stylesheet';
import { NoMessagesView } from './NoMessagesView';
import moment from 'moment-timezone';
import { ThemeContext } from '@zonofi/shared';

const MessagesHistory = () => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const workspaceId = useAppSelector(getWorkspaceId);
  const customerState = useAppSelector(getCustomerState);
  const selectedId = useAppSelector(getInviteId) ?? customerState?.inviteId;
  const customer = customerState?.customers[selectedId];
  const data = customer?.messageHistory;
  const [fetchMessageHistory] = useLazyGetMessageHistoryQuery();

  useEffect(() => {
    if (customerState?.inviteId) {
      const payloadObj = {
        workspaceId: workspaceId,
        inviteId: customerState?.inviteId,
      };
      fetchMessageHistory(payloadObj);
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
        <Text
          style={[
            styles.title,
            {
              color: theme.text.primary,
              fontFamily: theme.fontConfig.regular.fontFamily,
            },
          ]}
        >
          Messages History
        </Text>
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
    height: '50%',
    width: '100%',
    display: 'flex',
    flexDirection: 'column',
    marginTop: '2%',
  },
  title: {
    fontSize: '16rem',
    lineHeight: '19rem',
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
