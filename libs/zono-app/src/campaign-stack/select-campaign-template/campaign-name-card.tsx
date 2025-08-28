import React from 'react';
import { View } from 'react-native';
import { colors, globalStyles } from '../../styles';
import { SVGS } from '../../assets';
import { AnimatedTextInput, Text } from '../../common';
import { ACTUAL_HEIGHT, ACTUAL_WIDTH } from '../../constants';
import { createShimmerPlaceholder } from 'react-native-shimmer-placeholder';
import LinearGradient from 'react-native-linear-gradient';
import { AnimatedTextInputRef, InputKeyboardType } from '../../types';

interface CampaignNameCardProps {
  title: string;
  value: string;
  placeholderName: string;
  onChangeText: (text: string) => void;
  errorMessage?: string;
  showError?: boolean;
  inputRef: React.Ref<AnimatedTextInputRef>;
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
          globalStyles.mB8,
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
          globalStyles.mB16,
          { backgroundColor: colors['lightTheme'].white },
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
            <AnimatedTextInput
              ref={inputRef}
              value={value}
              label={placeholderName}
              onChangeText={onChangeText}
              containerStyle={[
                globalStyles.width100,
                globalStyles.alignSelfCenter,
                globalStyles.height47,
              ]}
              keyboardType={InputKeyboardType.TEXT}
              labelText={globalStyles.ttHovesMedium14.fontFamily}
              bordercolor={colors['lightTheme'].dimGray}
              labeltextColor={colors['lightTheme'].dimGray}
              textFontStyle={globalStyles.ttHovesMedium16}
              autofocus={false}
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
