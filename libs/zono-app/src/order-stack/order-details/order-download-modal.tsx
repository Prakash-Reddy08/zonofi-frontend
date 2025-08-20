import { forwardRef, Ref } from 'react';
import { BottomSheetModalWrapper, DownloadView } from '../../common';
import { BottomSheetView } from '@gorhom/bottom-sheet';
import { BottomSheetModalMethods } from '@gorhom/bottom-sheet/lib/typescript/types';
import { Strings } from '../../constants';
import {
  getSelectedPrincipalAccount,
  getWorkspaceId,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { DownloadFileUrlData } from '../../hooks';

interface OrderDownloadModalProps {
  orderId: string;
  refOrderNumber: string;
  customerId?: string;
  poFileId: string;
}

export const OrderDownloadModal = forwardRef(
  (props: OrderDownloadModalProps, ref: Ref<BottomSheetModalMethods>) => {
    const { orderId, refOrderNumber, customerId, poFileId } = props;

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
      }) as DownloadFileUrlData;

    const data = [
      { id: orderId, itemName: refOrderNumber, downloadFormat: 'pdf' },
    ];

    return (
      <BottomSheetModalWrapper
        ref={ref}
        index={0}
        handleIndicatorStyle={{ height: 0 }}
        enablePanDownToClose={true}
        onBackdropPress={onClose}
        enableDynamicSizing
      >
        <BottomSheetView>
          <DownloadView
            title={Strings.SAVE_X.replace('X', Strings.ORDER)}
            data={data}
            generateDownloadPayload={generateDownloadPayload}
            onClose={onClose}
          />
        </BottomSheetView>
      </BottomSheetModalWrapper>
    );
  },
);
