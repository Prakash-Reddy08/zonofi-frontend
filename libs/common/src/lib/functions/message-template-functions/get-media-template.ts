import { TemplateParams } from '../../schema/message/template-schema';
import {
  AudioFileExtensions,
  ImageFileExtentions,
} from '../../schema/message/enum';
import {
  Media,
  MsgTemplate,
  TemplateComponents,
} from '../../schema/message/inferface';

export const getMediaTemplateFromObject = (
  media: Media[],
  text: string,
  fileUrl?: string
): MsgTemplate => {
  const mediaParams = media.map(({ cUrl, path, cntType, name }) => ({
    type: 'header',
    parameters: [
      cntType?.includes('image') || ImageFileExtentions.includes(cntType)
        ? {
            type: 'image',
            image: { link: path || cUrl || fileUrl, filename: name },
          }
        : cntType?.includes('audio') || AudioFileExtensions.includes(cntType)
          ? {
              type: 'audio',
              audio: { link: path || cUrl || fileUrl, filename: name },
            }
          : {
              type: 'document',
              document: { link: path || cUrl || fileUrl, filename: name },
            },
    ],
  })) as TemplateParams;
  const mediaComponents = media.map(({ cntType }) =>
    cntType?.includes('image') || ImageFileExtentions.includes(cntType)
      ? {
          type: 'HEADER',
          format: 'IMAGE',
        }
      : cntType?.includes('audio') || AudioFileExtensions.includes(cntType)
        ? { type: 'HEADER', format: 'AUDIO' }
        : { type: 'HEADER', format: 'DOCUMENT' }
  ) as TemplateComponents;

  const captionValue = (media: Media[]) => {
    const caption = media.find(({ caption }) => caption)?.caption;
    return caption;
  };

  return {
    media: {
      params: mediaParams,
      components: [
        ...mediaComponents,
        { type: 'BODY', text: captionValue(media) || text },
      ],
    },
  };
};
