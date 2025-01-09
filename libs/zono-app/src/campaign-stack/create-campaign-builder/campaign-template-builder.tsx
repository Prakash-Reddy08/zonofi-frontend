import React from 'react';
import { colors, globalStyles } from '../../styles';
import { View } from 'react-native';
import { isEmpty, isNull } from 'lodash';
import { DocumentView } from '../../seller-action-stack';
import { ACTUAL_HEIGHT, ACTUAL_WIDTH, Strings } from '../../constants';
import { UploadFileView } from '../../common';
import {
  CampaignCarouselSection,
  CampaignTemplateMessageBody,
} from '../select-campaign-template';
import { MediaFile } from '../../types';
import { TemplateComponent } from '@zonofi/seller-rtk-store';

interface CampaignTemplateBuilderProps {
  mediafile: MediaFile | null;
  onCrossPress: () => void;
  onUploadImagePress: () => void;
  bodyPart: TemplateComponent | undefined;
  carouselPart: TemplateComponent |undefined;
  onMessagePartPress: (key: string) => void;
}

export const CampaignTemplateBuilder: React.FC<
  CampaignTemplateBuilderProps
> = ({
  mediafile,
  onCrossPress,
  onUploadImagePress,
  bodyPart,
  carouselPart,
  onMessagePartPress,
}) => {
  return (
    <View style={[globalStyles.borderRd12]}>
      <View
        style={[
          globalStyles.borderRd12,
          { backgroundColor: colors['lightTheme'].white },
        ]}
      >
        <View style={[globalStyles.p16]}>
          {!isNull(mediafile) && !isEmpty(mediafile) ? (
            <View>
              <DocumentView
                item={mediafile}
                onCrossPress={onCrossPress}
                needViewComponent={false}
                imageWidth={ACTUAL_WIDTH * 0.84}
                imageHeight={ACTUAL_HEIGHT * 0.196}
                resizeMode="cover"
                needBorder={false}
              />
            </View>
          ) : (
            <UploadFileView
              onUploadFilePress={onUploadImagePress}
              title={Strings.UPLOAD_IMAGE}
            />
          )}
          <View style={[globalStyles.mT16]}>
            {!!bodyPart && (
              <CampaignTemplateMessageBody
                text={bodyPart.text}
                customStyles={{
                  regular: { ...globalStyles.ttHovesRegular16 },
                  highlight: { ...globalStyles.ttHovesRegular16 },
                }}
                needInstruction
                onMessagePartPress={(key) => onMessagePartPress(key)}
              />
            )}
            {!!carouselPart?.cards?.length && (
              <CampaignCarouselSection cards={carouselPart.cards} />
            )}
          </View>
        </View>
      </View>
    </View>
  );
};
