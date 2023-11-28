import {
  ErrorVariants,
  POLines,
  PoFile,
  dispatch,
  getActivePoOrderFiles,
  getCurrentPOFile,
  getSelectedPrincipalAccount,
  showToast,
  store,
  updateCurrentPoFile,
  useAppSelector,
  useDeletePoFileMutation,
  useGetTrackPODetailsMutation,
} from '@zonofi/seller-rtk-store';
import {
  CheckoutModal,
  PoDetailsPrimaryInfo,
  PoProductsList,
  Toast,
  colors,
  globalStyles,
} from '@zonofi/zono-app';
import React, { useEffect } from 'react';
import { ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { CartStackNavProps } from '../../navigation';
import _ from 'lodash';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { ActivityIndicator } from 'react-native-paper';

export const PoDetailsScreen: React.FC<
  CartStackNavProps<'PoDetailsScreen'>
> = ({ route }) => {
  const bottomInsets = route?.params?.bottomInsets;
  const poFileId = route?.params?.id;

  const allPoFiles = getActivePoOrderFiles(store.getState());

  let foundPoDetail: PoFile;
  if (poFileId) {
    foundPoDetail = allPoFiles.find((val) => val.id === poFileId);
  }

  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const poFile = useAppSelector(getCurrentPOFile);
  const [fetch, response] = useGetTrackPODetailsMutation();
  const [deletePo, poDeleteResponse] = useDeletePoFileMutation();
  const [deleteLines, setDeleteLines] = React.useState<POLines[]>([]);
  const checkoutModalRef = React.useRef<BottomSheetModal>(null);

  useEffect(() => {
    fetch({
      workspaceId: selectedPrincipal?.principalWorkspaceId,
      body: { pofileId: poFileId, includeInCartItemsOnly: true },
    });
  }, [poFileId]);

  useEffect(() => {
    if (
      response?.isSuccess &&
      response?.data &&
      poFile?.pofileId !== poFileId
    ) {
      dispatch(updateCurrentPoFile(response?.data));
    }
  }, [response]);

  const onDeletePress = (data: POLines[]) => {
    setDeleteLines(data);
    checkoutModalRef.current.present();
  };

  const onDeletePo = () => {
    deletePo({
      workspaceId: selectedPrincipal.principalWorkspaceId,
      poFileLineIds: deleteLines?.map((x) => x.POLineId),
      poFileId: poFileId,
      customerId: selectedPrincipal?.inviteId,
    });
  };

  useEffect(() => {
    if (poDeleteResponse?.isSuccess) {
      checkoutModalRef.current.close();
    } else if (poDeleteResponse?.isError) {
      checkoutModalRef.current.close();
      dispatch(
        showToast({
          canDisplay: true,
          message: 'Error deleting po lines',
          responseStatus: '',
          type: ErrorVariants.DANGER,
        })
      );
    }
  }, [poDeleteResponse]);

  return (
    <SafeAreaView
      style={[
        globalStyles.flex1,
        {
          backgroundColor: colors['lightTheme'].tertiary,
          marginBottom: bottomInsets,
        },
      ]}
    >
      {response?.isLoading ? (
        <ActivityIndicator
          size={'large'}
          color={colors['lightTheme'].crayolaBlue}
        />
      ) : (
        <ScrollView nestedScrollEnabled style={[globalStyles.mH12]}>
          {!_.isNil(foundPoDetail) && (
            <View
              style={[
                globalStyles.flex1,
                globalStyles.borderRd8,
                { backgroundColor: colors['lightTheme'].secondary },
              ]}
            >
              <View style={[globalStyles.mV16]}>
                <PoDetailsPrimaryInfo item={foundPoDetail} />
              </View>
              <PoProductsList
                data={poFile?.lines}
                poFileId={foundPoDetail?.id}
                freshDeskTicketId={foundPoDetail?.freshdeskTicketId}
                onDeletePress={onDeletePress}
                importSource={foundPoDetail?.importSource}
              />
            </View>
          )}
        </ScrollView>
      )}
      <CheckoutModal
        ref={checkoutModalRef}
        cartData={[]}
        variant={'delete'}
        cancelButtonOnPress={() => checkoutModalRef.current.close()}
        primaryButtonOnPress={onDeletePo}
        isLoading={poDeleteResponse?.isLoading}
        deleteLinesCount={deleteLines?.length}
      />
      <Toast />
    </SafeAreaView>
  );
};
