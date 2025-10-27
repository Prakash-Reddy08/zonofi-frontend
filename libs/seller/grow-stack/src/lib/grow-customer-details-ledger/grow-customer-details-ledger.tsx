import { Skeleton } from '@mui/material';
import { getFormattedAmount } from '@zonofi/common';
import { CustomerSearchResponse } from '@zonofi/seller-rtk-store';
import React from 'react';
import { useGrowCustomerDetailsLedger } from './use-grow-customer-details-ledger';
import { GrowCustomerDetailsLedgerLifecycle } from './grow-customer-details-ledger-lifecycle';
import { AutoCompleteInput } from './components/grow-customer-details-autocomplete';
import Popup from 'reactjs-popup';
import { CustomSvg, SHARED_SVGS } from '@zonofi/shared';

export const GrowCustomerDetailsLedger: React.FC<{
  customerData: CustomerSearchResponse;
  isLoading: boolean;
  updateCustomerDetails: (key: string, val: any) => void;
  refreshCustomerData: () => void;
  onAddSegment: () => void;
  onAddRoutes: () => void;
  onRemoveSegment: () => void;
  onRemoveRoute: () => void;
}> = ({
  customerData,
  isLoading,
  updateCustomerDetails,
  refreshCustomerData,
  onAddSegment,
  onAddRoutes,
  onRemoveSegment,
  onRemoveRoute,
}) => {
  const { ledgerMap, infoMap, assignedInfoMap, isLoadingLedger } =
    useGrowCustomerDetailsLedger({
      customerData,
      refreshCustomerData,
    });

  return (
    <div className="grow-customer-details-container grow-customer-details-ledger">
      <div className="grow-customer-details-ledger-details primary-font-semibold">
        <div className="grow-customer-details-ledger-details-container">
          <span className="primary-font-regular seller-font-size-regular grow-customer-details-grey-color-text">
            Credit Limit
          </span>
          {isLoading ? (
            <Skeleton animation="wave" variant="text" width={50} height={18} />
          ) : (
            <span className="primary-font-regular seller-font-size-heading-large">
              {getFormattedAmount(ledgerMap?.credit ?? 0)}
            </span>
          )}
        </div>
        <div className="grow-customer-details-ledger-details-container">
          <span className="primary-font-regular seller-font-size-regular grow-customer-details-grey-color-text">
            Opening Balance
          </span>
          {isLoadingLedger ? (
            <Skeleton animation="wave" variant="text" width={50} height={18} />
          ) : (
            <span className="primary-font-regular seller-font-size-heading-large">
              {getFormattedAmount(ledgerMap?.openingBal ?? 0)}
            </span>
          )}
        </div>
        <div className="grow-customer-details-ledger-details-container">
          <span className="primary-font-semibold seller-font-size-regular grow-customer-details-grey-color-text">
            {ledgerMap?.outStandingBalance && ledgerMap?.outStandingBalance > 0
              ? 'To Receive'
              : 'To Pay'}
          </span>
          {isLoadingLedger ? (
            <Skeleton animation="wave" variant="text" width={50} height={18} />
          ) : (
            <span
              className={`primary-font-regular seller-font-size-heading-large ${
                ledgerMap?.outStandingBalance &&
                ledgerMap?.outStandingBalance > 0
                  ? 'grow-customer-details-receive'
                  : 'grow-customer-details-pay'
              }`}
            >
              {getFormattedAmount(
                Math.abs(ledgerMap?.outStandingBalance ?? 0) ?? 0
              )}
            </span>
          )}
        </div>
      </div>
      <div className="grow-customer-details-info">
        <span className="primary-font-semibold seller-font-size-regular primary-font-bold grow-customer-details-grey-color grow-customer-details-upper-case">
          Customer Details
        </span>
        <div className="grow-customer-details-divider" />
        <div className="grow-customer-details-ledger-details-row">
          <div className="grow-customer-details-info-column">
            {infoMap?.map((i) => {
              return (
                <div className="grow-customer-details-info-column-container">
                  <span className="primary-font-semibold seller-font-size-regular grow-customer-details-info-column-span font-14-regular-tertiary">
                    {i?.label}
                  </span>
                  {isLoading ? (
                    <Skeleton
                      animation="wave"
                      variant="text"
                      width={170}
                      height={16}
                      sx={{ padding: '3px 0' }}
                    />
                  ) : (
                    <input
                      name={i?.name}
                      value={i?.value}
                      placeholder="-"
                      disabled={i?.disable}
                      className="primary-font-regular seller-font-size-regular grow-customer-details-info-column-input"
                      onChange={(e) =>
                        updateCustomerDetails(i?.name, e?.target?.value)
                      }
                    />
                  )}
                </div>
              );
            })}
          </div>
          <div className="grow-customer-details-info-column">
            <div className="grow-customer-details-info-column-container">
              <span className="primary-font-semibold seller-font-size-regular grow-customer-details-info-column-span font-14-regular-tertiary">
                Segments
              </span>
              {isLoading ? (
                <Skeleton
                  animation="wave"
                  variant="text"
                  width={170}
                  height={16}
                  sx={{ padding: '3px 0' }}
                />
              ) : (
                <div className="segment_list">
                  <div className="segmentlist_data_sec grow">
                    <ul>
                      {assignedInfoMap?.[0]?.value
                        ?.slice(0, 2)
                        ?.map((segment, index) => (
                          <li
                            key={index}
                            className="primary-font-regular segment_item"
                            title={segment?.label}
                            style={{
                              backgroundColor: '#f0f0f0',
                              border: '1px solid #f0f0f0',
                            }}
                          >
                            {segment?.label?.length > 15
                              ? `${segment?.label?.slice(0, 15)}...`
                              : segment?.label}
                          </li>
                        ))}
                    </ul>
                    {assignedInfoMap?.[0]?.value?.length > 2 && (
                      <Popup
                        on={'hover'}
                        trigger={
                          <span className="grow-customer-details-popup-trigger seller-font-size-small primary-font-regular">
                            + {assignedInfoMap?.[0]?.value?.length - 2}
                          </span>
                        }
                      >
                        <div className="grow-customer-details-popup seller-font-size-small primary-font-regular">
                          {assignedInfoMap?.[0]?.value
                            ?.slice(2)
                            ?.map((segment, index) => (
                              <div>
                                <span key={index}>{segment?.label}</span>
                              </div>
                            ))}
                        </div>
                      </Popup>
                    )}
                    <CustomSvg
                      svg={SHARED_SVGS.AddCircleComp}
                      colors={{
                        fill: '#32A7E8',
                      }}
                      className={`head_sec_icon`}
                      onClick={onAddSegment}
                      width={16}
                      height={16}
                    />
                    {assignedInfoMap[0]?.value?.length > 0 && (
                      <CustomSvg
                        svg={SHARED_SVGS.DeleteIcon}
                        colors={{
                          fill: '#dd360c',
                        }}
                        width={13}
                        height={13}
                        className={`head_sec_icon`}
                        onClick={onRemoveSegment}
                      />
                    )}
                  </div>
                </div>
              )}
            </div>
            <div className="grow-customer-details-info-column-container">
              <span className="primary-font-semibold seller-font-size-regular grow-customer-details-info-column-span font-14-regular-tertiary">
                Routes
              </span>
              {isLoading ? (
                <Skeleton
                  animation="wave"
                  variant="text"
                  width={170}
                  height={16}
                  sx={{ padding: '3px 0' }}
                />
              ) : (
                <div className="segment_list">
                  <div className="segmentlist_data_sec grow">
                    <ul>
                      {assignedInfoMap?.[1]?.value
                        ?.slice(0, 2)
                        ?.map((segment, index) => (
                          <li
                            key={index}
                            className="primary-font-regular segment_item"
                            title={segment?.label}
                            style={{
                              backgroundColor: '#f0f0f0',
                              border: '1px solid #f0f0f0',
                            }}
                          >
                            {segment?.label?.length > 15
                              ? `${segment?.label?.slice(0, 15)}...`
                              : segment?.label}
                          </li>
                        ))}
                    </ul>
                    {assignedInfoMap?.[1]?.value?.length > 2 && (
                      <div
                        className="more_segment_wrapper"
                        style={{ marginBottom: 3 }}
                      >
                        <span className="grow-customer-details-popup-trigger seller-font-size-small primary-font-regular">
                          + {assignedInfoMap?.[1]?.value?.length - 2}
                        </span>
                        <div className="hover_segments">
                          <ul>
                            {assignedInfoMap?.[1]?.value
                              ?.slice(2)
                              ?.map((segment, index) => (
                                <li
                                  className="primary-font-regular"
                                  key={index}
                                >
                                  {segment?.label}
                                </li>
                              ))}
                          </ul>
                        </div>
                      </div>
                    )}
                    <CustomSvg
                      svg={SHARED_SVGS.AddCircleComp}
                      colors={{
                        fill: '#32A7E8',
                      }}
                      className={`head_sec_icon`}
                      onClick={onAddRoutes}
                      width={16}
                      height={16}
                    />
                    {assignedInfoMap[1]?.value?.length > 0 && (
                      <CustomSvg
                        svg={SHARED_SVGS.DeleteIcon}
                        colors={{
                          fill: '#dd360c',
                        }}
                        className={`head_sec_icon`}
                        onClick={onRemoveRoute}
                        width={13}
                        height={13}
                      />
                    )}
                  </div>
                </div>
              )}
            </div>
            <div className="grow-customer-details-info-column-container">
              <span className="primary-font-semibold seller-font-size-regular grow-customer-details-info-column-span font-14-regular-tertiary">
                Team Members
              </span>
              {isLoading ? (
                <Skeleton
                  animation="wave"
                  variant="text"
                  width={170}
                  height={16}
                  sx={{ padding: '3px 0' }}
                />
              ) : (
                <AutoCompleteInput
                  name={assignedInfoMap[2]?.name}
                  inputVal={assignedInfoMap[2]?.value}
                  onBlur={assignedInfoMap[2]?.onBlur}
                  onOpen={assignedInfoMap[2]?.onOpen}
                  options={assignedInfoMap[2]?.options}
                  isUpdatingVal={assignedInfoMap[2]?.isUpdatingVal}
                  isLoadingOptions={assignedInfoMap[2]?.isLoadingOptions}
                />
              )}
            </div>
            <div className="grow-customer-details-info-column-container">
              <span className="primary-font-semibold seller-font-size-regular grow-customer-details-info-column-span font-14-regular-tertiary">
                CFAs
              </span>
              {isLoading ? (
                <Skeleton
                  animation="wave"
                  variant="text"
                  width={170}
                  height={16}
                  sx={{ padding: '3px 0' }}
                />
              ) : (
                <AutoCompleteInput
                  name={assignedInfoMap[3]?.name}
                  inputVal={assignedInfoMap[3]?.value}
                  onBlur={assignedInfoMap[3]?.onBlur}
                  onOpen={assignedInfoMap[3]?.onOpen}
                  options={assignedInfoMap[3]?.options}
                  isUpdatingVal={assignedInfoMap[3]?.isUpdatingVal}
                  isLoadingOptions={assignedInfoMap[3]?.isLoadingOptions}
                />
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="grow-customer-details-info">
        <span className="seller-font-size-regular primary-font-bold grow-customer-details-grey-color grow-customer-details-upper-case">
          Customer Lifecycle Group
        </span>
        <div className="grow-customer-details-divider" />
        <GrowCustomerDetailsLedgerLifecycle
          customerData={customerData}
          refreshCustomerData={refreshCustomerData}
        />
      </div>
    </div>
  );
};
