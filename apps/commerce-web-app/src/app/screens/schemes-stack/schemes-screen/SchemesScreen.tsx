import React, { useEffect, useState } from 'react';
import { SchemesList } from '@zonofi/commerce-schemes-stack';
import moment from 'moment';
import { LinearGradientCard, LoadingSpinner, Strings } from '@zonofi/shared';
import { View } from 'react-native';
import { Header } from '@zonofi/commerce-design-system';
import {
  addToken,
  dispatch,
  getToken,
  updatePrincipalWorkspaceDetails,
  useAppSelector,
  useLazyGetAllSchemesQuery,
  useLazyGetUserQuery,
} from '@zonofi/seller-rtk-store';
import { useNavigate, useSearchParams } from 'react-router-dom';

enum ApiConstance {
  INITIAL = 'INITIAL',
  Loading = 'LOADING',
  SUCCESS = 'SUCCESS',
}

export const SchemesScreen: React.FC = () => {
  const [searchParams] = useSearchParams();
  const token = searchParams.get('token');
  const customerWorkspaceId = searchParams.get('cwid');
  const inviteId = searchParams.get('cid');
  const principalId = searchParams.get('pid');
  const sellerWorkspaceId = searchParams.get('swid');
  const tokenValue = useAppSelector(getToken);
  const [fetchUser] = useLazyGetUserQuery();

  const [dateSelectionRange, setDateSelectionRange] = useState({
    startDate: new Date(moment().startOf('month').format('YYYY-MM-DD')),
    endDate: new Date(moment().endOf('month').format('YYYY-MM-DD')),
  });

  const [isDateRange, setIsDateRange] = useState(false);
  const [apiStatus] = useState(ApiConstance.SUCCESS);
  const [fetch, response] = useLazyGetAllSchemesQuery();


  React.useEffect(() => {
    if (sellerWorkspaceId && customerWorkspaceId)
      dispatch(
        updatePrincipalWorkspaceDetails({
          sellerId: sellerWorkspaceId,
          customerId: customerWorkspaceId,
          inviteId: inviteId,
          id: principalId,
        })
      );
  }, [sellerWorkspaceId, customerWorkspaceId]);

  const sendMessageToMainApp = (data: string | object) => {
    window.parent.postMessage(data, '*');
  };

  useEffect(() => {
    sendMessageToMainApp({ schemesList: true });
  }, []);

  React.useEffect(() => {
    if (token) {
      dispatch(addToken(token));
    }
  }, [token]);

  React.useEffect(() => {
    if (tokenValue) {
      fetchUser();
      fetch({ principalWorkspaceId: sellerWorkspaceId });
    }
  }, [tokenValue]);

  return (
    <LinearGradientCard cardStyle={{ flex: 1 }}>
      {apiStatus === ApiConstance.Loading ? (
        <View style={{ flex: 1, height: '100vh' }}>
          <LoadingSpinner size={'large'} />
        </View>
      ) : (
        <>
          <Header
            title={Strings.SCHEMES_VIEW}
            dateSelectionRange={dateSelectionRange}
            setDateSelectionRange={setDateSelectionRange}
            isDateRange={isDateRange}
            setIsDateRange={setIsDateRange}
            allowFilter={false}
            allowSearch={false}
          />
          <SchemesList schemes={response?.data?.promotions} isFetching={response?.isFetching} workspaceId={sellerWorkspaceId} />
        </>
      )}
    </LinearGradientCard>
  );
};
