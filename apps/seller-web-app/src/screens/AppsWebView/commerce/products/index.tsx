import React, { Suspense, useEffect } from 'react';
import { View } from 'react-native';
import { getCSVDocumentAsync, LoadingSpinner } from '@zonofi/shared';
import {
  getLinkedWorkspaces,
  getSelectedPrincipalAccount,
  getToken,
  getWorkspace,
  UploadTypes,
  useAppSelector,
  useUploadCSVFileMutation,
} from '@zonofi/seller-rtk-store';
import { useRoute } from '@react-navigation/native';
import {
  UploadSalesFloatingNav,
  AlertMessage,
  AppliedSmartFilterView,
} from '@zonofi/seller-components';

const CommerceProducts: React.FC = () => {
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const workspaceData = useAppSelector(getWorkspace);
  const token = useAppSelector(getToken);
  const linkedWorkspace = useAppSelector(getLinkedWorkspaces)?.find(
    (x) => x.id === selectedPrincipal?.id
  );
  const route = useRoute();
  const [uploadProducts, uploadResponse] = useUploadCSVFileMutation();

  const onSuccess = () => {
    AlertMessage('Product Upload', 'Upload Started', true);
  };

  const CommerceWebApp = React.lazy(
    async () => await import('commerce-web-app/Module')
  );

  const pickDocuments = async () => {
    const result = await getCSVDocumentAsync({
      type: 'text/csv',
      mapper: [],
    });
    return result;
  };

  const handleProductsUpload = async () => {
    const fileUploadResult = await pickDocuments();
    //@ts-ignore
    if (fileUploadResult.type !== 'fail') {
      //@ts-ignore
      fileUploadResult.output.forEach(async (file) => {
        await uploadProducts({
          workspaceId: workspaceData.id,
          records: file.data,
          fileName: file.name,
          uploadType: UploadTypes.products,
        });
      });
    } else {
      AlertMessage('Product Upload Issue', 'Please upload csv file only');
    }
  };

  useEffect(() => {
    if (uploadResponse.isSuccess) {
      onSuccess();
    }
  }, [uploadResponse]);

  return (
    <View style={{ flex: 1, backgroundColor: '#21222B' }}>
      <AppliedSmartFilterView />
      <Suspense
        fallback={
          <View style={{ height: '100vh' }}>
            <LoadingSpinner size={'large'} />
          </View>
        }
      >
        <View style={{ flex: 1 }}>
          <CommerceWebApp
            token={token}
            clientWorkspaceId={linkedWorkspace?.clientWorkspaceId}
            //@ts-ignore
            transactionType={route?.params?.salesPage ? 'S' : 'P'}
            inviteId={selectedPrincipal?.inviteId}
            principalId={selectedPrincipal?.id}
            principalWorkspaceId={
              //@ts-ignore
              route?.params?.salesPage
                ? workspaceData?.id
                : linkedWorkspace?.principalWorkspaceId
            }
          />
          {
            //@ts-ignore
            route?.params?.salesPage && (
              <UploadSalesFloatingNav
                handleProductsUpload={handleProductsUpload}
              />
            )
          }
        </View>
      </Suspense>
    </View>
  );
};

export default CommerceProducts;
