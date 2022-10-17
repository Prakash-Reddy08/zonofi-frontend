import React, { useState } from 'react';
import { View } from 'react-native';
import { Columns } from '../TransactionTableData';
import ReactTable from '../../../ReactTable';
import { useNavigation } from '@react-navigation/native';
import { SVGS } from '../../../Assets';
import { EmptyStateView } from '../../EmptyStateView';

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
          padding={15}
        />
      ) : (
        <>
          <View style={{ marginTop: '10%' }}>
            <EmptyStateView
              link={SVGS.WarningSymbol}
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
