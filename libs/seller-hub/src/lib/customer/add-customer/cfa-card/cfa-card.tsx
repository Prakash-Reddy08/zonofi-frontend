import React from 'react';
import { CfaData } from '@zonofi/zono-money-store';
import { TouchableOpacity } from '../../../common';
import { SVGS } from '../../../assets';
import { hash } from '@zonofi/common/functions';
import { Divider } from '../../../components';
import './cfa-card.scss';

interface CFACardProps {
  data: CfaData;
  isDisabled?: boolean;
  onCfaSelect?: (cfa: CfaData) => void;
  onAssignDivisions?: () => void;
  isSelected?: boolean;
}

const cfaColors = [
  { background: '#FFD1DC' },
  { background: '#DCE1EA' },
  { background: '#E2F8F5' },
  { background: '#E2F1F8' },
  { background: '#F8E2E2' },
  { background: '#FDF6D6' },
];

export const CFACard: React.FC<CFACardProps> = ({
  data,
  isDisabled = false,
  onCfaSelect,
  onAssignDivisions,
  isSelected,
}) => {
  const selectedColor = cfaColors[hash(data?.supplierName, cfaColors.length)];

  return (
    <div className="cfa-item__container">
      <TouchableOpacity
        key={data?.id}
        className="cfa-item__view"
        onPress={() => onCfaSelect?.(data)}
        disabled={isDisabled}
      >
        <img src={isSelected ? SVGS.CheckboxBlack : SVGS.UncheckedBox} />
        <div
          className="cfa-item__view--cfa-icon"
          style={{ backgroundColor: selectedColor.background }}
        >
          <img src={SVGS.CfasIcon} />
        </div>

        <div className="cfa-item__info">
          <div className="cfa-item__info--title font-semibold">
            {data?.supplierName}
          </div>
          <div className="cfa-item__info--phone">
            <img src={SVGS.PhoneIcon} />
            <div className="cfa-item__info--sub-title font-regular">
              {data?.phone?.slice(2)}
            </div>
          </div>
        </div>
      </TouchableOpacity>
      {isSelected && (
        <>
          <Divider className="cfa-item--divider-style" />
          <TouchableOpacity
            className="cfa-item---bottom-view"
            onPress={onAssignDivisions}
          >
            <img src={SVGS.AddCircle} />
            <div className="cfa-item---bottom-view__text font-semibold">
              {'Assign Divisions'}
            </div>
          </TouchableOpacity>
        </>
      )}
    </div>
  );
};
