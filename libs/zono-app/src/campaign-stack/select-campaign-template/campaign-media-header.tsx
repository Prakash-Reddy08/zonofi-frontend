import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { isNull } from 'lodash';
import { colors, globalStyles } from '../../styles';
import { Strings } from '../../locales';
import Icon from 'react-native-easy-icon';
import { SVGS } from '../../assets';
import { DocumentView } from '../../seller-action-stack';
import { ACTUAL_HEIGHT, ACTUAL_WIDTH } from '../../constants';
import { MediaFile } from '../../types';

interface CampaignMediaHeaderProps {
  mediaFile: MediaFile | null;
  onUploadImagePress: () => void;
  onCrossPress: () => void;
}

export const CampaignMediaHeader: React.FC<CampaignMediaHeaderProps> = ({
  mediaFile,
  onUploadImagePress,
  onCrossPress,
}) => {
  return (
    <View>
      <Text
        style={[
          globalStyles.ttHovesDemiBold10,
          globalStyles.mB4,
          globalStyles.letterSpaceOneAndtwoTenth,
          { color: colors['lightTheme'].secondaryBlack },
        ]}
      >
        {Strings.HEADER}
      </Text>

      <Text
        style={[
          globalStyles.ttHovesRegular12,
          { color: colors['lightTheme'].dimGray },
        ]}
      >
        {Strings.MEDIA_HEADER}
      </Text>

      <View
        style={[
          globalStyles.mV8,
          globalStyles.flexRowAlCenter,
          globalStyles.gap4,
        ]}
      >
        <Icon
          type={'fontisto'}
          name={'radio-btn-active'}
          color={colors['lightTheme'].brandiesBlue}
          size={16}
        />
        <Text
          style={[
            globalStyles.ttHovesRegular14,
            { color: colors['lightTheme'].black },
          ]}
        >
          {Strings.IMAGE}
        </Text>
      </View>

      <View
        style={[
          globalStyles.p16,
          globalStyles.borderRd12,
          globalStyles.mB16,
          { backgroundColor: colors['lightTheme'].white },
        ]}
      >
        {isNull(mediaFile) ? (
          <TouchableOpacity
            activeOpacity={0.7}
            style={[
              globalStyles.flexRowAlCenter,
              globalStyles.p8,
              globalStyles.borderRd4,
              globalStyles.borderWidth1,
              {
                borderColor: colors['lightTheme'].dodgerBlue,
                backgroundColor: colors['lightTheme'].polarSky,
                borderStyle: 'dashed',
              },
            ]}
            onPress={onUploadImagePress}
          >
            <SVGS.UploadFile
              fill={colors['lightTheme'].jetBlack}
              style={[globalStyles.mR8]}
            />
            <Text
              style={[
                globalStyles.ttHovesRegular12,
                { color: colors['lightTheme'].jetBlack },
              ]}
            >
              {Strings.UPLOAD_FILE_v1}
              <Text
                style={[
                  globalStyles.ttHovesDemiBold12,
                  {
                    color: colors['lightTheme'].dodgerBlue,
                    textDecorationLine: 'underline',
                  },
                ]}
              >
                {Strings.BROWSE}
              </Text>
            </Text>
          </TouchableOpacity>
        ) : (
          <DocumentView
            item={mediaFile}
            onCrossPress={onCrossPress}
            needViewComponent={false}
            imageWidth={ACTUAL_WIDTH * 0.84}
            imageHeight={ACTUAL_HEIGHT * 0.196}
            resizeMode="cover"
            needBorder={false}
          />
        )}

        <Text
          style={[
            globalStyles.ttHovesRegular10,
            globalStyles.mT6,
            { color: colors['lightTheme'].dimGray },
          ]}
        >
          {Strings.ACCEPTED_FILE}
        </Text>
      </View>
    </View>
  );
};
