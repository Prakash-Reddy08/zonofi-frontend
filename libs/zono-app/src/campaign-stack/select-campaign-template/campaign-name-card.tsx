import React from 'react';
import { TextInput as RNTextInput, View } from 'react-native';
import { colors, globalStyles } from '../../styles';
import { SVGS } from '../../assets';
import { Text, TextInput } from '../../common';
import { ACTUAL_HEIGHT, ACTUAL_WIDTH } from '../../constants';
import { createShimmerPlaceholder } from 'react-native-shimmer-placeholder';
import LinearGradient from 'react-native-linear-gradient';

interface CampaignNameCardProps {
  title: string;
  value: string;
  placeholderName: string;
  onChangeText: (text: string) => void;
  errorMessage?: string;
  showError?: boolean;
  inputRef: React.Ref<RNTextInput>;
  showLoader?: boolean;
}

export const CampaignNameCard: React.FC<CampaignNameCardProps> = ({
  title,
  value,
  placeholderName,
  onChangeText,
  errorMessage,
  showError = false,
  inputRef,
  showLoader = false,
}) => {
  const ShimmerView = createShimmerPlaceholder(LinearGradient);

  return (
    <>
      <Text
        style={[
          globalStyles.ttHovesDemiBold10,
          globalStyles.mB12,
          globalStyles.letterSpaceOneAndtwoTenth,
          { color: colors['lightTheme'].secondaryBlack },
        ]}
      >
        {title}
      </Text>
      <View
        style={[
          globalStyles.p16,
          globalStyles.borderRd12,
          {
            backgroundColor: colors['lightTheme'].white,
          },
        ]}
      >
        {showLoader ? (
          <ShimmerView
            height={ACTUAL_HEIGHT * 0.06}
            width={ACTUAL_WIDTH * 0.84}
            visible={!showLoader}
            style={globalStyles.borderRd6}
          />
        ) : (
          <>
            <TextInput
              ref={inputRef}
              value={value}
              placeholder={placeholderName}
              placeholderTextColor={colors['lightTheme'].textSecondaryGRey}
              onChangeText={onChangeText}
              style={[
                globalStyles.ttHovesMedium16,
                globalStyles.pH12,
                globalStyles.pV0,
                globalStyles.borderRd6,
                globalStyles.borderWidth1,
                globalStyles.height47,
                {
                  color: colors['lightTheme'].primaryTextBlack,
                  borderColor: colors['lightTheme'].textSecondaryGRey,
                },
              ]}
              autoFocus
              maxLength={50}
            />
            {showError && (
              <View style={[globalStyles.flexRowAlCenter, globalStyles.pT5]}>
                <SVGS.Warning />
                <Text
                  style={[
                    globalStyles.ttHovesMedium12,
                    globalStyles.mL4,
                    { color: colors['lightTheme'].red70Opacity },
                  ]}
                >
                  {errorMessage}
                </Text>
              </View>
            )}
          </>
        )}
      </View>
    </>
  );
};
