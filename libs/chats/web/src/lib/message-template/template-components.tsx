import React from 'react';
import { chatStyles } from '@zonofi/chats-common/styles';
import { MessageVariant } from '@zonofi/chats-common/components/interface';
import { ImageView } from './image-view';
import {
  theme,
  BannerTypeKeys,
  FileParams,
  TemplateComponentsProps,
} from '@zonofi/common';
import { VideoView } from './video-view';
import { MessageBody } from './message-body';
import { DocumentView } from './document-view';
import { Banner } from './banner';
import { AudioBubble } from './audio-bubble/audio-bubble';

export const TemplateComponents = (
  variant: MessageVariant
): TemplateComponentsProps => ({
  header: (_: string, text: string) =>
    text.length > 0 ? (
      <div
        className={`message-header message-header-${variant} comms-font-size-regular`}
        style={chatStyles.fontSemiBold14Primary}
      >
        {text}
      </div>
    ) : null,
  image: (templateName: string, text: string, file?: FileParams[]) => (
    <div>
      {text.length > 0 && (
        <div
          className={`message-header message-header-${variant} comms-font-size-regular`}
          style={theme.fontConfig.semiBold}
        >
          {text}
        </div>
      )}
      {file?.map(({ link, filename, caption, generateLinkParams }, index) => (
        <ImageView
          key={index}
          link={link}
          filename={filename}
          templateName={templateName}
          caption={caption}
          generateLinkParams={generateLinkParams}
        />
      ))}
    </div>
  ),
  video: (_: string, text: string, file?: FileParams[]) => {
    return (
      <div>
        {text.length > 0 && (
          <div
            className={`message-header message-header-${variant} comms-font-size-regular`}
            style={theme.fontConfig.semiBold}
          >
            {text}
          </div>
        )}
        {file?.map(({ link }, index) => (
          <VideoView key={index} link={link} />
        ))}
      </div>
    );
  },
  body: (_: string, text: string) => <MessageBody text={text} />,
  footer: (_: string, text: string) => <MessageBody text={text} />,
  audio: (templateName: string, text: string, file?: FileParams[]) => {
    console.log('test: file: ', file);
    return (
      <div>
        {file?.map(({ link, filename, caption, generateLinkParams }, index) => (
          <AudioBubble
            filename={filename}
            link={link || ''}
            generateLinkParams={generateLinkParams}
          />
        ))}
      </div>
    );
  },
  document: (templateName: string, text: string, file?: FileParams[]) => (
    <div>
      {text.length > 0 && (
        <div
          className="message-header comms-font-size-medium"
          style={theme.fontConfig.semiBold}
        >
          {text}
        </div>
      )}
      {file?.map(({ filename, generateLinkParams, link }, index) => (
        <DocumentView
          key={index}
          link={link}
          filename={filename || templateName}
          generateLinkParams={generateLinkParams}
        />
      ))}
    </div>
  ),
  banner: (type: string, text: string) => (
    <Banner type={type as BannerTypeKeys} timetoken={text} />
  ),
  button: (_x: string, _y: string) => null,
  location: (_: string, text: string, locationData?: any) => {
    if (locationData?.thumbnail) {
      const { thumbnail, latitude, longitude } = locationData;
      return (
        <div key="location-thumbnail" className="image-wrapper">
          <img
            className="template-image"
            src={`data:image/jpeg;base64,${thumbnail}`}
            alt="Location"
            style={{
              width: '100%',
              maxWidth: '300px',
              borderRadius: '8px',
              cursor: 'pointer',
            }}
            onClick={() => {
              // Open location in maps if coordinates are available
              if (latitude && longitude) {
                window.open(
                  `https://www.google.com/maps?q=${latitude},${longitude}`,
                  '_blank'
                );
              }
            }}
          />
        </div>
      );
    }
    return <MessageBody text={text} />;
  },
  contact: (_: string, text: string, contactData?: any) => {
    if (contactData?.displayName || contactData?.vcard) {
      const { displayName, phoneNumber } = contactData;
      return (
        <div
          key="contact-card"
          style={{
            border: '1px solid #e0e0e0',
            borderRadius: '8px',
            padding: '12px',
            maxWidth: '300px',
            backgroundColor: '#f9f9f9',
            cursor: 'pointer',
            marginTop: '8px',
          }}
          onClick={() => {
            // Open contact in phone dialer if phone number is available
            // if (phoneNumber) {
            //   window.open(`tel:${phoneNumber}`, '_self');
            // }
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
            }}
          >
            <div
              style={{
                width: '48px',
                height: '48px',
                borderRadius: '50%',
                backgroundColor: theme.nameColors?.[0] || '#632BB5',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#fff',
                fontSize: '20px',
                fontWeight: 'bold',
                flexShrink: 0,
              }}
            >
              {displayName?.charAt(0)?.toUpperCase() || '?'}
            </div>
            <div
              style={{
                flex: 1,
                minWidth: 0,
              }}
            >
              <div
                style={{
                  ...chatStyles.fontSemiBold14Primary,
                  marginBottom: '4px',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  whiteSpace: 'nowrap',
                }}
              >
                {displayName || 'Unknown Contact'}
              </div>
              {phoneNumber && (
                <div
                  style={{
                    ...chatStyles.fontRegular12,
                    color: theme.text.secondary,
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    whiteSpace: 'nowrap',
                  }}
                >
                  {phoneNumber}
                </div>
              )}
            </div>
          </div>
        </div>
      );
    }
    return <MessageBody text={text} />;
  },
});
