import React, { useEffect, useState } from 'react';
import {
  View,
  TextInput,
  TouchableOpacity,
  NativeSyntheticEvent,
  TextInputContentSizeChangeEventData,
} from 'react-native';
import { Text } from '../../common';
import { SVGS } from '../../assets';
import { MediaFile } from '../../types';
import { isEmpty, isNull } from 'lodash';
import { Divider } from 'react-native-paper';
import { DocumentView } from '../upload-invoice';
import { colors, globalStyles } from '../../styles';
import LinearGradient from 'react-native-linear-gradient';
import { ACTUAL_HEIGHT, ACTUAL_WIDTH, Strings } from '../../constants';
import { createShimmerPlaceholder } from 'react-native-shimmer-placeholder';

interface CreateCampaignDetailsProps {
  userName: string;
  inputs: { title: string; description: string };
  setInputs: React.Dispatch<
    React.SetStateAction<{ title: string; description: string }>
  >;
  onUploadImage: () => void;
  mediafile: MediaFile | null | undefined;
  onRemoveFile: () => void;
  showLoader?: boolean;
  needCross?: boolean;
  isNewCampaign?: boolean;
}

export const CreateCampaignDetails: React.FC<CreateCampaignDetailsProps> = ({
  userName = '',
  inputs,
  setInputs,
  onUploadImage = () => {},
  mediafile,
  onRemoveFile,
  showLoader = false,
  needCross,
  isNewCampaign,
}) => {
  const ShimmerView = createShimmerPlaceholder(LinearGradient);

  const [descriptionHeight, setDescriptionHeight] = useState(38);
  const handleTextChange = (key: keyof typeof inputs) => (text: string) => {
    if (key === 'description' && text === '') {
      setDescriptionHeight(38);
    }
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

  useEffect(() => {
    if (inputs?.description.length > 0) {
      const defaultHeight = Math.max(
        38,
        inputs?.description.split('\n').length * 22
      );
      setDescriptionHeight(defaultHeight);
    }
  }, []);

  const inputFields = [
    {
      placeholder: Strings.ENTER_CAMPAIGN_TITILE,
      value: inputs.title,
      key: 'title' as const,
      textStyle: {
        ...globalStyles.ttHovesMedium16,
        height: 38,
        padding: 0,
        color: colors['lightTheme'].secondaryBlack,
      },
      multiline: false,
      autofocus: true,
    },
    {
      placeholder: Strings.ENTER_CAMPAIGN_DESC,
      value: inputs.description,
      key: 'description' as const,
      textStyle: {
        ...globalStyles.ttHovesRegular16,
        height: 38,
        padding: 0,
        color: colors['lightTheme'].secondaryBlack,
      },
      multiline: true,
      autofocus: false,
    },
  ];

  const handleContentSizeChange = (
    e: NativeSyntheticEvent<TextInputContentSizeChangeEventData>
  ) => {
    const contentHeight = e.nativeEvent.contentSize.height;
    if (contentHeight > descriptionHeight) {
      setDescriptionHeight(contentHeight);
    }
  };

  const options = [
    {
      id: 1,
      text: Strings.KNOW_MORE,
    },
    {
      id: 2,
      text: Strings.MAY_BE_LATER,
      bottom: globalStyles.borderRdBottom12,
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
          {!isNull(mediafile) && !isEmpty(mediafile) ? (
            <View>
              <DocumentView
                item={mediafile}
                onCrossPress={onRemoveFile}
                needViewComponent={false}
                imageWidth={ACTUAL_WIDTH * 0.84}
                imageHeight={ACTUAL_HEIGHT * 0.192}
                resizeMode="cover"
                needCross={needCross}
              />
            </View>
          ) : showLoader ? (
            <ShimmerView
              height={ACTUAL_HEIGHT * 0.192}
              width={ACTUAL_WIDTH * 0.84}
              visible={false}
              shimmerStyle={[globalStyles.mR6, globalStyles.borderRd12]}
            />
          ) : (
            <TouchableOpacity
              activeOpacity={0.7}
              onPress={onUploadImage}
              style={[
                globalStyles.pH12,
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
              <SVGS.UploadImage />
              <Text
                style={[
                  globalStyles.ttHovesMedium14,
                  globalStyles.mT10,
                  { color: colors['lightTheme'].blueRibbon },
                ]}
              >
                {Strings.UPLOAD_IMAGE}
              </Text>
            </TouchableOpacity>
          )}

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

            {inputFields.map((input) =>
              showLoader ? (
                <ShimmerView
                  height={
                    input.key === 'description'
                      ? ACTUAL_HEIGHT * 0.06
                      : ACTUAL_HEIGHT * 0.025
                  }
                  width={ACTUAL_WIDTH * 0.84}
                  visible={false}
                  shimmerStyle={[
                    globalStyles.mR6,
                    globalStyles.borderRd6,
                    globalStyles.mT10,
                  ]}
                />
              ) : (
                <TextInput
                  key={input.key}
                  style={[
                    input.textStyle,
                    input.key === 'description' && {
                      height: descriptionHeight,
                    },
                  ]}
                  placeholder={input.placeholder}
                  value={input.value}
                  onChangeText={handleTextChange(input.key)}
                  onKeyPress={handleKeyPress}
                  blurOnSubmit={true}
                  returnKeyType="done"
                  placeholderTextColor={colors['lightTheme'].textSecondaryGRey}
                  multiline={input.multiline}
                  autoFocus={input.autofocus}
                  onContentSizeChange={
                    input.key === 'description'
                      ? handleContentSizeChange
                      : undefined
                  }
                />
              )
            )}
            <Text
              style={[
                !isNewCampaign
                  ? globalStyles.ttHovesMedium16
                  : globalStyles.ttHovesRegular16,
                globalStyles.mT8,
                globalStyles.mB10,
                {
                  color: !isNewCampaign
                    ? colors['lightTheme'].secondaryBlack
                    : colors['lightTheme'].textSecondaryGRey,
                },
              ]}
            >
              {Strings.HURRY_EXCLUSIVE_QUOTE}
            </Text>
          </View>
        </View>
        <Divider style={[globalStyles.divider]} />
      </View>

      {options.map((option, index) => (
        <React.Fragment key={option.id}>
          <View
            style={[
              option?.bottom,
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
              {option.text}
            </Text>
          </View>
          {index === 0 && <Divider style={[globalStyles.divider]} />}
        </React.Fragment>
      ))}
    </View>
  );
};
