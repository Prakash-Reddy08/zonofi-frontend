import React, { useEffect, useRef } from 'react';
import { SVGS } from '@zonofi/commerce-design-system';
import {
  DynamicSegmentActions,
} from '@zonofi/seller-rtk-store';
import { CustomSvg, SHARED_SVGS,  } from '@zonofi/shared';
import { Button } from '@mui/material';

interface CreateSegmentDropdownProps {
  popup: boolean;
  setPopup: React.Dispatch<React.SetStateAction<boolean>>;
  setSelectedAction: React.Dispatch<React.SetStateAction<string>>;
  selectedAction: string;
  goToCreateSegment: () => void
}

export const CreateSegmentDropdown: React.FC<CreateSegmentDropdownProps> = ({
  popup,
  setPopup,
  setSelectedAction,
  selectedAction,
  goToCreateSegment
}) => {
  const dropdownRef = useRef(null);



  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setPopup(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div ref={dropdownRef} style={{ position: 'relative' }}>
      <div
        className="create-customer-button"
        onClick={() => {
          // setPopup(!popup);
          goToCreateSegment()
        }}
      >
        <Button
          variant="outlined"
          startIcon={
            <img
              src={SHARED_SVGS.AddCircleIconBlue}
              width={18}
              height={18}
              alt=""
            />
          }
          endIcon={
            <img
              src={SHARED_SVGS.ArrowDownBlue}
              alt=""
              style={{
                transition: 'transform 0.3s ease',
                transform: popup ? 'rotate(180deg)' : 'rotate(0deg)',
              }}
            />
          }

          sx={{
            color: '#33A7E8',
            textTransform: 'none',
            backgroundColor: popup ? '#e8f4fb' : '#e8f4fb',
            borderColor: popup ? '#78c4ef' : 'transparent',
            '&:hover': {
              backgroundColor: '#e0f2fe',
              borderColor: '#33A7E8',
            },
            fontSize: {
              xs: 14,
              sm: 14,
              md: 14, 
              lg: 14,
              xl: 16,
            },
          }}
        >
          <span className="primary-font-semibold">Create Segments</span>
        </Button>
      </div>
      {/* {popup && (
        <div className="primary-font-regular create-customer-pop-up">
          <div
            className="create-customer-pop-up-item customer-list-add-customer-button-text"
            onClick={() => {
              setSelectedAction(
                selectedAction === DynamicSegmentActions.CreateSegment
                  ? ''
                  : DynamicSegmentActions.CreateSegment
              );
              goToCreateSegment()
              setPopup(false);
     
            }}
          >
            <CustomSvg
              svg={SVGS.AddCircleBlackIcon}
              width={18}
              height={18}
              colors={{
                fill: '#000',
              }}
            />
            <div
              style={{ paddingLeft: 8, fontSize: 16, fontFamily: 'inherit' }}
            >
              {DynamicSegmentActions.CreateSegment}
            </div>
          </div>
        </div>
      )} */}
    </div>
  );
};
