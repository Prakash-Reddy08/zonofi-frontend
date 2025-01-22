import React from 'react';
import { View } from 'react-native';
import { MediaFile } from '../../types';
import { isEmpty, isNull } from 'lodash';
import { TemplateTypeEnum } from '../helper';
import { UploadFileView, Text } from '../../common';
import { colors, globalStyles } from '../../styles';
import { DocumentView } from '../../seller-action-stack';
import {
  TemplateComponent,
  getTemplateCampaignType,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { ACTUAL_HEIGHT, ACTUAL_WIDTH, Strings } from '../../constants';
import { CampaignTemplateMessageBody } from '../select-campaign-template';

interface CampaignTemplateBuilderProps {
  mediafile: MediaFile | null;
  onCrossPress: () => void;
  onUploadImagePress: () => void;
  bodyPart: TemplateComponent | undefined;
  onMessagePartPress: (key: string) => void;
}

export const CampaignTemplateBuilder: React.FC<
  CampaignTemplateBuilderProps
> = ({
  mediafile,
  onCrossPress,
  onUploadImagePress,
  bodyPart,
  onMessagePartPress,
}) => {
  const templateType = useAppSelector(getTemplateCampaignType);

  return (
    <>
      <Text
        style={[
          globalStyles.ttHovesDemiBold10,
          globalStyles.mT24,
          globalStyles.letterSpaceOneAndtwoTenth,
          { color: colors['lightTheme'].secondaryBlack },
        ]}
      >
        {Strings.CAMPAIGN_DETAILS}
      </Text>
      <Text
        style={[
          globalStyles.ttHovesMedium12,
          globalStyles.lineHeight14,
          globalStyles.mT8,
          globalStyles.mB12,
          { color: colors['lightTheme'].darkGrey },
        ]}
      >
        {`${Strings.ACCEPTED_FILE} ${Strings.ADD_TEXT_IN_PLACEHOLDER}`}
      </Text>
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
                <View style={[globalStyles.mB16]}>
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
                <View style={[globalStyles.mB16]}>
                  <UploadFileView
                    onUploadFilePress={onUploadImagePress}
                    title={Strings.UPLOAD_IMAGE}
                  />
                </View>
              ))}

            <View>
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
                />
              )}
            </View>
          </View>
        </View>
      </View>
    </>
  );
};
