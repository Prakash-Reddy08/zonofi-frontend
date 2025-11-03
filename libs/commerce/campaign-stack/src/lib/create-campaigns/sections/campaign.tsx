import React from 'react';
import { CampaignForm } from '../views/campaign-form';
import { ProductsList } from '../views/products';
import { CustomersList } from '../views/customers';
import { CampaignMobilePreview } from '../views/mobile-preview';
import { fileData } from '../hooks/useCreateCampaign';
import { CampaignPreview } from '../views/campaign-preview';
import {
  CampaignActionType,
  CampaignDataProps,
} from '@zonofi/seller-rtk-store';
import { AudienceType } from '../views/audience-type';

import _ from 'lodash';
import { DynamicSegmentsScreen } from '../views/dynamic-segments';
import { GroupsScreen } from '../views/groups';

import { TemMemberListState } from '../hooks/useTeamMembers';
import { SmartLeadSources } from '../views/smart-lead-sources';

interface CampaignProps {
  currentStep: string;
  campaignData: CampaignDataProps;
  onChange: (key: string, val: any) => void;
  fileUploaded: boolean;
  setFileData: React.Dispatch<React.SetStateAction<fileData>>;
  fileData: fileData;
  openUploadModal: boolean;
  uploadedFileDetails?: File;
  fileSize: {
    size: number;
    unit: string;
  };
  error: string;
  openFileSelector: () => void;
  cancelUpload: () => void;
  actionType: CampaignActionType;
  addProductSuccess: () => void;
  setOpenCustomerUploadDrawer: React.Dispatch<React.SetStateAction<boolean>>;
  openCustomerUploadDrawer: boolean;
  openProductUploadDrawer: boolean;
  setOpenProductUploadDrawer: React.Dispatch<React.SetStateAction<boolean>>;
  setOpenCustomersDrawer: React.Dispatch<React.SetStateAction<boolean>>;
  openCustomersDrawer: boolean;
  addCustomerSuccess: (newIds: any) => void;
  setOpenProductsDrawer: React.Dispatch<React.SetStateAction<boolean>>;
  openProductsDrawer: boolean;
  setOpenTeamMemberDrawer: React.Dispatch<React.SetStateAction<boolean>>;
  openTeamMemberDrawer: boolean;
  getCampaignFrequencyText: () => string;
  setTeamMembers: React.Dispatch<React.SetStateAction<TemMemberListState[]>>;
  teamMembers: TemMemberListState[];
  draftCampaignId?: string;
}

export const Campaign: React.FC<CampaignProps> = ({
  currentStep,
  campaignData,
  onChange,
  fileUploaded,
  fileData,
  uploadedFileDetails,
  openUploadModal,
  fileSize,
  error,
  openFileSelector,
  cancelUpload,
  actionType,
  setOpenCustomerUploadDrawer,
  openCustomerUploadDrawer,
  openProductUploadDrawer,
  setOpenProductUploadDrawer,
  setOpenCustomersDrawer,
  openCustomersDrawer,
  addCustomerSuccess,
  setOpenProductsDrawer,
  openProductsDrawer,
  addProductSuccess,
  getCampaignFrequencyText,
  setOpenTeamMemberDrawer,
  openTeamMemberDrawer,
  setTeamMembers,
  teamMembers,
  draftCampaignId,
}) => {
  return (
    <div className="create-campaign-campaign-page">
      <div className="create-campaign-title">
        {currentStep === 'Details'
          ? 'Campaign Details'
          : currentStep === 'Products'
          ? 'Select Products'
          : currentStep === 'Audience'
          ? campaignData?.audienceType === 'static'
            ? 'Choose your audiences'
            : campaignData?.audienceType === 'dynamic'
            ? campaignData?.selectedTab === 0
              ? 'Choose your audiences by dynamic segments'
              : campaignData?.selectedTab === 1
              ? 'Choose your audiences by customer segments'
              : 'Choose your audiences by routes'
            : 'Smart Lead Sources'
          : currentStep === 'Settings'
          ? 'Preview and publish campaign'
          : ''}
      </div>
      {(currentStep === 'Details' || currentStep === 'Settings') && (
        <div
          style={{
            display: 'flex',
            overflow: 'hidden',
            gap: 20,
            width: '100%',
          }}
        >
          {currentStep === 'Details' && (
            <CampaignForm
              campaignData={campaignData}
              onChange={onChange}
              fileUploaded={fileUploaded}
              fileData={fileData}
              openUploadModal={openUploadModal}
              uploadedFileDetails={uploadedFileDetails}
              fileSize={fileSize}
              error={error}
              cancelUpload={cancelUpload}
              openFileSelector={openFileSelector}
              currentStep={currentStep}
              actionType={actionType}
              getCampaignFrequencyText={getCampaignFrequencyText}
              openTeamMemberDrawer={openTeamMemberDrawer}
              setOpenTeamMemberDrawer={setOpenTeamMemberDrawer}
              teamMembers={teamMembers}
              setTeamMembers={setTeamMembers}
            />
          )}

          {currentStep === 'Settings' && (
            <CampaignPreview
              campaignData={campaignData}
              onChange={onChange}
              getCampaignFrequencyText={getCampaignFrequencyText}
              setOpenTeamMemberDrawer={setOpenTeamMemberDrawer}
              openTeamMemberDrawer={openTeamMemberDrawer}
              teamMembers={teamMembers}
              setTeamMembers={setTeamMembers}
            />
          )}

          <CampaignMobilePreview
            campaignData={campaignData}
            fileData={fileData}
            error={error}
            fileUploaded={fileUploaded}
            openUploadModal={openUploadModal}
            uploadedFileDetails={uploadedFileDetails}
          />
        </div>
      )}
      {currentStep === 'Products' && (
        <div className="create-campaign-campaign-page-product">
          <ProductsList
            campaignData={campaignData}
            onChange={onChange}
            setOpenProductsDrawer={setOpenProductsDrawer}
            openProductsDrawer={openProductsDrawer}
            openProductUploadDrawer={openProductUploadDrawer}
            setOpenProductUploadDrawer={setOpenProductUploadDrawer}
            addProductSuccess={addProductSuccess}
            actionType={actionType}
            draftCampaignId={draftCampaignId}
          />
          <CampaignMobilePreview
            campaignData={campaignData}
            fileData={fileData}
            error={error}
            fileUploaded={fileUploaded}
            openUploadModal={openUploadModal}
            uploadedFileDetails={uploadedFileDetails}
          />
        </div>
      )}
      {currentStep === 'Audience' && (
        <div className="create-campaign-campaign-page-product">
          {campaignData?.audienceType === 'static' && (
            <CustomersList
              campaignData={campaignData}
              onChange={onChange}
              setOpenCustomerUploadDrawer={setOpenCustomerUploadDrawer}
              openCustomerUploadDrawer={openCustomerUploadDrawer}
              setOpenCustomersDrawer={setOpenCustomersDrawer}
              openCustomersDrawer={openCustomersDrawer}
              addCustomerSuccess={addCustomerSuccess}
            />
          )}

          {campaignData?.audienceType === 'dynamic' &&
            campaignData?.selectedTab === 0 && (
              <DynamicSegmentsScreen
                dynamicSegmentIds={campaignData?.dynamicSegmentIds}
                onChange={onChange}
                selectedTab={campaignData?.selectedTab}
              />
            )}

          {campaignData?.audienceType === 'dynamic' &&
            campaignData?.selectedTab === 1 && (
              <GroupsScreen
                customerSegmentIds={campaignData?.customerSegmentIds}
                routeIds={campaignData?.routeIds}
                onChange={onChange}
                fromCreate={true}
                selectedTab={campaignData?.selectedTab}
              />
            )}

          {campaignData?.audienceType === 'dynamic' &&
            campaignData?.selectedTab === 2 && (
              <GroupsScreen
                customerSegmentIds={campaignData?.customerSegmentIds}
                routeIds={campaignData?.routeIds}
                onChange={onChange}
                fromCreate={true}
                selectedTab={campaignData?.selectedTab}
              />
            )}

          {campaignData?.audienceType === 'ctwa' && (
            <SmartLeadSources onChange={onChange} campaignData={campaignData} />
          )}

          <AudienceType
            onChange={onChange}
            campaignData={campaignData}
            actionType={actionType}
          />
        </div>
      )}
    </div>
  );
};
