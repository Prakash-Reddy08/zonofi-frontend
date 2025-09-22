import React, { useEffect, useState } from 'react';
import { TopUpModal } from './topUpModal';
import './topUpModalDetails.scss';
import {
  BillingAndPlanDetailsResponse,
  GetBillingSummaryResponse,
  getWorkspace,
  TrackEventType,
  useAppSelector,
  useTopUpMutation,
  finService,
} from '@zonofi/seller-rtk-store';
import { SVGS } from '../../Assets';
import { getFormattedAmount, getS3AssetUrl } from '@zonofi/common';
import { ZoButton, ZoInputText } from '@zonofi/zo-components';
import { CustomSvg, SHARED_SVGS } from '@zonofi/shared';

interface TopUpModalDetailsProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (amount: string) => void;
  amount: string;
  setAmount: (val: string) => void;
  selectedOrderAmount: string;
  setSelectedOrderAmount: (val: string) => void;
  totalAvailableCredits?: number;
  availableCredits?: number | string;
  primaryBtnText?: string;
  billingSummary?: GetBillingSummaryResponse;
  setSelectedTab?: (val: number) => void;
}

type Error = {
  minAmount: string;
};

export const TopUpModalDetails: React.FC<TopUpModalDetailsProps> = ({
  isOpen,
  onClose,
  onConfirm,
  amount,
  setAmount,
  totalAvailableCredits = 0,
  selectedOrderAmount,
  setSelectedOrderAmount,
  primaryBtnText = 'Save',
  billingSummary,
  setSelectedTab,
}) => {
  const workspaceData = useAppSelector(getWorkspace);
  const [topUpReq, topUpRes] = useTopUpMutation();

  const [error, setError] = useState<Error>({ minAmount: '' });

  const incrementAmountOptions = [5000, 10000, 15000, 20000];

  const isValidDecimal = (value: string): boolean => {
    // This regex allows for:
    // - Optional digits before decimal point
    // - Optional decimal point followed by up to 2 digits
    // - Accounts for commas being removed before testing
    const cleanValue = value.replace(/,/g, '');
    return /^(\d*)?(\.\d{0,2})?$/.test(cleanValue);
  };

  const formatCurrency = (value: string | number): string => {
    if (!value) return '';
    const number = parseFloat(value.toString().replace(/,/g, ''));
    if (isNaN(number)) return '';
    return new Intl.NumberFormat('en-IN', {
      minimumFractionDigits: 0,
      maximumFractionDigits: 2,
    })
      .format(number)
      .replace(/,/g, '');
  };

  const updateTotalAmount = (order: string | null, message: string | null) => {
    const total = (
      parseInt(order || '0', 10) + parseInt(message || '0', 10)
    ).toString();
    setAmount(total);
  };

  const topUpClick = ({ amount }: { amount: string }) => {
    console.log('top up amount entered : ', amount);
    finService.trackEvent(TrackEventType.TOPUP_INITIATED);
    topUpReq({
      body: {
        workspaceId: workspaceData.id,
        amount: Number(amount),
        platformCredit: Number(amount),
      },
      params: {
        sellerWorkspaceId: workspaceData.id,
      },
    });
  };

  // const handleOrderAmountClick = (value: string) => {
  //   setSelectedOrderAmount(value);
  //   updateTotalAmount(value, selectedOrderAmount);
  // };

  useEffect(() => {
    if (topUpRes.isSuccess && topUpRes.data) {
      if (topUpRes?.data?.redirectUrl) {
        window.location.href = topUpRes?.data?.redirectUrl;
      }
      onClose();
    } else if (topUpRes?.isError) {
      console.log('TopUp api failed');
    }
  }, [topUpRes]);

  return (
    <TopUpModal
      isOpen={isOpen}
      onClose={() => {
        onClose();
        setAmount('');
      }}
    >
      <div className="top-up-modal-content">
        <div className="top-up-modal-content-header">
          <div className="primary-font-semibold top-up-modal-content-header-left">
            Top up Credits
          </div>
          <div className="top-up-modal-content-header-right">
            <span className="primary-font-regular">
              <CustomSvg
                svg={SHARED_SVGS.WalletComp}
                width={16}
                height={16}
                colors={{ fill: '#262626' }}
              />
              Available Credits:{' '}
              <span className="top-up-modal-content-header-right-balance">
                ₹{totalAvailableCredits}
              </span>
            </span>
            <div className="header-divider" />
            <span
              className="primary-font-regular top-up-modal-content-header-right-view-transactions"
              onClick={() => {
                onClose();
                setSelectedTab(2);
              }}
            >
              View Transactions{' '}
              <CustomSvg
                svg={SHARED_SVGS.ExternalBlackComp}
                width={16}
                height={16}
                colors={{ fill: '#262626' }}
              />
            </span>
            <div className="header-divider" />
            <CustomSvg
              svg={SHARED_SVGS.CloseIconNewComp}
              width={20}
              height={20}
              colors={{ fill: '#000000' }}
              className="top-up-modal-content-header-right-close"
              onClick={() => {
                onClose();
                setAmount('');
              }}
            />
          </div>
        </div>
        <div className="content-divider-horizontal" />
        <div className="top-up-modal-content-main">
          <div className="top-up-modal-content-main-usage-metrics">
            <div className="top-up-modal-content-main-usage-metrics-block">
              <CustomSvg
                svg={SHARED_SVGS.CustomersIconNewComp}
                width={20}
                height={20}
                className="top-up-modal-content-main-usage-metrics-block-icon"
                colors={{ fill: '#262626' }}
              />
              <div className="top-up-modal-content-main-usage-metrics-block-data">
                <span className="primary-font-regular top-up-modal-content-main-usage-metrics-block-data-title">
                  Active Customers
                </span>
                <span className="primary-font-semibold top-up-modal-content-main-usage-metrics-block-data-count">
                  {billingSummary?.activeCustomerReport?.[0]
                    ?.activeCustomersCount
                    ? Number(
                        billingSummary?.activeCustomerReport?.[0]
                          ?.activeCustomersCount
                      )
                    : '-'}
                </span>
              </div>
            </div>
            {/* <div className="top-up-modal-content-main-usage-metrics-block">
              <CustomSvg
                svg={SHARED_SVGS.OrderComp}
                width={20}
                height={20}
                className="top-up-modal-content-main-usage-metrics-block-icon"
                colors={{ fill: '#262626' }}
              />
              <div className="top-up-modal-content-main-usage-metrics-block-data">
                <span className="primary-font-regular top-up-modal-content-main-usage-metrics-block-data-title">
                  Order Usage
                </span>
                <span className="primary-font-semibold top-up-modal-content-main-usage-metrics-block-data-count">
                  ₹
                  {-1 *
                    Number(
                      billingSummary?.orderConsumptionReport?.amountSpent ?? 0
                    )}
                </span>
                <span className="primary-font-semibold top-up-modal-content-main-usage-metrics-block-data-rate">
                  Price per order: ₹{billingSummary?.perOrderPrice ?? '20'}
                </span>
              </div>
            </div> */}
            <div className="top-up-modal-content-main-usage-metrics-block">
              <CustomSvg
                svg={SHARED_SVGS.SettingsIconComponent}
                width={20}
                height={20}
                className="top-up-modal-content-main-usage-metrics-block-icon"
                colors={{ fill: '#262626' }}
              />
              <div className="top-up-modal-content-main-usage-metrics-block-data">
                <span className="primary-font-regular top-up-modal-content-main-usage-metrics-block-data-title">
                  Utility Usage
                </span>
                <span className="primary-font-semibold top-up-modal-content-main-usage-metrics-block-data-count">
                  ₹
                  {billingSummary?.consumptionReport
                    ?.total_utility_conversation_charge ?? '0'}
                </span>
                <span className="primary-font-semibold top-up-modal-content-main-usage-metrics-block-data-rate">
                  ₹0.12/message
                </span>
              </div>
            </div>
            <div className="top-up-modal-content-main-usage-metrics-block">
              <CustomSvg
                svg={SHARED_SVGS.CampaignBlackComp}
                width={20}
                height={20}
                className="top-up-modal-content-main-usage-metrics-block-icon"
                colors={{ fill: '#262626' }}
              />
              <div className="top-up-modal-content-main-usage-metrics-block-data">
                <span className="primary-font-regular top-up-modal-content-main-usage-metrics-block-data-title">
                  Marketing Usage
                </span>
                <span className="primary-font-semibold top-up-modal-content-main-usage-metrics-block-data-count">
                  ₹
                  {Number(
                    billingSummary?.consumptionReport
                      ?.total_marketing_conversation_charge ?? '0'
                  )}
                </span>
                <span className="primary-font-semibold top-up-modal-content-main-usage-metrics-block-data-rate">
                  ₹0.88/message
                </span>
              </div>
            </div>
          </div>
          <div className="content-divider-vertical" />
          <div className="top-up-modal-content-main-topup">
            <div className="top-up-modal-content-main-topup-img">
              <img src={getS3AssetUrl('topup-credits-image.svg')} alt="" />
            </div>
            <div className="top-up-modal-content-main-topup-input">
              <div className="top-up-modal-content-main-topup-input-container">
                <span className="primary-font-regular top-up-modal-content-main-topup-input--containers-title">
                  Top up account credits
                </span>
                <ZoInputText
                  title=""
                  required={true}
                  placeholder="Enter Amount"
                  onBlur={(val) => {
                    Number(val) < 5000
                      ? setError({ minAmount: 'Minimum amount is ₹5000' })
                      : setError({ minAmount: '' });
                    const formatted = formatCurrency(val);
                    setAmount(formatted);
                  }}
                  error={!!error.minAmount}
                  helperText={error.minAmount}
                  startAdornment={<SVGS.RupeeComp width={20} height={20} />}
                  showIcon
                  containerStyles={{
                    background: 'white',
                    borderRadius: '6px',
                  }}
                  inputFieldProps={{
                    value: amount,
                    onChange: (e: { target: { value: string } }) => {
                      const raw = e.target.value;
                      if (
                        isValidDecimal(raw) &&
                        ((raw?.split('.') && raw?.split('.')[0]?.length <= 6) ||
                          (raw?.split('.')?.length > 1 &&
                            raw?.split('.')[1].length <= 2))
                      ) {
                        setAmount(e.target.value); // do not format if valid decimal
                        setSelectedOrderAmount(e.target.value);
                      }
                    },
                  }}
                  name={''}
                />
              </div>
              <div className="top-up-modal-content-main-topup-input-increment">
                {incrementAmountOptions?.map((val, idx) => {
                  return (
                    <div
                      className="top-up-modal-content-main-topup-input-increment-item primary-font-regular"
                      key={idx}
                    >
                      <SHARED_SVGS.AddCircleUnfilled
                        width={16}
                        height={16}
                        className="top-up-modal-content-main-topup-input-increment-item-add-icon"
                      />
                      <span
                        key={val}
                        onClick={() => {
                          setAmount(String(Number(amount) + Number(val)));
                          setSelectedOrderAmount(
                            String(Number(amount) + Number(val))
                          );
                        }}
                        className="primary-font-regular top-up-modal-content-main-topup-input-increment-item-value"
                      >
                        {getFormattedAmount(val)}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
            <div className="top-up-modal-content-main-topup-footer">
              {primaryBtnText && (
                <ZoButton
                  onClick={() => topUpClick({ amount })}
                  variant="primary"
                  disabled={!!(Number(amount) < 5000)}
                  label={amount ? `Pay ₹${amount}` : 'Pay'}
                  className={`primary-font-semibold top-up-modal-content-main-topup-footer-btn ${
                    Number(amount) < 5000 || undefined
                      ? 'top-up-modal-content-main-topup-footer-btn-disabled'
                      : ''
                  }`}
                />
              )}
            </div>
          </div>
        </div>
        {/* <div className="content-divider-horizontal" /> */}
        <div className="primary-font-regular top-up-modal-content-main-policyPage">
          <a target="_blank" href="//www.zotok.ai/privacypolicy">
            Privacy Policy
          </a>
          <span className="lineDot"></span>
          <a target="_blank" href="//www.zotok.ai/termsandconditions">
            Terms and Conditions
          </a>
          <span className="lineDot"></span>
          <a target="_blank" href="//www.zotok.ai/cancellationrefundpolicy">
            Cancellation, Refund & Pricing Policy
          </a>
        </div>
      </div>
    </TopUpModal>
  );
};
