import { forwardRef, Ref, useMemo } from 'react';
import {
  BottomSheetModal,
  BottomSheetView,
  useBottomSheetDynamicSnapPoints,
} from '@gorhom/bottom-sheet';
import { globalStyles } from '../../styles';
import { Strings } from '../../constants';
import { DownloadFileUrlData } from '../../hooks';
import {
  getSelectedPrincipalAccount,
  getWorkspaceId,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { BottomSheetModalWrapper, DownloadView } from '../../common';
import { isIos } from '@zonofi/common';

interface DownloadInvoice {
  invoiceId: string;
  docNumber: string;
}

interface InvoiceDownloadModalProps {
  invoices: DownloadInvoice[];
  onClose?: () => void;
}

export const InvoiceDownloadModal = forwardRef(
  (props: InvoiceDownloadModalProps, ref: Ref<BottomSheetModal>) => {
    const { invoices, onClose: onCloseModal } = props;
    const snapPoints = useMemo(() => ['CONTENT_HEIGHT'], []);
    const {
      animatedHandleHeight,
      animatedSnapPoints,
      animatedContentHeight,
      handleContentLayout,
    } = useBottomSheetDynamicSnapPoints(snapPoints);

    const workspaceId = useAppSelector(getWorkspaceId);
    const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
    const sellerWorkspaceId =
      selectedPrincipal?.principalWorkspaceId || workspaceId;

    const onClose = () => {
      ref?.current?.close();
      onCloseModal?.();
    };

    const data = invoices.map(({ invoiceId, docNumber }) => ({
      id: invoiceId,
      itemName: docNumber,
    }));

    const generateDownloadPayload = (invoiceId: string, docNumber: string) =>
      ({
        url: `invoiceservice/invoices/download/${sellerWorkspaceId}?sellerWorkspaceId=${sellerWorkspaceId}`,
        filename: docNumber,
        method: 'POST',
        body: {
          invoiceIds: [invoiceId],
          downloadType: 'AIOCD',
          downloadFormat: 'text/csv',
          includeHeaders: true,
          includePayment: true,
          startDate: '',
          endDate: '',
        },
      } as DownloadFileUrlData);

    return (
      <BottomSheetModalWrapper
        ref={ref}
        index={0}
        snapPoints={animatedSnapPoints}
        handleHeight={animatedHandleHeight}
        contentHeight={animatedContentHeight}
        handleIndicatorStyle={{ height: 0 }}
        onBackdropPress={onClose}
        enablePanDownToClose={true}
      >
        <BottomSheetView
          onLayout={handleContentLayout}
          style={[
            globalStyles.flex1,
            isIos() ? globalStyles.pB20 : globalStyles.pB10,
          ]}
        >
          <DownloadView
            title={Strings.SAVE_X.replace('X', Strings.INVOICES)}
            data={data}
            generateDownloadPayload={generateDownloadPayload}
            onClose={onClose}
          />
        </BottomSheetView>
      </BottomSheetModalWrapper>
    );
  }
);
