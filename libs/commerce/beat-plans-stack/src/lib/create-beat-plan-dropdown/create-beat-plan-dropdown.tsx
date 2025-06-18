import React, { useEffect, useRef } from 'react';
import { SVGS } from '@zonofi/commerce-design-system';
import { CustomSvg, SHARED_SVGS } from '@zonofi/shared';
import Icon from 'react-native-easy-icon';
import { Button } from '@mui/material';

interface CreateBeatPlanProps {
  popup: boolean;
  setPopup: React.Dispatch<React.SetStateAction<boolean>>;
}

export const CreateBeatPlanDropdown: React.FC<CreateBeatPlanProps> = ({
  popup,
  setPopup,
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
        className="create-customer-button tour-add-customer-selector"
        onClick={() => {
          setPopup(!popup);
        }}
      >
        <Button
          variant="outlined"
          startIcon={
            <SHARED_SVGS.AddCircleUnfilled
              color="#33a7e8"
              width={18}
              height={18}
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
              xs: 14, // Default for extra small screens
              sm: 14, // Small screens
              md: 14, // Medium screens
              lg: 14, // Large screens (up to 1440px)
              xl: 16, // Extra large screens (1441px and above)
            },
          }}
        >
          <span className="primary-font-semibold">Create Beat Plan</span>
        </Button>
      </div>
      {popup && (
        <div className="primary-font-regular create-customer-pop-up">
          <div
            className="create-customer-pop-up-item customer-list-add-customer-button-text"
            onClick={() => {
              setPopup(false);
            }}
          >
            <img src={SHARED_SVGS.BeatPlanIcon} alt="" />
            <div
              style={{ paddingLeft: 8, fontSize: 16, fontFamily: 'inherit' }}
            >
              Create
            </div>
          </div>

          <div className="create-customer-pop-up-item" onClick={() => {}}>
            <CustomSvg
              svg={SVGS.BulkUploadIcon}
              width={18}
              height={18}
              colors={{
                fill: '#000',
              }}
            />
            <div
              style={{ paddingLeft: 8, fontSize: 16, fontFamily: 'inherit' }}
            >
              Bulk Upload
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
