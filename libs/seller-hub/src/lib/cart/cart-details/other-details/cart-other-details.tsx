import React from 'react';
import './cart-other-details.scss';
import { SVGS } from '@zonofi/seller-hub/assets';
import { Divider } from '@zonofi/seller-hub/components';
import { TouchableOpacity } from '@zonofi/seller-hub/common';
import { TextFieldComp } from './text-field-comp';
import { useCartOtherDetails } from '../../hooks/use-cart-other-details';

interface CartOtherDetailsProps {
  onLocationClick: () => void;
}

export const CartOtherDetails: React.FC<CartOtherDetailsProps> = ({
  onLocationClick,
}) => {
  const {
    otherDetailsCard,
    inputValues,
    handleChange,
    onSaveDetails,
    isSaveDisabled,
  } = useCartOtherDetails();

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
            <TextFieldComp
              key={'terms'}
              item={{ key: 'terms', label: 'Terms & Conditions' }}
              value={inputValues.termsAndConditions ?? ''}
              onChange={handleChange('termsAndConditions')}
            />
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
