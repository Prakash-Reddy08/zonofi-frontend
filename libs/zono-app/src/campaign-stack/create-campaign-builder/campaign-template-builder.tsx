import React from 'react';
import { View } from 'react-native';
import { Text } from '../../common';
import { colors, globalStyles } from '../../styles';
import { TemplateComponent } from '@zonofi/seller-rtk-store';
import { ACTUAL_HEIGHT, ACTUAL_WIDTH } from '../../constants';
import { CampaignTemplateMessageBody } from '../select-campaign-template';
import { createShimmerPlaceholder } from 'react-native-shimmer-placeholder';
import LinearGradient from 'react-native-linear-gradient';
import { Strings } from '../../locales';

interface CampaignTemplateBuilderProps {
  bodyPart: TemplateComponent | undefined;
  onMessagePartPress: (key: string) => void;
  showLoader?: boolean;
}

export const CampaignTemplateBuilder: React.FC<
  CampaignTemplateBuilderProps
> = ({ bodyPart, onMessagePartPress, showLoader = false }) => {
  const ShimmerView = createShimmerPlaceholder(LinearGradient);

  return (
    <>
      <Text
        style={[
          globalStyles.ttHovesDemiBold10,
          globalStyles.mT12,
          globalStyles.letterSpaceOneAndtwoTenth,
          { color: colors['lightTheme'].secondaryBlack },
        ]}
      >
        {Strings.TEMPLATE_BODY}
      </Text>
      <Text
        style={[
          globalStyles.ttHovesRegular12,
          globalStyles.lineHeight14,
          globalStyles.mT4,
          globalStyles.mB8,
          { color: colors['lightTheme'].dimGray },
        ]}
      >
        {Strings.USE_VARIABLE}
      </Text>
      <View style={[globalStyles.borderRd12]}>
        <View
          style={[
            globalStyles.borderRd12,
            { backgroundColor: colors['lightTheme'].white },
          ]}
        >
          <View style={[globalStyles.p16]}>
            {showLoader
              ? Array.from({ length: 4 }).map((_, index) => (
                  <ShimmerView
                    key={index}
                    height={ACTUAL_HEIGHT * 0.02}
                    width={ACTUAL_WIDTH * 0.84}
                    visible={false}
                    shimmerStyle={[globalStyles.borderRd6, globalStyles.mT10]}
                  />
                ))
              : !!bodyPart && (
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
    </>
  );
};
