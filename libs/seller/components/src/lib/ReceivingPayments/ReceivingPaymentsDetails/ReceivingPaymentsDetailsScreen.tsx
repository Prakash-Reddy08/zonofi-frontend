import moment from 'moment-timezone';
import React, { useEffect, useState } from 'react';
import { View, ActivityIndicator } from 'react-native';
import EStyleSheet from 'react-native-extended-stylesheet';
import { connect, ConnectedProps } from 'react-redux';
import {
  useAppSelector,
  getReceivePaymentsState,
  dispatch,
  receivePaymentsOperations,
  updateSelectedTeamMemberForReceivePayments,
} from '@zonofi/seller-store';
import { Colors } from '../colors';
import ReceivingPaymentsDetailsHeader from './ReceivingPaymentsDetailsHeader';
import _ from 'lodash';
import { RFPercentage } from 'react-native-responsive-fontsize';
import ReceivingPaymentsDetailsSummary from './ReceivingPaymentsDetailsSummary';
import ReceivingPaymentsDetailsTable from './ReceivingPaymentsDetailsTable';
import { useRoute, useNavigation } from '@react-navigation/native';
import { EmptyStateView } from '../../ZonoMoneyCustomers/EmptyStateView';
import { SVGS } from '../../Assets';
import { useLazyGetRecievedPaymentDetailsQuery } from '@zonofi/seller-rtk-store';
// interface Props extends PropsFromRedux {}

const ReceivingPaymentsDetailsScreen: React.FC = (
  {
    // getReceivedPaymentsDetails,
  }
) => {
  const [getReceivedPaymentsDetails] = useLazyGetRecievedPaymentDetailsQuery();
  const route = useRoute();
  const navigation = useNavigation();
  const paymentReceivedId = route.params['receivedId'];
  const [isLoading, setIsLoading] = useState(false);
  const data = useAppSelector(getReceivePaymentsState)?.receivedPaymentsDetails;
  const userData = useAppSelector(getReceivePaymentsState)
    .receivePaymentsDetails?.selectedTeamMemberForReceivePayments;

  useEffect(() => {
    async function getData() {
      try {
        setIsLoading(true);
        const payloadObj = {
          paymentReceivedId: route.params['receivedId'],
        };
        const response = await getReceivedPaymentsDetails(payloadObj).unwrap();
        updateSelectedTeamMember(response);
        setIsLoading(false);
      } catch (error) {
        console.error(error);
      }
    }
    if (paymentReceivedId) {
      getData();
    }
  }, [paymentReceivedId]);

  const navigateToRecordReceivePayments = () => {
    updateSelectedTeamMember(data?.summary);
    //@ts-ignore
    navigation.navigate('payments', {
      screen: 'recordReceivingPayments',
      params: {
        receivedId: route.params['receivedId'],
      },
    });
  };

  const updateSelectedTeamMember = (summary) => {
    dispatch(
      updateSelectedTeamMemberForReceivePayments({
        teamMemberId: summary?.collectionAgentTeamMemberId,
        teamMemberName: summary?.collectionAgentTeamMemberName,
        selectedReceiveDate: moment(summary?.receivedDate).format('YYYY-MM-DD'),
        cashierId: summary?.cashierTeamMemberId,
        cashierName: summary?.cashierTeamMemberName,
      })
    );
  };

  return (
    <>
      <View style={styles.header}>
        <ReceivingPaymentsDetailsHeader
          title={userData?.teamMemberName}
          onEdit={navigateToRecordReceivePayments}
        />
      </View>
      <View style={styles.summaryDetails}>
        <ReceivingPaymentsDetailsSummary
          summaryData={data?.summary}
          receivedDate={userData?.selectedReceiveDate}
          cashierName={userData?.cashierName}
        />
      </View>
      <View style={styles.tableHeaderStyle}>
        {isLoading ? (
          <ActivityIndicator
            color={Colors.zonoDarkGrey}
            size={'large'}
            style={{
              height: '9.25vh',
              flex: 1,
              justifyContent: 'center',
              alignItems: 'center',
            }}
          />
        ) : !_.isNull(data) && !_.isEmpty(data?.payments) ? (
          <ReceivingPaymentsDetailsTable data={data?.payments ?? []} />
        ) : (
          <View style={styles.emptyState}>
            <EmptyStateView
              link={SVGS.WarningSymbol}
              title={'At this moment, there is no data.'}
            />
          </View>
        )}
      </View>
    </>
  );
};

const styles = EStyleSheet.create({
  header: {
    backgroundColor: Colors.zonoPrimaryDark,
  },
  summaryDetails: {
    height: '16%',
    width: '100%',
    padding: '14px',
  },
  summaryInputContainer: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
    paddingLeft: '14px',
    paddingRight: '14px',
    height: '6%',
    minHeight: 60,
    marginBottom: 14,
  },
  inputContainerStyle: {
    borderColor: '#34353e',
    borderWidth: 1,
    height: '100%',
    borderRadius: '6rem',
    width: '19.5%',
    padding: 8,
  },
  editableView: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
  },
  inputTitle: {
    fontSize: '12rem',
    color: '#9295A5',
    lineHeight: '25rem',
    fontFamily: 'Fira Sans',
  },
  inputValueStyle: {
    fontSize: '14rem',
    color: '#FFFFFF',
    lineHeight: '17rem',
    fontFamily: 'Fira Sans',
  },
  inputRightValueStyle: {
    fontSize: '14rem',
    color: '#E85B49',
    lineHeight: '17rem',
    fontFamily: 'Fira Sans',
    width: '30%',
    textAlign: 'right',
  },
  tableHeaderStyle: {
    width: '100%',
    height: '78%',
  },
  details: {
    backgroundColor: Colors.zonoBlackishShade,
    zIndex: 1,
  },
  table: {
    backgroundColor: Colors.zonoBlackishShade,
    height: '88%',
  },
  tableView: {
    backgroundColor: Colors.zonoBlackishShade,
    height: '88%',
  },
  modalBackground: {
    width: '100%',
    height: '100%',
    backgroundColor: '#24252ee3',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalRecordConfirmation: {
    width: '40%',
    height: '40%',
    borderRadius: 12,
    backgroundColor: '#21222B',
  },
  closeIconView: { width: '33%', alignItems: 'flex-end' },
  recordModalTitle: {
    flexDirection: 'column',
    alignItems: 'center',
    marginTop: '25rem',
  },
  recordModalButton: {
    flexDirection: 'column',
    alignItems: 'center',
    marginTop: '25rem',
    height: '35%',
  },
  modalTitleText: {
    fontSize: RFPercentage(1.5),
    fontFamily: 'Fira Sans',
    color: '#FFFFFF',
    textTransform: 'capitalize',
    opacity: 1,
  },
  modalTitleTextSecondary: {
    marginTop: '3%',
    fontSize: RFPercentage(1.5),
    fontFamily: 'Fira Sans',
    color: '#FFFFFF',
    textTransform: 'capitalize',
    opacity: 1,
  },
  recordPaymentHeader: { width: '67%', alignItems: 'flex-end' },
  buttonText: {
    fontSize: RFPercentage(1.3),
    fontFamily: 'Fira Sans',
    fontWeight: 'bold',
    letterSpacing: 0,
    color: '#FFFFFF',
    textTransform: 'capitalize',
    opacity: 1,
    marginLeft: '2%',
    alignSelf: 'center',
    width: '100%',
    textAlign: 'center',
  },
  modalButton: {
    width: '100%',
    borderRadius: 6,
    justifyContent: 'center',
    height: '100%',
    alignItems: 'center',
    marginBottom: '3%',
  },
  buttonWidthHeight: { width: '50%', height: '45%' },
  marginBottomTwo: {
    marginBottom: '2%',
  },
  emptyState: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    height: '100%',
    width: '100%',
  },
});

const mapDispatchToProps = {
  // getReceivedPaymentsDetails:
  //   receivePaymentsOperations.getReceivedPaymentsDetails,
};
const ReduxConnector = connect(null, mapDispatchToProps);

type PropsFromRedux = ConnectedProps<typeof ReduxConnector>;

export default ReduxConnector(ReceivingPaymentsDetailsScreen);
