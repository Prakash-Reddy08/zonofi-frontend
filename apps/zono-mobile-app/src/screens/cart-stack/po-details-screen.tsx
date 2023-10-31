import {
  ErrorVariants,
  POLineData,
  PoFile,
  dispatch,
  getActivePoOrderFiles,
  getSelectedPrincipalAccount,
  showToast,
  useAppSelector,
  useDeletePoFileMutation,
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

export const PoDetailsScreen: React.FC<
  CartStackNavProps<'PoDetailsScreen'>
> = ({ route }) => {
  const bottomInsets = route?.params?.bottomInsets;
  const poDetails = useAppSelector(getActivePoOrderFiles);
  let foundPoDetail: PoFile;
  if (route?.params?.id) {
    foundPoDetail = poDetails.find((val) => val.id === route?.params?.id);
  }
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const [deletePo, poDeleteResponse] = useDeletePoFileMutation();
  const [deleteLines, setDeleteLines] = React.useState<POLineData[]>([]);
  const checkoutModalRef = React.useRef<BottomSheetModal>(null);

  const onDeletePress = (data: POLineData[]) => {
    setDeleteLines(data);
    checkoutModalRef.current.present();
  };

  const onDeletePo = () => {
    deletePo({
      workspaceId: selectedPrincipal.principalWorkspaceId,
      poFileLineIds: deleteLines?.map((x) => x.id),
      poFileId: foundPoDetail?.id,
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
      <ScrollView style={[globalStyles.mH12, globalStyles.mV12]}>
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
              data={foundPoDetail.lines}
              poFileId={foundPoDetail?.id}
              freshDeskTicketId={foundPoDetail?.freshdeskTicketId}
              onDeletePress={onDeletePress}
            />
          </View>
        )}
      </ScrollView>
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
