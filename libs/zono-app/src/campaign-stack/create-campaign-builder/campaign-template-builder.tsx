import React from 'react';
import { View } from 'react-native';
import { MediaFile } from '../../types';
import { isEmpty, isNull } from 'lodash';
import { TemplateTypeEnum } from '../helper';
import { UploadFileView } from '../../common';
import { colors, globalStyles } from '../../styles';
import { DocumentView } from '../../seller-action-stack';
import { TemplateComponent } from '@zonofi/seller-rtk-store';
import { ACTUAL_HEIGHT, ACTUAL_WIDTH, Strings } from '../../constants';
import { CampaignTemplateMessageBody } from '../select-campaign-template';

interface CampaignTemplateBuilderProps {
  mediafile: MediaFile | null;
  onCrossPress: () => void;
  onUploadImagePress: () => void;
  bodyPart: TemplateComponent | undefined;
  onMessagePartPress: (key: string) => void;
  onCustomMessageChange?: (text: string, key: string) => void;
  templateType: string;
  selectedHighlightedKey: string;
  bodyPartKeysData: {
    key: string;
    label: string;
    value: string;
  }[];
}

export const CampaignTemplateBuilder: React.FC<
  CampaignTemplateBuilderProps
> = ({
  mediafile,
  onCrossPress,
  onUploadImagePress,
  bodyPart,
  onMessagePartPress,
  onCustomMessageChange,
  templateType,
  selectedHighlightedKey,
  bodyPartKeysData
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
          {templateType === TemplateTypeEnum.ONE_FORM &&
            (!isNull(mediafile) && !isEmpty(mediafile) ? (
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
            ))}

          <View style={[globalStyles.mT16]}>
            {!!bodyPart && (
              <CampaignTemplateMessageBody
                text={bodyPart.text}
                customStyles={{
                  regular: { ...globalStyles.ttHovesRegular16 },
                  highlight: {
                    ...globalStyles.ttHovesRegular16,
                    color: colors['lightTheme'].blueRibbon,
                  },
                }}
                needInstruction
                onMessagePartPress={onMessagePartPress}
                onCustomMessageChange={onCustomMessageChange}
                selectedHighlightedKey={selectedHighlightedKey}
                bodyPartKeysData={bodyPartKeysData}
              />
            )}
          </View>
        </View>
      </View>
    </View>
  );
};
