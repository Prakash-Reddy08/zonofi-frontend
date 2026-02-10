import React, { useContext, useEffect, useState } from 'react';
import { DrawerWrapperNew, GetString } from '@zonofi/zo-components';
import {
  globalStyles,
  SHARED_PNGS,
  SHARED_SVGS,
  TexWithTruncate,
  ThemeContext,
} from '@zonofi/shared';
import {
  CampaignDataProps,
  CampaignDetails,
  CampaignMessage,
  Product,
} from '@zonofi/seller-rtk-store';
import { processProductText, processText } from '../../create-campaigns/views';
import _ from 'lodash';
import { getFileNameFromUrl, titleTruncate } from '@zonofi/common';
import dayjs from 'dayjs';
import moment from 'moment';
import '../campaign-detail.scss';

const campaignInitialState: CampaignDataProps = {
  customersIds: [],
  selectedCampaignId: '',
  draftCustomerIds: [],
  productsIds: [],
  assignedCustomerIds: [],
  assignedProductIds: [],
  assignedParsedCustomerIds: [],
  campaignName: '',
  campaignDescription: '',
  templateDescription: '',
  campaignType: 'ORDER',
  productView: 'LIST',
  uri: '',
  imageUri: '',
  uploadFile: undefined,
  fileError: false,
  publishNow: false,
  whatsAddEnabled: false,
  scheduleEnable: false,
  messages: [],
  AddId: '',
  postId: '',
  startDate: '',
  endDate: '',
  startTime: '',
  endTime: '',
  totalCustomers: 0,
  productList: [],
  dateError: '',
};

interface ViewTemplateDrawerProps {
  drawerOpen: boolean;
  onClose: () => void;
  productsData: Product[];
  data: {
    isLoading: boolean;
    data?: CampaignDetails;
  };
}

export const ViewTemplateDrawer: React.FC<ViewTemplateDrawerProps> = ({
  drawerOpen,
  onClose,
  productsData,
  data,
}) => {
  const [campaignData, setCampaignData] =
    useState<CampaignDataProps>(campaignInitialState);

  useEffect(() => {
    if (data?.data) {
      const data_ = data.data;
      const campaign = data_?.template;
      const campaignBody = campaign?.components?.find(
        (x) => x?.type === 'BODY'
      );

      const carouselBody = campaign?.components?.find(
        (x) => x?.type === 'CAROUSEL'
      );
      const headerBody = campaign?.components?.find(
        (x) => x?.type === 'HEADER'
      );

      const headerDetails = {
        campaignHeaderFormat: headerBody?.format ?? '',
        headerText: headerBody?.text ?? '',
        dataUrl: headerBody?.example?.header_handle?.[0] ?? '',
      };

      const buttons =
        campaign?.components
          ?.find((x) => x?.type === 'BUTTONS')
          ?.buttons?.map((x) => x?.text) ?? [];

      const bodyTextValues = campaignBody?.example?.body_text?.[0] ?? [];
      const campaignDescription =
        campaignBody?.text.replace(
          /\*?\{\{(\d)\}\}\*?/g,
          (_, index) => bodyTextValues[index - 1]
        ) ?? '';

      const productList =
        carouselBody?.cards?.map((x) => {
          const imgUrl =
            x?.components?.find((y) => y?.type === 'HEADER')?.example
              ?.header_handle?.[0] ?? '';
          const carouselBody_ = x?.components?.find((y) => y?.type === 'BODY');
          const carouselButtons =
            x?.components
              ?.find((y) => y?.type === 'BUTTONS')
              ?.buttons?.map((x) => x?.text) ?? [];

          const bodyTextValues = carouselBody_?.example?.body_text?.[0] ?? [];
          const productDescription =
            x?.components?.find((y) => y?.type === 'BODY')?.text ?? '';

          return {
            imgUrl,
            productDescription: productDescription,
            carouselButtons,
            messages: bodyTextValues?.map((x, index) => ({
              id: `message${index}`,
              value: x,
            })),
          };
        }) ?? [];

      const footerText =
        campaign?.components?.find((x) => x?.type === 'FOOTER')?.text ?? '';

      const isfooterIncludes =
        !_.isUndefined(footerText) && !_.isEmpty(footerText);

      const messages = campaignBody?.example?.body_text?.[0]
        ? campaignBody?.example?.body_text?.[0]?.map((value, index) => ({
            id: Object.values(CampaignMessage)?.includes(
              value?.replace('{{', '')?.replace('}}', '') as CampaignMessage
            )
              ? value
              : CampaignMessage.CUSTOM_MESSAGE,
            value: value?.replace('{{', '')?.replace('}}', ''),
            msgId: `message${index + 1}`,
            isActive: false,
          }))
        : [];

      let dateError = '';
      const start = !_.isEmpty(data_?.startDate)
        ? moment(data_.startDate, 'DD-MM-YYYY HH:mm:ss')
        : '';
      const end = !_.isEmpty(data_.endDate)
        ? moment(data_.endDate, 'DD-MM-YYYY HH:mm:ss')
        : '';
      const now = moment(); // Current date and time
      if (
        (typeof start !== 'string' && start.isBefore(now)) ||
        (typeof end !== 'string' && end.isBefore(now))
      ) {
        dateError =
          'Both Start Date and End Date must be future than the current date and time';
      } else if (
        typeof start !== 'string' &&
        typeof end !== 'string' &&
        start.isAfter(end)
      ) {
        dateError = 'Start Date cannot be later than End Date';
      }

      const imgUrl =
        data_?.template?.components?.find((y) => y?.type === 'HEADER')?.example
          ?.header_handle?.[0] ?? '';

      const productView = campaign?.isCustomized
        ? 'CUSTOM'
        : campaign?.components?.some((x) => x?.type === 'CAROUSEL') ||
            campaign?.name?.includes('carousel')
          ? 'GALLERY'
          : 'LIST';

      setCampaignData({
        campaignName: data_?.campaignName ?? '',
        campaignDescription: campaignDescription ?? '',
        messages,
        campaignType: data_.type,
        productView: productView,
        templateDescription: campaignBody?.text ?? '',
        productsIds: [],
        customersIds: [],
        imageUri: data_?.source,
        status: data_?.status,
        headerDetails,
        fileError: false,
        publishNow: false,
        AddId: data_?.adId,
        postId: data_?.postId,
        footerText,
        isfooterIncludes,
        whatsAddEnabled: !_.isEmpty(data_?.adId) && !_.isEmpty(data_?.postId),
        buttons,
        scheduleEnable:
          !_.isEmpty(data_.startDate) && !_.isEmpty(data_.endDate),
        productList,
        ...(!_.isEmpty(data_.startDate)
          ? { startDate: dayjs(data_.startDate, 'DD-MM-YYYY HH:mm:ss') }
          : { startDate: '' }),
        ...(!_.isEmpty(data_.endDate)
          ? { endDate: dayjs(data_.endDate, 'DD-MM-YYYY HH:mm:ss') }
          : { endDate: '' }),
        ...(!_.isEmpty(data_.startDate)
          ? { startTime: dayjs(data_.startDate, 'DD-MM-YYYY HH:mm:ss') }
          : { startTime: '' }),
        ...(!_.isEmpty(data_.endDate)
          ? { endTime: dayjs(data_.endDate, 'DD-MM-YYYY HH:mm:ss') }
          : { endTime: '' }),
        template: campaign,
        dateError,
      });
    }
  }, [data]);

  return (
    <DrawerWrapperNew
      width="35%"
      open={drawerOpen}
      onClose={onClose}
      variant="default"
      backgroundColor={'#ECF0F5'}
    >
      <div
        className="analytics-mobile-preview-header"
        style={{
          ...globalStyles.displayFlex,
          ...globalStyles.flexRowAlCenterJcSpaceBetn,
          height: 61,
          backgroundColor: '#fff',
          borderBottom: '1px solid #D9D9D9',
        }}
      >
        <div
          style={{ ...globalStyles.displayFlex, ...globalStyles.flexColumn }}
        >
          <GetString
            text={'Template'}
            fontColor="#000"
            fontStyle="semibold"
            fontSize="16px"
          />

          <GetString text={data?.data?.template?.name ?? '-'} fontSize="14px" />
        </div>

        <img
          src={SHARED_SVGS.CloseCrossIcon}
          style={{ width: 16, height: 16, cursor: 'pointer' }}
          onClick={() => {
            onClose();
          }}
        />
      </div>
      <div style={{ backgroundColor: '#fff', borderRadius: 16, margin: 16 }}>
        <div
          className="analytics-mobile-preview"
          style={{
            backgroundImage: `url(${SHARED_PNGS.WhatsAppGrid})`,
            ...globalStyles.m16,
          }}
        >
          <div className="analytics-mobile-preview-header">
            <div
              className="analytics-mobile-preview-header-chip primary-font-regular"
              style={{
                backgroundColor: campaignData.productView
                  ? campaignData.productView === 'LIST'
                    ? '#8C3CFF'
                    : campaignData.productView === 'CUSTOM'
                      ? '#d9d9d9'
                      : '#D99100'
                  : '-',
                color: campaignData.productView
                  ? campaignData.productView === 'LIST'
                    ? '#fff'
                    : campaignData.productView === 'CUSTOM'
                      ? '#000'
                      : '#fff'
                  : '#fff',
              }}
            >
              {campaignData.productView
                ? campaignData.productView === 'LIST'
                  ? 'One Frame'
                  : campaignData.productView === 'CUSTOM'
                    ? 'Custom'
                    : 'Carousel'
                : '-'}
            </div>
          </div>
          <MobilePreview
            campaignData={campaignData}
            productsData={productsData}
          />
        </div>
      </div>
    </DrawerWrapperNew>
  );
};

const MobilePreview = ({
  campaignData,
  productsData,
}: {
  campaignData: CampaignDataProps;
  productsData: Product[];
}) => {
  const { theme } = useContext(ThemeContext);
  const renderCarousItem = (
    item: Product,
    templateProduct: {
      imgUrl: string;
      productDescription: string;
      carouselButtons: string[];
      messages: {
        id: string;
        value: string;
      }[];
    }
  ) => {
    const product = item.productVariants?.[0];
    return (
      <div
        className="campaign-mobile-preview-msg-template"
        style={{
          ...globalStyles.mR8,
          ...globalStyles.mL0,
          ...globalStyles.mB16,
          minWidth: 210,
          width: '100%',
        }}
      >
        <div
          className="campaign-analytics-mobile-preview-img"
          style={{
            padding: '0px',
            marginTop: 6,
            backgroundColor: 'transparent',
            border: 'none',
            borderRadius: 16,
            overflow: 'hidden',
            ...(product?.assets?.[0]?.redirectUrl ? { height: '140px' } : {}),
          }}
        >
          {product?.assets?.[0]?.redirectUrl ? (
            <img
              src={product?.assets?.[0]?.redirectUrl}
              alt="Uploaded"
              style={{
                width: '100%',
                borderRadius: 16,
              }}
            />
          ) : (
            <img
              src={SHARED_SVGS.DefaultProduct}
              alt="Uploaded"
              style={{
                width: '100%',
                height: '100%',
                borderRadius: 16,
              }}
            />
          )}
        </div>

        <div
          style={{
            ...globalStyles.mL8,
            ...globalStyles.mR8,
            ...globalStyles.mT4,
          }}
        >
          {/* <img src={SHARED_SVGS.Loader} style={{ width: '100%' }} /> */}
          <div>
            {processProductText(
              {
                messages: [
                  titleTruncate(product?.name, 28),
                  (Number(product?.price) / 100)?.toString(),
                ],
                productDescription: templateProduct?.productDescription ?? '',
              },
              theme
            )}
          </div>
        </div>

        <div
          className="campaign-mobile-preview-hr-line"
          style={globalStyles.mT12}
        />
        <div
          className="campaign-mobile-preview-bottom-button"
          style={{
            ...theme.fontConfig.semiBold,
            ...globalStyles.font14,
          }}
        >
          <img src={SHARED_SVGS.ArrowLeftIcon} />
          <span style={{ ...globalStyles.mL3 }}>
            {templateProduct?.carouselButtons?.[0]
              ? templateProduct?.carouselButtons?.[0]
              : 'Order Now'}
          </span>
        </div>
        <div className="campaign-mobile-preview-hr-line" />
        <div
          className="campaign-mobile-preview-bottom-button"
          style={{
            ...theme.fontConfig.semiBold,
            ...globalStyles.font14,
            ...globalStyles.mB10,
          }}
        >
          <img src={SHARED_SVGS.View} />
          <span style={{ ...globalStyles.mL3 }}>
            {templateProduct?.carouselButtons?.[1]
              ? templateProduct?.carouselButtons?.[1]
              : 'View Catalogue'}
          </span>
        </div>
      </div>
    );
  };

  return campaignData.productView === 'LIST' ? (
    <div
      className="campaign-mobile-preview-msg-template"
      style={{ ...globalStyles.mB16 }}
    >
      <div
        className="campaign-mobile-preview-img"
        style={{ padding: campaignData.uploadFile ? '0px' : '' }}
      >
        {campaignData.imageUri && !_.isEmpty(campaignData.imageUri) ? (
          <img
            src={campaignData.imageUri}
            alt="Uploaded"
            style={{
              width: '100%',
              borderRadius: 8,
            }}
          />
        ) : (
          <img
            src={SHARED_SVGS.PhotoIcon}
            alt="Uploaded"
            style={{
              width: 50,
              height: 50,
            }}
          />
        )}
      </div>

      <div style={{ ...globalStyles.mL16, ...globalStyles.mR16 }}>
        <div>
          {processText(
            {
              messages: campaignData?.messages,
              templateDescription: campaignData?.templateDescription ?? '',
            },
            theme,
            true
          )}
        </div>
      </div>
      <div
        className="campaign-mobile-preview-hr-line"
        style={globalStyles.mT12}
      />
      <div
        className="campaign-mobile-preview-bottom-button"
        style={{
          ...theme.fontConfig.semiBold,
          ...globalStyles.font14,
        }}
      >
        <img src={SHARED_SVGS.ArrowLeftIcon} />
        <span style={{ ...globalStyles.mL3 }}>Know More</span>
      </div>
      <div className="campaign-mobile-preview-hr-line" />
      <div
        className="campaign-mobile-preview-bottom-button"
        style={{
          ...theme.fontConfig.semiBold,
          ...globalStyles.font14,
          ...globalStyles.mB10,
        }}
      >
        <img src={SHARED_SVGS.ArrowLeftIcon} />
        <span style={{ ...globalStyles.mL3 }}>May Be Later</span>
      </div>
    </div>
  ) : campaignData.productView === 'CUSTOM' &&
    !campaignData.template?.components?.some((x) => x?.type === 'CAROUSEL') ? (
    <div
      className="campaign-mobile-preview-msg-template"
      style={{ ...globalStyles.mB16 }}
    >
      {campaignData.headerDetails?.campaignHeaderFormat === 'IMAGE' ? (
        campaignData.imageUri && !_.isEmpty(campaignData.imageUri) ? (
          <div
            className="campaign-mobile-preview-img"
            style={{ padding: campaignData.uploadFile ? '0px' : '' }}
          >
            <img
              src={campaignData.imageUri}
              alt="Uploaded"
              style={{
                width: '100%',
                borderRadius: 8,
              }}
            />
          </div>
        ) : (
          <div
            className="campaign-mobile-preview-img"
            style={{ padding: campaignData.uploadFile ? '0px' : '' }}
          >
            <img
              src={SHARED_SVGS.PhotoIcon}
              alt="Uploaded"
              style={{
                width: 50,
                maxWidth: 50,
                height: 50,
              }}
            />
          </div>
        )
      ) : null}

      {campaignData.headerDetails?.campaignHeaderFormat === 'VIDEO' ? (
        campaignData.imageUri && !_.isEmpty(campaignData.imageUri) ? (
          <div
            className="campaign-mobile-preview-img"
            style={{ padding: campaignData.uploadFile ? '0px' : '' }}
          >
            <video
              controls
              src={campaignData.imageUri}
              style={{ width: '100%', height: '100%', borderRadius: 12 }}
            >
              Your browser does not support the video tag.
            </video>
          </div>
        ) : (
          <div
            className="campaign-mobile-preview-img"
            style={{ padding: campaignData.uploadFile ? '0px' : '' }}
          >
            <img
              src={SHARED_PNGS.CampaignDefaultTemplateVideoDefault}
              alt="Uploaded"
              style={{
                width: 55,
                height: 55,
              }}
            />
          </div>
        )
      ) : null}

      {campaignData.headerDetails?.campaignHeaderFormat === 'DOCUMENT' ? (
        campaignData.imageUri && !_.isEmpty(campaignData.imageUri) ? (
          <div className="campaign-document-mobile-preview-box">
            <div
              style={{
                ...globalStyles.displayFlex,
                ...globalStyles.flexRowAlCenter,
              }}
            >
              <img
                src={SHARED_SVGS?.DocumentIcon}
                alt=""
                className="campaign-document-preview-box-icon"
              />

              <div
                style={{
                  ...globalStyles.displayFlex,
                  ...globalStyles.flexColumn,
                  marginLeft: 10,
                }}
              >
                <TexWithTruncate
                  title={getFileNameFromUrl(campaignData?.imageUri ?? '')}
                  truncateValue={26}
                  fontStyle="semibold"
                />
              </div>
            </div>
          </div>
        ) : (
          <div
            className="campaign-mobile-preview-img"
            style={{
              padding: campaignData.uploadFile ? '0px' : '',
              height: 110,
            }}
          >
            <img
              src={SHARED_SVGS.FileUpload}
              alt="Uploaded"
              className="campaign-document-preview-box-icon"
            />
          </div>
        )
      ) : null}

      {campaignData.headerDetails?.campaignHeaderFormat === 'TEXT' ? (
        <GetString
          text={
            !_.isEmpty(campaignData.headerDetails?.headerText)
              ? campaignData.headerDetails?.headerText
              : '{[header]}'
          }
          fontSize="14px"
          style={{ ...globalStyles.p12, ...globalStyles.pB0 }}
          fontColor={
            !_.isEmpty(campaignData.headerDetails?.headerText)
              ? '#000'
              : '#32A7E8'
          }
        />
      ) : null}

      <div style={{ ...globalStyles.mL16, ...globalStyles.mR16 }}>
        <div>
          {processText(
            {
              messages: campaignData?.messages,
              templateDescription: campaignData?.templateDescription ?? '',
            },
            theme,
            true
          )}
        </div>
      </div>
      {campaignData?.isfooterIncludes ? (
        <GetString
          text={
            !_.isUndefined(campaignData.footerText) &&
            !_.isEmpty(campaignData.footerText)
              ? campaignData.footerText
              : '{[footer}'
          }
          fontSize="14px"
          fontColor={
            !_.isUndefined(campaignData.footerText) &&
            !_.isEmpty(campaignData.footerText)
              ? '#000'
              : '#32A7E8'
          }
          style={{ ...globalStyles.p12, ...globalStyles.pT0 }}
        />
      ) : null}

      {campaignData.buttons?.map((buttonText, index) => (
        <>
          <div
            className="campaign-mobile-preview-hr-line"
            style={globalStyles.mT6}
          />
          <div
            className="campaign-mobile-preview-bottom-button"
            style={{
              ...theme.fontConfig.semiBold,
              ...globalStyles.font14,
              ...(campaignData.buttons?.length === index + 1
                ? globalStyles.mB12
                : {}),
            }}
          >
            <img src={SHARED_SVGS.ArrowLeftIcon} />
            <span style={{ ...globalStyles.mL3 }}>{buttonText}</span>
          </div>
        </>
      ))}
    </div>
  ) : (
    <div
      className="campaign-mobile-preview-msg-template"
      style={{
        backgroundColor: 'transparent',
        width: '100%',
        ...globalStyles.mB16,
      }}
    >
      <div
        className="campaign-mobile-preview-carousel-name"
        style={{ width: '56%', alignSelf: 'center', ...globalStyles.mR0 }}
      >
        <div>
          {processText(
            {
              messages: campaignData?.messages,
              templateDescription: campaignData?.templateDescription ?? '',
            },
            theme,
            true
          )}
        </div>
      </div>
      <div
        className="campaign-mobile-preview-carousel-container"
        style={{ marginLeft: '20%', width: '80%' }}
      >
        {productsData
          ?.slice(0, campaignData?.productList?.length)
          ?.map((product, index) => {
            return campaignData?.productList
              ? renderCarousItem(product, campaignData?.productList?.[index])
              : null;
          })}
      </div>
    </div>
  );
};
