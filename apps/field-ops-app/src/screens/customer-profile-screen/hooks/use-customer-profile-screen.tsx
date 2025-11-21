import { useNavigate, useParams } from 'react-router-dom';
import { SVGS } from '../../../assets';
import { FIELD_OPS_ROUTES } from '@zonofi/seller-hub';
import {
  FetchCustomerProfileResponse,
  getCatalogDownloadStatusForCustomer,
  getWorkspaceId,
  useAppSelector,
  useGetFieldOpsCustomerProfileDetailsMutation,
} from '@zonofi/zono-money-store';
import { useEffect, useMemo, useState } from 'react';
import { ReactComponent as DownloadIcon } from '@zonofi/svg-icons/download.svg';

export const useCustomerProfileScreen = () => {
  const navigate = useNavigate();
  const { customerId } = useParams();

  const sellerWorkspaceId = useAppSelector(getWorkspaceId);
  const catalogDownloadData = useAppSelector(
    getCatalogDownloadStatusForCustomer
  );

  const catalogDownloaded = catalogDownloadData(customerId);

  const [
    getFieldOpsCustomerProfileDetails,
    getFieldOpsCustomerProfileResponse,
  ] = useGetFieldOpsCustomerProfileDetailsMutation();

  const [customerProfileData, setCustomerProfileData] =
    useState<FetchCustomerProfileResponse>({} as FetchCustomerProfileResponse);

  useEffect(() => {
    if (customerId) {
      getFieldOpsCustomerProfileDetails({
        customerId,
        sellerWorkspaceId,
        body: { pageNo: 1, pageSize: 200, inviteIds: [customerId] },
      });
    }
  }, []);

  useEffect(() => {
    if (getFieldOpsCustomerProfileResponse?.data) {
      setCustomerProfileData(getFieldOpsCustomerProfileResponse.data);
    }
  }, [getFieldOpsCustomerProfileResponse]);

  const modules: {
    moduleName: string;
    icon: string;
    extraIcon?: JSX.Element;
    onClick: () => void;
  }[] = useMemo(
    () => [
      {
        moduleName: 'Products',
        icon: SVGS.ProductsIcon,
        ...(catalogDownloaded && {
          extraIcon: <DownloadIcon color="#D9D9D9" width={16} />,
        }),
        onClick: () => {
          navigate(
            FIELD_OPS_ROUTES.PRODUCTS_LIST?.replace(':customerId', customerId)
          );
        },
      },
      {
        moduleName: 'Orders',
        icon: SVGS.OrdersIcon,
        onClick: () => {},
      },
      {
        moduleName: 'Payments',
        icon: SVGS.ProductsIcon,
        onClick: () => {},
      },
      {
        moduleName: 'Invoices',
        icon: SVGS.OrdersIcon,
        onClick: () => {},
      },
      {
        moduleName: 'Ledger',
        icon: SVGS.ProductsIcon,
        onClick: () => {},
      },
      {
        moduleName: 'Check-in List',
        icon: SVGS.OrdersIcon,
        onClick: () => {},
      },
    ],
    [catalogDownloaded]
  );

  const onBack = () => navigate(-1);

  return {
    address: customerProfileData?.data?.[0]?.physicalAddress || '',
    creditLimit: customerProfileData?.data?.[0]?.creditLimit || '',
    customerName: customerProfileData?.data?.[0]?.customerName || '',
    lastCheckin: customerProfileData?.data?.[0]?.latestCheckInDate || '',
    latestInvoice: {
      date: customerProfileData?.data?.[0]?.latestInvoice?.invoiceDate || '',
      invoiceName:
        customerProfileData?.data?.[0]?.latestInvoice?.invoiceNumber || '',
      invoiceValue:
        customerProfileData?.data?.[0]?.latestInvoice?.totalValue || 0,
    },
    latestPayment: {
      date: customerProfileData?.data?.[0]?.latestPayment?.paymentDate || '',
      paymentName:
        customerProfileData?.data?.[0]?.latestPayment?.paymentCode || '',
      paymentValue:
        customerProfileData?.data?.[0]?.latestPayment?.totalValue || 0,
    },
    mobileNumber: `+${customerProfileData?.data?.[0]?.phone}` || '',
    modules,
    outStandingAmount: customerProfileData?.data?.[0]?.outstandingAmount || 0,
    onBack,
    lastUpdateAt: customerProfileData?.last_updatedAt,
    salesRepName: customerProfileData?.data?.[0]?.salesTeamMemberName || '',
  };
};
