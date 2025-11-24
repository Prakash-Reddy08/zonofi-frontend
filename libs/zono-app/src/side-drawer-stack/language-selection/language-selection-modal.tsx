import { BottomSheetModal } from '@gorhom/bottom-sheet';
import React, { forwardRef, Ref } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { BottomSheetModalWrapper, GradientButton } from '../../common';
import { colors, globalStyles } from '../../styles';
import { Strings } from '../../locales';
import { SVGS } from '../../assets';
import { LanguageItem, LanguageItemData } from './language-item';
import { useLanguage } from '../../context';
import { SupportedLanguage } from '@zonofi/i18n';

interface LanguageSelectionModalProps {}

const LanguageIcons: Record<SupportedLanguage, string> = {
  [SupportedLanguage.ENGLISH]: SVGS.English,
  [SupportedLanguage.HINDI]: SVGS.Hindi,
};

const languageData: LanguageItemData[] = Object.entries(SupportedLanguage).map(
  ([key, value]) => {
    const lang = value as SupportedLanguage;
    return {
      name: key,
      icon: LanguageIcons[lang],
      code: lang,
    };
  }
);

export const LanguageSelectionModal = forwardRef(
  (props: LanguageSelectionModalProps, ref: Ref<BottomSheetModal>) => {
    const snapPoints = React.useMemo(() => ['60%'], []);
    const { language, switchLanguage } = useLanguage();

    const [selectedLanguage, setSelectedLanguage] =
      React.useState<SupportedLanguage>(language);

    const handleCloseModalPress = () => {
      ref?.current?.dismiss();
    };

    const handleLanguageItemPress = (code: SupportedLanguage) => {
      setSelectedLanguage(code);
    };

    const handleSavePress = () => {
      switchLanguage(selectedLanguage);
      handleCloseModalPress();
    };

    return (
      <BottomSheetModalWrapper
        ref={ref}
        snapPoints={snapPoints}
        handleIndicatorStyle={[globalStyles.bottomSheetIndicator]}
        onBackdropPress={handleCloseModalPress}
        activeOffsetY={[-100, 100]}
      >
        <View style={[globalStyles.flexColumn, globalStyles.flex1]}>
          <View
            style={[
              globalStyles.flexRowAlCenterJcSpaceBetn,
              globalStyles.p12,
              globalStyles.pB20,
              { backgroundColor: colors['lightTheme'].white },
            ]}
          >
            <TouchableOpacity onPress={handleCloseModalPress}>
              <Text
                style={[
                  globalStyles.ttHovesDemiBold14,
                  { color: colors['lightTheme'].brandiesBlue },
                ]}
              >
                {Strings.CLOSE}
              </Text>
            </TouchableOpacity>
            <View
              style={[
                globalStyles.flex1,
                globalStyles.alignItemsCenter,
                { marginLeft: -32 },
              ]}
            >
              <Text
                style={[
                  globalStyles.ttHovesDemiBold18,
                  { color: colors['lightTheme'].textPrimary },
                ]}
              >
                {Strings.LANGUAGE_SELECTION}
              </Text>
            </View>
            <View />
          </View>
          <View
            style={[
              globalStyles.p16,
              globalStyles.flex1,
              globalStyles.gap8,
              { backgroundColor: colors['lightTheme'].background },
            ]}
          >
            {languageData.map((item) => {
              return (
                <LanguageItem
                  key={item.code}
                  {...item}
                  isSelected={selectedLanguage === item.code}
                  onPress={handleLanguageItemPress}
                />
              );
            })}
          </View>
          <View style={[globalStyles.p16]}>
            <GradientButton onPress={handleSavePress} text={Strings.SAVE} />
          </View>
        </View>
      </BottomSheetModalWrapper>
    );
  }
);
