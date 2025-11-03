import React from 'react';
import { chatStyles } from '@zonofi/simulator-chats-common/styles';
import { MessageVariant } from '@zonofi/simulator-chats-common/components/interface';
import { ImageView } from './image-view';
import {
  theme,
  BannerTypeKeys,
  FileParams,
  TemplateComponentsProps,
} from '@zonofi/simulator-common';
import { VideoView } from './video-view';
import { MessageBody } from './message-body';
import { DocumentView } from './document-view';
import { Banner } from './banner';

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
  body: (_: string, text: string) => (
    <MessageBody variant={variant} text={text} />
  ),
  footer: (_: string, text: string) => <MessageBody text={text} />,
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
      {file?.map(({ filename, generateLinkParams }, index) => (
        <DocumentView
          key={index}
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
});
