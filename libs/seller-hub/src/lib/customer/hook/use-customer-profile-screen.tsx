import { useNavigate, useParams } from 'react-router-dom';
import {
  DisplayNotificationObject,
  FIELD_OPS_ROUTES,
  SELLER_WEBAPP_ROUTES,
  SVGS,
  useNetworkContext,
  useNotificationToast,
} from '@zonofi/seller-hub';
import {
  Address,
  dispatch,
  FetchCustomerProfileResponse,
  getCatalogDownloadStatusForCustomer,
  getCheckInInfo,
  getClockInInfo,
  getExtraDetails,
  OfflineEvent,
  updateCustomerInfo,
  useAppSelector,
} from '@zonofi/zono-money-store';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { ReactComponent as DownloadIcon } from '@zonofi/svg-icons/download.svg';
import { useCustomerProfileFetcher } from './use-customer-profile-fetcher';
import { isEmpty } from 'lodash';

export const useCustomerProfileScreen = () => {
  const navigate = useNavigate();
  const { customerId } = useParams();

  const [showCheckOutModal, setShowCheckOutModal] = useState(false);
  const catalogDownloadData = useAppSelector(
    getCatalogDownloadStatusForCustomer
  );
  const clockInInfo = useAppSelector(getClockInInfo);
  const checkInInfo = useAppSelector(getCheckInInfo);
  const { networkStatus: isOnline } = useNetworkContext();
  const customerDetails = useAppSelector(getExtraDetails);

  const catalogDownloaded = catalogDownloadData(customerId ?? '');
  // NEW: priority-based API fetcher
  const { fetchProfileHighPriority } = useCustomerProfileFetcher();

  const [customerProfileData, setCustomerProfileData] =
    useState<FetchCustomerProfileResponse>({} as FetchCustomerProfileResponse);

  const { onShowToast, onCloseToast } = useNotificationToast();

  const displayNotification = useCallback(
    (payload: { title: string; body: string }) => {
      const data = payload as unknown as DisplayNotificationObject;

      onShowToast({
        body: data.body,
        title: data.title,
      });

      setTimeout(() => {
        onCloseToast();
      }, 8000);
    },
    []
  );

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

  const customerProfile = useMemo(
    () => customerProfileData?.data?.[0],
    [customerProfileData?.data?.[0]]
  );

  const modules: {
    moduleName: string;
    icon: string;
    extraIcon?: JSX.Element;
    onClick: () => void;
    disabled?: boolean;
  }[] = useMemo(
    () => [
      {
        moduleName: 'Products',
        icon: SVGS.ProductsIcon,
        ...(catalogDownloaded && {
          extraIcon: <DownloadIcon color="#D9D9D9" width={16} />,
        }),
        onClick: () => {
          if (catalogDownloaded || isOnline) {
            navigate(
              FIELD_OPS_ROUTES.PRODUCTS_LIST?.replace(
                ':customerId',
                customerId ?? ''
              ),
              {
                state: {
                  title: 'Transactions',
                  subTitle: customerDetails?.customerName ?? '',
                },
              }
            );
          } else {
            displayNotification({
              title: 'Missing Catalog Data',
              body: 'Please download product catalog for this customer first.',
            });
          }
        },
        disabled: !catalogDownloaded && !isOnline,
      },
      {
        moduleName: 'Orders',
        icon: SVGS.OrderIcon,
        onClick: () => {
          navigate(
            FIELD_OPS_ROUTES.CUSTOMER_PROFILE_ORDER.replace(
              ':customerId',
              customerId ?? ''
            )
          );
        },
      },
      {
        moduleName: 'Payments',
        icon: SVGS.SendPayment,
        onClick: () => {
          navigate(
            FIELD_OPS_ROUTES.CUSTOMER_PROFILE_PAYMENT.replace(
              ':customerId',
              customerId ?? ''
            )
          );
        },
      },
      {
        moduleName: 'Invoices',
        icon: SVGS.OrderIcon,
        onClick: () => {
          navigate(
            FIELD_OPS_ROUTES.CUSTOMER_PROFILE_INVOICE.replace(
              ':customerId',
              customerId ?? ''
            )
          );
        },
      },
      {
        moduleName: 'Ledger',
        icon: SVGS.ProductsIcon,
        onClick: () => {
          const routeToNavigate = FIELD_OPS_ROUTES.LEDGER_LIST.replace(
            ':customerId',
            customerId!
          );
          navigate(routeToNavigate, {
            state: {
              title: 'Transactions',
              subTitle: customerDetails?.customerName ?? '',
            },
          });
        },
      },
      // {
      //   moduleName: 'Dispatch Notes',
      //   icon: SVGS.ProductsIcon,
      //   onClick: () => {
      //     navigate(
      //       FIELD_OPS_ROUTES.CUSTOMER_PROFILE_DISPATCH_NOTE.replace(
      //         ':customerId',
      //         customerId ?? ''
      //       )
      //     );
      //   },
      // },
      // {
      //   moduleName: 'Check-in List',
      //   icon: SVGS.OrderIcon,
      //   onClick: () => {},
      // },
    ],
    [catalogDownloaded, customerId, customerDetails, isOnline, customerProfile]
  );

  const onBack = () => {
    if (new URL(document.referrer).hostname === window.location.hostname) {
      navigate(SELLER_WEBAPP_ROUTES.CONVERSATION_LIST);
    } else {
      navigate(-1);
    }
  };

  console.log('customerProfile', customerProfile);

  return {
    address: customerProfile?.physicalAddress || '',
    creditLimit: customerProfile?.creditLimit || '',
    customerName:
      customerProfile?.customerName?.length > 0
        ? customerProfile?.customerName
        : (customerDetails?.customerName ?? customerDetails?.companyName ?? ''),
    lastCheckin: customerProfile?.latestCheckInDate || '',
    hasLatestInvoice: !isEmpty(customerProfile?.latestInvoice),
    latestInvoice: {
      date: customerProfile?.latestInvoice?.invoiceDate || '',
      invoiceName: customerProfile?.latestInvoice?.invoiceNumber || '',
      invoiceValue: customerProfile?.latestInvoice?.totalValue || 0,
      invoiceId: customerProfile?.latestInvoice?.invoiceId ?? '',
    },
    hasLatestPayment: !isEmpty(customerProfile?.latestPayment),
    latestPayment: {
      date: customerProfile?.latestPayment?.paymentDate || '',
      paymentName: customerProfile?.latestPayment?.paymentCode || '',
      paymentValue: customerProfile?.latestPayment?.totalValue || 0,
      paymentId: customerProfile?.latestPayment?.paymentId ?? '',
    },
    hasLatestOrder: !isEmpty(customerProfile?.latestOrder),
    latestOrder: {
      date: customerProfile?.latestOrder?.orderDate ?? '',
      refOrderNumber: customerProfile?.latestOrder?.refOrderNumber ?? '',
      totalValue: customerProfile?.latestOrder?.totalValue ?? 0,
      orderId: customerProfile?.latestOrder?.pofileid ?? '',
    },
    mobileNumber:
      `+${customerProfile?.phone?.length > 0 ? customerProfile?.phone : customerDetails?.mobile}` ||
      '',
    modules,
    outStandingAmount: customerProfile?.outstandingAmount || 0,
    onBack,
    lastUpdateAt: customerProfileData?.last_updatedAt,
    salesRepName: customerProfile?.salesTeamMemberName || '',
    isClockedIn: clockInInfo?.tripId,
    isOnline,
    isCustomerCheckedIn: checkInInfo?.customerId === customerId,
    setShowCheckOutModal,
    showCheckOutModal,
    alreadyCheckedInCustomerExist:
      checkInInfo?.customerId && checkInInfo?.customerId !== customerId,
    phone: customerProfile?.phone || '',
  };
};
