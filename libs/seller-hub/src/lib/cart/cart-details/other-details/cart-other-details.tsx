import React, { useCallback, useMemo, useState } from 'react';
import './cart-other-details.scss';
import { SVGS } from '@zonofi/seller-hub/assets';
import { Divider } from '@zonofi/seller-hub/components';
import { TouchableOpacity } from '@zonofi/seller-hub/common';
import { useOrderNote } from '@zonofi/seller-hub/order';

const toLabel = (key: string) =>
  key.replace(/([A-Z])/g, ' $1').replace(/^./, (str) => str.toUpperCase());

export const CartOtherDetails: React.FC = () => {
  const { orderNoteFromEditor: orderNote } = useOrderNote();

  const [inputValues, setInputValues] = useState<Record<string, string>>({});

  const { noteData, requiredKeys } = useMemo(() => {
    if (!orderNote?.properties) {
      return {
        noteData: [],
        requiredKeys: [],
      };
    }

    const data = Object.keys(orderNote.properties).map((key) => ({
      key,
      lable: toLabel(key),
      required: orderNote.required?.includes(key) ?? false,
    }));

    return {
      noteData: data,
      requiredKeys: data
        .filter((item) => item.required)
        .map((item) => item.key),
    };
  }, [orderNote]);

  const isSaveDisabled = useMemo(() => {
    return requiredKeys.some((key) => !inputValues[key]?.trim());
  }, [requiredKeys, inputValues]);

  const otherDetailsCard = useMemo(
    () => [
      {
        key: 'note',
        title: 'Notes (Custom)',
        data: noteData,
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
    ],
    [noteData]
  );

  const handleChange = useCallback(
    (key: string) => (e: React.ChangeEvent<HTMLInputElement>) => {
      setInputValues((prev) => ({
        ...prev,
        [key]: e.target.value,
      }));
    },
    []
  );

  const onSaveDetails = () => {
    console.log('inputValues-=-==--=<>>>', inputValues);
  };

  return (
    <div className="other-details-container">
      <div className="other-details-view">
        {otherDetailsCard.map((item) => {
          return (
            <div key={item.key} className="other-details-info">
              <span className="other-details-info--title font-semibold">
                {item?.title}
              </span>
              <Divider />
              <div className="other-details-sub-view">
                {item?.data.map((subItem) => (
                  <div key={subItem.key}>
                    <div className="other-details-sub-view-lable">
                      <span className="other-details-sub-view-lable-text font-semibold">
                        {subItem?.lable}
                      </span>
                      {subItem?.required && (
                        <div className="other-details-info-required">{'*'}</div>
                      )}
                    </div>

                    <div className="other-details-input-wrapper">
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
                        value={inputValues[subItem.key] ?? ''}
                        onChange={handleChange(subItem.key)}
                        onClick={(e) => e.stopPropagation()}
                        className="other-details-input-wrapper--text-input font-regular"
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

        <div className="other-details-info">
          <span className="other-details-info--title font-semibold">
            {'Additional Settings'}
          </span>
          <div className="other-details-sub-view">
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
              <div className="other-details-input-wrapper">
                <input
                  type="text"
                  placeholder={`Enter T&C`}
                  value={inputValues.termsAndConditions ?? ''}
                  onChange={handleChange('termsAndConditions')}
                  onClick={(e) => e.stopPropagation()}
                  className="other-details-input-wrapper--text-input font-regular"
                />
              </div>
            </div>
          </div>
        </div>

        <TouchableOpacity
          className="other-details-save-view"
          onPress={onSaveDetails}
          disabled={isSaveDisabled}
        >
          <span className="other-details-save-view-text font-semibold">
            {'Save Details'}
          </span>
        </TouchableOpacity>
      </div>
    </div>
  );
};
