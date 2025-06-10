import React, { useState } from 'react';
import { ZoButton } from '@zonofi/zo-components';
import Button from '@mui/material/Button';
import { SVGS } from '../assets';
import './businessCategory.scss';
import { SignUpContainer } from '../sign-up-container/sign-up-container';
import {
  SellerDetails,
  SellerDetailsBusinessCategory,
  getUserData,
  getWorkspaceId,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
// import { finService } from '@zonofi/shared';

interface BusinessCategoryProps {
  goBack: () => void;
  setYourIndustry: () => void;
  sellerDetails: SellerDetails;
  onUpdateValue: (key: string, value: string) => void;
}

const categories = [
  {
    id: SellerDetailsBusinessCategory.BRAND_OR_MANUFACTURER,
    icon: SVGS.BrandManufacturerIcon,
    title: 'Brands/Manufacturer',
    description:
      'You create or own products under a brand and distribute them through a channel/network of distributors or retailers.',
  },
  {
    id: SellerDetailsBusinessCategory.DISTRIBUTOR_OR_WHOLESALER,
    icon: SVGS.DistributionIcon,
    title: 'Distributor/Wholesaler',
    description:
      'You purchase in bulk from brands or manufacturers and supply goods to retailers or smaller distributors.',
  },
  {
    id: SellerDetailsBusinessCategory.RETAILER,
    icon: SVGS.RetailerIcon,
    title: 'Retailer',
    description:
      'You sell products directly to end customers and operate via a physical store, online platform, or both.',
  },
];

export const BusinessCategory: React.FC<BusinessCategoryProps> = ({
  goBack,
  setYourIndustry,
  onUpdateValue,
  sellerDetails,
}) => {
  const [showWarning, setShowWarning] = useState<boolean>(false);
  const userData = useAppSelector(getUserData);
  const workspaceId = useAppSelector(getWorkspaceId);
  return (
    <SignUpContainer customClass="custom">
      <div className="businessDetails">
        <h2 className="primary-font-semibold seller-font-size-heading">
          What is your business category?
        </h2>
        <p className="primary-font-regular">
          Select the option that best describes your business type.
        </p>
        {showWarning && (
          <div
            style={{
              display: 'flex',
              flexDirection: 'row',
              gap: '8px',
              alignItems: 'center',
            }}
          >
            <SVGS.InfoErrorIconComponent />
            <span className="primary-font-regular" style={{ color: '#DD360C' }}>
              Please select a business category
            </span>
          </div>
        )}

        <div className="businessCategory">
          <div className="category_sec">
            {categories.map((cat) => (
              <div
                key={cat.id}
                className={`cat_list ${
                  sellerDetails?.category === cat.id ? 'active' : ''
                }`}
                onClick={() => onUpdateValue('category', cat.id)}
              >
                <span className="radio-icon">
                  {sellerDetails?.category === cat.id ? (
                    <img src={SVGS.RadioCheckedIcon} width={24} height={24} />
                  ) : (
                    <img src={SVGS.RadioUncheckIcon} width={24} height={24} />
                  )}
                </span>
                <span className="icon">
                  <img src={cat.icon} width={48} height={48} />
                </span>
                <div>
                  <div className="primary-font-semibold cat_list-title">
                    {cat.title}
                  </div>
                  <p>{cat.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="details_bottomSec">
          <Button className="backbutton" variant="text" onClick={goBack}>
            <span>
              <img
                src={SVGS.ArrowLeft}
                width={20}
                height={20}
                className="ArrowLeft"
              />
            </span>{' '}
            Back
          </Button>
          <ZoButton
            label="Continue"
            endIcon={
              <span style={{ display: 'flex', alignItems: 'center' }}>
                <img
                  src={SVGS.ArrowRight}
                  width={20}
                  height={20}
                  className="ArrowRight"
                />
              </span>
            }
            onClick={() => {
              if (sellerDetails?.category) {
                // finService.trackEvent('signup-business-category-selected', {
                //   user_id: userData?.id,
                //   email: userData?.email,
                //   name: userData?.firstName + ' ' + userData?.lastName,
                //   sellerWorkspaceId: workspaceId,
                // });
                setShowWarning(false);
                setYourIndustry();
              } else {
                setShowWarning(true);
              }
            }}
            className="sign-up-now-btn"
          />
        </div>
      </div>
    </SignUpContainer>
  );
};
