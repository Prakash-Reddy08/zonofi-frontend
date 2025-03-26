import { forwardRef, RefObject } from 'react';
import { BottomSheetView } from '@gorhom/bottom-sheet';
import { Strings } from '../constants';
import { DownloadFileUrlData } from '../hooks';
import {
  getSelectedPrincipalAccount,
  getWorkspaceId,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { BottomSheetModalWrapper, DownloadView } from '../common';
import { BottomSheetModalMethods } from '@gorhom/bottom-sheet/lib/typescript/types';

interface DownloadInvoice {
  invoiceId: string;
  docNumber: string;
}

interface InvoiceDownloadModalProps {
  invoices: DownloadInvoice[];
  onClose?: () => void;
}

export const InvoiceDownloadModal = forwardRef(
  (
    props: InvoiceDownloadModalProps,
    ref: RefObject<BottomSheetModalMethods>
  ) => {
    const { invoices, onClose: onCloseModal } = props;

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
        handleIndicatorStyle={{ height: 0 }}
        onBackdropPress={onClose}
        enablePanDownToClose={true}
      >
        <BottomSheetView>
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
