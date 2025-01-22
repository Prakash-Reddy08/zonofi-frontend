import React from 'react';
import { TextInput, View } from 'react-native';
import { colors, globalStyles } from '../../styles';
import { SVGS } from '../../assets';
import { Text } from '../../common';

interface CampaignNameCardProps {
  title: string;
  value: string;
  placeholderName: string;
  onChangeText: (text: string) => void;
  errorMessage?: string;
  showError?: boolean;
  inputRef: React.Ref<TextInput>;
}

export const CampaignNameCard: React.FC<CampaignNameCardProps> = ({
  title,
  value,
  placeholderName,
  onChangeText,
  errorMessage,
  showError = false,
  inputRef,
}) => {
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
            globalStyles.height50,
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
      </View>
    </>
  );
};
