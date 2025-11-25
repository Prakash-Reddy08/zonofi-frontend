import { useNavigate, useParams } from 'react-router-dom';
import { FIELD_OPS_ROUTES, SVGS } from '@zonofi/seller-hub';
import {
  FetchCustomerProfileResponse,
  getCatalogDownloadStatusForCustomer,
  useAppSelector,
} from '@zonofi/zono-money-store';
import { useEffect, useMemo, useState } from 'react';
import { ReactComponent as DownloadIcon } from '@zonofi/svg-icons/download.svg';
import { useCustomerProfileFetcher } from './use-customer-profile-fetcher';

export const useCustomerProfileScreen = () => {
  const navigate = useNavigate();
  const { customerId } = useParams();

  const catalogDownloadData = useAppSelector(
    getCatalogDownloadStatusForCustomer
  );

  const catalogDownloaded = catalogDownloadData(customerId ?? '');

  // NEW: priority-based API fetcher
  const { fetchProfileHighPriority } = useCustomerProfileFetcher();

  const [customerProfileData, setCustomerProfileData] =
    useState<FetchCustomerProfileResponse>({} as FetchCustomerProfileResponse);

  /**
   * Fetch customer profile (HIGH priority) when user opens a profile screen.
   * This ensures:
   * ✔ Cached result -> instant
   * ✔ If queue is busy -> user jumps ahead to front of queue
   * ✔ No blocking on background sync tasks
   */
  useEffect(() => {
    if (!customerId) return;

    fetchProfileHighPriority(customerId)
      .then((data) => {
        setCustomerProfileData(data);
      })
      .catch((err) => {
        console.error('Error fetching customer profile (screen open): ', err);
      });
  }, [customerId]);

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
            FIELD_OPS_ROUTES.PRODUCTS_LIST?.replace(
              ':customerId',
              customerId ?? ''
            )
          );
        },
      },
      {
        moduleName: 'Orders',
        icon: SVGS.OrderIcon,
        onClick: () => {},
      },
      {
        moduleName: 'Payments',
        icon: SVGS.ProductsIcon,
        onClick: () => {},
      },
      {
        moduleName: 'Invoices',
        icon: SVGS.OrderIcon,
        onClick: () => {},
      },
      {
        moduleName: 'Ledger',
        icon: SVGS.ProductsIcon,
        onClick: () => {},
      },
      {
        moduleName: 'Check-in List',
        icon: SVGS.OrderIcon,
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
