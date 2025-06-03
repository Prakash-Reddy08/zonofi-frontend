import React from 'react';
import { SVGS } from '../../Assets';
import { ZoButton } from '@zonofi/zo-components';
import './other-details.scss';
import { currencyOptionsNew } from '../constants';
interface OtherDetailsProps {
  onEdit: () => void;
  currency: string;
  timeZone: string;
  language: string;
}
export const OtherDetails: React.FC<OtherDetailsProps> = ({
  onEdit,
  currency,
  timeZone,
  language,
}) => {
  return (
    <div className="other-details-card">
      <div className="other-details-header">
        <div className="other-details-title primary-font-regular">
          <img src={SVGS.GSTDoc} alt="" />
          Other Details
        </div>
        <ZoButton
          className="edit-button"
          label={'Edit Details'}
          onClick={onEdit}
          variant="secondary"
        />
      </div>
      <div className="other-details-divider" />
      <div className="other-details-info">
        <div className="other-details-currency">
          <div className="other-details-currency-title primary-font-regular">
            Currency
          </div>
          <div className="other-details-currency-value primary-font-regular">
            {currencyOptionsNew.find((i) => i.value === currency)?.label ||
              currency}
          </div>
        </div>
        <div className="other-details-timezone">
          <div className="other-details-timezone-title primary-font-regular">
            Time Zone
          </div>
          <div className="other-details-timezone-value primary-font-regular">
            {timeZone}
          </div>
        </div>
        <div className="other-details-timezone">
          <div className="other-details-timezone-title primary-font-regular">
            Language
          </div>
          <div className="other-details-timezone-value primary-font-regular">
            {language === 'en' ? 'English' : 'Hindi'}
          </div>
        </div>
      </div>
    </div>
  );
};
