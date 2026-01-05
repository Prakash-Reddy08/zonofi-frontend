import React, { useMemo } from 'react';
import { CampaignForm } from '../views/campaign-form';
import { ProductsList } from '../views/products';
import { CustomersList } from '../views/customers';
import { CampaignMobilePreview } from '../views/mobile-preview';
import { fileData } from '../hooks/useCreateCampaign';
import { CampaignPreview } from '../views/campaign-preview';
import { getConfigValue } from '@zonofi/common';
import {
  CampaignActionType,
  CampaignDataProps,
  useAppSelector,
  getWorkspaceId,
  getRefreshToken,
  getToken,
} from '@zonofi/seller-rtk-store';
import { AudienceType } from '../views/audience-type';
import Switch from 'react-js-switch';

import _ from 'lodash';
import { DynamicSegmentsScreen } from '../views/dynamic-segments';
import { GroupsScreen } from '../views/groups';
import { TemMemberListState } from '../hooks/useTeamMembers';
import { SmartLeadSources } from '../views/smart-lead-sources';
import { globalStyles } from '@zonofi/shared';
import { GetString } from '@zonofi/zo-components';
import { DetailsDrawerData } from '../../campaign-detail/hooks/useCampaignDetail';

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
  detailsDrawerData?: DetailsDrawerData;
  setDetailsDrawerData?: React.Dispatch<
    React.SetStateAction<DetailsDrawerData>
  >;
  onCloseDrawer?: () => void;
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
  detailsDrawerData,
  setDetailsDrawerData,
  onCloseDrawer,
}) => {
  const workspaceId = useAppSelector(getWorkspaceId);
  const token = useAppSelector(getToken);
  const refreshToken = useAppSelector(getRefreshToken);

  const iframeUrl = useMemo(() => {
    if (campaignData?.isBotEdit) {
      return `https://botbuilder${
        getConfigValue('APP_ENV') === 'PROD' ? '' : '-qa'
      }.zotok.ai/typebots/${campaignData?.botLibraryId}/edit?token=${token}&refreshToken=${refreshToken}&workspaceId=${workspaceId}&library=true`;
    } else {
      return `https://botbuilder${
        getConfigValue('APP_ENV') === 'PROD' ? '' : '-qa'
      }.zotok.ai/typebots/create?token=${token}&refreshToken=${refreshToken}&workspaceId=${workspaceId}&library=true`;
    }
  }, [campaignData]);

  const renderCustomerList = () => (
    <CustomersList
      campaignData={campaignData}
      onChange={onChange}
      setOpenCustomerUploadDrawer={setOpenCustomerUploadDrawer}
      openCustomerUploadDrawer={openCustomerUploadDrawer}
      setOpenCustomersDrawer={setOpenCustomersDrawer}
      openCustomersDrawer={openCustomersDrawer}
      addCustomerSuccess={addCustomerSuccess}
      draftCampaignId={draftCampaignId}
      setDetailsDrawerData={setDetailsDrawerData}
      detailsDrawerData={detailsDrawerData}
      onCloseDrawer={onCloseDrawer}
    />
  );

  const renderProductsList = () => (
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
      setDetailsDrawerData={setDetailsDrawerData}
      detailsDrawerData={detailsDrawerData}
      onCloseDrawer={onCloseDrawer}
    />
  );
  return detailsDrawerData?.openCustomersDrawer ||
    detailsDrawerData?.openProductsDrawer ? (
    <>
      {renderCustomerList()}
      {renderProductsList()}
    </>
  ) : (
    <div
      className={`create-campaign-campaign-page ${
        currentStep === 'Designer'
          ? 'create-campaign-campaign-page--designer'
          : ''
      }`}
    >
      {currentStep !== 'Designer' && (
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
                    : campaignData?.audienceType === 'events'
                      ? 'Events'
                      : 'Smart Lead Sources'
                : currentStep === 'Settings'
                  ? 'Preview and publish campaign'
                  : ''}
        </div>
      )}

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

      {currentStep === 'Designer' && (
        <div className="create-campaign-campaign-page-designer">
          <iframe
            src={iframeUrl}
            width="100%"
            height="100%"
            className="create-campaign-designer-iframe"
          />
        </div>
      )}
      {currentStep === 'Products' && (
        <div className="create-campaign-campaign-page-product">
          {renderProductsList()}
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
          {campaignData?.audienceType === 'static' && renderCustomerList()}

          {campaignData?.audienceType === 'dynamic' &&
            campaignData?.selectedTab === 0 && (
              <DynamicSegmentsScreen
                dynamicSegmentIds={campaignData?.dynamicSegmentIds}
                onChange={onChange}
                selectedTab={campaignData?.selectedTab}
              />
            )}

          {campaignData?.audienceType === 'dynamic' &&
            (campaignData?.selectedTab === 1 ||
              campaignData?.selectedTab === 2 ||
              campaignData?.selectedTab === 3) && (
              <GroupsScreen
                customerSegmentIds={campaignData?.customerSegmentIds}
                routeIds={campaignData?.routeIds}
                lifecycleIds={campaignData?.lifecycleIds}
                onChange={onChange}
                fromCreate={true}
                selectedTab={campaignData?.selectedTab}
              />
            )}

          {campaignData?.audienceType === 'ctwa' && (
            <SmartLeadSources onChange={onChange} campaignData={campaignData} />
          )}

          {campaignData?.audienceType === 'events' && (
            <div
              className="campaign-preview-card"
              style={{ height: 'max-content' }}
            >
              <div className="campaign-form-card-content">
                <div
                  style={{
                    ...globalStyles.displayFlex,
                    ...globalStyles.flexRowAlCenter,
                  }}
                >
                  <GetString
                    text="Send Campaign to New Customers"
                    fontSize="14px"
                    fontStyle="semibold"
                  />
                  <GetString
                    text="Optional"
                    fontSize="12px"
                    style={{
                      backgroundColor: '#F0F0F0',
                      borderRadius: 4,
                      padding: 4,
                      ...globalStyles.mT4,
                      ...globalStyles.mL4,
                    }}
                  />
                </div>

                <Switch
                  value={true}
                  backgroundColor={{ off: '#F0F0F0', on: '#2ABB7F' }}
                  borderColor={{ off: '#F0F0F0', on: '#2ABB7F' }}
                  color={'#FFFFFF'}
                  size={30}
                  onChange={() => {
                    // onChange(
                    //   'campaignFrequencyEnable',
                    //   !campaignData?.campaignFrequencyEnable
                    // );
                  }}
                />
              </div>
              <GetString
                text={
                  'Enable automatic campaign delivery whenever a new customer is added—whether through CTWA, bulk uploads, integrations, or manual creation within the platform.'
                }
                fontSize="14px"
                fontColor="#8C8C8C"
              />
            </div>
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
