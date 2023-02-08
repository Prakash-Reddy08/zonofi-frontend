import React, { Suspense, useContext, useState } from 'react';
import {
  authenticationTokenOperations,
  dispatch,
  getAppliedFilters,
  getSelectedPrincipal,
  linkedWorkspacesOperations,
  productsOperations,
  useAppSelector,
  userOperations,
  workspacesOperations,
} from '@zonofi/seller-store';
import { View } from 'react-native';
import { connect } from 'react-redux';
import {
  LoadingSpinner,
  SharedDataContext,
  SharedDataProvider,
} from '@zonofi/shared';
import {
  UploadSalesFloatingNav,
  AlertMessage,
} from '@zonofi/seller-components';
import { DocumentPickerWeb as DocumentPicker } from '@zonofi/seller-helpers';

interface ProductsScreenProps {
  workspaceData: any;
  token: string;
  route: any;
}

const CommerceProducts: React.FC<ProductsScreenProps> = ({
  workspaceData,
  token,
  route,
}) => {
  const selectedPrincipal = useAppSelector(getSelectedPrincipal);
  const linkedWorkspace =
    //@ts-ignore
    linkedWorkspacesOperations.getLinkedWorkspaceById(selectedPrincipal?.id);

  const { sharedContext, setSharedContext } = useContext(SharedDataContext);
  const uploadProducts = productsOperations.uploadProductsCSV;
  const onSuccess = () => {
    AlertMessage('Product Upload', 'Upload Started', true);
  };
  const CommerceWebApp = React.lazy(
    async () => await import('commerce-web-app/Module')
  );

  const pickDocuments = async () => {
    const result = await DocumentPicker.getCSVDocumentAsync({
      type: 'text/csv',
      mapper: [],
    });
    return result;
  };

  const handleProductsUpload = async () => {
    const fileUploadResult = await pickDocuments();
    if (fileUploadResult.type !== 'fail') {
      await uploadProducts({
        files: fileUploadResult.output,
        onSuccess: onSuccess,
      });
    } else {
      AlertMessage('Product Upload Issue', 'Please upload csv file only');
    }
  };
  return (
    <View style={{ flex: 1, backgroundColor: '#21222B' }}>
      <Suspense
        fallback={
          <View style={{ height: '100vh' }}>
            <LoadingSpinner size={'large'} />
          </View>
        }
      >
        <View style={{ flex: 1, backgroundColor: '#21222B' }}>
          <CommerceWebApp
            token={token}
            sharedContext={sharedContext}
            clientWorkspaceId={linkedWorkspace?.clientWorkspaceId}
            transactionType={route?.params?.salesPage ? 'S' : 'P'}
            inviteId={selectedPrincipal.inviteId}
            principalId={selectedPrincipal.id}
            principalWorkspaceId={
              route?.params?.salesPage
                ? workspaceData?.id
                : linkedWorkspace?.principalWorkspaceId
            }
            route={'/products'}
          />
          {route?.params?.salesPage && (
            <UploadSalesFloatingNav
              handleProductsUpload={handleProductsUpload}
            />
          )}
        </View>
      </Suspense>
    </View>
  );
};

const mapStateToProps = () => {
  const user = userOperations.getUser();
  const workspaceData = workspacesOperations.getWorkspaceById(
    user?.workspaceId
  );
  const token = authenticationTokenOperations.getAllTokens().token;

  return {
    workspaceData,
    token,
  };
};
export default connect(mapStateToProps, null)(CommerceProducts);
