import React, { useState } from 'react';
import { View } from 'react-native';
import { Columns } from '../TransactionTableData';
import ReactTable from 'Common/Components/ReactTable';
import { useNavigation } from '@react-navigation/native';
import WarningIcon from '../../../../Assets/warningSymbol.svg';
import { EmptyStateView } from 'Features/ZonoMoneyCustomers/common/EmptyStateView';

const TransactionsScreen = (props) => {
  const { inviteId, paymentDetails } = props;
  const [isLoading, setIsLoading] = useState(false);
  const navigation = useNavigation();

  const navigateDetailPage = (id) => {
    navigation.reset({
       //@ts-ignore
      routes: [{ name: 'payments' }],
    });
    //@ts-ignore
    navigation.navigate('payments', {
      screen: 'details',
      params: {
        id: id,
        inviteId: inviteId,
      },
    });
  };

  return (
    <div>
      {paymentDetails?.length > 0 ? (
        <ReactTable
          columns={Columns}
          data={paymentDetails ?? []}
          isCustomer={true}
          navigation={navigateDetailPage}
        />
      ) : (
        <>
          <View style={{ marginTop: '10%' }}>
            <EmptyStateView
              link={WarningIcon}
              title={
                'At the moment, there are no transactions for the customer.'
              }
            />
          </View>
        </>
      )}
    </div>
  );
};

export default TransactionsScreen;
