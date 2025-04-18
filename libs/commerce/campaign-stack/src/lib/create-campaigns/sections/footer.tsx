import { DualButton, GetString } from '@zonofi/zo-components';
import React from 'react';
import { CampaignDataProps } from '../CreateCampaigns';
import { isEmpty } from 'lodash';
import { useFooter } from '../hooks/useFooter';
import { ProductAddDrawer } from '@zonofi/commerce-products-stack';
import { CustomerAddDrawer } from '@zonofi/commerce-customers-stack';
import { CampaignActionType, EditLineData } from '@zonofi/seller-rtk-store';
import { fileData } from '../hooks/useCreateCampaign';
import _ from 'lodash';
import { globalStyles } from '@zonofi/shared';

interface CampaignFooterProps {
  campaignData: CampaignDataProps;
  currentStep: string;
  onClick: () => void;
  onClickPublish: (publishedNow: boolean) => Promise<void>;
  onChange: (key: string, val: any) => void;
  actionType: CampaignActionType;
  fileData: fileData;
  error: string;
  onCloseDrawer: () => void;
  setCampaignData: React.Dispatch<React.SetStateAction<CampaignDataProps>>;
}

export const CampaignFooter: React.FC<CampaignFooterProps> = ({
  campaignData,
  currentStep,
  onClick,
  onClickPublish,
  onChange,
  actionType,
  fileData,
  error,
  onCloseDrawer,
  setCampaignData,
}) => {
  const {
    openAddProductDrawer,
    openAddCustomerDrawer,
    setOpenCustomerDrawer,
    setOpenAddProductDrawer,
    getPrimaryButtonStatus,
    isSaveDisabled,
  } = useFooter({ currentStep, campaignData, fileData, error, actionType });

  const getLeftContent = () => {
    switch (currentStep) {
      case 'Details':
        return (
          <div style={{ alignSelf: 'center' }}>
            {!_.isEmpty(campaignData?.dateError) &&
              campaignData?.scheduleEnable &&
              actionType === CampaignActionType.CAMPAIGN_EDIT && (
                <GetString
                  text={`${campaignData?.dateError}*`}
                  fontColor="#d2340a"
                  style={{ fontStyle: 'italic' }}
                  fontSize="12px"
                />
              )}
          </div>
        );
      case 'Products':
        return isEmpty(campaignData.productsIds) ? (
          <div />
        ) : (
          // <GetString
          //   text={'Add New Product'}
          //   fontSize="16px"
          //   fontStyle="semibold"
          //   fontColor="#32A7E8"
          //   style={{ cursor: 'pointer' }}
          //   onClick={() => setOpenAddProductDrawer({ open: true, type: 'new' })}
          // />
          <div className="campaign-product-footer-container">
            <GetString
              text={`${campaignData?.productsIds?.length} Products Selected`}
              fontColor="#FFFFFF"
            />
            <span
              className="campaign-product-footer-container-cleartitle"
              onClick={() =>
                setCampaignData((prev) => ({ ...prev, productsIds: [] }))
              }
            >
              Clear Selection
            </span>
          </div>
        );
      case 'Customers':
        return isEmpty(campaignData?.customersIds) ? (
          <div />
        ) : (
          // <GetString
          //   text={'Create New Customer'}
          //   fontSize="16px"
          //   fontStyle="semibold"
          //   fontColor="#32A7E8"
          //   onClick={() => {
          //     setOpenCustomerDrawer({ open: true, type: 'new' });
          //   }}
          //   style={{ cursor: 'pointer' }}
          // />
          <div className="campaign-customer-footer-container">
            <GetString
              text={`${campaignData?.totalCustomers} Customers Selected`}
              fontStyle="semibold"
            />
            <span
              className="campaign-product-footer-container-cleartitle"
              onClick={() =>
                setCampaignData((prev) => ({ ...prev, customersIds: [] }))
              }
            >
              Clear Selection
            </span>
          </div>
        );
      case 'Preview':
        return (
          <div style={{ alignSelf: 'center' }}>
            {!_.isEmpty(campaignData?.dateError) &&
              campaignData?.scheduleEnable && (
                <GetString
                  text={`${campaignData?.dateError}*`}
                  fontColor="#d2340a"
                  style={{ fontStyle: 'italic' }}
                  fontSize="12px"
                />
              )}
          </div>
        );
      default:
        return <div />;
    }
  };
  return (
    <>
      <div className="create-campaign-drawer-footer">
        {getLeftContent()}
        {actionType === CampaignActionType.CREATE_CAMPAIGN ? (
          <div
            style={{
              ...globalStyles.displayFlex,
              ...globalStyles.flexRowAlCenter,
            }}
          >
            {/* <DualButton
              primary={{
                text:
                  currentStep === 'Details'
                    ? 'Select Products'
                    : currentStep === 'Products'
                    ? 'Continue to select Customers'
                    : currentStep === 'Customers'
                    ? 'Go to Preview'
                    : currentStep === 'Preview'
                    ? _.isEmpty(campaignData.startDate)
                      ? 'Publish Now'
                      : 'Save & Schedule'
                    : 'Publish Now',
                onClick: () => {
                  if (currentStep === 'Details' || currentStep === 'Products') {
                    onClickPublish(false);
                    onClick();
                  } else if (currentStep === 'Preview') {
                    onClickPublish(
                      _.isEmpty(campaignData.startDate) ? true : false
                    );
                  } else {
                    onClick();
                  }
                },
                font: 'semibold',
                borderRadius: '4px',
                disabled: !getPrimaryButtonStatus(),
                backgroundColor: !getPrimaryButtonStatus()
                  ? '#7EC8F1'
                  : '#32A7E8',
              }}
              showArrow={currentStep === 'Preview' ? false : true}
              secondary={undefined}
            /> */}
            {currentStep === 'Products' && (
              <DualButton
                primary={{
                  text: 'Skip',
                  onClick: () => {
                    onClick();
                  },
                  disabled: false,
                  backgroundColor: '#32A7E8',
                  borderRadius: '4px',
                  font: 'semibold',
                }}
                buttonStyles={{
                  height: 55,
                  ...globalStyles.mL16
                }}
              />
            )}
          </div>
        ) : actionType === CampaignActionType.CUSTOMER_EDIT ? (
          <DualButton
            primary={{
              text: 'Done',
              onClick: () => {
                onCloseDrawer();
              },
              disabled: isSaveDisabled,
              backgroundColor: isSaveDisabled ? '#999' : '#32A7E8',
              borderRadius: '4px',
            }}
          />
        ) : (
          <DualButton
            primary={{
              text: `${'Save'}`,
              onClick: () => {
                onChange('publishNow', false);
                onClickPublish(false);
                onCloseDrawer();
              },
              disabled: isSaveDisabled,
              backgroundColor: isSaveDisabled ? '#999' : '#32A7E8',
              borderRadius: '4px',
            }}
          />
        )}
      </div>
      <CustomerAddDrawer
        isOpenDrawer={openAddCustomerDrawer}
        setIsOpenDrawer={setOpenCustomerDrawer}
        getCustomers={() => null}
        customerDetailsResponse={undefined}
        getCustomerDetailsIsLoading={false}
        getCustomerDetailsIsError={false}
      />
      <ProductAddDrawer
        isOpenDrawer={openAddProductDrawer}
        setIsOpenDrawer={setOpenAddProductDrawer}
        getProducts={() => null}
        productDetailsResponse={[]}
        productDetailsResponseIsLoading={false}
        productDetailsDivisionSummary={undefined}
      />
    </>
  );
};
