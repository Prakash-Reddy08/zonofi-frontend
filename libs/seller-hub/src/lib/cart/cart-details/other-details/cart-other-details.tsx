import React from 'react';
import './cart-other-details.scss';
import { SVGS } from '../../../assets';
import { Divider, SpinnerLoader } from '../../../components';
import { TouchableOpacity } from '../../../common';
import { TextFieldComp } from './text-field-comp';
import { useCartOtherDetails } from '../../hooks/use-cart-other-details';
import { PoOrderShipping } from '@zonofi/zono-money-store';

interface CartOtherDetailsProps {
  onLocationClick: () => void;
  location?: PoOrderShipping;
  onSaveDetails?: (
    inputValues: Record<string, string>,
    includePaymentLink: boolean
  ) => void;
  isLoading?: boolean;
  isEditable?: boolean;
}

export const CartOtherDetails: React.FC<CartOtherDetailsProps> = ({
  onLocationClick,
  location,
  onSaveDetails,
  isLoading,
  isEditable = true,
}) => {
  const {
    otherDetailsCard,
    inputValues,
    handleChange,
    onSendPaymentLink,
    includePaymentLink,
  } = useCartOtherDetails(location);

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
                  <TextFieldComp
                    key={subItem?.key}
                    item={subItem}
                    value={inputValues[subItem.key] ?? ''}
                    onChange={handleChange(subItem.key)}
                    onLocationClick={onLocationClick}
                    disabled={!isEditable}
                  />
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
            <TouchableOpacity
              className="other-details-addition-card"
              onPress={onSendPaymentLink}
              disabled={!isEditable}
            >
              <img
                src={
                  includePaymentLink ? SVGS.CheckboxBlack : SVGS.UncheckedBox
                }
                width={20}
                height={20}
              />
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
            <TextFieldComp
              key={'terms'}
              item={{ key: 'terms', label: 'Terms & Conditions' }}
              value={inputValues.termsAndConditions ?? ''}
              onChange={handleChange('termsAndConditions')}
              disabled={!isEditable}
            />
          </div>
        </div>

        {isEditable && (
          <TouchableOpacity
            className="other-details-save-view"
            onPress={() => {
              console.log('Saving details...');
              onSaveDetails?.(inputValues, includePaymentLink);
            }}
          >
            {isLoading ? (
              <SpinnerLoader
                className={`other-details-save-view-loader`}
                color={'white'}
                size={18}
              />
            ) : (
              <span className="other-details-save-view-text font-semibold">
                {'Save Details'}
              </span>
            )}
          </TouchableOpacity>
        )}
      </div>
    </div>
  );
};
