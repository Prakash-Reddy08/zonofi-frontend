import React, { useEffect } from 'react';
import { Text } from 'react-native';
import { SVGS } from '@zonofi/commerce-design-system';
import {
  CustomerActions,
  
} from '@zonofi/seller-rtk-store';
import { CustomSvg, SHARED_SVGS } from '@zonofi/shared';
import Icon from 'react-native-easy-icon';
import { Button } from '@mui/material';
import './waba-create-dropdown.scss';

interface WABACreateDropdownProps {
  dropdownRef: React.RefObject<HTMLDivElement>;
  popup: boolean;
  setPopup: React.Dispatch<React.SetStateAction<boolean>>;
  setIsWabaOpen: React.Dispatch<React.SetStateAction<boolean>>;
  setIsWabaSetupDrawerOpen: React.Dispatch<React.SetStateAction<boolean>>;
 
}

export const WABACreateDropdown: React.FC<WABACreateDropdownProps> = ({
  dropdownRef,
  popup,
  setPopup,
  setIsWabaOpen,
  setIsWabaSetupDrawerOpen,
}) => {


  return (
    <div ref={dropdownRef} className="waba-dropdown-container">
      <div
        className="create-customer-button tour-add-customer-selector"
        onClick={() => {
          setPopup(!popup);
        }}
      >
        <Button
          variant="outlined"
          startIcon={
            <img
              src={SHARED_SVGS.RefreshIconCampaign}
              width={18}
              height={18}
              alt=""
            />
          }
          // endIcon={
          //   <img
          //     src={SHARED_SVGS.RefreshIconCampaign}
          //     alt=""
          //     style={{
          //       transition: 'transform 0.3s ease',
          //       transform: popup ? 'rotate(180deg)' : 'rotate(0deg)',
          //     }}
          //   />
          // }
          sx={{
            // borderColor: '#78c4ef',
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
          <span className="primary-font-semibold">Add WABA</span>
        </Button>
      </div>
      {popup && (
        <div className="create-customer-pop-up" style={{ 
          display: 'block', 
          position: 'absolute', 
          zIndex: 1000,
          right: 0,  // Align to the right
          left: 'auto' // Override any left alignment
        }}>
           <div
            className="create-customer-pop-up-item"
            onClick={() => {
              setPopup(false);
              setIsWabaOpen(true);
            }}
          >
            <img
              src={SHARED_SVGS.ConnectIcon}
              width={20}
              height={20}
              alt=""
            />
            <Text
              style={[
                { paddingLeft: 8, fontSize: 16 },
                {
                  paddingLeft: 8,
                },
              ]}
            >
              Connect WABA
            </Text>
          </div>
          <div
            className="create-customer-pop-up-item customer-list-add-customer-button-text tour-customer-dropdown-add-button"
            onClick={() => {
              setPopup(false);
              setIsWabaSetupDrawerOpen(true);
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
            <Text style={[{ paddingLeft: 8, fontSize: 16 }]}>
             Add WABA
            </Text>
          </div>
         
         
        </div>
      )}
    </div>
  );
};