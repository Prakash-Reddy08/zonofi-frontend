import React from 'react';
import './cart-other-details.scss';
import { SVGS } from '@zonofi/seller-hub/assets';
import { Divider } from '@zonofi/seller-hub/components';
import { TouchableOpacity } from '@zonofi/seller-hub/common';

export const CartOtherDetails: React.FC = () => {
  const otherDetailsCard = [
    {
      key: 'note',
      title: 'Notes (Custom)',
      data: [
        {
          key: 'remarks',
          lable: 'Remarks',
          required: true,
        },
        {
          key: 'orderType',
          lable: 'Order Type',
          required: true,
        },
      ],
    },
    {
      key: 'details',
      title: 'Other Details',
      data: [
        {
          key: 'poNumber',
          lable: 'PO Number',
          required: false,
        },
        {
          key: 'permanentAddress',
          lable: 'Permanent Address',
          required: false,
        },
        {
          key: 'location',
          lable: 'Location',
          required: false,
          icon: SVGS.MapIcon,
        },
      ],
    },
  ];

  return (
    <div className="other-details-container">
      <div className="other-details-info-view">
        {otherDetailsCard.map((item) => {
          return (
            <div key={item.key} className="other-details-info-card">
              <span className="other-details-info-card--title font-semibold">
                {item?.title}
              </span>
              <Divider />
              <div className="other-details-info-card--sub-view">
                {item?.data.map((subItem) => (
                  <div key={subItem.key}>
                    <div className="other-details-info-card--sub-view-lable">
                      <span className="other-details-info-card--sub-view-lable-text font-semibold">
                        {subItem?.lable}
                      </span>
                      {subItem?.required && (
                        <div className="other-details-info-card-required">
                          {'*'}
                        </div>
                      )}
                    </div>

                    <div className="other-details-info-card--sub-view-input-wrapper">
                      {subItem?.icon && (
                        <>
                          <img
                            src={subItem?.icon}
                            className="input-icon-view"
                          />
                          <div className="input-divider-view" />
                        </>
                      )}
                      <input
                        type="text"
                        placeholder={`Enter ${subItem?.lable}`}
                        // value={''}
                        onChange={(e) => {
                          e.stopPropagation();
                        }}
                        onClick={(e) => e.stopPropagation()}
                        className="other-details-info-card--sub-view-input-wrapper--text-input font-regular"
                      />
                    </div>
                    {subItem?.key === 'location' && (
                      <div className="other-details-location-view">
                        <img src={SVGS.InputInfo} />
                        <span className="other-details-location-view-text font-regular">
                          {'Find location in maps.'}
                        </span>
                        <TouchableOpacity>
                          <span className="other-details-location-view-text click-text font-regular">{`click here`}</span>
                        </TouchableOpacity>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          );
        })}

        <div className="other-details-info-card">
          <span className="other-details-info-card--title font-semibold">
            {'Additional Settings'}
          </span>
          <div className="other-details-info-card--sub-view">
            <TouchableOpacity className="other-details-addition-card">
              <img src={SVGS.UncheckedBox} width={20} height={20} />
              <div>
                <span className="other-details-addition-card-text font-semibold">
                  {'Collect payment on order checkout'}
                </span>
                <div className="other-details-addition-card-sub-text font-regular">
                  {
                    'If checked, payment will be requested once the order is submitted.'
                  }
                </div>
              </div>
            </TouchableOpacity>
            <Divider />
            <div>
              <span className="other-details-addition-card-text font-semibold">
                {'Terms & Conditions'}
              </span>
              <div className="other-details-info-card--sub-view-input-wrapper">
                <input
                  type="text"
                  placeholder={`Enter T&C`}
                  // value={''}
                  onChange={(e) => {
                    e.stopPropagation();
                  }}
                  onClick={(e) => e.stopPropagation()}
                  className="other-details-info-card--sub-view-input-wrapper--text-input font-regular"
                />
              </div>
            </div>
          </div>
        </div>

        <TouchableOpacity className="other-details-save-view">
          <span className="other-details-save-view-text font-semibold">
            {'Save Details'}
          </span>
        </TouchableOpacity>
      </div>
    </div>
  );
};
