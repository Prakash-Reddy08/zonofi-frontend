import {
  getWorkspaceId,
  useAppSelector,
  useLazyGetDispatchNoteDetailsQuery,
  useLazyGetDocumentsQuery,
} from '@zonofi/seller-rtk-store';
import moment from 'moment';
import { useEffect } from 'react';

interface useDispatchNoteDetailsProps {
  open?: boolean;
  dispatchId: string;
  onChange: (key: string, val: any) => any;
}

export const useDispatchNoteDetails = (props: useDispatchNoteDetailsProps) => {
  const { open, dispatchId, onChange } = props;
  const workSpaceId = useAppSelector(getWorkspaceId);
  const [getDispatchNoteDetails, getDispatchNoteDetailsRes] =
    useLazyGetDispatchNoteDetailsQuery();
  const [getDocuments, getDocumentsRes] = useLazyGetDocumentsQuery();

  const startFileDownload = async (fileUrl: string, fileName: string) => {
    try {
      const response = await fetch(fileUrl);

      const blob = await response.blob();

      const downloadUrl = URL.createObjectURL(blob);

      const link = document.createElement('a');
      link.href = downloadUrl;

      link.download = fileName;

      document.body.appendChild(link);

      link.click();

      document.body.removeChild(link);

      URL.revokeObjectURL(downloadUrl);
    } catch (error) {
      console.error('Error downloading file:', error);
    }
  };

  const getDispatchDocuments = () => {
    getDocuments({
      workspaceId: workSpaceId,
      documentType: 'dispatch',
      entityId: dispatchId,
    });
  };
  useEffect(() => {
    if (open) {
      getDispatchNoteDetails({
        dispatchId: dispatchId,
        workspaceId: workSpaceId,
      });
    }
  }, [dispatchId, open]);

  useEffect(() => {
    if (
      !getDispatchNoteDetailsRes.isFetching &&
      !getDispatchNoteDetailsRes.isLoading &&
      getDispatchNoteDetailsRes.isSuccess
    ) {
      console.log(getDispatchNoteDetailsRes.data);
      const data = getDispatchNoteDetailsRes.data;
      onChange('awbLrDocketNumber', data.dispatchDocNumber);
      onChange('dispatchDate', moment(data.dispatchDate).format('DD/MM/YYYY'));
      onChange('totalBox', data.numOfBoxes);
      onChange('totalWeight', `${data.totalWeightINKg}Kg`);
      onChange('status', data.status);
      onChange(
        'deliveryDate',
        data.deliveryDate
          ? moment(data.deliveryDate).format('DD/MM/YYYY')
          : 'N/A'
      );
      onChange('transporterName', data.transporterName || 'N/A');
      onChange('vehicleNumber', data.vehicleNumber || 'N/A');
      onChange('driverName', data.driverName || 'N/A');
      onChange('driverPhoneNumber', data.driverPhone || 'N/A');
      onChange('city', data.destinationCity || 'N/A');
      onChange('pincode', data.destinationZipCode || 'N/A');
      onChange('fullAddress', data.destinationAddress || 'N/A');
      onChange('deliveryTerms', data.termsOfDelivery || 'No Terms of delivery');
      onChange('docs', data.docs || null);
      onChange('url', data?.docs ? data?.docs[0]?.url : data?.invoice?.docs);
      if (getDispatchNoteDetailsRes?.data?.orders) {
        onChange('selectedOrder', getDispatchNoteDetailsRes?.data?.orders);
      }
      // onChange('selectedOrder', data?.orders);

      // onChange('selectedInvoice', {
      //   name: data?.invoice?.docNumber,
      //   id: data?.invoice?.id
      // });
      onChange(
        'selectedInvoice',
        data?.invoice
          ? [
              {
                name: data.invoice.docNumber,
                id: data.invoice.id,
              },
            ]
          : []
      );

      // onChange('selectedDocType',data.docs)
      // onChange('selectedFileType',data)
    }
  }, [getDispatchNoteDetailsRes]);

  useEffect(() => {
    if (!getDocumentsRes.isFetching && getDocumentsRes.isSuccess) {
      const { url, subType } = getDocumentsRes.data[0];
      startFileDownload(url, decodeURIComponent(subType).split(' ').join('-'));
    }
  }, [getDocumentsRes]);

  return { getDispatchDocuments };
};
