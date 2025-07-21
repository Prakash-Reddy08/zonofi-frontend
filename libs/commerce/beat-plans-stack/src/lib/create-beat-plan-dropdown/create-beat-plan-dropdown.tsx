import React, { useEffect, useRef, useState } from 'react';
import { SVGS } from '@zonofi/commerce-design-system';
import {
  ALL_ROUTES,
  CFA_COMMERCE_APP_ROUTES,
  CustomSvg,
  SHARED_SVGS,
} from '@zonofi/shared';
import Icon from 'react-native-easy-icon';
import { Button } from '@mui/material';
import { useNavigate } from 'react-router-dom';

interface CreateBeatPlanProps {
  popup: boolean;
  setPopup: React.Dispatch<React.SetStateAction<boolean>>;
}

export const CreateBeatPlanDropdown: React.FC<CreateBeatPlanProps> = ({
  popup,
  setPopup,
}) => {
  const dropdownRef = useRef<HTMLDivElement>(null);
  const [showSubPopup, setShowSubPopup] = useState(false);
  const [showSubPopupBulk, setShowSubPopupBulk] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setPopup(false);
        setShowSubPopup(false);
        setShowSubPopupBulk(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [setPopup]);

  const handleCreateClick = () => {
    setShowSubPopupBulk(false);
    setShowSubPopup((prev) => !prev);
  };

  const handleByRoutes = () => {
    navigate(CFA_COMMERCE_APP_ROUTES.FIELD_OPS_BEAT_PLAN_ROUTE);
    setPopup(false);
  };

  const handleByCustomers = () => {
    navigate(CFA_COMMERCE_APP_ROUTES.FIELD_OPS_BEAT_PLAN_CUSTOMER);
    setPopup(false);
  };

  const handleBulkUpload = () => {
    setShowSubPopup(false);
    setShowSubPopupBulk(() => !showSubPopupBulk);
  };

  const handleBulkUploadCustomer = () => {
    navigate(`${ALL_ROUTES.BEAT_UPLOAD_SCREEN.path}?type=customer`);
    setPopup(false);
  };

  const handleBulkUploadRoutes = () => {
    navigate(`${ALL_ROUTES.BEAT_UPLOAD_SCREEN.path}?type=route`);
    setPopup(false);
  };

  return (
    <div ref={dropdownRef} style={{ position: 'relative' }}>
      <div
        className="create-customer-button tour-add-customer-selector"
        onClick={() => setPopup((prev) => !prev)}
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
            backgroundColor: '#e8f4fb',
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
          <span className="primary-font-semibold">Create Beat Plan</span>
        </Button>
      </div>

      {popup && (
        <div
          className="primary-font-regular create-customer-pop-up"
          style={{
            position: 'absolute',
            top: '100%',
            right: 0,
            zIndex: 10,
            marginLeft: '-22px',
          }}
        >
          <div
            className="create-customer-pop-up-item customer-list-add-customer-button-text"
            onClick={handleByRoutes}
            style={{ cursor: 'pointer' }}
          >
            <div className="create-customer-popup-container">
              <div className="create-customer-popup-container-left">
                <img src={SHARED_SVGS.BeatPlanIcon} alt="Create Icon" />
                <div
                  style={{
                    paddingLeft: 8,
                    fontSize: 16,
                    fontFamily: 'inherit',
                  }}
                >
                  Create by Route
                </div>
              </div>
              <img
                src={SHARED_SVGS.ArrowDownDark}
                alt=""
                style={{
                  transition: 'transform 0.3s ease',
                  transform: showSubPopup ? 'rotate(180deg)' : 'rotate(0deg)',
                }}
              />
            </div>
          </div>

          <div
            className="create-customer-pop-up-item customer-list-add-customer-button-text"
            onClick={handleByCustomers}
            style={{ cursor: 'pointer' }}
          >
            <div className="create-customer-popup-container">
              <div className="create-customer-popup-container-left">
                <img src={SHARED_SVGS.BeatPlanIcon} alt="Create Icon" />
                <div
                  style={{
                    paddingLeft: 8,
                    fontSize: 16,
                    fontFamily: 'inherit',
                  }}
                >
                  Create by Customer
                </div>
              </div>
              <img
                src={SHARED_SVGS.ArrowDownDark}
                alt=""
                style={{
                  transition: 'transform 0.3s ease',
                  transform: showSubPopup ? 'rotate(180deg)' : 'rotate(0deg)',
                }}
              />
            </div>
          </div>

          <div
            className="create-customer-pop-up-item"
            onClick={handleBulkUploadRoutes}
            style={{ cursor: 'pointer' }}
          >
            <div className="create-customer-popup-container">
              <div className="create-customer-popup-container-left">
                <CustomSvg
                  svg={SVGS.BulkUploadIcon}
                  width={18}
                  height={18}
                  colors={{
                    fill: '#000',
                  }}
                />
                <div
                  style={{
                    paddingLeft: 8,
                    fontSize: 16,
                    fontFamily: 'inherit',
                  }}
                >
                  Bulk Upload by Route
                </div>
              </div>
            </div>
            <img
              src={SHARED_SVGS.ArrowDownDark}
              alt=""
              style={{
                transition: 'transform 0.3s ease',
                transform: showSubPopupBulk ? 'rotate(180deg)' : 'rotate(0deg)',
              }}
            />
          </div>

          <div
            className="create-customer-pop-up-item"
            onClick={handleBulkUploadCustomer}
            style={{ cursor: 'pointer' }}
          >
            <div className="create-customer-popup-container">
              <div className="create-customer-popup-container-left">
                <CustomSvg
                  svg={SVGS.BulkUploadIcon}
                  width={18}
                  height={18}
                  colors={{
                    fill: '#000',
                  }}
                />
                <div
                  style={{
                    paddingLeft: 8,
                    fontSize: 16,
                    fontFamily: 'inherit',
                  }}
                >
                  Bulk Upload by Customer
                </div>
              </div>
            </div>
            <img
              src={SHARED_SVGS.ArrowDownDark}
              alt=""
              style={{
                transition: 'transform 0.3s ease',
                transform: showSubPopupBulk ? 'rotate(180deg)' : 'rotate(0deg)',
              }}
            />
          </div>
        </div>
      )}
    </div>
  );
};
