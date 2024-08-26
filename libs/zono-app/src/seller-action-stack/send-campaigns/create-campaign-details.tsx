import React from 'react';
import { View, TextInput, TouchableOpacity } from 'react-native';
import { globalStyles, colors, Text } from '@zonofi/zono-app';
import { Strings } from '@zonofi/zono-app';
import { Divider } from 'react-native-paper';

interface CreateCampaignDetailsProps {
  userName: string;
  inputs: { title: string; description: string };
  setInputs: React.Dispatch<
    React.SetStateAction<{ title: string; description: string }>
  >;
  onGetQuotation?: () => void;
  onUploadImage: () => void;
}

export const CreateCampaignDetails: React.FC<CreateCampaignDetailsProps> = ({
  userName = '',
  inputs,
  setInputs,
  onGetQuotation = () => {},
  onUploadImage = () => {},
}) => {
  const handleTextChange = (key: keyof typeof inputs) => (text: string) => {
    setInputs((prev) => ({
      ...prev,
      [key]: text,
    }));
  };

  const handleKeyPress = (event: any) => {
    if (event.nativeEvent.key === 'Enter') {
      event.preventDefault();
    }
  };

  const inputFields = [
    {
      placeholder: Strings.ENTER_CAMPAIGN_TITILE,
      value: inputs.title,
      key: 'title' as const,
      textStyle: { ...globalStyles.ttHovesMedium16, height: 38, padding: 0 },
    },
    {
      placeholder: Strings.ENTER_CAMPAIGN_DESC,
      value: inputs.description,
      key: 'description' as const,
      textStyle: { ...globalStyles.ttHovesRegular16, height: 38, padding: 0 },
    },
  ];

  return (
    <View>
      <Text
        style={[
          globalStyles.ttHovesDemiBold10,
          globalStyles.letterSpaceOneAndtwoTenth,
          globalStyles.mB12,
          { color: colors['lightTheme'].secondaryBlack },
        ]}
      >
        {Strings.CAMPAIGN_DETAILS}
      </Text>

      <Text
        style={[
          globalStyles.ttHovesRegular12,
          globalStyles.mB10,
          { color: colors['lightTheme'].darkGrey },
        ]}
      >
        {Strings.ACCEPTED_FILE}
      </Text>

      <View
        style={[
          globalStyles.borderRdTop12,
          { backgroundColor: colors['lightTheme'].white },
        ]}
      >
        <View style={[globalStyles.p16]}>
          <TouchableOpacity
            activeOpacity={0.7}
            onPress={onUploadImage}
            style={[
              globalStyles.pH16,
              globalStyles.pV60,
              globalStyles.borderRd12,
              globalStyles.borderWidth1plus,
              globalStyles.alCentJcCenter,
              {
                borderStyle: 'dashed',
                borderColor: colors['lightTheme'].lightAzure,
                backgroundColor: colors['lightTheme'].cerulean,
              },
            ]}
          >
            <Text
              style={[
                globalStyles.ttHovesMedium14,
                { color: colors['lightTheme'].blueRibbon },
              ]}
            >
              {Strings.UPLOAD_IMAGE}
            </Text>
          </TouchableOpacity>

          <View style={[globalStyles.mT24]}>
            <Text
              style={[
                globalStyles.ttHovesMedium16,
                globalStyles.mB4,
                { color: colors['lightTheme'].secondaryBlack },
              ]}
            >
              {userName ?? ''}
            </Text>

            {inputFields.map((input) => (
              <TextInput
                key={input.key}
                style={[input.textStyle]}
                placeholder={input.placeholder}
                value={input.value}
                onChangeText={handleTextChange(input.key)}
                onKeyPress={handleKeyPress}
                blurOnSubmit={true}
                returnKeyType="done"
                placeholderTextColor={colors['lightTheme'].textSecondaryGRey}
              />
            ))}

            <Text
              style={[
                globalStyles.ttHovesRegular16,
                globalStyles.mT8,
                globalStyles.mB12,
                { color: colors['lightTheme'].textSecondaryGRey },
              ]}
            >
              {Strings.HURRY_EXCLUSIVE_QUOTE}
            </Text>
          </View>
        </View>
        <Divider style={[globalStyles.divider]} />
      </View>

      <TouchableOpacity
        onPress={onGetQuotation}
        activeOpacity={0.7}
        style={[
          globalStyles.borderRdBottom12,
          globalStyles.pV18,
          globalStyles.alCentJcCenter,
          { backgroundColor: colors['lightTheme'].white },
        ]}
      >
        <Text
          style={[
            globalStyles.ttHovesMedium16,
            { color: colors['lightTheme'].brandiesBlue },
          ]}
        >
          {Strings.GET_QUOTATION}
        </Text>
      </TouchableOpacity>
    </View>
  );
};
