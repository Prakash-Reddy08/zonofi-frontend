import { forwardRef, Ref, useMemo } from 'react';
import { BottomSheetModalWrapper, DownloadView } from '../../common';
import {
  BottomSheetView,
  useBottomSheetDynamicSnapPoints,
} from '@gorhom/bottom-sheet';
import { BottomSheetModalMethods } from '@gorhom/bottom-sheet/lib/typescript/types';
import { Strings } from '../../constants';
import { globalStyles } from '../../styles';
import {
  getSelectedPrincipalAccount,
  getWorkspaceId,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { DownloadFileUrlData } from '../../hooks';
import { isIos } from '@zonofi/common';

interface OrderDownloadModalProps {
  orderId: string;
  refOrderNumber: string;
  customerId?: string;
  poFileId: string;
}

export const OrderDownloadModal = forwardRef(
  (props: OrderDownloadModalProps, ref: Ref<BottomSheetModalMethods>) => {
    const { orderId, refOrderNumber, customerId, poFileId } = props;
    const snapPoints = useMemo(() => ['CONTENT_HEIGHT'], []);
    const {
      animatedHandleHeight,
      animatedSnapPoints,
      animatedContentHeight,
      handleContentLayout,
    } = useBottomSheetDynamicSnapPoints(snapPoints);

    const onClose = () => {
      ref?.current?.close();
    };

    const workspaceId = useAppSelector(getWorkspaceId);
    const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
    const sellerWorkspaceId =
      selectedPrincipal?.principalWorkspaceId || workspaceId;

    const generateDownloadPayload = (id: string, fileName: string) =>
      ({
        url: `order/download/${sellerWorkspaceId}?orderId=${id}&downloadContentType=PDF&customerId=${
          customerId || selectedPrincipal?.inviteId || ''
        }&type=receipt&poFileId=${poFileId}`,
        filename: fileName,
        method: 'GET',
      } as DownloadFileUrlData);

    const data = [
      { id: orderId, itemName: refOrderNumber, downloadFormat: 'pdf' },
    ];

    return (
      <BottomSheetModalWrapper
        ref={ref}
        index={0}
        snapPoints={animatedSnapPoints}
        handleHeight={animatedHandleHeight}
        contentHeight={animatedContentHeight}
        handleIndicatorStyle={{ height: 0 }}
        enablePanDownToClose={true}
        onBackdropPress={onClose}
      >
        <BottomSheetView
          onLayout={handleContentLayout}
          style={[
            globalStyles.flex1,
            isIos() ? globalStyles.pB20 : globalStyles.pB10,
          ]}
        >
          <DownloadView
            title={Strings.SAVE_X.replace('X', Strings.ORDER)}
            data={data}
            generateDownloadPayload={generateDownloadPayload}
            onClose={onClose}
          />
        </BottomSheetView>
      </BottomSheetModalWrapper>
    );
  }
);
