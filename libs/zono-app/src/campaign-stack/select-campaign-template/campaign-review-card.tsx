import React from 'react';
import { View } from 'react-native';
import { SVGS } from '../../assets';
import { MediaFile } from '../../types';
import { colors, globalStyles } from '../../styles';
import { DocumentView } from '../../seller-action-stack';
import { TemplateComponent } from '@zonofi/seller-rtk-store';
import { ACTUAL_HEIGHT, ACTUAL_WIDTH } from '../../constants';
import { CampaignTemplateMessageBody } from './campaign-template-message';

interface CampaignReviewCardProps {
  mediafile: MediaFile | null;
  bodyPart: TemplateComponent | null | undefined;
}

export const CampaignReviewCard: React.FC<CampaignReviewCardProps> = ({
  mediafile,
  bodyPart,
}) => {
  return (
    <View
      style={[
        globalStyles.p12,
        globalStyles.borderRd12,
        { backgroundColor: colors['lightTheme'].white, elevation: 2 },
      ]}
    >
      {mediafile ? (
        <DocumentView
          item={mediafile}
          needViewComponent={false}
          imageWidth={ACTUAL_WIDTH * 0.858}
          imageHeight={ACTUAL_HEIGHT * 0.192}
          resizeMode="cover"
          needCross={false}
        />
      ) : (
        <View
          style={[
            globalStyles.pH12,
            globalStyles.borderRd12,
            globalStyles.borderWidth1plus,
            globalStyles.alCentJcCenter,
            globalStyles.pV44,
            {
              borderColor: colors['lightTheme'].ashGray,
              backgroundColor: colors['lightTheme'].lightGray,
            },
          ]}
        >
          <SVGS.Photos
            //@ts-ignore
            width={80}
            height={80}
          />
        </View>
      )}

      <View style={[globalStyles.mT16]}>
        {bodyPart && (
          <CampaignTemplateMessageBody
            text={bodyPart.text}
            customStyles={{
              regular: { ...globalStyles.ttHovesRegular16 },
              highlight: {
                ...globalStyles.ttHovesRegular16,
                color: colors['lightTheme'].brandiesBlue,
              },
            }}
            needInstruction
            onMessagePartPress={() => {}}
          />
        )}
      </View>
    </View>
  );
};
