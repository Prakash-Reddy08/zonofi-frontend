import { HomeStackNavProps } from '../../../navigation/stack-param-list';
import React from 'react';
import { Text, TouchableOpacity } from 'react-native';
import { ChequeBook } from '@zonofi/seller-home-stack';

export const ChequeBookScreen: React.FC<HomeStackNavProps<'OrdersScreen'>> = ({
  navigation,
}) => {
  return (
    <ChequeBook
      workspaceData={undefined}
      linkedWorkSpaceData={undefined}
      downloadChequeBookReports={undefined}
      pendingLedgerDownloadTasks={undefined}
      chequeItems={undefined}
      getChequeBookReports={undefined}
      searchChequeBookReports={undefined}
      navigation={navigation}
    />
  );
};
