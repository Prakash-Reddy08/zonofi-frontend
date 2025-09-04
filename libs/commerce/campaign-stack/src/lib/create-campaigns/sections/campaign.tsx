import React, { useState } from 'react';
import { CampaignForm } from '../views/campaign-form';
import { ProductsList } from '../views/products';
import { CustomersList } from '../views/customers';
import { CampaignMobilePreview } from '../views/mobile-preview';
import { fileData } from '../hooks/useCreateCampaign';
import { CampaignPreview } from '../views/campaign-preview';
import {
  CampaignActionType,
  CampaignCustomer,
  CampaignDataProps,
  Product,
} from '@zonofi/seller-rtk-store';
import { AudienceType } from '../views/audience-type';

import _ from 'lodash';
import { DynamicSegmentsScreen } from '../views/dynamic-segments';
import { GroupsScreen } from '../views/groups';
import { GetString, ZoInputText } from '@zonofi/zo-components';
import {
  Modal,
  SHARED_SVGS,
  Tooltip,
  VideoThumbnail,
  globalStyles,
} from '@zonofi/shared';
import Switch from 'react-js-switch';
import { TemMemberListState } from '../hooks/useTeamMembers';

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
}) => {
  const [openModal, setOpenModal] = useState(false);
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
                  : 'Click to WhatsApp Ads (CTWA) audience'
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
            <div
              style={{
                ...globalStyles.displayFlex,
                ...globalStyles.flexColumn,
                height: 'max-content',
                flex: 1,
              }}
            >
              <div
                className="campaign-ctwa-view"
                style={{
                  height: 'max-content',
                  padding: 16,
                  boxSizing: 'border-box',
                }}
              >
                <GetString
                  text="Associate to Facebook Ad and Post"
                  fontSize="16px"
                  fontStyle="semibold"
                />
                <GetString
                  text="Pick from manual selection, Facebook ad data, or smart segmentation to reach the right customers effectively."
                  fontSize="12px"
                  fontColor="#8C8C8C"
                />

                <div
                  style={{
                    ...globalStyles.mT10,
                    width: '100%',
                  }}
                >
                  <ZoInputText
                    name="Facebook Ad ID"
                    title="Facebook Ad ID"
                    value={campaignData.campaignName}
                    inputFieldProps={{
                      name: 'Facebook Ad ID',
                      placeholder: 'Enter your Facebook Ad ID',
                      value: campaignData.AddId,
                      onChange: (e) => onChange('AddId', e.target.value),
                      type: 'text',
                    }}
                    placeholder="Enter"
                    required={true}
                    onFocus={() => {}}
                    onBlur={() => {}}
                    extraTitle={
                      <div>
                        <Tooltip title="Add ID">
                          <img src={SHARED_SVGS?.InfoIconBlack} />
                        </Tooltip>
                      </div>
                    }
                  />
                </div>
                <div style={{ ...globalStyles.mT10, width: '100%' }}>
                  <ZoInputText
                    name="Facebook Post ID"
                    title="Facebook Post ID"
                    value={campaignData.campaignName}
                    inputFieldProps={{
                      name: 'Facebook Post ID',
                      value: campaignData.postId,
                      placeholder: 'Enter your Facebook Post ID',
                      onChange: (e) => onChange('postId', e.target.value),
                      type: 'text',
                    }}
                    placeholder="Enter"
                    required={false}
                    onFocus={() => {}}
                    onBlur={() => {}}
                    extraTitle={
                      <div>
                        <Tooltip title="Post ID">
                          <img src={SHARED_SVGS?.InfoIconBlack} />
                        </Tooltip>
                      </div>
                    }
                  />
                </div>
              </div>

              <div
                className="campaign-ctwa-view"
                style={{
                  height: 'max-content',
                  padding: 16,
                  boxSizing: 'border-box',
                  ...globalStyles.mT16,
                }}
              >
                <GetString
                  text="Resources"
                  fontSize="16px"
                  fontStyle="semibold"
                  fontColor="#262626"
                />
                <div className="campaign-ctwa-video-content">
                  <div
                    style={{
                      ...globalStyles.displayFlex,
                      ...globalStyles.flexRowAlCenter,
                    }}
                  >
                    <VideoThumbnail
                      src={
                        'https://zono-digital-qa-media-public.s3.ap-south-1.amazonaws.com/seller-web-app-videos/ctwa+video+edit+final.mp4'
                      }
                      height={72}
                      width={95}
                      isHover
                    />
                    <div
                      style={{
                        ...globalStyles.displayFlex,
                        ...globalStyles.flexColumn,
                        ...globalStyles.mL16,
                      }}
                    >
                      <GetString
                        text="What is CTWA Ads & How does it help?"
                        fontSize="16px"
                        fontStyle="semibold"
                      />
                      <GetString
                        text="Watch this short video to quickly find your Ad ID for campaign setup."
                        fontSize="12px"
                        fontColor="#8C8C8C"
                      />
                      <GetString
                        text="00:56"
                        fontSize="12px"
                        fontColor="#8C8C8C"
                      />
                    </div>
                  </div>
                  <GetString
                    text="Watch Video →"
                    fontSize="14px"
                    fontColor="#32A7E8"
                    style={{
                      cursor: 'pointer',
                      margin: '6px, 12px',
                      minWidth: '102px',
                    }}
                    onClick={() => {
                      setOpenModal(true);
                    }}
                  />
                </div>
              </div>
            </div>
          )}

          <AudienceType
            onChange={onChange}
            campaignData={campaignData}
            actionType={actionType}
          />

          <Modal
            open={openModal}
            onClickClose={() => {
              setOpenModal(false);
            }}
            customModalCloseButtonStyle={{ display: 'none' }}
            //@ts-ignore
            customModalStyle={{
              width: '78%',
              padding: 42,
            }}
            modalContent={
              <div
                style={{
                  ...globalStyles.displayFlex,
                  ...globalStyles.flexColumn,
                }}
              >
                <video
                  controls
                  src={
                    'https://zono-digital-qa-media-public.s3.ap-south-1.amazonaws.com/seller-web-app-videos/ctwa+video+edit+final.mp4'
                  }
                  style={{ width: '100%', height: '100%', borderRadius: 12 }}
                >
                  Your browser does not support the video tag.
                </video>
              </div>
            }
          />
        </div>
      )}
    </div>
  );
};
