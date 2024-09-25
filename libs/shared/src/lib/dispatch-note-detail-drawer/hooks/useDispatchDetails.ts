import {
  getWorkspaceId,
  useAppSelector,
  useLazyGetDispatchNoteDetailsQuery,
} from '@zonofi/seller-rtk-store';
import moment from 'moment';
import { useEffect } from 'react';

interface useDispatchNoteDetailsProps {
  dispatchId: string;
  onChange: (key: string, val: any) => any;
}

export const useDispatchNoteDetails = (props: useDispatchNoteDetailsProps) => {
  const { dispatchId, onChange } = props;
  const workSpaceId = useAppSelector(getWorkspaceId);
  const [getDispatchNoteDetails, getDispatchNoteDetailsRes] =
    useLazyGetDispatchNoteDetailsQuery();

  useEffect(() => {
    getDispatchNoteDetails({
      dispatchId: dispatchId,
      workspaceId: workSpaceId,
    });
  }, [dispatchId]);

  useEffect(() => {
    if (getDispatchNoteDetailsRes.isSuccess) {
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
      // onChange('selectedOrder', data);
      // onChange('selectedInvoice', data);
      // onChange('selectedDocType',data.docs)
      // onChange('selectedFileType',data)
    }
  }, [getDispatchNoteDetailsRes]);
};
