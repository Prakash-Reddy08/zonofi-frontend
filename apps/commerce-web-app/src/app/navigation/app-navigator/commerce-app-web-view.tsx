import { StyleSheet, Text, View } from 'react-native';
import React, { Suspense } from 'react';
import { LoadingSpinner } from '@zonofi/shared';
import { OrderCartModal } from '@zonofi/commerce-order-stack';
import {
  addToken,
  dispatch,
  getLinkedWorkspaces,
  getSelectedPrincipalAccount,
  getToken,
  getWorkspace,
  updatePrincipalWorkspaceDetails,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { useRoute } from '@react-navigation/native';
import { fonts } from '../../../fonts';
export const CommerceAppsWebView = ({children}) => {
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const workspaceData = useAppSelector(getWorkspace);
  const token = useAppSelector(getToken);
  const linkedWorkspace = useAppSelector(getLinkedWorkspaces)?.find(
    (x) => x.id === selectedPrincipal?.id
  );
  const route = useRoute();
  const clientWorkspaceId = linkedWorkspace?.clientWorkspaceId
  //@ts-ignore
  const transactionType = route?.params?.salesPage ? 'S' : 'P'
  const inviteId = selectedPrincipal?.inviteId
  const principalId = selectedPrincipal?.id
  const principalWorkspaceId =
    //@ts-ignore
    route?.params?.salesPage
      ? workspaceData?.id
      : linkedWorkspace?.principalWorkspaceId
      
      React.useEffect(() => {
        if (token) {
          dispatch(addToken(token));
        }
      }, [token]);
    
      React.useEffect(() => {
        if (principalWorkspaceId) {
          dispatch(
            updatePrincipalWorkspaceDetails({
              sellerId: principalWorkspaceId,
              customerId: clientWorkspaceId,
              type: transactionType,
              inviteId: inviteId,
              id: principalId,
            })
          );
        }
      }, [principalWorkspaceId, route.name]);
 console.log('children', children)     
  return (
    <View style={{ flex: 1 }}>
      <View style={{ flexDirection: 'row', flex: 1 }}>
        <View style={{ flex: 1 }}>
          <View style={{ flex: 1, flexDirection: 'row' }}>
            <View
              style={{
                flex: 1,
                backgroundColor: '#21222b',
              }}
            >
              <Suspense
                fallback={
                  <View style={{ height: '100vh' }}>
                    <LoadingSpinner size={'large'} />
                  </View>
                }
              >
                <View
                  style={{ flex: 1, backgroundColor: '#000000', height: 600 }}
                >
                    <style type="text/css">{fonts}</style>
                  <OrderCartModal />
                  {children}
                </View>
              </Suspense>
            </View>
          </View>
        </View>
      </View>
    </View>
  );
};

export default CommerceAppsWebView;
