import { Card, Paper } from '@mui/material';
import './template-preview.scss';
import { Box } from '@mui/system';
import React, { useEffect, useMemo } from 'react';
import './components/components.scss';
import {
  BodyPreview,
  ButtonPreview,
  DashedLine,
  HeaderPreview,
} from './components';
import {
  BodyComponent,
  ButtonsComponent,
  ButtonTypeEnum,
  FooterComponent,
  HeaderComponent,
  CarouselComponent,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import {
  getTemplateName,
  getTemplateLanguage,
  getTemplateCategory,
  getTemplateComponents,
} from '@zonofi/seller-rtk-store';
import { parseBodyText } from './components/body-parser';
import { SHARED_SVGS } from '../assets';
import { CustomSvg } from '../custom-svg/custom-svg';
import { MediaPreview } from './components/media-preview';
import { FileUploadOutput } from '@zonofi/common';
import { getFileType } from '../helpers';
import { globalStyles } from '@zonofi/shared';
import { GetString } from '@zonofi/zo-components';

interface TemplatePreviewProps {
  wabaUser?: string;
  headerMedia: {
    url: string;
    type: File['type'];
    file: File | null;
  } | null;
  uploadedFile: FileUploadOutput | any | undefined;
  isFileLoading: boolean;
  numberOfCards: string;
  activeTab: number;
}

export const TemplatePreview: React.FC<TemplatePreviewProps> = ({
  wabaUser,
  headerMedia,
  uploadedFile,
  isFileLoading,
  numberOfCards,
  activeTab,
}) => {
  // Redux states
  const templateName = useAppSelector(getTemplateName);
  // const templateLanguage = useAppSelector(getTemplateLanguage);
  // const templateCategory = useAppSelector(getTemplateCategory);
  const components = useAppSelector(getTemplateComponents) || [];

  // Extract header, body, footer, and buttons from components
  const headerComponent = components.find(
    (component) => component.type === 'HEADER'
  ) as HeaderComponent;

  const bodyComponent = components.find(
    (component) => component.type === 'BODY'
  ) as BodyComponent;

  const footerComponent = components.find(
    (component) => component.type === 'FOOTER'
  ) as FooterComponent;

  const buttonsComponent = components.find(
    (component) => component.type === 'BUTTONS'
  ) as ButtonsComponent;

  const carouselComponent = components.find(
    (component) => component.type === 'CAROUSEL'
  ) as CarouselComponent;

  const carouselCardComponents = useMemo(() => {
    const carouselComponent = components?.find(
      (component) => component?.type === 'CAROUSEL'
    );
    return carouselComponent?.cards?.[0]?.components ?? [];
  }, [components]);

  const cardHeaderComponent = carouselCardComponents.find(
    (component) => component.type === 'HEADER'
  ) as HeaderComponent;

  const cardBodyComponent = carouselCardComponents.find(
    (component) => component.type === 'BODY'
  ) as BodyComponent;

  const cardFooterComponent = carouselCardComponents.find(
    (component) => component.type === 'FOOTER'
  ) as FooterComponent;

  const cardButtonsComponent = carouselCardComponents.find(
    (component) => component.type === 'BUTTONS'
  ) as ButtonsComponent;

  console.log('carouselCardComponents', carouselCardComponents, bodyComponent);

  const shouldHaveMinPadding = () => {
    const hasNonEmptyNonTextHeader =
      headerComponent?.format &&
      headerComponent.format !== 'TEXT' &&
      headerComponent?.example?.header_handle?.length &&
      headerComponent?.example?.header_handle?.length > 0 &&
      headerMedia &&
      headerMedia?.url;
    const hasNoBody = !bodyComponent?.text?.length;
    const hasNoFooter = !footerComponent?.text?.length;
    const hasNoButtons =
      !buttonsComponent ||
      !buttonsComponent?.buttons ||
      !buttonsComponent?.buttons?.length;
    const noContent = !(
      headerComponent ||
      bodyComponent ||
      footerComponent ||
      buttonsComponent
    );

    return (
      (hasNonEmptyNonTextHeader && hasNoBody && hasNoFooter && hasNoButtons) ||
      noContent
    );
  };

  const shouldHaveMinPaddingForCarousel = () => {
    const hasNonEmptyNonTextHeader =
      cardHeaderComponent?.format &&
      cardHeaderComponent.format !== 'TEXT' &&
      cardHeaderComponent?.example?.header_handle?.length &&
      cardHeaderComponent?.example?.header_handle?.length > 0 &&
      headerMedia &&
      headerMedia?.url;
    const hasNoBody = !cardBodyComponent?.text?.length;
    const hasNoFooter = !cardFooterComponent?.text?.length;
    const hasNoButtons =
      !cardButtonsComponent ||
      !cardButtonsComponent?.buttons ||
      !cardButtonsComponent?.buttons?.length;

    const noContent = !(
      cardHeaderComponent ||
      cardBodyComponent ||
      cardFooterComponent ||
      cardButtonsComponent
    );

    return (
      (hasNonEmptyNonTextHeader && hasNoBody && hasNoFooter && hasNoButtons) ||
      noContent
    );
  };

  useEffect(() => {
    console.log('Updated BodyComponent : ', bodyComponent);
  }, [bodyComponent]);

  useEffect(() => {
    console.log('Updated HeaderComponent : ', headerComponent);
    console.log('Updated Header Component Format : ', headerComponent?.format);
  }, [headerComponent]);

  useEffect(() => {
    console.log('Uploaded File : ', { uploadedFile });
  }, [uploadedFile]);

  console.log('cardHeaderComponent', cardHeaderComponent, headerComponent);

  return (
    // <>
    <div className="primary-font-semibold template-preview-container">
      <div className="template-preview-container-header">
        <div className="template-preview-container-header-arrow">
          <CustomSvg
            svg={SHARED_SVGS.ArrowLeftFC}
            colors={{ fill: '#ffffff' }}
            width={20}
            height={20}
            className="left-back-arrow"
          />
        </div>
        <div className="template-preview-container-header-title">
          {wabaUser && wabaUser}
        </div>
        <div className="template-preview-container-header-end">
          <CustomSvg
            colors={{ fill: '#ffffff' }}
            svg={SHARED_SVGS.KebabMenuIconFC}
            width={20}
            height={20}
            className="kebab-menu-icon"
          />
        </div>
      </div>
      <div className="primary-font-regular template-preview-container-body">
        <div
          className="template-preview-container-body-template"
          style={{ paddingTop: shouldHaveMinPadding() ? '4px' : '12px' }}
        >
          {/* Header Component */}
          {activeTab === 0 &&
            headerComponent &&
            (headerComponent?.example?.header_handle?.[0] ||
              headerComponent?.text) && (
              <div
                className="template-preview-container-body-template-header"
                style={
                  headerComponent?.format !== 'TEXT'
                    ? { paddingInline: '4px' }
                    : { paddingInline: '12px' }
                }
              >
                {headerComponent?.format === 'TEXT' ? (
                  headerComponent?.text && parseBodyText(headerComponent?.text)
                ) : (
                  // <img
                  //   className="template-preview-container-template-header-img"
                  //   src={
                  //     headerComponent?.example?.header_handle?.[0] ||
                  //     'https://www.shorekids.co.nz/wp-content/uploads/2014/08/image-placeholder.jpg'
                  //   }
                  //   alt="header-img"
                  // />
                  <MediaPreview
                    headerMedia={headerMedia}
                    url={
                      headerComponent?.example?.header_handle?.[0] ||
                      'https://www.shorekids.co.nz/wp-content/uploads/2014/08/image-placeholder.jpg'
                    }
                    type={
                      getFileType(
                        headerComponent?.example?.header_handle?.[0] ||
                          'https://www.shorekids.co.nz/wp-content/uploads/2014/08/image-placeholder.jpg'
                      ) as File['type']
                    }
                  />
                )}
              </div>
            )}

          {/* Body Component */}
          {bodyComponent?.text?.length > 0 && (
            <div className="template-preview-container-body-template-body">
              {parseBodyText(bodyComponent.text, {
                examples: bodyComponent?.example?.body_text,
              })}
            </div>
          )}

          {/* Footer Component - Add content check if needed */}
          {activeTab === 0 && footerComponent?.text?.length > 0 && (
            <div className="template-preview-container-body-template-footer">
              {parseBodyText(footerComponent?.text)}
            </div>
          )}
          {activeTab === 0 && (
            <div
              style={{
                height: '1px',
                width: '100%',
                backgroundColor: '#F0F0F0',
                ...globalStyles.mT12,
                ...globalStyles.mB12,
              }}
            />
          )}

          {/* Buttons Component - Add content check */}
          {activeTab === 0 && buttonsComponent?.buttons?.length > 0 && (
            <>
              {buttonsComponent?.buttons?.map((button, index) => (
                <div
                  key={`button-${index}`} // Key should be on the parent container
                  className="template-preview-container-body-template-buttons-wrapper"
                >
                  <div className="template-preview-container-body-template-buttons-button-divider"></div>
                  <div className="primary-font-semibold template-preview-container-body-template-buttons-button-style">
                    {button?.type === ButtonTypeEnum.URL ? (
                      <CustomSvg
                        svg={SHARED_SVGS.External_Link}
                        width={20}
                        height={20}
                        colors={{ fill: '#1E855A' }}
                      />
                    ) : (
                      <CustomSvg
                        svg={SHARED_SVGS.ReplyComp}
                        width={20}
                        height={20}
                        colors={{ fill: '#1E855A' }}
                      />
                    )}
                    <span>{button?.text}</span>
                  </div>
                </div>
              ))}
            </>
          )}

          {/* Fallback Message */}

          {!(
            (headerComponent &&
              ((headerComponent.format === 'TEXT' &&
                headerComponent.text &&
                headerComponent.text.length > 0) ||
                (headerComponent.format !== 'TEXT' &&
                  headerComponent.example?.header_handle?.[0]))) ||
            bodyComponent?.text?.length > 0 ||
            footerComponent?.text?.length > 0 ||
            buttonsComponent?.buttons?.length > 0
          ) &&
            activeTab === 0 && (
              <span className="primary-font-regular template-preview-container-body-template-default-text">
                No message yet
              </span>
            )}

          {activeTab === 1 && !(bodyComponent?.text?.length > 0) && (
            <span className="primary-font-regular template-preview-container-body-template-default-text">
              No message yet
            </span>
          )}
        </div>
      </div>
      {activeTab === 1 && (
        <div
          style={{
            ...globalStyles.displayFlex,
            ...globalStyles.flexRowAlCenter,
            gap: '12px',
            overflow: 'scroll',
            ...globalStyles.mL12,
          }}
        >
          {Array.from({ length: Number(numberOfCards) }).map((_, i) => (
            <div
              key={`carousel-card-${i}`}
              className="template-preview-container-body-template-carousel-card"
            >
              {cardHeaderComponent &&
              (cardHeaderComponent?.text ||
                cardHeaderComponent?.example?.header_handle?.[0]) ? (
                <div
                  className="template-preview-container-body-template-carousel-card-header"
                  style={
                    cardHeaderComponent?.format !== 'TEXT'
                      ? { paddingInline: '4px' }
                      : { paddingInline: '12px' }
                  }
                >
                  {cardHeaderComponent?.format === 'TEXT' ? (
                    cardHeaderComponent?.text &&
                    parseBodyText(cardHeaderComponent?.text)
                  ) : (
                    <MediaPreview
                      headerMedia={headerMedia}
                      url={
                        cardHeaderComponent?.example?.header_handle?.[0] ||
                        'https://www.shorekids.co.nz/wp-content/uploads/2014/08/image-placeholder.jpg'
                      }
                      type={
                        getFileType(
                          cardHeaderComponent?.example?.header_handle?.[0] ||
                            'https://www.shorekids.co.nz/wp-content/uploads/2014/08/image-placeholder.jpg'
                        ) as File['type']
                      }
                    />
                  )}
                </div>
              ) : (
                <div className="template-preview-container-body-template-carousel-card-empty-header">
                  <GetString
                    text={'Header Message here'}
                    fontSize="14px"
                    fontStyle="regular"
                    fontColor="#000"
                  />
                </div>
              )}
              {cardBodyComponent?.text?.length > 0 ? (
                <div className="template-preview-container-body-template-carousel-card-body">
                  {parseBodyText(cardBodyComponent.text, {
                    examples: cardBodyComponent?.example?.body_text,
                  })}
                </div>
              ) : (
                <GetString
                  text={'Body message'}
                  fontSize="14px"
                  fontStyle="regular"
                  fontColor="#000"
                />
              )}

              {/* {cardFooterComponent?.text?.length > 0 ? (
                <div className="template-preview-container-body-template-carousel-card-footer">
                  {parseBodyText(cardFooterComponent?.text)}
                </div>
              ) : (
                <GetString
                  text={'Footer message'}
                  fontSize="14px"
                  fontStyle="regular"
                  fontColor="#000"
                />
              )} */}

              {cardButtonsComponent?.buttons?.length > 0 ? (
                <>
                  {cardButtonsComponent?.buttons?.map((button, index) => (
                    <div
                      key={`button-${index}`} // Key should be on the parent container
                      className="template-preview-container-body-template-carousel-card-buttons-wrapper"
                    >
                      <div className="template-preview-container-body-template-carousel-card-buttons-button-divider"></div>
                      <div className="primary-font-semibold template-preview-container-body-template-carousel-card-buttons-button-style">
                        {button?.type === ButtonTypeEnum.URL ? (
                          <CustomSvg
                            svg={SHARED_SVGS.External_Link}
                            width={20}
                            height={20}
                            colors={{ fill: '#1E855A' }}
                          />
                        ) : (
                          <CustomSvg
                            svg={SHARED_SVGS.ReplyComp}
                            width={20}
                            height={20}
                            colors={{ fill: '#1E855A' }}
                          />
                        )}
                        <span>{button?.text}</span>
                      </div>
                    </div>
                  ))}
                </>
              ) : (
                <div className="template-preview-container-body-template-carousel-card-empty-footer">
                  <GetString
                    text={'Button'}
                    fontSize="14px"
                    fontStyle="semibold"
                    fontColor="#249F6C"
                  />
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      <div className="template-preview-container-footer">
        <SHARED_SVGS.TemplatePreviewBottom />
      </div>
    </div>
  );
};

// <Paper
//   variant="outlined"
//   sx={{
//     display: 'flex',
//     flexDirection: 'column',
//     padding: '5px',
//     width: '325px',
//     background: '#FFFFFF',
//     borderRadius: '8px',
//     boxSizing: 'border-box',
//     border: '1px solid #0000001f',
//   }}
// >
//   {/* Header Preview */}
//   {headerComponent && headerComponent.length > 0 ? (
//     <>
//       <HeaderPreview
//         header={headerComponent.map((header) => {
//           return {
//             format: header.format as string,
//             str:
//               header.format === 'TEXT'
//                 ? (header.text as string)
//                 : (header.url as string),
//           };
//         })}
//       />
//       <DashedLine />
//     </>
//   ) : null}

//   {/* Body Preview */}
//   {bodyComponent && bodyComponent.text !== '' ? (
//     <BodyPreview title="Body" text={bodyComponent.text} />
//   ) : null}

//   {/* Footer Preview */}
//   {footerComponent && footerComponent.text !== '' ? (
//     <>
//       <DashedLine />
//       <BodyPreview title="Footer" text={footerComponent.text} />
//     </>
//   ) : null}

//   {/* Buttons Preview */}
//   {buttonsComponent && buttonsComponent.buttons?.length > 0 ? (
//     <ButtonPreview
//       buttons={buttonsComponent.buttons.map((button) => button.text)}
//     />
//   ) : null}
// </Paper>
{
  /* </> */
}
