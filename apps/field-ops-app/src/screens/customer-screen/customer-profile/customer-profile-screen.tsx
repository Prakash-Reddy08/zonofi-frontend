import React, { useEffect } from 'react';
import './customer-profile-screen.scss';
import {
  FIELD_OPS_ROUTES,
  TripCheckOutModal,
  TripInfoTaskType,
  useCustomerProfileScreen,
  CartIconButton,
  useNetworkContext,
  tripModalGroupRef,
  Avatar,
  TouchableOpacity,
} from '@zonofi/seller-hub';
import { getCalculatedAmount, getFormattedAmount } from '@zonofi/common';
import { PNGS } from '../../../assets/pngs';
import { SVGS } from '../../../assets/svgs';
import { ScreenWrapper } from '../../layout';
import { ReactComponent as DownloadIcon } from '@zonofi/svg-icons/download.svg';
import { ReactComponent as PhoneIcon } from '@zonofi/svg-icons/phone-icon.svg';
import { ReactComponent as CheckinIcon } from '@zonofi/svg-icons/check-in.svg';
import { ReactComponent as CheckedInIcon } from '@zonofi/svg-icons/checked-in.svg';
import {
  NetworkStatus,
  useCatalogDownlaodForCustomer,
} from '@zonofi/seller-hub';
import moment from 'moment';
import { useNavigate, useParams } from 'react-router-dom';
import {
  Address,
  clearEditPaymentDetails,
  clearSelectedItemIds,
  clearSelectedItemsMap,
  dispatch,
  getCatalogDownloadStatusForCustomer,
  getFieldAutomationConfig,
  updateCurrentCustomer,
  updateCustomerInfo,
  updatePaymentCustomerInfo,
  useAppSelector,
} from '@zonofi/zono-money-store';

export const CustomerProfileScreen: React.FC = () => {
  const { customerId } = useParams();
  const navigate = useNavigate();
  const { networkStatus } = useNetworkContext();
  const { downloadCatalogForCustomers } = useCatalogDownlaodForCustomer();
  const { disableRetailingWithoutCheckIn } =
    useAppSelector(getFieldAutomationConfig) || {};
  const customerCatalogDownloadStatus = useAppSelector(
    getCatalogDownloadStatusForCustomer
  );

  const {
    address,
    creditLimit,
    customerName,
    lastCheckin,
    latestInvoice,
    hasLatestInvoice,
    latestOrder,
    hasLatestOrder,
    mobileNumber,
    modules,
    outStandingAmount,
    lastUpdateAt,
    latestPayment,
    hasLatestPayment,
    salesRepName,
    isClockedIn,
    isCustomerCheckedIn,
    setShowCheckOutModal,
    showCheckOutModal,
    alreadyCheckedInCustomerExist,
    phone,
    // onBack,
  } = useCustomerProfileScreen();

  const onCheckInPress = () => {
    if (isClockedIn) {
      if (alreadyCheckedInCustomerExist && !isCustomerCheckedIn) {
        tripModalGroupRef?.current?.openTripInfoModal(
          TripInfoTaskType.ALREADY_CHECKED_IN
        );
      } else {
        dispatch(
          updateCustomerInfo({
            customerAddress: address as Address,
            customerName,
            customerId,
            phone,
          })
        );
        navigate(
          FIELD_OPS_ROUTES.CUSTOMER_CHECK_IN?.replace(
            ':customerId',
            customerId ?? ''
          )
        );
      }
    } else {
      tripModalGroupRef?.current?.openTripInfoModal(
        TripInfoTaskType.NOT_CLOCKED_IN
      );
    }
  };

  const onCheckOutPress = () => setShowCheckOutModal(true);

  useEffect(() => {
    dispatch(
      updateCurrentCustomer({
        customerId,
        customerName,
        phone,
      })
    );
  }, [customerId, customerName, phone]);

  const proceedToCollectPayment = () => {
    dispatch(
      updatePaymentCustomerInfo({
        customerName,
        inviteId: customerId,
      })
    );
    dispatch(clearEditPaymentDetails());
    navigate(FIELD_OPS_ROUTES.OFFLINE_COLLECT_PAYMENT);
  };

  const onCollectPress = () => {
    if (isClockedIn) {
      if (isCustomerCheckedIn) {
        proceedToCollectPayment();
      } else {
        if (!disableRetailingWithoutCheckIn) {
          proceedToCollectPayment();
        } else if (alreadyCheckedInCustomerExist) {
          tripModalGroupRef?.current?.openTripInfoModal(
            TripInfoTaskType.NOT_CHECKED_OUT
          );
        } else {
          tripModalGroupRef?.current?.openTripInfoModal(
            TripInfoTaskType.NOT_CHECKED_IN
          );
        }
      }
    } else {
      tripModalGroupRef?.current?.openTripInfoModal(
        TripInfoTaskType.NOT_CLOCKED_IN
      );
    }
  };

  useEffect(() => {
    return () => {
      dispatch(clearSelectedItemsMap());
      dispatch(clearSelectedItemIds());
    };
  }, []);

  return (
    <ScreenWrapper
      headerProps={{
        title: 'Customer Profile',
        subtitle: `Updated on ${lastUpdateAt ? moment(lastUpdateAt).format('DD MMM - HH:MMa') : '-'}`,
        leftIcon: {
          onPress: () => {
            navigate(FIELD_OPS_ROUTES.HOME);
          },
        },
        rightIcons: [
          {
            icon: <NetworkStatus />,
            allowCustomStyle: true,
          },
          {
            icon: isCustomerCheckedIn ? (
              <CheckedInIcon color="#ffffff" />
            ) : (
              <CheckinIcon color="#ffffff" />
            ),
            onPress: isCustomerCheckedIn
              ? () => onCheckOutPress?.()
              : () => onCheckInPress?.(),
          },
          ...(networkStatus && !customerCatalogDownloadStatus(customerId)
            ? [
                {
                  icon: <DownloadIcon color="#ffffff" />,
                  onPress: () => {
                    if (
                      networkStatus &&
                      !customerCatalogDownloadStatus(customerId)
                    ) {
                      downloadCatalogForCustomers({
                        customerIds: [customerId],
                      });
                    }
                  },
                },
              ]
            : []),
          {
            icon: <CartIconButton customerId={customerId} />,
            allowCustomStyle: true,
          },
        ],
      }}
      disableScroll
    >
      <div className="customer-profile-screen">
        <div className="customer-profile-screen-body">
          <div className="customer-card">
            <div className="customer-card-details">
              <div className="customer-card-details-info">
                <div className="customer-card-details-info-text">
                  <div className="customer-card-details-info-text-name">
                    <span className="details-heading font-semibold">
                      {customerName}
                    </span>
                    {/*<div className="details-tag">
                      <img
                        src={SVGS.VisitedGreenIcon}
                        alt=""
                        width={14}
                        height={14}
                      />
                      <span className="details-tag-text font-regular">
                        Verified
                      </span>
                    </div>*/}
                  </div>
                  <span className="customer-details-info-text-more font-regular">
                    {mobileNumber +
                      ' • ' +
                      Object.entries(address)
                        .map(([key, val]) => val)
                        ?.join(', ')}
                  </span>
                </div>
              </div>
              <Avatar title={customerName} />
            </div>
            <div className="customer-card-separator" />
            <div className="customer-card-more">
              <img src={SVGS.CheckinIcon} alt="" />
              <span className="customer-card-more-text font-regular">
                {!lastCheckin
                  ? 'No check-in yet'
                  : `Last Check-in by ${salesRepName} on
              ${moment(lastCheckin).format('DD/MM/YY')}`}
              </span>
            </div>
          </div>
          <div className="customer-details">
            <div className="customer-details-cards">
              <div className="data-card">
                <div className="data-card-header">
                  <div className="data-card-header-text">
                    <span className="header-text font-regular">Credit</span>
                    <span className="header-text font-regular">Limit</span>
                  </div>
                  <img
                    src={SVGS.CreditLimit}
                    alt=""
                    className="data-card-header-icon"
                  />
                </div>
                <span
                  className={`data-card-value ${Number(creditLimit) < 0 ? 'debit' : 'credit'} font-bold`}
                >
                  {getCalculatedAmount(
                    Math.abs(Number(creditLimit)).toString(),
                    true
                  )}
                </span>
              </div>
              <div className="data-card">
                <div className="data-card-header">
                  <div className="data-card-header-text">
                    <span className="header-text font-regular">
                      Outstanding
                    </span>
                    <span className="header-text font-regular">Amount</span>
                  </div>
                  <img
                    src={SVGS.OutstandingAmount}
                    alt=""
                    className="data-card-header-icon"
                  />
                </div>
                <span
                  className={`data-card-value ${Number(outStandingAmount) < 0 ? 'debit' : 'credit'} font-bold outstanding-value`}
                >
                  {Number(outStandingAmount) < 0 ? 'DR' : 'CR'}{' '}
                  {getCalculatedAmount(
                    Math.abs(Number(outStandingAmount)).toString(),
                    true
                  )}
                </span>
              </div>
            </div>

            <div className="collect-payment-view">
              <div className="collect-payment-view__left-content">
                <img src={SVGS.CollectPaymentIcon} />
                <div className="collect-payment-view__title font-semibold">
                  {'Collect Payment'}
                </div>
              </div>

              <TouchableOpacity
                className="collect-payment-view__right-content"
                onPress={onCollectPress}
              >
                <div className="collect-payment-view__title font-semibold text-color ">
                  {'Collect'}
                </div>
              </TouchableOpacity>
            </div>

            <div className="customer-details-latest">
              {hasLatestInvoice && (
                <div
                  className={`latest-details-card ${latestInvoice?.invoiceId && latestInvoice?.invoiceId?.length > 0 ? 'active' : ''}`}
                  onClick={() => {
                    if (
                      latestInvoice?.invoiceId &&
                      latestInvoice?.invoiceId?.length > 0
                    )
                      navigate(
                        `${FIELD_OPS_ROUTES.CUSTOMER_PROFILE_INVOICE_DETAILS.replace(':customerId', customerId).replace(':invoiceId', latestInvoice.invoiceId ?? '')}`
                      );
                  }}
                >
                  <div className="latest-details-card-header">
                    <span className="latest-details-card-header-text font-semibold">
                      Latest Invoice
                    </span>
                    <span className="latest-details-card-header-date font-semibold">
                      <img
                        src={SVGS.CalendarIcon}
                        alt=""
                        className="calendar-icon"
                      />
                      {moment(latestInvoice.date).format('DD/MM/YY')}
                    </span>
                  </div>
                  <div className="latest-details-card-separator" />
                  <div className="latest-details-card-body">
                    <div className="latest-details-card-body-left">
                      <img src={PNGS.PendingInvoice} alt="" />
                      <div className="latest-details-card-body-left-text">
                        <span className="heading font-semibold">
                          {latestInvoice.invoiceName}
                        </span>
                      </div>
                    </div>
                    <div className="latest-details-card-body-right">
                      <div className="latest-details-card-body-right-text">
                        <span className="heading font-semibold">
                          Invoice Value
                        </span>
                        <span className="description font-semibold">
                          {getFormattedAmount(latestInvoice.invoiceValue, true)}
                        </span>
                      </div>
                      <img src={SVGS.ArrowRight} alt="" />
                    </div>
                  </div>
                </div>
              )}
              {hasLatestPayment && (
                <div
                  className={`latest-details-card ${latestPayment?.paymentId && latestPayment?.paymentId?.length > 0 ? 'active' : ''}`}
                  onClick={() => {
                    if (
                      latestPayment?.paymentId &&
                      latestPayment?.paymentId?.length > 0
                    ) {
                      dispatch(
                        updatePaymentCustomerInfo({
                          customerName: customerName,
                        })
                      );
                      navigate(
                        FIELD_OPS_ROUTES.CUSTOMER_PROFILE_PAYMENT_DETAILS.replace(
                          ':customerId',
                          customerId ?? ''
                        ).replace(':paymentId', latestPayment.paymentId ?? '')
                      );
                    }
                  }}
                >
                  <div className="latest-details-card-header">
                    <span className="latest-details-card-header-text font-semibold">
                      Latest Payment
                    </span>
                    <span className="latest-details-card-header-date font-semibold">
                      <img
                        src={SVGS.CalendarIcon}
                        alt=""
                        className="calendar-icon"
                      />
                      {moment(latestPayment?.date).format('DD/MM/YY')}
                    </span>
                  </div>
                  <div className="latest-details-card-separator" />
                  <div className="latest-details-card-body">
                    <div className="latest-details-card-body-left">
                      <img src={PNGS.SuccessfulPayment} alt="" />
                      <div className="latest-details-card-body-left-text">
                        <span className="heading font-semibold">
                          {latestPayment.paymentName}
                        </span>
                      </div>
                    </div>
                    <div className="latest-details-card-body-right">
                      <div className="latest-details-card-body-right-text">
                        <span className="heading font-semibold">
                          Invoice Value
                        </span>
                        <span className="description font-semibold">
                          {getFormattedAmount(latestPayment.paymentValue, true)}
                        </span>
                      </div>
                      <img src={SVGS.ArrowRight} alt="" />
                    </div>
                  </div>
                </div>
              )}
              {hasLatestOrder && (
                <div
                  className={`latest-details-card ${latestOrder?.orderId && latestOrder?.orderId?.length > 0 ? 'active' : ''}`}
                  onClick={() => {
                    if (
                      latestOrder?.orderId &&
                      latestOrder?.orderId?.length > 0
                    ) {
                      navigate(
                        `${FIELD_OPS_ROUTES.ORDER_DETAILS}/${latestOrder.orderId}`
                      );
                    }
                  }}
                >
                  <div className="latest-details-card-header">
                    <span className="latest-details-card-header-text font-semibold">
                      Latest Order
                    </span>
                    <span className="latest-details-card-header-date font-semibold">
                      <img
                        src={SVGS.CalendarIcon}
                        alt=""
                        className="calendar-icon"
                      />
                      {moment(latestOrder?.date).format('DD/MM/YY')}
                    </span>
                  </div>
                  <div className="latest-details-card-separator" />
                  <div className="latest-details-card-body">
                    <div className="latest-details-card-body-left">
                      <img src={PNGS.LatestOrder} alt="Latest Order Icon" />
                      <div className="latest-details-card-body-left-text">
                        <span className="heading font-semibold">
                          {latestOrder.refOrderNumber}
                        </span>
                      </div>
                    </div>
                    <div className="latest-details-card-body-right">
                      <div className="latest-details-card-body-right-text">
                        <span className="heading font-semibold">
                          Order Value
                        </span>
                        <span className="description font-semibold">
                          {getFormattedAmount(latestOrder.totalValue)}
                        </span>
                      </div>
                      <img src={SVGS.ArrowRight} alt="" />
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/*<div className="customer-details-firm">
              <img
                src={SVGS.FirmDetailsIcon}
                alt=""
                className="firm-details-icon"
              />
              <span className="firm-details-text font-semibold">
                Firm Details
              </span>
              <img src={SVGS.ArrowRight} alt="" className="firm-details-next" />
            </div>*/}
            <div className="customer-details-modules">
              {modules.map((module, index) => (
                <div
                  className={`module ${module.moduleName === 'Products' && module?.disabled ? 'disabled' : ''}`}
                  onClick={module.onClick}
                >
                  <div className="module-item">
                    <div className="module-item-info">
                      <img
                        src={module.icon}
                        alt=""
                        className="module-item-info-icon"
                      />
                      <span className="module-item-info-text font-semibold">
                        {module.moduleName}
                      </span>
                    </div>
                    <div className="module-item-actions">
                      {module.extraIcon && module.extraIcon}
                      <img src={SVGS.ArrowRight} alt="" />
                    </div>
                  </div>
                  {index !== modules.length - 1 && (
                    <div className="module-separator" />
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <TripCheckOutModal
        open={showCheckOutModal}
        onClose={() => setShowCheckOutModal(false)}
        customerId={customerId}
      />
    </ScreenWrapper>
  );
};
