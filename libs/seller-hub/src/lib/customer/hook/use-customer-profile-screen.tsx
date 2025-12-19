import { useNavigate, useParams } from 'react-router-dom';
import {
  DisplayNotificationObject,
  FIELD_OPS_ROUTES,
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
  updateCurrentCustomer,
  updateCustomerInfo,
  useAppSelector,
} from '@zonofi/zono-money-store';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { ReactComponent as DownloadIcon } from '@zonofi/svg-icons/download.svg';
import { useCustomerProfileFetcher } from './use-customer-profile-fetcher';
import { isEmpty } from 'lodash';

const getCurrentlyCheckedInCustomerIds = (offlineEvents: OfflineEvent[]) => {
  const checkedInIds = new Set<string>();
  offlineEvents.forEach((e) => {
    if (e.type === 'checkin') {
      checkedInIds.add(e.customer_Id);
    } else if (e.type === 'checkout') {
      checkedInIds.delete(e.customer_Id);
    }
  });
  return Array.from(checkedInIds);
};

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
        const customer = data.data?.[0];
        if (customer)
          dispatch(
            updateCurrentCustomer({
              customerId: customer.customerId,
              customerName: customer.customerName,
              phone: customer.phone,
            })
          );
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
          if (!checkInInfo) {
            dispatch(
              updateCustomerInfo({
                customerAddress: (customerProfileData?.data?.[0]
                  ?.physicalAddress || '') as Address,
                customerName:
                  customerProfileData?.data?.[0]?.customerName?.length > 0
                    ? customerProfileData?.data?.[0]?.customerName
                    : (customerDetails?.customerName ??
                      customerDetails?.companyName ??
                      ''),
              })
            );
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
    [
      catalogDownloaded,
      customerId,
      customerDetails,
      isOnline,
      customerProfileData?.data?.[0],
    ]
  );

  const onBack = () => navigate(-1);

  return {
    address: customerProfileData?.data?.[0]?.physicalAddress || '',
    creditLimit: customerProfileData?.data?.[0]?.creditLimit || '',
    customerName:
      customerProfileData?.data?.[0]?.customerName?.length > 0
        ? customerProfileData?.data?.[0]?.customerName
        : (customerDetails?.customerName ?? customerDetails?.companyName ?? ''),
    lastCheckin: customerProfileData?.data?.[0]?.latestCheckInDate || '',
    hasLatestInvoice: !isEmpty(customerProfileData?.data?.[0]?.latestInvoice),
    latestInvoice: {
      date: customerProfileData?.data?.[0]?.latestInvoice?.invoiceDate || '',
      invoiceName:
        customerProfileData?.data?.[0]?.latestInvoice?.invoiceNumber || '',
      invoiceValue:
        customerProfileData?.data?.[0]?.latestInvoice?.totalValue || 0,
      invoiceId: customerProfileData?.data?.[0]?.latestInvoice?.invoiceId ?? '',
    },
    hasLatestPayment: !isEmpty(customerProfileData?.data?.[0]?.latestPayment),
    latestPayment: {
      date: customerProfileData?.data?.[0]?.latestPayment?.paymentDate || '',
      paymentName:
        customerProfileData?.data?.[0]?.latestPayment?.paymentCode || '',
      paymentValue:
        customerProfileData?.data?.[0]?.latestPayment?.totalValue || 0,
      paymentId: customerProfileData?.data?.[0]?.latestPayment?.paymentId ?? '',
    },
    hasLatestOrder: !isEmpty(customerProfileData?.data?.[0]?.latestOrder),
    latestOrder: {
      date: customerProfileData?.data?.[0]?.latestOrder?.orderDate ?? '',
      refOrderNumber:
        customerProfileData?.data?.[0]?.latestOrder?.refOrderNumber ?? '',
      totalValue: customerProfileData?.data?.[0]?.latestOrder?.totalValue ?? 0,
      orderId: customerProfileData?.data?.[0]?.latestOrder?.pofileid ?? '',
    },
    mobileNumber:
      `+${customerProfileData?.data?.[0]?.phone?.length > 0 ? customerProfileData?.data?.[0]?.phone : customerDetails?.mobile}` ||
      '',
    modules,
    outStandingAmount: customerProfileData?.data?.[0]?.outstandingAmount || 0,
    onBack,
    lastUpdateAt: customerProfileData?.last_updatedAt,
    salesRepName: customerProfileData?.data?.[0]?.salesTeamMemberName || '',
    isClockedIn: clockInInfo?.tripId,
    isOnline,
    isCustomerCheckedIn: checkInInfo?.customerId === customerId,
    setShowCheckOutModal,
    showCheckOutModal,
    alreadyCheckedInCustomerExist:
      checkInInfo?.customerId && checkInInfo?.customerId !== customerId,
  };
};
