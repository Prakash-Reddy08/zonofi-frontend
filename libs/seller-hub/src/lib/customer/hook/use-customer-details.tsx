import { useEffect, useMemo, useState } from 'react';
import { useParams } from 'react-router-dom';
import {
  getSellerWorkspaceId,
  useAppSelector,
  useLazyGetCustomerDetailsQuery,
} from '@zonofi/zono-money-store';
import { SVGS } from '../../assets';
import { ReactComponent as PhoneIcon } from '@zonofi/svg-icons/phone-icon.svg';

export const useCustomerDetails = () => {
  const { customerId } = useParams();
  const [enabled, setEnabled] = useState(true);
  const [getCustomerDetailsApi, customerDetailsApi] =
    useLazyGetCustomerDetailsQuery();
  const sellerWorkspaceId = useAppSelector(getSellerWorkspaceId);

  useEffect(() => {
    if (customerId) {
      getCustomerDetailsApi({
        sellerWorkspaceId,
        inviteId: customerId,
        includeInactive: true,
      });
    }
  }, [customerId]);

  const customerData = customerDetailsApi.data;

  const customerInfo = useMemo(() => {
    if (!customerData) return [];

    const address1 = customerData?.physicalAddress?.address1 || '';
    const address2 = customerData?.physicalAddress?.address2 || '';
    const formattedPhone = customerData?.telephone
      ? `+91 - ${customerData.telephone.replace(/^(\+?0*91)?/, '').trim()}`
      : 'N/A';

    return [
      {
        id: 0,
        icon: SVGS.FirmIcon,
        title: 'Firm Name',
        value: customerData?.companyName || 'N/A',
      },
      {
        id: 1,
        icon: SVGS.UserIcon,
        title: 'Customer Name',
        value: customerData?.name || 'N/A',
      },
      {
        id: 2,
        icon: SVGS.CodeIcon,
        title: 'Customer Code',
        value: customerData?.distributorCode || 'N/A',
      },
      {
        id: 3,
        icon: SVGS.Location,
        title: 'Address',
        value: address1 || address2 ? `${address1}, ${address2}`.trim() : 'N/A',
      },
      {
        id: 4,
        icon: SVGS.Envelope,
        title: 'Email ID',
        value: customerData?.email || 'N/A',
      },
      {
        id: 5,
        icon: <PhoneIcon color="#000" />,
        title: 'Phone Number',
        value: formattedPhone,
      },
    ];
  }, [customerData]);

  const formattedMobile = useMemo(() => {
    if (!customerData?.telephone) return 'N/A';
    return `+91 ${customerData.telephone.replace(/^(\+?0*91)?/, '').trim()}`;
  }, [customerData?.telephone]);

  return {
    customerId,
    enabled,
    setEnabled,
    customerInfo,
    formattedMobile,
    customerCompany: customerData?.companyName || 'N/A',
  };
};
