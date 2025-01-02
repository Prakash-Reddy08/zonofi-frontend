import { DualButton, GetString } from '@zonofi/zo-components';
import React from 'react';
import { CampaignDataProps } from '../CreateCampaignsDrawer';
import { isEmpty } from 'lodash';
import { useFooter } from '../hooks/useFooter';
import { ProductAddDrawer } from '@zonofi/commerce-products-stack';
import { CustomerAddDrawer } from '@zonofi/commerce-customers-stack';
import { CampaignActionType, EditLineData } from '@zonofi/seller-rtk-store';
import { fileData } from '../hooks/useCreateCampaign';
import _ from 'lodash';

interface CampaignFooterProps {
  campaignData: CampaignDataProps;
  currentStep: string;
  onClick: () => void;
  onClickPublish: (publishedNow: boolean) => Promise<void>;
  onChange: (key: string, val: any) => void;
  actionType: CampaignActionType;
  fileData: fileData;
  error: string;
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
          <GetString
            text={`${campaignData?.productsIds?.length} Products Selected`}
            fontStyle="semibold"
          />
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
          <GetString
            text={`${campaignData?.customersIds?.length} Customers Selected`}
            fontStyle="semibold"
          />
        );
      case 'Preview':
        return (
          <div style={{ alignSelf: 'center' }}>
            {!_.isEmpty(campaignData?.dateError) && (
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
          <DualButton
            primary={{
              text:
                currentStep === 'Details'
                  ? 'Select Products'
                  : currentStep === 'Products'
                  ? 'Select Customers'
                  : currentStep === 'Customers'
                  ? 'Preview'
                  : currentStep === 'Preview'
                  ? _.isEmpty(campaignData.startDate)
                    ? 'Publish Now'
                    : 'Schedule Now'
                  : 'Publish Now',
              onClick: () => {
                if (currentStep === 'Preview') {
                  if (_.isEmpty(campaignData.startDate)) {
                    onChange('publishNow', true);
                    onClickPublish(true);
                  } else {
                    onChange('publishNow', false);
                    onClickPublish(false);
                  }
                } else {
                  onClick();
                }
              },
              borderRadius: '4px',
              disabled: !getPrimaryButtonStatus(),
              backgroundColor: !getPrimaryButtonStatus() ? '#7EC8F1' : '',
            }}
            secondary={
              currentStep === 'Preview' && _.isEmpty(campaignData.startDate)
                ? {
                    text: 'Publish Later',
                    onClick: () => {
                      onChange('publishNow', false);
                      onClickPublish(false);
                    },
                    borderRadius: '4px',
                    disabled: !getPrimaryButtonStatus(),
                    fontColor: '#32A7E8',
                    backgroundColor: 'white',
                    border: '1px solid #32A7E8',
                  }
                : undefined
            }
          />
        ) : (
          <DualButton
            primary={{
              text: `${
                !_.isEmpty(campaignData?.startDate)
                  ? 'Save & Publish Later'
                  : 'Save'
              }`,
              onClick: () => {
                onChange('publishNow', false);
                onClickPublish(false);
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
