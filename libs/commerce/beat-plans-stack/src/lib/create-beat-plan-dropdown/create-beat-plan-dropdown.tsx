import React, { useState } from 'react';
import Popup from 'reactjs-popup';
import { SVGS } from '@zonofi/commerce-design-system';
import {
  ALL_ROUTES,
  CFA_COMMERCE_APP_ROUTES,
  CustomSvg,
  SHARED_SVGS,
} from '@zonofi/shared';
import { Button } from '@mui/material';
import { useNavigate } from 'react-router-dom';

interface CreateBeatPlanProps {
  popup?: boolean;
  setPopup?: React.Dispatch<React.SetStateAction<boolean>>;
}

export const CreateBeatPlanDropdown: React.FC<CreateBeatPlanProps> = ({
  popup,
  setPopup,
}) => {
  const [showSubPopup, setShowSubPopup] = useState(false);
  const [showSubPopupBulk, setShowSubPopupBulk] = useState(false);
  const navigate = useNavigate();

  const handleByRoutes = () => {
    navigate(CFA_COMMERCE_APP_ROUTES.FIELD_OPS_BEAT_PLAN_ROUTE);
  };

  const handleByCustomers = () => {
    navigate(CFA_COMMERCE_APP_ROUTES.FIELD_OPS_BEAT_PLAN_CUSTOMER);
  };

  const handleBulkUploadCustomer = () => {
    navigate(`${ALL_ROUTES.BEAT_UPLOAD_SCREEN.path}?type=customer`);
  };

  const handleBulkUploadRoutes = () => {
    navigate(`${ALL_ROUTES.BEAT_UPLOAD_SCREEN.path}?type=route`);
  };

  return (
    <Popup
      trigger={
        <div className="create-customer-button tour-add-customer-selector">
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
                  transform: 'rotate(0deg)',
                }}
              />
            }
            sx={{
              color: '#33A7E8',
              textTransform: 'none',
              backgroundColor: '#e8f4fb',
              borderColor: 'transparent',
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
      }
      position="bottom left"
      closeOnDocumentClick
      nested
      arrow={false}
      onOpen={() => {
        setShowSubPopup(false);
        setShowSubPopupBulk(false);
      }}
    >
      <div className="primary-font-regular create-customer-pop-up">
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
    </Popup>
  );
};
