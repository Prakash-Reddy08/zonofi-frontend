import React, { useRef } from 'react';
import { TouchableOpacity, View } from 'react-native';
import { ValidationRule } from '@zonofi/common';
import { colors, globalStyles } from '../../styles';
import { ACTUAL_HEIGHT, ACTUAL_WIDTH } from '../../constants';
import { AnimatedTextInput, Switch, Text } from '../../common';
import { AnimatedTextInputRef, InputKeyboardType } from '../../types';
import { createShimmerPlaceholder } from 'react-native-shimmer-placeholder';
import LinearGradient from 'react-native-linear-gradient';
import { Strings } from '../../locales';

export interface CampaignTrackingCTWAProps {
  onCTWASwitch: () => void;
  isEnabled: boolean;
  ctwaInputs: {
    key: string;
    label: string;
    keyboardType: InputKeyboardType;
    validationRules: ValidationRule[];
  }[];
  ctwaInfo: {
    [key: string]: string;
  };
  onCtwaInfoChangeText: (key: string, value: string) => void;
  onValidate: (key: string, isValid: boolean) => void;
  showLoader?: boolean;
}

export const CampaignTrackingCTWA: React.FC<CampaignTrackingCTWAProps> = ({
  onCTWASwitch,
  isEnabled,
  ctwaInputs,
  ctwaInfo,
  onCtwaInfoChangeText,
  onValidate,
  showLoader = false,
}) => {
  const ShimmerView = createShimmerPlaceholder(LinearGradient);
  const inputRef = useRef<AnimatedTextInputRef | null>(null);

  return (
    <View>
      <Text
        style={[
          globalStyles.ttHovesDemiBold10,
          globalStyles.letterSpaceOneAndtwoTenth,
          globalStyles.mT24,
          globalStyles.mB12,
          { color: colors['lightTheme'].secondaryBlack },
        ]}
      >
        {Strings.CTWA}
      </Text>

      <View
        style={[
          globalStyles.p16,
          globalStyles.borderRd12,
          { backgroundColor: colors['lightTheme'].white },
        ]}
      >
        <TouchableOpacity activeOpacity={0.7} onPress={onCTWASwitch}>
          <View style={[globalStyles.flexRowAlCenterJcSpaceBetn]}>
            <Text
              style={[
                globalStyles.ttHovesMedium16,
                { color: colors['lightTheme'].secondaryBlack },
              ]}
            >
              {Strings.TRACK_CTWA}
            </Text>
            <Switch
              value={isEnabled}
              onValueChange={onCTWASwitch}
              defaultStyles={{
                bgColor: colors['lightTheme'].snowColor,
                headColor: colors['lightTheme'].dimGray,
              }}
              activeStyles={{
                bgColor: colors['lightTheme'].limeGreen,
                headColor: colors['lightTheme'].white,
              }}
              containerWidth={32}
            />
          </View>
          <Text
            style={[
              globalStyles.ttHovesRegular12,
              globalStyles.mT2,
              isEnabled && globalStyles.mB20,
              {
                color: colors['lightTheme'].darkGrey,
                maxWidth: ACTUAL_WIDTH * 0.7,
              },
            ]}
          >
            {Strings.DISPLAY_PRODUCTS_PRICE}
          </Text>
        </TouchableOpacity>
        {isEnabled &&
          (showLoader
            ? Array.from({ length: 2 }).map((_, index) => (
                <ShimmerView
                  key={index}
                  height={ACTUAL_HEIGHT * 0.06}
                  width={ACTUAL_WIDTH * 0.84}
                  visible={false}
                  shimmerStyle={[
                    globalStyles.borderRd6,
                    index !== 0 && globalStyles.mT20,
                  ]}
                />
              ))
            : ctwaInputs.map((item, index) => (
                <AnimatedTextInput
                  key={item.key}
                  ref={inputRef}
                  value={ctwaInfo[item.key]}
                  label={` ${item.label} `}
                  onChangeText={(text) => onCtwaInfoChangeText(item.key, text)}
                  onValidate={(isValid) => onValidate(item.key, isValid)}
                  textInputheight={47}
                  containerStyle={[
                    globalStyles.width100,
                    globalStyles.alignSelfCenter,
                    globalStyles.height47,
                    index !== ctwaInputs.length - 1 && globalStyles.mB20,
                  ]}
                  keyboardType={item.keyboardType}
                  displayError={true}
                  validationRules={item.validationRules}
                  labelText={globalStyles.ttHovesMedium14.fontFamily}
                  bordercolor={colors['lightTheme'].textSecondary}
                  labeltextColor={colors['lightTheme'].textSecondary}
                  textFontStyle={globalStyles.ttHovesMedium16}
                  displayErrorTop={globalStyles.mT0}
                  errorTextStyle={[
                    globalStyles.ttHovesMedium12,
                    globalStyles.textAlignLeft,
                    { color: colors['lightTheme'].danger },
                  ]}
                />
              )))}
      </View>
    </View>
  );
};
